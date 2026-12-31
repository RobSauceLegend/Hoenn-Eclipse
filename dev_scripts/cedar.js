// Apply once on a clean project with gbagfx built. New Petalburg forest and coastal tiles.
const fs=require('fs'),cp=require('child_process'),read=f=>fs.readFileSync(f),write=(f,v)=>fs.writeFileSync(f,v)
const p='data/tilesets/secondary/petalburg/',g='data/tilesets/primary/general/',gfx=(...args)=>cp.execFileSync('tools/gbagfx/gbagfx',args)
const t=Buffer.alloc(288*32),tmp=fs.mkdtempSync(require('os').tmpdir()+'/cedar-')+'/bank.4bpp'
gfx(p+'tiles.png',tmp);if(read(tmp).length!=5120)throw Error('Wrong base');read(tmp).copy(t)
const orig=read(p+'metatiles.bin'),attr=read(p+'metatile_attributes.bin'),baseattr=read(g+'metatile_attributes.bin')
if(orig.length!==144*16)throw Error('Already expanded')
const extra=[],attributes=[],cache=new Map(),tiles=new Map()
function palette(i,s){write(p+'palettes/'+i+'.pal','JASC-PAL\n0100\n16\n'+s.split(' ').map(x=>x.match(/../g).map(v=>parseInt(v,16)).join(' ')).join('\n')+'\n')}
palette('07','000000 172e43 1b4948 116153 208565 4fa95d 91ce58 c9e966 fff298 472b39 794339 c47945 f3b765 98dc85 69c17c 45a47b')
palette('11','000000 ffe7a6 ffd688 e9b064 c98c54 fff9d6 e0ffff 81e7d7 47c8cb 329fbf 3078b5 4268bd 216591 a07c58 9ddc80 68b678')
function tile(pix,pal){
 let key=pix.join(',')
 if(!tiles.has(key)){
 let i=160+tiles.size;if(i>=288)throw Error(i)
 for(let j=0;j<32;j++)t[i*32+j]=pix[2*j]+16*pix[2*j+1]
 tiles.set(key,i+512)}
 return tiles.get(key)|(pal<<12)
}
function block(ref,low,high=[0,0,0,0]){
 let a=baseattr.readUInt16LE(ref*2),key=[a,...low,...high].join()
 if(!cache.has(key)){cache.set(key,656+attributes.length);attributes.push(a);extra.push(...low,...high)}
 return cache.get(key)
}
function tree(style,size){
 const N=size*16,s=N/32,A=Array(N*N).fill(13)
 function dot(x,y,c){if(x>=0&&x<N&&y>=0&&y<N)A[x+y*N]=c}
 function oval(x,y,w,h,c){for(let j=-h;j<=h;j++)for(let i=-w;i<=w;i++)if(i*i*h*h+j*j*w*w<=w*w*h*h)dot(x+i,y+j,c)}
 function stamp(x,y,rows){for(let [j,row] of rows.entries())for(let i=0;i<row.length;i++)if(row[i]!='.')dot(x+i,y+j,parseInt(row[i],16))}
 if(size===1){
 oval(8,12,7,3,15)
 stamp(0,1,['......1111......','....11677611....','..11678866541...','.1676576676541..','.15664544566541.','156545345345431.','145435653453431.','134456765443321.','.1345655443321..','..12344433221...','...112332211....','.....199a1......','....1999aa1.....'])
 }else{
 oval(16,26,15,5,14);oval(16,26,13,4,15);oval(16,26,9,3,3)
 stamp(8,19,['...199999991....','...1aba99a91....','....1bba9a91....','....1cba9a91....','....1cba9aa1....','...1bba99aba1...','..1cbaa99aaba1..','.1bba9ab9a9aa91.','19999ab99a199991','....1991191.....'])
 if(style===1){
 for(let k=0;k<4;k++){
 let cy=1+5*k,r=5+3*k
 for(let y=0;y<10;y++)for(let x=-r;x<=r;x++){
 let z=y-Math.floor(Math.abs(x)*7/r)-(Math.abs(x)%4==2?1:0)
 if(z<0||y>8&&Math.abs(x)%4<2)continue
 dot(15+x,cy+y,z===0||y>=8?1:z<=2?(x<=0?7:5):z<5?(x<1?5:4):3)
 }}
 }else{
 oval(16,14,14,10,1);oval(16,10,11,10,1)
 function leaves(cx,cy,shade){
 let cluster=['....11111....','..116767611..','.16778877651.','1676676666551','1565655655451','1454554543441','.13443434331.','..111331111..','.....11......']
 for(let [j,row] of cluster.entries())for(let i=0;i<13;i++)if(row[i]!='.')dot(cx-6+i,cy+j,Math.max(1,+row[i]-shade))
 }
 for(let [x,y,z] of [[9,15,3],[22,15,3],[16,18,3],[6,11,2],[25,11,3],[13,13,2],[20,12,2],[8,7,1],[23,7,2],[16,8,1],[12,3,0],[20,4,1],[16,0,0]])leaves(x,y,z)
 if(style===2)for(let [x,y] of [[7,10],[19,6],[13,15],[25,14],[11,5]])stamp(x,y,['.c.','cbc','.a.'])
 }}
 let ids=[]
 for(let y=0;y<N;y+=16)for(let x=0;x<N;x+=16)ids.push(block(1,[0,8,8*N,8*N+8].map(off=>tile(Array.from({length:64},(_,i)=>A[x+y*N+off+i%8+N*(i>>3)]),7))))
 return ids
}
const trees=[tree(0,2),tree(1,2),tree(2,2)],bush=tree(0,1)[0]
const water=[0x41c6,0x41c7,0x41c7,0x41c6]
function edge(a,b,c,flip){
 if(!a&&!b&&!c)return 0
 let pix=[]
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
 let d=a&&b?Math.round(7-Math.hypot(7-x,7-y)):a?x:b?y:Math.round(Math.hypot(x,y))
 if(d>1&&d<6&&((a?y:x)==3||(a?y:x)==4))d--; if(d===6&&((a?y:x)==1||(a?y:x)==5))d=7
 pix.push(d<0?2:[2,3,5,7,8,9,10,0][d]||0)
 }
 return tile(pix,11)|flip
}
const top=[468,469,470,471],bottom=[476,477,478,479,484,485,486,487]
let full=0,small=0,shore=0
const L=JSON.parse(read('data/layouts/layouts.json')).layouts
for(let l of L){
 if(l.secondary_tileset!=='gTileset_Petalburg'||l.primary_tileset!=='gTileset_General'||l.name==='PetalburgCity_Layout')continue
 const file=l.blockdata_filepath,m=read(file),w=l.width,h=l.height,old=Buffer.from(m)
 const id=(x,y)=>x<0||x>=w||y<0||y>=h?-1:old.readUInt16LE((y*w+x)*2)&1023
 function set(x,y,k){let off=2*(x+y*w);m.writeUInt16LE((old.readUInt16LE(off)&0xfc00)|k,off)}
 const wood=(x,y)=>[...top,...bottom].includes(id(x,y)),used=new Set()
 for(let pass=0;pass<2;pass++)for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){
 if(!pass&&(![468,470].includes(id(x,y))||!bottom.includes(id(x,y+1))))continue
 let coords=[[x,y],[x+1,y],[x,y+1],[x+1,y+1]]
 if(coords.every(([i,j])=>wood(i,j)&&!used.has(i+j*w))){
 let k=(x*7+y*11+Math.floor(x/2)+Math.floor(y/2))%11,art=trees[k<3?1:k<5?2:0]
 coords.forEach(([i,j],n)=>{used.add(i+j*w);set(i,j,art[n])});full++
 }}
 let seaside=l.name==='LittlerootTown_Layout'||(l.width>=30&&Array.from({length:w*h},(_,i)=>old.readUInt16LE(i*2)).includes(0x3124))
 function land(x,y){if(x===-1&&l.name==="LittlerootTown_Layout")return false;let k=id(x,y);return k>=0&&![0x170,0x11b,0x11d,0x123,0x125,0x12b,0x12c,0x12d].includes(k)}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let k=id(x,y)
 if(wood(x,y)&&!used.has(x+y*w)){set(x,y,bush);small++}
 if([454,455,462,463].includes(k))set(x,y,k<460?13:1)
 if(seaside&&k===0x11c)set(x,y,0x124)
 if(seaside&&!land(x,y)){
 let overlay=[[-1,-1,0],[1,-1,1024],[-1,1,2048],[1,1,3072]].map(([dx,dy,f])=>edge(land(x+dx,y),land(x,y+dy),land(x+dx,y+dy),f))
 if(overlay.some(Boolean)){set(x,y,block(0x170,water,overlay));shore++}else set(x,y,0x170)
 }}
 // West of Littleroot the ocean is a repeated border. Draw the transition
 // inside the playable edge without changing the width, warps or collision.
 if(l.name==='LittlerootTown_Layout'&&w===44){
  for(let y=0;y<=20;y++){
   let k=m.readUInt16LE(2*y*w)&1023
   let low=k>=656?extra.slice(8*(k-656),8*(k-656)+4):Array.from({length:4},(_,i)=>read(g+'metatiles.bin').readUInt16LE(k*16+i*2))
   let rim=half=>tile(Array.from({length:64},(_,i)=>{
     let x=i%8,j=i>>3
     if(y<6||y>=13&&y<16){let c=t[((low[half]&1023)-512)*32+4*j+(x>>1)]>>(4*(x%2))&15;return c<13?0:[10,8,6,3,0,0,0,0][x]}
     if(y<19)return [10,8,7,6,3,2,j%5==0?2:0,0][x]
     return [10,8,7,6,3,2,0,0][x]
   }),11)
   set(0,y,block(id(0,y),low,[rim(0),0,rim(2),0]))
  }
 }
 if(!old.equals(m))write(file,m)
 let border=read(l.border_filepath)
 if(border.length===8&&border.readUInt16LE(0)===468){trees[0].forEach((k,i)=>border.writeUInt16LE(k,2*i));write(l.border_filepath,border)}
}
function add(f,buf,v){let b=Buffer.alloc(v.length*2);v.forEach((x,i)=>b.writeUInt16LE(x,i*2));write(p+f,Buffer.concat([buf,b]))}
add('metatiles.bin',orig,extra);add('metatile_attributes.bin',attr,attributes)
write(tmp,t);gfx(tmp,p+'tiles.png','-width','16','-palette',p+'palettes/07.pal')
let header='src/data/tilesets/graphics.h'
write(header,read(header).toString().replace(/(petalburg\/tiles.png".*?)-num_tiles 159 -Wnum_tiles/,'$1-num_tiles 288'))
fs.unlinkSync(tmp);fs.rmdirSync(require('path').dirname(tmp))
console.log({full,small,shore,tiles:tiles.size,metatiles:attributes.length})
