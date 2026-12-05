const fs=require('fs');
let h=fs.readFileSync('index.html','utf8');
const expanded='(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 42vw, 520px';
const collapsed='(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) 12vw, 140px';

function rep(id, size, dataCollapsed, dataExpanded){
  const re = new RegExp('(<button[^>]*id="' + id + '"[\\s\\S]*?<\\/button>)');
  const m = h.match(re);
  if(!m) throw new Error('not found '+id);
  let block=m[1];
  block = block.replace('<button type="button" class=', '<button data-sizes-collapsed="' + dataCollapsed + '" data-sizes-expanded="' + dataExpanded + '" type="button" class=');
  block = block.replace(/sizes="[^"]+"/g, 'sizes="' + size + '"');
  h = h.replace(m[1], block);
}

rep('exp-card-1', expanded, collapsed, expanded);
rep('exp-card-2', collapsed, collapsed, expanded);
rep('exp-card-3', collapsed, collapsed, expanded);
rep('exp-card-4', collapsed, collapsed, expanded);
rep('exp-card-5', collapsed, collapsed, expanded);
rep('exp-card-6', collapsed, collapsed, expanded);

fs.writeFileSync('index.html', h);
console.log('ok');
