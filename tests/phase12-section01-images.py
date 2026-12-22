from pathlib import Path
from PIL import Image
import json, re
ROOT=Path(__file__).resolve().parents[1]
records=json.loads((ROOT/'server/private/records-data.json').read_text(encoding='utf-8'))['records']
active={r['id']:r['userProvidedImage'] for r in records if r.get('userProvidedImage')}
expected={'javascript-language':(4504,2524),'operating-system':(736,736),'central-processing-unit':(736,736)}
assert set(active)==set(expected), active.keys()
for rid,(w,h) in expected.items():
    item=active[rid]
    original=ROOT/item['assetPath']
    card=ROOT/item['cardAssetPath']
    with Image.open(original) as im:
        assert im.size==(w,h),(rid,im.size)
        im.verify()
    with Image.open(card) as im:
        cw,ch=im.size
        assert cw==item['cardWidth'] and ch==item['cardHeight']
        assert cw<=w and ch<=h, f'{rid} card must not be upscaled'
        assert im.format=='WEBP'
    assert item['displayWidth']==w and item['displayHeight']==h
    assert item['rightsStatus']=='owner-supplied-rights-unverified'
    print(f'{rid}: original {w}x{h}; card {cw}x{ch}; {original.stat().st_size} bytes original')
print('PASS: image binaries, actual pixel dimensions, WebP derivatives and no-upscale rule validated.')
