#!/usr/bin/env python3
"""One-shot, fail-closed addition of the Phase 03 classical-mechanics batch."""
from __future__ import annotations
import hashlib, json, pathlib, re, unicodedata
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT / 'server/private/records-data.json'
ROWS_FILE = ROOT / 'data/batches/phase-03-classical-mechanics-20261217.jsonl'
BACKUP_DIR = ROOT / 'server/private/backups'
SNAPSHOT_DIR = ROOT / 'server/private/snapshots'
DATE = '2026-12-17'
BASELINE_RECORDS = 353
BASELINE_DEFINITIONS = 340
OPEN = 'https://openstax.org/books/university-physics-volume-1/pages/'
MIT = 'https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/'

# Each pair is a specific OpenStax chapter/page and a second academic or official reference.
SOURCES = {
 'kinematics': [('OpenStax','3-2-instantaneous-velocity-and-speed','3.2 Instantaneous Velocity and Speed — University Physics Volume 1'),('OpenStax','3-3-acceleration','3.3 Average and Instantaneous Acceleration — University Physics Volume 1')],
 'dynamics': [('OpenStax','5-1-forces','5.1 Forces — University Physics Volume 1'),('OpenStax','5-3-newtons-second-law','5.3 Newton’s Second Law — University Physics Volume 1')],
 'inertial': [('OpenStax','5-2-newtons-first-law','5.2 Newton’s First Law — University Physics Volume 1'),('MIT','week-2-newtons-laws/4-1-newtons-first-and-second-laws/','Newton’s First and Second Laws — MIT OpenCourseWare')],
 'projectile': [('OpenStax','4-3-projectile-motion','4.3 Projectile Motion — University Physics Volume 1'),('OpenStax','4-2-coordinate-systems-and-components','4.2 Coordinate Systems and Components — University Physics Volume 1')],
 'freefall': [('OpenStax','3-5-free-fall','3.5 Free Fall — University Physics Volume 1'),('OpenStax','3-4-motion-with-constant-acceleration','3.4 Motion with Constant Acceleration — University Physics Volume 1')],
 'inertia': [('OpenStax','5-2-newtons-first-law','5.2 Newton’s First Law — University Physics Volume 1'),('OpenStax','5-4-mass-and-weight','5.4 Mass and Weight — University Physics Volume 1')],
 'newton1': [('OpenStax','5-2-newtons-first-law','5.2 Newton’s First Law — University Physics Volume 1'),('MIT','week-2-newtons-laws/4-1-newtons-first-and-second-laws/','Newton’s First and Second Laws — MIT OpenCourseWare')],
 'newton2': [('OpenStax','5-3-newtons-second-law','5.3 Newton’s Second Law — University Physics Volume 1'),('MIT','week-2-newtons-laws/4-1-newtons-first-and-second-laws/','Newton’s First and Second Laws — MIT OpenCourseWare')],
 'newton3': [('OpenStax','5-5-newtons-third-law','5.5 Newton’s Third Law — University Physics Volume 1'),('NASA','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/','Newton’s Laws of Motion — NASA Glenn Research Center')],
 'weight': [('OpenStax','5-4-mass-and-weight','5.4 Mass and Weight — University Physics Volume 1'),('OpenStax','5-2-newtons-first-law','5.2 Newton’s First Law — University Physics Volume 1')],
 'normal': [('OpenStax','6-1-solving-problems-with-newtons-laws','6.1 Solving Problems with Newton’s Laws — University Physics Volume 1'),('MIT','week-2-newtons-laws/6-1-contact-forces/','Contact Forces — MIT OpenCourseWare')],
 'tension': [('OpenStax','6-1-solving-problems-with-newtons-laws','6.1 Solving Problems with Newton’s Laws — University Physics Volume 1'),('MIT','week-2-newtons-laws/7-1-pushing-pulling-and-tension/','Pushing, Pulling and Tension — MIT OpenCourseWare')],
 'friction': [('OpenStax','6-2-friction','6.2 Friction — University Physics Volume 1'),('MIT','week-2-newtons-laws/dd-1-1-friction-at-the-nanoscale/','DD.1.1 Friction at the Nanoscale — MIT OpenCourseWare')],
 'drag': [('OpenStax','6-4-drag-force-and-terminal-speed','6.4 Drag Force and Terminal Speed — University Physics Volume 1'),('MIT','week-4-drag-forces-constraints-and-continuous-systems/14-1-intro-to-resistive-forces/','Introduction to Resistive Forces — MIT OpenCourseWare')],
 'circular': [('OpenStax','6-3-centripetal-force','6.3 Centripetal Force — University Physics Volume 1'),('MIT','week-3-circular-motion/9-1-uniform-circular-motion/','Uniform Circular Motion — MIT OpenCourseWare')],
 'kinetic': [('OpenStax','7-2-kinetic-energy','7.2 Kinetic Energy — University Physics Volume 1'),('OpenStax','7-3-work-energy-theorem','7.3 Work–Energy Theorem — University Physics Volume 1')],
 'potential': [('OpenStax','8-1-potential-energy-of-a-system','8.1 Potential Energy of a System — University Physics Volume 1'),('OpenStax','8-3-conservation-of-energy','8.3 Conservation of Energy — University Physics Volume 1')],
 'conservative': [('OpenStax','8-2-conservative-and-non-conservative-forces','8.2 Conservative and Non-Conservative Forces — University Physics Volume 1'),('MIT','week-7-kinetic-energy-and-work/22-1-path-independence-gravity/','Path Independence and Gravity — MIT OpenCourseWare')],
 'work-energy': [('OpenStax','7-3-work-energy-theorem','7.3 Work–Energy Theorem — University Physics Volume 1'),('OpenStax','7-2-kinetic-energy','7.2 Kinetic Energy — University Physics Volume 1')],
 'mechanical-energy': [('OpenStax','8-3-conservation-of-energy','8.3 Conservation of Energy — University Physics Volume 1'),('MIT','week-8-potential-energy-and-energy-conservation/24-1-mechanical-energy-and-energy-conservation/','Mechanical Energy and Energy Conservation — MIT OpenCourseWare')],
 'impulse': [('OpenStax','9-2-impulse-and-collisions','9.2 Impulse and Collisions — University Physics Volume 1'),('MIT','week-5-momentum-and-impulse/15-1-momentum-and-impulse/','Momentum and Impulse — MIT OpenCourseWare')],
 'momentum-conservation': [('OpenStax','9-3-conservation-of-linear-momentum','9.3 Conservation of Linear Momentum — University Physics Volume 1'),('MIT','week-5-momentum-and-impulse/16-1-conservation-of-momentum/','Conservation of Momentum — MIT OpenCourseWare')],
 'collision-elastic': [('OpenStax','9-4-types-of-collisions','9.4 Types of Collisions — University Physics Volume 1'),('MIT','week-9-collision-theory/27-1-worked-example-elastic-1d-collision/','Worked Example: Elastic 1D Collision — MIT OpenCourseWare')],
 'collision': [('OpenStax','9-4-types-of-collisions','9.4 Types of Collisions — University Physics Volume 1'),('MIT','week-9-collision-theory/26-1-momentum-in-collisions/','Momentum in Collisions — MIT OpenCourseWare')],
 'center-mass': [('OpenStax','9-6-center-of-mass','9.6 Center of Mass — University Physics Volume 1'),('MIT','week-5-momentum-and-impulse/17-1-definition-of-the-center-of-mass/','Definition of the Center of Mass — MIT OpenCourseWare')],
 'rotation': [('OpenStax','10-1-rotational-variables','10.1 Rotational Variables — University Physics Volume 1'),('OpenStax','10-2-rotation-with-constant-angular-acceleration','10.2 Rotation with Constant Angular Acceleration — University Physics Volume 1')],
 'torque': [('OpenStax','10-6-torque','10.6 Torque — University Physics Volume 1'),('MIT','week-10-rotational-motion/30-1-introduction-to-torque-and-rotational-dynamics/','Introduction to Torque and Rotational Dynamics — MIT OpenCourseWare')],
 'moment-inertia': [('OpenStax','10-5-calculating-moments-of-inertia','10.5 Calculating Moments of Inertia — University Physics Volume 1'),('MIT','week-10-rotational-motion/29-1-kinetic-energy-of-rotation/','Kinetic Energy of Rotation — MIT OpenCourseWare')],
 'angular-momentum': [('MIT','week-11-angular-momentum/32-1-angular-momentum-for-a-point-particle/','32.1 Angular Momentum for a Point Particle — MIT OpenCourseWare'),('OpenStax','11-3-conservation-of-angular-momentum','11.3 Conservation of Angular Momentum — University Physics Volume 1')],
 'gravity': [('OpenStax','13-1-newtons-law-of-universal-gravitation','13.1 Newton’s Law of Universal Gravitation — University Physics Volume 1'),('NASA','https://science.nasa.gov/learn/basics-of-space-flight/chapter3-2/','Gravity and Mechanics — NASA Science')],
 'orbit': [('OpenStax','13-4-satellite-orbits-and-energy','13.4 Satellite Orbits and Energy — University Physics Volume 1'),('NASA','https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-an-orbit/','What Is an Orbit? — NASA')],
}

AR_REVIEW = 'مسودة تعليمية مستقلة مدعومة بمراجع أكاديمية أو رسمية؛ تتطلب مراجعة علمية وتحريرية نهائية قبل اعتمادها أو نشرها.'
EN_REVIEW = 'Independently authored educational draft supported by academic or official references; final scientific and editorial review is required before approval or publication.'
OPENSTAX_AR = 'يُستشهد بالمصدر للتحقق العلمي فقط. نص Functivo مؤلف بصورة مستقلة، ولا تُنسخ نصوص المصدر أو أشكاله أو تمارينه أو صوره. محتوى OpenStax مرخص CC BY-NC-SA 4.0، ولا تتضمن الدفعة إعادة استخدام نصية أو بصرية.'
OPENSTAX_EN = 'Cited for factual verification only. Functivo text is independently authored; no source prose, figures, exercises or images are reproduced. OpenStax material is CC BY-NC-SA 4.0; this batch includes no textual or visual reuse.'


def norm(value: str) -> str:
    value = ''.join(c for c in unicodedata.normalize('NFKD', str(value).lower()) if not unicodedata.category(c).startswith('M'))
    value = value.translate(str.maketrans({'أ':'ا','إ':'ا','آ':'ا','ى':'ي','ة':'ه'}))
    return re.sub(r'[^\w]', '', value, flags=re.UNICODE)


def sha(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b''):
            h.update(chunk)
    return h.hexdigest()


def ref(record: dict, index: int, publisher: str, locator: str, title: str) -> dict:
    if publisher == 'OpenStax':
        url = OPEN + locator
        reuse_ar, reuse_en = OPENSTAX_AR, OPENSTAX_EN
        license_note = 'CC BY-NC-SA 4.0; citation only; no content reused'
        status = 'academic-reference-citation-only'
    elif publisher == 'MIT':
        url = MIT + locator
        reuse_ar = 'مرجع تعليمي أكاديمي للاستشهاد والتحقق فقط؛ جميع شروح وأمثلة Functivo مؤلفة بصورة مستقلة، ولا يعاد نشر نص المحاضرة أو شرائحها أو تمارينها أو وسائطها.'
        reuse_en = 'Academic teaching reference cited for verification only; Functivo explanations and examples are independently written, with no lecture text, slides, exercises or media republished.'
        license_note = 'Citation only; no content reused'
        status = 'academic-reference-citation-only'
    else:
        url = locator
        reuse_ar = 'مرجع رسمي من NASA للاستشهاد والتحقق فقط؛ لا يعاد إنتاج نصوص NASA أو وسائطها أو صورها في هذا السجل.'
        reuse_en = 'Official NASA reference cited for verification only; no NASA text, media or images are reproduced in this record.'
        license_note = 'Official reference; citation only; no content reused'
        status = 'official-reference-citation-only'
    if record['id'] in {'projectile-motion','free-fall-motion'}:
        used_ar = 'التحقق من وصف الحركة تحت تأثير الجاذبية وشروط إهمال مقاومة الهواء.'
        used_en = 'Verification of motion under gravity and conditions for neglecting air resistance.'
    elif record['id'] in {'torque','moment-of-inertia','angular-momentum','conservation-of-angular-momentum'}:
        used_ar = 'التحقق من الكميات الدورانية وتعريفاتها وعلاقاتها بمحور الدوران.'
        used_en = 'Verification of rotational quantities, their definitions and relations to the rotation axis.'
    elif record['id'] in {'universal-gravitation','gravitational-field','orbital-motion','orbital-speed','escape-speed'}:
        used_ar = 'التحقق من نموذج الجاذبية النيوتونية والمجال الثقالي والحركة المدارية.'
        used_en = 'Verification of Newtonian gravity, gravitational fields and orbital motion.'
    else:
        used_ar = 'التحقق من التعريف والعلاقات الفيزيائية وشروط الاستخدام لهذا المصطلح.'
        used_en = 'Verification of the definition, physical relations and conditions of use for this term.'
    return {'id':f"{record['id']}-source-{index+1}",'title':title,'publisher':{'OpenStax':'OpenStax','MIT':'MIT OpenCourseWare','NASA':'NASA'}[publisher], 'url':url,'usedFor':used_ar,'usedForEn':used_en,'verifiedAt':DATE,'status':status,'reuseNote':reuse_en,'reuseNoteAr':reuse_ar,'license':license_note}


def build(row: dict) -> dict:
    pair = SOURCES[row['src']]
    sources = [ref(row, i, *pair[i]) for i in range(2)]
    source_ids = [s['id'] for s in sources]
    title_ar, title_en = row['ar'], row['en']
    summary_ar = row['desc'][:180].rsplit(' ', 1)[0].rstrip()
    summary_en = row['descEn'][:180].rsplit(' ', 1)[0].rstrip()
    sec1_ar = row['desc'] + ' ويُفسر المصطلح بعد تحديد النظام والإطار المرجعي والكمية المقاسة، ثم ربطه بالعلاقات المناسبة دون تجاوز افتراضات النموذج.'
    sec1_en = row['descEn'] + ' Interpret the term after identifying the system, reference frame and measured quantity, then connect it to the appropriate relations without extending beyond the model assumptions.'
    sec2_ar = row['formula'] + ' توحّد الوحدات قبل التعويض، وتحدد المحاور والاتجاهات والافتراضات. وعند تغير نوع الحركة أو شروط النظام، يجب إعادة اختيار العلاقة المناسبة بدل تطبيق الصيغة خارج مجالها.'
    sec2_en = row['formula'] + ' Make units consistent before substitution and specify axes, directions and assumptions. When the motion type or system conditions change, choose an appropriate relation instead of applying the expression outside its domain.'
    sec3_ar = row['example'] + ' يوضح المثال طريقة الحساب مع حفظ الوحدات والاتجاهات، ولا يمثل قيمة عامة لكل الحالات؛ إذ تتغير النتيجة بتغير المعطيات أو الافتراضات.'
    sec3_en = row['exampleEn'] + ' This example shows the calculation with units and directions kept consistent; it is not a universal value, because results change with the inputs and assumptions.'
    sec4_ar = row['limit'] + ' قبل اعتماد النتيجة، تحقّق من حدود النظام والمؤثرات المهملة ومن كون العلاقة دقيقة أو تقريبية، واذكر الافتراض الذي قد يغير الاستنتاج.'
    sec4_en = row['limitEn'] + ' Before accepting a result, check system boundaries, neglected effects, whether the relation is exact or approximate, and any assumption that could change the conclusion.'
    fields = [
      {'label':'المعنى الفيزيائي','labelEn':'Physical meaning','value':summary_ar,'valueEn':summary_en},
      {'label':'العلاقة الأساسية','labelEn':'Core relation','value':row['formula'],'valueEn':row['formula']},
      {'label':'الوحدة أو الوحدات','labelEn':'Unit or units','value':row['unit'],'valueEn':row['unit']},
      {'label':'شرط الاستخدام','labelEn':'Condition of use','value':row['limit'][:220],'valueEn':row['limitEn'][:220]},
    ]
    return {
      'id':row['id'],'type':'definition','category':'science','title':title_ar,'titleEn':title_en,
      'summary':summary_ar,'summaryEn':summary_en,'description':row['desc'],'descriptionEn':row['descEn'],
      'icon':row['id'][:2].upper(),'visual':'definition-concept','imageStatus':'conceptual-no-photograph',
      'imageAlt':f'تمثيل مفاهيمي نصي لمصطلح {title_ar}، وليس صورة فوتوغرافية أو نتيجة قياس حقيقية.',
      'imageAltEn':f'Text-based conceptual representation of {title_en}; not a photograph or real measurement result.',
      'imageNote':'هذا مفهوم فيزيائي مجرد؛ لا يحتاج إلى صورة منتج أو صورة فوتوغرافية. تعرض الصفحة بطاقة مفاهيمية بدل صورة غير مرتبطة أو صورة مولدة توحي بأنها دليل تجريبي.',
      'imageNoteEn':'This is an abstract physics concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or a generated image presented as experimental evidence.',
      'fields':fields,
      'sections':[
        {'title':'المفهوم والسياق','titleEn':'Concept and context','body':sec1_ar,'bodyEn':sec1_en,'sourceIds':source_ids},
        {'title':'العلاقات الرياضية والوحدات','titleEn':'Equations and units','body':sec2_ar,'bodyEn':sec2_en,'sourceIds':source_ids},
        {'title':'مثال تطبيقي محلول','titleEn':'Worked application example','body':sec3_ar,'bodyEn':sec3_en,'sourceIds':source_ids,'exampleKind':'worked-or-contextual-example'},
        {'title':'الحدود والتمييزات','titleEn':'Limitations and distinctions','body':sec4_ar,'bodyEn':sec4_en,'sourceIds':source_ids},
      ],
      'tags':[title_ar,'ميكانيكا','فيزياء','حركة','ميكانيكا كلاسيكية'],
      'tagsEn':[title_en,'mechanics','physics','motion','classical mechanics'],
      'sources':sources,'relatedIds':row['related'],'primaryUrl':sources[0]['url'],
      'aliases':[title_ar],'aliasesEn':[title_en],
      'lastVerified':DATE,'lastReviewedAt':None,'contentStatus':'In Review',
      'verificationStatus':'supported-by-official-or-academic-sources',
      'reviewNote':AR_REVIEW,'reviewNoteEn':EN_REVIEW,
      'referencePolicy':'Original explanatory text; references are cited for verification only. No source prose, figures, exercises or images are republished.',
      'referencePolicyAr':'الشرح مؤلف بصورة مستقلة؛ والمراجع للاستشهاد والتحقق فقط. لا يعاد نشر نص أو شكل أو تمرين أو صورة من المصدر.'
    }


def main() -> None:
    if not DATA.exists() or not ROWS_FILE.exists():
        raise SystemExit('Required project source or batch data is missing')
    data = json.loads(DATA.read_text(encoding='utf-8'))
    records = data.get('records')
    if not isinstance(records,list) or len(records) != BASELINE_RECORDS:
        raise SystemExit(f'Expected exactly {BASELINE_RECORDS} baseline records')
    if sum(r.get('type')=='definition' for r in records) != BASELINE_DEFINITIONS:
        raise SystemExit(f'Expected exactly {BASELINE_DEFINITIONS} baseline definitions')
    rows = [json.loads(line) for line in ROWS_FILE.read_text(encoding='utf-8').splitlines() if line.strip()]
    new_ids = [r['id'] for r in rows]
    if len(new_ids) != len(set(new_ids)):
        raise SystemExit('Duplicate IDs inside batch')
    current_ids = {r.get('id') for r in records}
    existing_id_collisions = sorted(current_ids.intersection(new_ids))
    if existing_id_collisions:
        raise SystemExit(f'Refusing to overwrite IDs: {existing_id_collisions}')
    # Check normalized titles and aliases against the existing corpus before mutation.
    used_names = {}
    for record in records:
        for value in [record.get('title'),record.get('titleEn'),*record.get('aliases',[]),*record.get('aliasesEn',[])]:
            if value:
                used_names.setdefault(norm(value),record.get('id'))
    for row in rows:
        for value in (row['ar'],row['en']):
            key = norm(value)
            if key in used_names:
                raise SystemExit(f"Normalized name collision: {value!r} with {used_names[key]}")
            used_names[key] = row['id']
    new_records = [build(row) for row in rows]
    valid_ids = current_ids | set(new_ids)
    for record in new_records:
        if any(rid not in valid_ids for rid in record['relatedIds']):
            raise SystemExit(f"Broken relatedIds in {record['id']}")
        if len(record['sources']) < 2 or any(not s['url'].startswith('https://') for s in record['sources']):
            raise SystemExit(f"Insufficient or insecure sources in {record['id']}")
        if any(section_id not in {s['id'] for s in record['sources']} for section in record['sections'] for section_id in section['sourceIds']):
            raise SystemExit(f"Broken section source links in {record['id']}")
    backup_dir, snapshot_dir = BACKUP_DIR, SNAPSHOT_DIR
    backup_dir.mkdir(parents=True,exist_ok=True); snapshot_dir.mkdir(parents=True,exist_ok=True)
    backup = backup_dir / 'records-data-pre-phase-03-physics-classical-mechanics-20261217.json'
    snapshot = snapshot_dir / 'records-data-after-phase-03-physics-classical-mechanics-20261217.json'
    if backup.exists() or snapshot.exists():
        raise SystemExit('Backup or snapshot already exists; refusing to overwrite an earlier run')
    backup.write_bytes(DATA.read_bytes())
    records.extend(new_records)
    timestamp = datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00','Z')
    data['generatedAt'] = timestamp; data['updatedAt'] = timestamp
    DATA.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    snapshot.write_bytes(DATA.read_bytes())
    report = {'baselineRecords':len(records)-len(new_records),'newRecords':len(new_records),'newDefinitions':len(new_records),'totalRecords':len(records),'totalDefinitions':sum(r.get('type')=='definition' for r in records),'inReviewAdded':sum(r.get('contentStatus')=='In Review' for r in new_records),'publishedAdded':sum(r.get('contentStatus')=='Published' for r in new_records),'backupSha256':sha(backup),'snapshotSha256':sha(snapshot),'newIds':new_ids}
    print(json.dumps(report,ensure_ascii=False,indent=2))

if __name__ == '__main__': main()
