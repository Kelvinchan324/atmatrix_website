from PIL import Image, ImageDraw
from pathlib import Path
p=Path(r"C:\Users\User\Desktop\A.T Matrix Studio Limited\Production Tracking\Season 2 QA")
files=sorted(p.glob('page-*.png')); tiles=[]
for i,f in enumerate(files):
    im=Image.open(f).convert('RGB'); im.thumbnail((330,427))
    tile=Image.new('RGB',(350,465),'#d9e2ec'); tile.paste(im,((350-im.width)//2,25)); ImageDraw.Draw(tile).text((10,6),f'Page {i+1}',fill='#0b1727'); tiles.append(tile)
rows=(len(tiles)+2)//3; out=Image.new('RGB',(1050,465*rows),'#6b7c8f')
for i,t in enumerate(tiles): out.paste(t,((i%3)*350,(i//3)*465))
out.save(p/'contact-sheet.png')
