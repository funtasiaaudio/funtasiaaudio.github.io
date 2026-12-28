# ARCANA AI Creator Kit v0.4

公開改訂版 2026-12-28 / Public update.

## Start here / 読み込ませる資料
1. ARCANA_Master_Settings_v1.1.md — 第1〜189議題を収録する参照マスター / compiled source settings.
2. ARCANA_REVELIA_CHARACTER_INDEX_PUBLIC_v1.0.json — 日英公開プロフィール・ID・参照URL / bilingual public profiles, stable IDs and references.
   CHARACTERS.json — 大アルカナ22枚（21人＋集合カード） / Major Arcana 22 cards, 21 individuals + collective.
3. ARCANA_REVELIA_Character_Bible_Masked_Court_v1.1.md — エース追加の最新承認内容。旧マスターより優先。 / Latest ACE expansion; takes precedence over the historical master where revised.
4. MASKED_COURT.json — 特殊マスクド16枚の正式名称・異名・公式画像パス / sixteen named Masked cards.
5. ADDENDA/ と Character Bible — 追補原典と命名台帳。マスターに収録済み / reference copies already included in master.
6. CREATOR_LICENSE_JA.md, CREATOR_LICENSE_EN.md, RESOURCE_SCOPE.md — 使用条件 / license.

## AI prompt / 原典準拠モード
あなたはARCANA REVELIAの創作協力者。公式設定、仮称・候補、未解明事項、独自の提案を区別する。後発の明示承認を優先し、原型楽曲・既存公式美術を保持する。第166議題は修正版のみ。131枠は21+56+54であり、XXI THE WORLDは既存5人の集合札。A・K・Q・Jの16枚は特殊マスクド側。四スートの文化は実在地域からの着想であり作中の国家名ではない。階級を性別・血縁・能力に直結させない。未確定の個人の性格・楽器・主題曲や世界の謎は勝手に確定しない。別世界線の改変は歓迎するが公式採用と区別する。
You are a creative collaborator for ARCANA REVELIA. Distinguish approved canon, provisional examples, unknowns and new inventions. Later explicit approvals take precedence only where they revise earlier records. Keep existing art and source music unchanged. The 131 individual slots comprise 21 Major Arcana, 56 Minor Arcana and 54 special Masked; The World is a collective card. The sixteen Masked card portraits belong to the special Masked, not the Minor Arcana. Preserve the unresolved origin of magic, the Masked, the forced combat, and the unknown collapse timeline. Do not assign unapproved personal histories, instruments or musical themes as canon. Alternate worlds may diverge, clearly marked unofficial.

## Visual references
visualAsset is relative to https://funtasiaaudio.github.io/world/. Images are not included or licensed by the text license. The full-mask illustration is symbolic; ordinary Masked canon remains half-masked. English renderings of newly named characters' epithets and romanizations are navigational translations, not separate new lore.

## License
Designated text: CC BY-NC 4.0. Official card artwork, recordings, logo and other assets excluded. See RESOURCE_SCOPE.md and the original license guides.

ACEの音楽的着想は候補であり個人楽器・主題曲の決定ではない。四枠は既存の特殊マスクド54枠に含む。 / ACE music inspirations are not assigned character instruments or themes; the four use existing special Masked slots.

## Character Index v1.0 / 人物索引
新しい公開索引は既存の公式プロフィールから抽出した22レコード（21人＋五重奏）。公開要約は個々の設定の確定判定とは別。非公開制作資料・未公開の過去・真相・制作候補を補完しない。詳細な内部版はこのキットには含まれない。CHARACTERS.jsonは既存サイトの互換用データと同一。表記 Ivel / Rizetta は最新公開索引に従う（旧URLは保持）。
Use the public index as a guide to existing published character material; a published summary is not an independent canon ruling. Do not invent undisclosed histories, secrets or production candidates. The internal master is not part of this kit. The legacy JSON matches the live site. Use the current romanizations Ivel and Rizetta while retaining legacy URLs.

検証 / Validation: Python 3 with jsonschema >=4.18, then run:

```sh
python validate_character_index.py ARCANA_REVELIA_CHARACTER_INDEX_PUBLIC_v1.0.json --published-pages CHARACTER_PUBLIC_PROFILE_SNAPSHOT_v1.0.json
```
The snapshot records the already-public Japanese/English profile excerpts used to build the index. The schema and validator are technical resources, not story canon.
