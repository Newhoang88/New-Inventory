// Chạy: node on-tap/make-words.js  — tách bộ từ từ index.html (Flashcard) ra on-tap/words.json
const fs=require('fs'),p=require('path');
const t=fs.readFileSync(p.join(__dirname,'..','index.html'),'utf8');
const m=t.match(/<script id="cards" type="application\/json">([\s\S]*?)<\/script>/);
const a=JSON.parse(m[1]);fs.writeFileSync(p.join(__dirname,'words.json'),JSON.stringify(a));
console.log('words.json:',a.length,'từ');
