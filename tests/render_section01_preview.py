from pathlib import Path
from playwright.sync_api import sync_playwright
import base64
ROOT=Path(__file__).resolve().parents[1]
items=[
 ('JavaScript','4504 × 2524 px · 11.37 MP','صورة مطور برمجيات مقدمة من صاحب المشروع','assets/knowledge-images/user-provided/section-01-javascript-original.jpg','assets/knowledge-image-thumbs/user-provided/section-01-javascript-card.webp','photograph'),
 ('Operating System','736 × 736 px · 0.54 MP','صورة توضيحية لحاسوب محمول؛ لا تحدد إصدار نظام التشغيل','assets/knowledge-images/user-provided/section-01-operating-system-original.jpg','assets/knowledge-image-thumbs/user-provided/section-01-operating-system-card.webp','product-visual'),
 ('CPU','736 × 736 px · 0.54 MP','رسم توضيحي عام؛ لا يمثل قالب AMD Ryzen 5 9600X','assets/knowledge-images/user-provided/section-01-cpu-illustration-original.jpg','assets/knowledge-image-thumbs/user-provided/section-01-cpu-illustration-card.webp','illustration'),
]
def data_uri(rel):
 p=ROOT/rel
 mime='image/webp' if p.suffix.lower()=='.webp' else 'image/jpeg'
 return f'data:{mime};base64,'+base64.b64encode(p.read_bytes()).decode()
css=(ROOT/'src'/'styles.css').read_text(encoding='utf-8')+'\n'+(ROOT/'src'/'pages.css').read_text(encoding='utf-8')
sections=[]
for title,dims,note,original,card,kind in items:
 is_illustration=kind=='illustration'
 sections.append(f'''<section class="preview-record">
 <div class="record-photo-panel user-provided-photo-panel">
  <a class="record-photo-open"><img src="{data_uri(original)}" alt="{title}" width="{'4504' if title=='JavaScript' else '736'}" height="{'2524' if title=='JavaScript' else '736'}"></a>
  <div class="record-visual-caption"><p>{note}</p><dl class="photo-metadata"><div><dt>أبعاد الملف الأصلي</dt><dd>{dims}</dd></div></dl></div>
 </div>
 <div class="record-card-grid preview-card-grid"><article class="record-card"><div class="record-card-visual record-photo-visual user-provided-photo"><img src="{data_uri(card)}" alt="{title}" width="{'1280' if title=='JavaScript' else '640'}" height="{'717' if title=='JavaScript' else '640'}"></div><div class="record-card-copy"><h3>{title}</h3><p>{note}</p></div></article></div>
 </section>''')
html=f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>{css}
body{{margin:0;background:#0a0a0d;color:#f3effb}} .preview-shell{{width:min(1120px,calc(100% - 32px));margin:30px auto;display:grid;gap:28px}} .preview-record{{display:grid;gap:16px}} .preview-card-grid{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}} @media(max-width:700px){{.preview-card-grid{{grid-template-columns:1fr}}.preview-shell{{width:calc(100% - 20px);margin:16px auto}}}}
</style></head><body><main class="preview-shell"><h1>معاينة صور القسم الأول بعد التركيب</h1>{''.join(sections)}</main></body></html>'''
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for name,viewport in [('desktop',{'width':1440,'height':1200}),('mobile',{'width':390,'height':844})]:
  page=b.new_page(viewport=viewport,device_scale_factor=1)
  page.set_content(html,wait_until='load')
  page.wait_for_function("() => Array.from(document.images).every(i => i.complete && i.naturalWidth > 0)")
  metrics=page.evaluate("() => ({scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,images:Array.from(document.images).map(i=>({alt:i.alt,w:i.naturalWidth,h:i.naturalHeight}))})")
  assert metrics['scrollWidth']<=metrics['clientWidth'],metrics
  out=ROOT/'docs'/'phase12'/f'section01-layout-{name}.png'
  out.parent.mkdir(parents=True,exist_ok=True)
  page.screenshot(path=str(out),full_page=True)
  print(name,metrics)
 b.close()
