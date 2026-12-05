const fs=require('fs');
const h=fs.readFileSync('index.html','utf8');
for (const id of ['exp-card-1','exp-card-2']){
  const m=h.match(new RegExp('id="'+id+'"[\\s\\S]*?<\\/button>'));
  const b=m[0];
  const sizes=b.match(/sizes="([^"]+)"/g)||[];
  console.log(id,'count',sizes.length);
  console.log(' first:',sizes[0]);
  console.log(' hasExpandedAttr:', b.includes('data-sizes-expanded'));
}
