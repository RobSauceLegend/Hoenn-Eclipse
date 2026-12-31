// Original Sunwood environment tiles. Run from the source root after building gbagfx.
const fs=require('fs'), cp=require('child_process'),os=require('os'),path=require('path')
const dir='data/tilesets/primary/general/',pal=dir+'palettes/02.pal', file=dir+'tiles.png', tmp=fs.mkdtempSync(path.join(os.tmpdir(),'sunwood-')),raw=tmp+'/sun.4bpp'
function convert(...args){cp.execFileSync('tools/gbagfx/gbagfx',args)}
convert(file,raw)
let data=fs.readFileSync(raw)
if(data.length!==16384)throw Error('Expected 512 tiles')
const colors='182448 e3f887 90d54f 328858 15364a e9a16a 92595a b96a46 492f46 ffe6a2 ff9852 e84758 c4ec8a 98dc85 6bc581 45a47b'.split(' ')
fs.writeFileSync(pal,'JASC-PAL\n0100\n16\n'+colors.map(s=>s.match(/../g).map(c=>parseInt(c,16)).join(' ')).join('\n')+'\n')
function put(i,rows){
 if(rows.length!==8||rows.some(s=>s.length!==8))throw Error(i)
 for(let j=0;j<32;j++)data[i*32+j]=parseInt(rows[j>>2].slice(j%4*2,j%4*2+2).split('').reverse().join(''),16)
}
function pattern(grid,rows){grid.forEach((row,y)=>row.forEach((i,x)=>{if(i!=null)put(i,rows.slice(y*8,y*8+8).map(s=>s.slice(8*x,8*x+8)))}))}
put(2,['dddddddd','ddddddcd','ddeddddd','dddedddd','dddddddd','dddddddd','dcdddddd','dddddddd'])
put(3,['dddddddd','dddddddd','dddddedd','dddddddd','dddcdddd','dddddddd','dddddddd','dddddddd'])
pattern([[16,17],[32,33]],[
'ddddddeeddeddcdd','ddcddd3edc3ddded','dd3edc3ee23de23d','ed32e23e223e23de','3ed32232233233e3','32ee323233323233','332e332333433334','4333333433433443',
'd44334344344f4fd','edf44f44ef3ddcde','3dc3edcdd23de3d3','3e23ed3e223e23e3','3233e23223323333','3323233334333233','4333334433433434','e4344fdf44f44fdd'])
// Layered crowns. The engine mirrors the central eight pixels in the lower rows.
let tree=Array.from({length:32},()=>Array(32).fill('d'))
function ink(x,y,c){if(x>=0&&x<32&&y>=0&&y<32)tree[y][x]=c}
function stamp(cx,y,rows){rows.forEach((s,h)=>[...s].forEach((c,w)=>{if(c!=='.')ink(cx+w-(s.length>>1),h+y,c)}))}
for(let y=19;y<32;y++)for(let x=0;x<32;x++)if(((x-15.5)/14)**2+((y-25)/6.5)**2<1)ink(x,y,y>28?'f':'3')
stamp(16,20,['...8888888888...','...8866556688...','....86555668....','....86565668....','...8867566688...','..886675667688..','.88667586667688.','8866788888666788','8888844444488888'])
for(let y=1;y<25;y++)for(let x=0;x<32;x++)if(((x-15.5)/14.7)**2+((y-13)/12.8)**2<1)ink(x,y,'4')
let leaf=['....44.....','..441144...','.41111224..','4122122224.','42222232324','42323333334','.433343344.','..444.44...']
function tuft(x,y,k){stamp(x,y,leaf.map(s=>s.replace(/[123]/g,d=>k[+d-1])))}
for(let [x,y] of [[7,15],[24,15],[11,18],[20,18],[16,17]])tuft(x,y,'334')
for(let [x,y] of [[5,11],[26,11],[9,13],[22,13],[15,14]])tuft(x,y,'233')
for(let [x,y] of [[7,7],[24,7],[12,9],[19,9],[16,10]])tuft(x,y,'223')
for(let [x,y] of [[10,4],[21,4],[15,5],[16,0]])tuft(x,y,'123')
for(let y=8;y<24;y++)for(let x=16;x<24;x++)tree[y][x]=tree[y][31-x]
for(let x=10;x<22;x++)if(tree[0][x]==="d")tree[0][x]="3"
let rows=tree.map(a=>a.join(''))
pattern([[8,9,10,11],[24,25,null,27],[40,41,null,43],[56,57,58,59]],rows)
pattern([[384,null,null,385],[400,null,null,401],[416,null,null,417],[418,419,420,421]],rows)
for(let i of [204,205])put(i,["0000000440000000","0000044114400000","0000411111240000","0044112212224400","0411222223221240","4122211122222224","4222111223333224","4332222222223334"].map(s=>s.slice(i===204?0:8,i===204?8:16)))
fs.writeFileSync(raw,data)
convert(raw,file,'-width','16','-palette',pal)
fs.rmSync(tmp,{recursive:true})
