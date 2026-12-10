# Облік RRR — обгортка для встановлення на телефон

Сторінка на GitHub Pages, яка відкриває веб-додаток Apps Script «Облік RRR Про»
у вікні встановленого застосунку (без адресного рядка і без зайвих вкладок).

- `config.js` — адреса `/exec` робочого розгортання.
- `manifest.webmanifest`, `sw.js`, іконки — потрібні Chrome, щоб запропонувати «Встановити застосунок».

У `Code.gs` функція `doGet` має дозволяти вбудовування:
`.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`.
