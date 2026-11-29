/* Keep separate browsing contexts for each archive part. Direct links remain available if multiple downloads are blocked. */
(() => {
  'use strict';
  const both = "https://github.com/funtasiaaudio/Fiora-Acoustic-Guitar/releases/tag/v1.0.0#download-all";
  const parts = ["https://github.com/funtasiaaudio/Fiora-Acoustic-Guitar/releases/download/v1.0.0/Fiora.Acoustic.Guitar.zip.001","https://github.com/funtasiaaudio/Fiora-Acoustic-Guitar/releases/download/v1.0.0/Fiora.Acoustic.Guitar.zip.002"];
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || link.href !== both || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    parts.forEach((url, index) => {
      const id = 'fiora-download-part-' + index;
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
