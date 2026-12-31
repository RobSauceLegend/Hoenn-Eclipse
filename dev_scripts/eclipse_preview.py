"""Private static Emerald terrain preview. Requires Pillow.
python eclipse_preview.py MAP AFTER_ROOT output.png [BEFORE_ROOT]
Use isolated source snapshots. No ROM or publicly uploaded images required.
"""
import json, re, struct, sys
from pathlib import Path
from functools import lru_cache
from PIL import Image, ImageDraw, ImageChops

def render(root, name):
    data = Path(root) / 'data'
    key = json.loads((data/'maps'/name/'map.json').read_text())['layout']
    layout = next(x for x in json.loads((data/'layouts/layouts.json').read_text())['layouts'] if x['id']==key)
    w,h = layout['width'], layout['height']
    blocks = struct.unpack(f'<{w*h}H', (Path(root)/layout['blockdata_filepath']).read_bytes())
    banks = []
    for kind in ('primary','secondary'):
        label = layout[kind+'_tileset'].removeprefix('gTileset_').lower()
        folder = next(p for p in (data/'tilesets'/kind).iterdir() if p.name.replace('_','').lower()==label.replace('_',''))
        atlas = Image.open(folder/'tiles.png')
        if atlas.mode != 'P' or atlas.width%8: raise ValueError(folder)
        banks.append((folder,atlas,(folder/'metatiles.bin').read_bytes()))

    @lru_cache(None)
    def palette(i):
        path = banks[int(i>=6)][0]/'palettes'/f'{i:02}.pal'
        colors = [tuple(map(int,s.split())) for s in path.read_text().splitlines()[3:] if s.strip()]
        if len(colors)!=16: raise ValueError(path)
        return colors

    @lru_cache(None)
    def tile(word):
        bank, index = divmod(word & 1023,512)
        atlas = banks[bank][1]
        y,x = divmod(index,atlas.width//8)
        if y*8 >= atlas.height:
            print(f'Unbacked tile {index} bank {bank} treated as transparent',file=sys.stderr)
            return Image.new('RGBA',(8,8))
        colors = palette(word>>12)
        image = Image.new('RGBA',(8,8))
        for j in range(8):
            for i in range(8):
                c = atlas.getpixel((8*x+i,8*y+j))
                if c: image.putpixel((7-i if word&1024 else i,7-j if word&2048 else j),colors[c]+(255,))
        return image

    @lru_cache(None)
    def block(idx):
        bank,k = divmod(idx,512)
        words = struct.unpack_from('<8H',banks[bank][2],k*16)
        image = Image.new('RGB',(16,16),palette(0)[0])
        for j,word in enumerate(words):
            t=tile(word)
            image.paste(t,(j%2*8,j//2%2*8),t)
        return image

    out = Image.new('RGB',(w*16,h*16))
    for i,b in enumerate(blocks):
        out.paste(block(b&1023),(i%w*16,i//w*16))
    return out

if __name__=='__main__':
    name,root,path,*before=sys.argv[1:]
    if not re.fullmatch('[A-Za-z0-9_]+',name): raise ValueError(name)
    new=render(root,name)
    if not before:
        new.save(path)
    else:
        old=render(before[0],name)
        same=old.size==new.size and not ImageChops.difference(old,new).getbbox()
        canvas=Image.new('RGB',(old.width+new.width+36,max(old.height,new.height)+52),'#10212b')
        d=ImageDraw.Draw(canvas)
        for x,label,img in [(12,'BEFORE',old),(24+old.width,'AFTER',new)]:
            d.text((x,12),label+'   '+name,fill='#c4f8e8')
            canvas.paste(img,(x,40))
        canvas.save(path)
        print('Identical terrain' if same else 'Terrain changed')
