const fs=require('fs');
let h=fs.readFileSync('index.html','utf8');
const expanded='(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 42vw, 520px';
const collapsed='(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 12vw, 140px';
for (let i=1;i<=6;i++){
  const id='exp-card-'+i;
  const old = `id="${id}"`;
  const neu = `id="${id}" data-sizes-collapsed="${collapsed}" data-sizes-expanded="${expanded}"`;
  if(!h.includes(old)) throw new Error('missing '+id);
  if(h.includes(neu)) { console.log('already',id); continue; }
  h = h.replace(old, neu);
  console.log('patched',id);
}
fs.writeFileSync('index.html',h);
