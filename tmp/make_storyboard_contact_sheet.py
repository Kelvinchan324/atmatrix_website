from PIL import Image, ImageDraw
from pathlib import Path

p = Path(r"C:\Users\User\Desktop\A.T Matrix Studio Limited\Production Tracking\Storyboard QA")
files = sorted(p.glob("page-*.png"))
tiles = []
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB")
    im.thumbnail((510, 660))
    tile = Image.new("RGB", (540, 710), "#d9e2ec")
    tile.paste(im, ((540-im.width)//2, 30))
    ImageDraw.Draw(tile).text((15, 8), f"Page {i+1}", fill="#0b1727")
    tiles.append(tile)
rows = (len(tiles)+1)//2
out = Image.new("RGB", (1080, 710*rows), "#6b7c8f")
for i, tile in enumerate(tiles):
    out.paste(tile, ((i%2)*540, (i//2)*710))
out.save(p / "contact-sheet.png")
