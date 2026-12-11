/* Keep separate browsing contexts for each archive part. Direct links remain available if multiple downloads are blocked. */
(() => {
  'use strict';
  const both = "https://github.com/funtasiaaudio/Fiora-Acoustic-Guitar/releases/tag/v1.0.0#download-all";
  const parts = ["https://github.com/funtasiaaudio/Fiora-Acoustic-Guitar/releases/download/v1.0.0/Fiora.Acoustic.Guitar.zip.001","https://github.com/funtasiaaudio/Fiora-Acoustic-Guitar/releases/download/v1.0.0/Fiora.Acoustic.Guitar.zip.002"];
  const mireille = "https://github.com/funtasiaaudio/mireille-electric-bass/releases/tag/v1.0.0#download-all";
  const mireilleParts = ["https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.001","https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.002","https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.003","https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.004","https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.005","https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.006","https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.007","https://github.com/funtasiaaudio/mireille-electric-bass/releases/download/v1.0.0/Mireille.Electric.Bass.zip.008"];
  const noela = "https://github.com/funtasiaaudio/Noela-Acoustic-Drums/releases/tag/v1.0.0#download-all";
  const noelaParts = ["https://github.com/funtasiaaudio/Noela-Acoustic-Drums/releases/download/v1.0.0/Noela.Acoustic.Drums.zip.001","https://github.com/funtasiaaudio/Noela-Acoustic-Drums/releases/download/v1.0.0/Noela.Acoustic.Drums.zip.002","https://github.com/funtasiaaudio/Noela-Acoustic-Drums/releases/download/v1.0.0/Noela.Acoustic.Drums.zip.003","https://github.com/funtasiaaudio/Noela-Acoustic-Drums/releases/download/v1.0.0/Noela.Acoustic.Drums.zip.004","https://github.com/funtasiaaudio/Noela-Acoustic-Drums/releases/download/v1.0.0/Noela.Acoustic.Drums.zip.005"];
  const fioraElectric = "https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/tag/v1.0.0#download-all";
  const fioraElectricParts = ["https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.001","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.002","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.003","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.004","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.005","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.006","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.007","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.008","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.009","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.010","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.011","https://github.com/funtasiaaudio/Fiora-Electric-Guitar/releases/download/v1.0.0/Fiora.Electric.Guitar.zip.012"];
  const ernesta = "https://github.com/funtasiaaudio/Ernesta-Sacred-Winds/releases/tag/v1.0.0#download-all";
  const ernestaParts = ["https://github.com/funtasiaaudio/Ernesta-Sacred-Winds/releases/download/v1.0.0/Ernesta_Sacred_Winds_v1.0.0.zip.001","https://github.com/funtasiaaudio/Ernesta-Sacred-Winds/releases/download/v1.0.0/Ernesta_Sacred_Winds_v1.0.0.zip.002","https://github.com/funtasiaaudio/Ernesta-Sacred-Winds/releases/download/v1.0.0/Ernesta_Sacred_Winds_v1.0.0.zip.003","https://github.com/funtasiaaudio/Ernesta-Sacred-Winds/releases/download/v1.0.0/Ernesta_Sacred_Winds_v1.0.0.zip.004"];
  const orphina = "https://github.com/funtasiaaudio/Orphina-Gamelan/releases/tag/v1.0.0#download-all";
  const orphinaParts = ["https://github.com/funtasiaaudio/Orphina-Gamelan/releases/download/v1.0.0/Orphina.Gamelan.zip.001","https://github.com/funtasiaaudio/Orphina-Gamelan/releases/download/v1.0.0/Orphina.Gamelan.zip.002"];
  const lucielaGrand = "https://github.com/funtasiaaudio/Luciela-Grand/releases/tag/v1.0.0#download-all";
  const lucielaGrandParts = ["https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.001","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.002","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.003","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.004","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.005","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.006","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.007","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.008","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.009","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.010","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.011","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.012","https://github.com/funtasiaaudio/Luciela-Grand/releases/download/v1.0.0/Luciela.Grand.zip.013"];
  const lucielaCeltic = "https://github.com/funtasiaaudio/Luciela-Celtic-Harp/releases/tag/v1.0.0#download-all";
  const lucielaCelticParts = ["https://github.com/funtasiaaudio/Luciela-Celtic-Harp/releases/download/v1.0.0/Luciela.Celtic.Harp.v0.5.0.Part01of05.zip","https://github.com/funtasiaaudio/Luciela-Celtic-Harp/releases/download/v1.0.0/Luciela.Celtic.Harp.v0.5.0.Part02of05.zip","https://github.com/funtasiaaudio/Luciela-Celtic-Harp/releases/download/v1.0.0/Luciela.Celtic.Harp.v0.5.0.Part03of05.zip","https://github.com/funtasiaaudio/Luciela-Celtic-Harp/releases/download/v1.0.0/Luciela.Celtic.Harp.v0.5.0.Part04of05.zip","https://github.com/funtasiaaudio/Luciela-Celtic-Harp/releases/download/v1.0.0/Luciela.Celtic.Harp.v0.5.0.Part05of05.zip"];
  const teresiaRegal = "https://github.com/funtasiaaudio/Teresia-Regal/releases/tag/v1.0.0#download-all";
  const teresiaRegalParts = ["https://github.com/funtasiaaudio/Teresia-Regal/releases/download/v1.0.0/Teresia.Regal.zip.001","https://github.com/funtasiaaudio/Teresia-Regal/releases/download/v1.0.0/Teresia.Regal.zip.002","https://github.com/funtasiaaudio/Teresia-Regal/releases/download/v1.0.0/Teresia.Regal.zip.003"];
  const myrieClavichord = "https://github.com/funtasiaaudio/Myrie_Clavichord/releases/tag/v1.0.0#download-all";
  const myrieClavichordParts = ["https://github.com/funtasiaaudio/Myrie_Clavichord/releases/download/v1.0.0/Myrie_Clavichord_v1.0.0_Part1.zip","https://github.com/funtasiaaudio/Myrie_Clavichord/releases/download/v1.0.0/Myrie_Clavichord_v1.0.0_Part2.zip"];
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || (link.href !== both && link.href !== mireille && link.href !== noela && link.href !== fioraElectric && link.href !== ernesta && link.href !== orphina && link.href !== lucielaGrand && link.href !== lucielaCeltic && link.href !== teresiaRegal && link.href !== myrieClavichord) || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const selected = link.href === myrieClavichord ? myrieClavichordParts : link.href === teresiaRegal ? teresiaRegalParts : link.href === lucielaCeltic ? lucielaCelticParts : link.href === lucielaGrand ? lucielaGrandParts : link.href === orphina ? orphinaParts : link.href === ernesta ? ernestaParts : link.href === fioraElectric ? fioraElectricParts : link.href === noela ? noelaParts : link.href === mireille ? mireilleParts : parts;
    const prefix = link.href === myrieClavichord ? 'myrie-clavichord' : link.href === teresiaRegal ? 'teresia-regal' : link.href === lucielaCeltic ? 'luciela-celtic-harp' : link.href === lucielaGrand ? 'luciela-grand' : link.href === orphina ? 'orphina' : link.href === ernesta ? 'ernesta' : link.href === fioraElectric ? 'fiora-electric' : link.href === noela ? 'noela' : link.href === mireille ? 'mireille' : 'fiora';
    selected.forEach((url, index) => {
      const id = prefix + '-download-part-' + index;
      let frame = document.getElementById(id);
      if (!frame) {
        frame = document.createElement('iframe');
        frame.id = frame.name = id;
        frame.hidden = true;
        frame.title = 'Archive part ' + (index + 1);
        document.body.appendChild(frame);
      }
      const a = document.createElement('a');
      a.href = url;
      a.target = id;
      a.download = '';
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  });
})();
