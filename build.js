// Inlines src/songs.js and src/app.js into src/index.html and writes ./index.html (the file GitHub Pages serves).
const fs = require('fs');
let html = fs.readFileSync('src/index.html', 'utf8');
html = html.replace('<script src="songs.js"></script>', () => '<script>\n' + fs.readFileSync('src/songs.js', 'utf8') + '</script>');
html = html.replace('<script src="previews.js"></script>', () => '<script>\n' + fs.readFileSync('src/previews.js', 'utf8') + '</script>');
html = html.replace('<script src="app.js"></script>', () => '<script>\n' + fs.readFileSync('src/app.js', 'utf8') + '</script>');
fs.writeFileSync('index.html', html);
console.log('built index.html', (html.length / 1024).toFixed(1) + ' KB');
