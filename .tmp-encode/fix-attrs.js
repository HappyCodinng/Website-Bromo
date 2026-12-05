const fs=require('fs');
let h=fs.readFileSync('index.html','utf8');
const expanded='(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 42vw, 520px';
const collapsed='(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 12vw, 140px';
for (let i=1;i<=6;i++){
  const id='exp-card-'+i;
  const marker = 'id="'+id+'"';
  if(!h.includes(marker)) throw new Error('missing '+id);
  // add attrs if missing
  if(!h.includes('data-sizes-collapsed="'+collapsed+'"') || !h.includes('id="'+id+'" style=')){
    // handle by replacing the specific button opening
  }
  const old = `<button type="button" class="exp-card${i===1?' is-expanded':''}" aria-expanded="${i===1?'true':'false'}" aria-controls="exp-desc-${i}" id="${id}"`;
  const neu = `<button type="button" class="exp-card${i===1?' is-expanded':''}" aria-expanded="${i===1?'true':'false'}" aria-controls="exp-desc-${i}" id="${id}" data-sizes-collapsed="${collapsed}" data-sizes-expanded="${expanded}"`;
  if(h.includes(old)) {
    h=h.replace(old, neu);
  } else {
    console.log('NO MATCH', id);
  }
}
fs.writeFileSync('index.html',h);
console.log('ok');
