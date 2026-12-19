"""Build responsive derivatives from existing owned website photographs."""
from pathlib import Path
from PIL import Image, ImageOps
import json
root=Path(__file__).resolve().parent.parent
folder=root/'public/images'
manifest={}
for name in ['the-drain','the-outcome','phila-event','phila-team','phila-karen','phila-portrait','webinar-poster']:
    source=ImageOps.exif_transpose(Image.open(folder/f'{name}.jpg')).convert('RGB')
    versions=[]
    for width in [640,1280]:
        width=min(width,source.width)
        target=source.resize((width,round(source.height*width/source.width)),Image.Resampling.LANCZOS)
        out=folder/f'{name}-{width}.webp'
        target.save(out,'WEBP',quality=80,method=6)
        versions.append({'src':f'/images/{out.name}','width':target.width,'height':target.height,'bytes':out.stat().st_size})
    manifest[name]=versions
(root/'src/content/imageManifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
# Note: public/images/search-share.png is a curated 1200x630 asset; do not overwrite here.
print('Responsive images generated.')
