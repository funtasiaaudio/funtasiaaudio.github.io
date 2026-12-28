#!/usr/bin/env python3
"""Validate public or private ARCANA index. Requires jsonschema >=4.18.
Never publish a master index. For public release pass --published-pages to verify
the public allowlist, or --master to verify exact public projection from master.
"""
import argparse, copy, hashlib, json, pathlib, re, sys, html
from collections import Counter
from jsonschema import Draft202012Validator
HERE=pathlib.Path(__file__).resolve().parent
def load(p): return json.loads(pathlib.Path(p).read_text(encoding='utf-8'))
def require(test,msg):
    if not test: raise ValueError(msg)
def verify(index,schema,legacy,source_dir=None,master=None,published_pages=None):
    Draft202012Validator.check_schema(schema)
    Draft202012Validator(schema).validate(index)
    records=index['records']; ids=[f'AR-MA-{i:02d}' for i in range(22)]
    require([r['id'] for r in records]==ids,'IDs/order')
    require([r['kind'] for r in records]==['person']*21+['collective'],'21 individuals + collective')
    require([r['legacy'] for r in records]==legacy,'legacy projection changed')
    members=[ids[i] for i in [2,3,8,17,18]]
    require(records[21]['ensembleMemberIds']==members,'quintet members')
    fact_ids=set()
    for i,r in enumerate(records):
        c=legacy[i]; it=r['identity']; slug=c.get('profileSlug',f"{i:02d}-"+re.sub(r'[^a-z0-9]+','-',c['characterEn'].lower()))
        require(r['memberOf']==([ids[21]] if r['id'] in members else []),'inverse quintet membership')
        require(r['ensembleMemberIds']==(members if i==21 else []),'collective scope')
        require(it['name']=={'ja':c['characterJa'],'en':c['characterEn']} and it['legacyId']==i and it['visualAsset']==c['visualAsset'] and it['number']==c['number'],'identity mismatch')
        require(it['arcana']=={'ja':c['arcanaJa'],'en':c['arcanaEn']} and it['keywords']=={'ja':c['keywordsJa'],'en':c['keywordsEn']},'arcana mismatch')
        links={l:f'https://funtasiaaudio.github.io/world/characters/{l}/{slug}.html' for l in ('ja','en')}
        require(it['profileUrls']==links,'existing route mismatch')
        require(r['summary']=={'ja':c['profileJa'],'en':c['profileEn']},'legacy profile mismatch')
        for fact in r['facts']:
            require(fact['id'].startswith(r['id']+'-') and fact['id'] not in fact_ids,'duplicate or wrong fact ID')
            fact_ids.add(fact['id'])
            if fact['origin']=='published_profile':
                require({x['language']:x['url'] for x in fact['refs']}==links,'public refs mismatch')
        require(r['facts'][0]['text']==r['summary'],'profile fact mismatch')
    if index['visibility']=='public':
        # Schema permits only public fields, including no source manifest, no source texts,
        # no internal references. A fixed source allowlist checks all content, not just keywords.
        if master:
            require(master['visibility']=='internal','not an internal index')
            for r,m in zip(records,master['records']):
                p={k:v for k,v in m.items() if k not in ('sourceId','sourceSections','categoryIndex')}
                p['facts']=[f for f in p['facts'] if f['origin']=='published_profile']
                require(r==p,'public projection differs from approved fields')
        if published_pages:
            require(len(published_pages)==44,'44 public pages expected')
            for i,r in enumerate(records):
                for j,l in enumerate(('ja','en')):
                    p=published_pages[i*2+j]
                    require(r['identity']['profileUrls'][l]=='https://funtasiaaudio.github.io/'+p['path'],'published source route')
                    require(r['facts'][1]['text'][l]==html.unescape(p['text']),'public source text changed')
        return {'records':22,'facts':len(fact_ids),'visibility':'public','allowlist_checked':bool(master or published_pages)}
    manifest={s['id']:s for s in index['sourceManifest']}
    require(len(manifest)==22 and set(manifest)=={id+'-BIBLE' for id in ids},'source manifest')
    sec_count=0; para_count=0
    for r in records:
        require(r['sourceId']==r['id']+'-BIBLE','wrong source')
        m=manifest[r['sourceId']]; sections=r['sourceSections']; lookup={s['id']:s for s in sections}
        require(len(lookup)==len(sections),'duplicate sections')
        end=0; raw=''
        for s in sections:
            sec_count+=1; require(s['id'].startswith(r['id']+'-S'),'wrong section ID')
            require(s['startLine']==end+1,'section gap or overlap')
            require(len(s['textMarkdownJa'].splitlines())==s['endLine']-s['startLine']+1,'section line count')
            for p in s['paragraphStatusIndex']:
                require(s['startLine']<=p['startLine']<=p['endLine']<=s['endLine'],'paragraph range')
                if p['status']!='mixed_or_unclassified': require(p['status'] in p['statusMentions'],'unattributed status')
                para_count+=1
            end=s['endLine']; raw+=s['textMarkdownJa']
        b=raw.encode('utf-8')
        require(len(b)==m['sizeBytes'] and hashlib.sha256(b).hexdigest()==m['sha256'] and end==m['lineCount'],'source byte integrity')
        if source_dir: require((pathlib.Path(source_dir)/m['filename']).read_bytes()==b,'source original changed')
        lines=raw.splitlines()
        for f in r['facts']:
            if f['origin']=='editorial_source_summary':
                require(all(x['kind']=='internal_bible' for x in f['refs']),'editorial fact needs source ref')
                for x in f['refs']:
                    require(x['sourceId']==r['sourceId'] and x['sectionId'] in lookup,'bad source reference')
                    s=lookup[x['sectionId']]
                    require(s['startLine']<=x['startLine']<=x['endLine']<=s['endLine'],'ref range')
                    require(x['anchor'] in '\n'.join(lines[x['startLine']-1:x['endLine']]),'ref anchor missing')
        for cat,entry in r['categoryIndex'].items():
            require(entry['sectionIds']==[s['id'] for s in sections if cat in s['categories']],'category section index mismatch')
            require(entry['factIds']==[f['id'] for f in r['facts'] if f['category']==cat],'category fact index mismatch')
    return {'records':22,'facts':len(fact_ids),'sections':sec_count,'paragraphs':para_count,'source_bytes':sum(s['sizeBytes'] for s in manifest.values()),'visibility':'internal'}
def main():
    p=argparse.ArgumentParser();p.add_argument('index',type=pathlib.Path);p.add_argument('--schema',default=HERE/'ARCANA_REVELIA_CHARACTER_INDEX.schema.json',type=pathlib.Path);p.add_argument('--legacy',default=HERE/'CHARACTERS.json',type=pathlib.Path);p.add_argument('--sources',type=pathlib.Path);p.add_argument('--master',type=pathlib.Path);p.add_argument('--published-pages',type=pathlib.Path)
    a=p.parse_args();print(json.dumps(verify(load(a.index),load(a.schema),load(a.legacy),a.sources,load(a.master) if a.master else None,load(a.published_pages) if a.published_pages else None),ensure_ascii=False))
if __name__=='__main__':
    try:main()
    except Exception as e:print('FAIL: '+str(e),file=sys.stderr);sys.exit(1)
