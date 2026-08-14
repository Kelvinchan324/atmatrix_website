from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.style import WD_STYLE_TYPE

ROOT = Path(r"C:\Users\User\Desktop\A.T Matrix Studio Limited")
OUT = ROOT / "Final Exports"
EDIT = ROOT / "Editable Sources"
QA = ROOT / "Production Tracking" / "Storyboard QA"
for p in (OUT, EDIT, QA): p.mkdir(parents=True, exist_ok=True)
DOCX = EDIT / "Little AT Matrix - AI Video Storyboard Production Bible.docx"

NAVY = "0B1727"; CYAN = "35D0DF"; RED = "F31721"; WHITE = "FFFFFF"
PALE = "EAFBFD"; MID = "DDE7F0"; INK = "15263B"; GREY = "5C6E82"

def shade(cell, color):
    tcPr = cell._tc.get_or_add_tcPr(); shd = tcPr.find(qn('w:shd'))
    if shd is None: shd = OxmlElement('w:shd'); tcPr.append(shd)
    shd.set(qn('w:fill'), color)

def margins(cell, top=100, start=120, bottom=100, end=120):
    tc = cell._tc; tcPr = tc.get_or_add_tcPr(); tcMar = tcPr.first_child_found_in('w:tcMar')
    if tcMar is None: tcMar = OxmlElement('w:tcMar'); tcPr.append(tcMar)
    for k,v in [('top',top),('start',start),('bottom',bottom),('end',end)]:
        node = tcMar.find(qn('w:'+k))
        if node is None: node=OxmlElement('w:'+k); tcMar.append(node)
        node.set(qn('w:w'), str(v)); node.set(qn('w:type'),'dxa')

def set_repeat_header(row):
    trPr = row._tr.get_or_add_trPr(); el = OxmlElement('w:tblHeader'); el.set(qn('w:val'),'true'); trPr.append(el)

def set_cell_text(cell, text, bold=False, color=INK, size=8.5):
    cell.text = ''
    p = cell.paragraphs[0]; p.paragraph_format.space_after = Pt(0)
    r = p.add_run(text); r.bold=bold; r.font.size=Pt(size); r.font.color.rgb=RGBColor.from_string(color)
    r.font.name='Aptos'; r._element.rPr.rFonts.set(qn('w:eastAsia'),'Microsoft JhengHei')
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER; margins(cell)

def add_bullets(doc, items):
    for item in items:
        p=doc.add_paragraph(style='List Bullet'); p.add_run(item)

def add_meta(doc, rows):
    t=doc.add_table(rows=0, cols=2); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False
    for label, value in rows:
        c=t.add_row().cells; c[0].width=Inches(1.35); c[1].width=Inches(5.15)
        set_cell_text(c[0],label,True,NAVY,9); shade(c[0],PALE)
        set_cell_text(c[1],value,False,INK,9)
    doc.add_paragraph().paragraph_format.space_after=Pt(1)

def add_storyboard(doc, title, subtitle, duration, objective, hook, scenes, cta):
    doc.add_heading(title, level=1)
    p=doc.add_paragraph(subtitle); p.style='Subtitle'
    add_meta(doc,[('Duration / 片長',duration),('Objective / 目標',objective),('Hook / 開場',hook),('Formats / 畫面','16:9 master; protect centre for 9:16 and 1:1 crops')])
    headers=['# / Time','Visual + Character Action','Narration EN / 旁白中文','Camera / Transition','Video Prompt + Audio']
    t=doc.add_table(rows=1,cols=5); t.alignment=WD_TABLE_ALIGNMENT.CENTER; t.autofit=False
    widths=[.55,1.42,2.28,1.05,1.2]
    for i,h in enumerate(headers):
        t.columns[i].width=Inches(widths[i]); set_cell_text(t.rows[0].cells[i],h,True,WHITE,7.7); shade(t.rows[0].cells[i],NAVY)
    set_repeat_header(t.rows[0])
    for scene in scenes:
        cells=t.add_row().cells
        for i,val in enumerate(scene): set_cell_text(cells[i],val,False,INK,7.6)
        if int(scene[0].split('.')[0])%2==0:
            for c in cells: shade(c,'F6F9FC')
    doc.add_paragraph()
    p=doc.add_paragraph(); r=p.add_run('CTA / 行動呼籲  '); r.bold=True; r.font.color.rgb=RGBColor.from_string(RED); p.add_run(cta)
    p=doc.add_paragraph(); r=p.add_run('Continuity lock / 角色一致性：'); r.bold=True
    p.add_run(' Keep 小AT Matrix logo-head geometry, red lower-left face accent, cyan chest light, white/navy body, antenna and eye proportions unchanged in every shot. No costume change unless specified.')
    doc.add_page_break()

doc=Document(); sec=doc.sections[0]
sec.page_width=Inches(8.5); sec.page_height=Inches(11); sec.top_margin=Inches(.72); sec.bottom_margin=Inches(.65); sec.left_margin=Inches(.68); sec.right_margin=Inches(.68)

styles=doc.styles
normal=styles['Normal']; normal.font.name='Aptos'; normal.font.size=Pt(9.5); normal.font.color.rgb=RGBColor.from_string(INK)
normal._element.rPr.rFonts.set(qn('w:eastAsia'),'Microsoft JhengHei'); normal.paragraph_format.space_after=Pt(5); normal.paragraph_format.line_spacing=1.12
for name,size,color,before,after in [('Title',28,NAVY,0,8),('Subtitle',11,GREY,0,10),('Heading 1',18,NAVY,14,7),('Heading 2',13,CYAN,10,5),('Heading 3',11,INK,8,4)]:
    st=styles[name]; st.font.name='Aptos Display' if name in ('Title','Heading 1') else 'Aptos'; st.font.size=Pt(size); st.font.color.rgb=RGBColor.from_string(color)
    st._element.rPr.rFonts.set(qn('w:eastAsia'),'Microsoft JhengHei'); st.paragraph_format.space_before=Pt(before); st.paragraph_format.space_after=Pt(after); st.paragraph_format.keep_with_next=True

hdr=sec.header.paragraphs[0]; hdr.text='A.T.MATRIX  |  LITTLE AT MATRIX VIDEO STUDIO'; hdr.alignment=WD_ALIGN_PARAGRAPH.RIGHT
for r in hdr.runs: r.font.size=Pt(7.5); r.font.bold=True; r.font.color.rgb=RGBColor.from_string(CYAN)
ftr=sec.footer.paragraphs[0]; ftr.text='AI video pre-production reference • Internal production use'; ftr.alignment=WD_ALIGN_PARAGRAPH.CENTER
for r in ftr.runs: r.font.size=Pt(7); r.font.color.rgb=RGBColor.from_string(GREY)

# Cover
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before=Pt(42)
hero=ROOT/'References'/'Mascot Source'/'atmatrix-assistant-character.png'
if hero.exists(): p.add_run().add_picture(str(hero),width=Inches(2.45))
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.style='Title'; p.add_run('小AT Matrix')
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; r=p.add_run('AI VIDEO STORYBOARD PRODUCTION BIBLE'); r.bold=True; r.font.size=Pt(16); r.font.color.rgb=RGBColor.from_string(CYAN)
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.add_run('Company • Courses • Services • R&D • Team • STEM & Engineering Stories').italic=True
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before=Pt(18); p.add_run('Character name: 小AT Matrix  |  English: Little AT Matrix\nVersion 1.0 • A.T Matrix Studio Limited').font.size=Pt(9)
doc.add_page_break()

doc.add_heading('Production intent / 製作目的',level=1)
doc.add_paragraph('呢份文件將小AT Matrix 定義為 A.T.Matrix 嘅 AI 機械人導遊、STEM 學習夥伴同工程小助手，並提供可直接轉用於主流 text-to-video 或 image-to-video workflow 嘅分鏡、旁白與 prompts。')
add_bullets(doc,['Master duration: 45–60 seconds per core video; 20–35 seconds per fun short.','Primary language delivery: Traditional Chinese; English narration supplied for alternate versions.','Create 16:9 first, while protecting central action for 9:16 Reels/Shorts and 1:1 social crops.','Use existing website content as the factual source; avoid claims not present on the website.'])
doc.add_heading('Character Bible: 小AT Matrix',level=1)
add_meta(doc,[('Role','Friendly AI guide, STEM learning companion and engineering helper'),('Personality','Curious, warm, clever, energetic, never arrogant'),('Voice','Youthful neutral voice; clear Cantonese delivery; optional warm international English'),('Signature','Logo-shaped white head, navy face, cyan eyes, red lower-left face accent, antenna and cyan chest light'),('Movement','Small confident steps, readable hand gestures, gentle head tilts; avoid hyperactive motion')])
doc.add_heading('Identity invariants / 不可改變元素',level=2)
add_bullets(doc,['Never move or recolour the red lower-left face segment.','Keep two circular eyes, face proportions, antenna and rounded white head shell consistent.','Keep body compact and child-friendly; no realistic human skin, hair or clothing.','No extra fingers, duplicated limbs, floating parts, logo text on the body or green contamination.'])
doc.add_heading('Master negative prompt',level=2)
doc.add_paragraph('character redesign, different face geometry, missing red accent, extra antenna, extra limbs or fingers, asymmetrical eyes, costume drift, wrong logo, deformed hands, detached joints, flicker, texture crawl, inconsistent scale, unreadable text, watermark, cropped antenna, cropped feet, green spill')
doc.add_page_break()

courses=[
('1. 0:00–0:05','小AT Matrix jumps from the logo into a bright workshop and waves.','EN: Ready to turn ideas into real inventions?\n中：準備好將創意變成真正嘅發明未？','Logo morph; quick dolly-in','Soft servo pop; upbeat electronic sting.'),
('2. 0:05–0:13','Four glowing pathways appear: car competition, AI, 3D printing, robotics & space.','EN: At A.T.Matrix, four learning pathways connect coding, design and engineering.\n中：A.T.Matrix 四大學習路徑，將編程、設計同工程連繫起來。','Orbit around four portals','Generate four clean icon worlds; no tiny text.'),
('3. 0:13–0:23','小AT Matrix assembles a competition car and activates computer vision.','EN: Build, test and improve—from mechanical design to intelligent navigation.\n中：由機械設計到智能導航，親手製作、測試，再不斷改良。','Macro cuts; match-action','Clicks, motor whirr, UI beeps.'),
('4. 0:23–0:34','Character codes AI, then sketches and prints a 3D component.','EN: Explore AI, Python, electronics, CAD and additive manufacturing.\n中：探索人工智能、Python、電子、CAD 同 3D 打印。','Screen-to-object transition','Code particles become printed layer lines.'),
('5. 0:34–0:46','A small satellite and robotic dog activate around the character.','EN: Every project builds practical skills, confidence and creative problem-solving.\n中：每個項目都培養實用技能、自信同創意解難能力。','Wide reveal; gentle crane up','Warm musical lift; clean safe lab.'),
('6. 0:46–0:55','小AT Matrix points to course pathway cards and website CTA.','EN: Choose your pathway and start building with A.T.Matrix.\n中：揀選你嘅學習路徑，同 A.T.Matrix 一齊動手創造。','Push toward CTA; logo close','End sting; hold CTA 2 seconds.')]

services=[
('1. 0:00–0:05','小AT Matrix opens a toolbox; four service worlds unfold.','EN: Need technology that people can see, touch and experience?\n中：想將科技變成大家睇得到、摸得到嘅體驗？','Toolbox wipe','Mechanical unfold + bright sting.'),
('2. 0:05–0:14','Unitree GO2 robotic dog walks beside the character at an event.','EN: Bring robotic dog demonstrations to events and learning experiences.\n中：將機械狗示範帶到活動同學習體驗。','Low tracking shot','Footstep servos; audience ambience.'),
('3. 0:14–0:24','Character hosts a STEAM camp with safe hands-on stations.','EN: Create engaging STEAM camps, workshops and interactive activities.\n中：策劃有趣嘅 STEAM 營、工作坊同互動活動。','Whip-pan between stations','Lively but not chaotic.'),
('4. 0:24–0:34','A digital model becomes a finished 3D printed part.','EN: Turn digital designs into physical prototypes with 3D printing.\n中：利用 3D 打印，將數碼設計變成實體原型。','CAD-to-print match cut','Printer movement and layer sound.'),
('5. 0:34–0:46','小AT Matrix and engineers assemble a custom robot prototype.','EN: Develop custom robotic and automation solutions from concept to integration.\n中：由概念到整合，開發度身訂造嘅機械人同自動化方案。','Exploded-view assembly','Precision clicks; cyan energy links.'),
('6. 0:46–0:55','Four services lock into the A.T.Matrix logo.','EN: Tell us what you want to build.\n中：話俾我哋知，你想一齊製作啲乜。','Pull back to logo','CTA: Contact A.T.Matrix.')]

rnd=[
('1. 0:00–0:06','Dark lab lights up as 小AT Matrix activates a cyan control console.','EN: What if one human could work naturally through many robot bodies?\n中：如果一個人可以自然咁控制唔同機械人，會點？','Cinematic dolly-in','Low pulse; system boot.'),
('2. 0:06–0:18','ARGUS cockpit: VR view, bimanual leader arms and foot controls.','EN: ARGUS combines immersive vision, two-arm control and coordinated movement.\n中：ARGUS 結合沉浸式視覺、雙臂控制同協調移動。','POV to wide cockpit reveal','HUD kept abstract; no fake metrics.'),
('3. 0:18–0:30','Aerial-ground bimanual robot moves, lifts and tracks objects.','EN: Our flagship robot explores mobility, manipulation and perception in one platform.\n中：旗艦機械人喺同一平台探索移動、操作同感知。','Dynamic side tracking','Mechanical SFX; safe clear motion.'),
('4. 0:30–0:40','Robotic dog interacts gently, then companion intelligence transfers to another form silhouette.','EN: Companion AI studies emotional interaction, owner following and safe social behaviour.\n中：陪伴 AI 研究情感互動、主人跟隨同安全社交行為。','Warm close-up; soft dissolve','Gentler music, soft notification.'),
('5. 0:40–0:50','Reusable modules connect across the three projects around 小AT Matrix.','EN: Shared tools and knowledge help each project strengthen the others.\n中：共用工具同知識，令每個研發項目互相提升。','Orbiting modular diagram','Cyan connection trails.'),
('6. 0:50–0:60','Character stands with ARGUS, flagship robot and companion testbed.','EN: Explore, pilot or co-develop physical AI with A.T.Matrix.\n中：同 A.T.Matrix 一齊探索、試驗同共同開發實體人工智能。','Hero wide; slow push','Hold collaboration CTA.')]

team=[
('1. 0:00–0:05','小AT Matrix rolls out a glowing team blueprint.','EN: Great technology begins with different minds working together.\n中：出色嘅科技，由唔同專長一齊合作開始。','Blueprint unfolds','Warm upbeat rhythm.'),
('2. 0:05–0:15','CHUM appears in a design-and-education vignette with visual communication tools.','EN: CHUM connects education, design and business development.\n中：CHUM 將教育、設計同業務發展連繫起來。','Character presents portrait card','Use approved team photo if available.'),
('3. 0:15–0:25','Kelvin appears with robotics, physics and mechatronics visuals.','EN: Kelvin brings physics research, robotics leadership and engineering experience.\n中：Kelvin 帶來物理研究、機械人領導同工程經驗。','Lab parallax','No unsupported job-title claims.'),
('4. 0:25–0:35','Damon appears coaching students with code and data visualisation.','EN: Damon combines STEM education, competition coaching and data science.\n中：Damon 結合 STEM 教育、比賽指導同數據科學。','Classroom tracking','Positive student energy.'),
('5. 0:35–0:45','Lucy appears with product sketches, 3D animation and robot concepts.','EN: Lucy turns innovation, design and 3D ideas into approachable experiences.\n中：Lucy 將創新、設計同 3D 概念變成容易接觸嘅體驗。','Sketch-to-render wipe','Design-pencil and render SFX.'),
('6. 0:45–0:55','All four members join 小AT Matrix around a working prototype.','EN: Together, we make advanced technology practical, creative and human-centred.\n中：我哋一齊令先進科技變得實用、有創意，同以人為本。','Group hero frame','End on Meet Our Team CTA.')]

company=[
('1. 0:00–0:05','A spark travels through the A.T.Matrix logo; 小AT Matrix wakes up.','EN: Welcome to A.T.Matrix.\n中：歡迎嚟到 A.T.Matrix。','Logo macro to character reveal','Signature boot-up chime.'),
('2. 0:05–0:15','Character walks through a connected education, engineering and robotics studio.','EN: We connect hands-on STEAM education with engineering services and physical AI research.\n中：我哋將動手 STEAM 教育、工程服務同實體 AI 研發連繫起來。','One-shot walkthrough','Three zones, one continuous world.'),
('3. 0:15–0:28','Students prototype; printers run; robot arms move safely.','EN: Ideas become skills, prototypes and working systems.\n中：將創意變成技能、原型同真正運作嘅系統。','Rhythmic montage','Realistic safe engineering action.'),
('4. 0:28–0:40','Partner and community moments represented with approved website imagery.','EN: We work with students, schools, organisations and technology partners.\n中：我哋同學生、學校、機構同科技夥伴一齊合作。','Photo parallax','Use approved images only.'),
('5. 0:40–0:50','小AT Matrix connects course, service and R&D portals.','EN: Learn it. Build it. Test it. Improve it.\n中：學習、製作、測試，再不斷改良。','Four-beat portal sequence','Percussive build.'),
('6. 0:50–0:60','Logo and website appear behind waving character.','EN: Discover what you can build with A.T.Matrix.\n中：探索你可以同 A.T.Matrix 一齊創造啲乜。','Slow hero push','Website/contact CTA.')]

fun1=[
('1. 0:00–0:04','小AT Matrix pushes a heavy box and slides backward.','EN: Why is this box so hard to move?\n中：點解呢個箱咁難推？','Comedic wide','Rubber squeak.'),
('2. 0:04–0:10','Force arrows appear while character leans harder.','EN: A force can change an object’s motion—but friction pushes back.\n中：力可以改變物件運動，但摩擦力會阻礙移動。','Freeze-frame diagram','Simple arrows only.'),
('3. 0:10–0:18','Character puts rollers under the box; it moves easily.','EN: Reduce sliding friction, and the same push goes further.\n中：減少滑動摩擦，同樣嘅力就可以推得更遠。','Match cut','Rolling sound.'),
('4. 0:18–0:25','Character brakes before box rolls too far.','EN: Engineers do not remove all friction—we control it.\n中：工程師唔係消除所有摩擦，而係控制佢。','Fast pan then stop','Comedic brake chirp.'),
('5. 0:25–0:30','Mini challenge card appears.','EN: Where do you need more friction—and where do you need less?\n中：生活中邊度需要多啲摩擦？邊度要少啲？','Direct-to-camera','Question sting.')]

add_storyboard(doc,'Video 01 — Company Introduction','小AT Matrix 帶你認識 A.T.Matrix','55–60 sec','Establish the company as the bridge between STEAM education, engineering services and physical AI research.','A logo spark wakes 小AT Matrix.',company,'Explore the website / 瀏覽網站，探索課程、服務與研發。')
add_storyboard(doc,'Video 02 — Course Overview','小AT Matrix 帶你探索四大學習路徑','50–55 sec','Help parents and learners understand the hands-on learning journey and four course tracks.','Turn ideas into inventions.',courses,'Explore STEAM Courses / 探索 STEAM 課程。')
add_storyboard(doc,'Video 03 — Services Overview','由活動體驗到度身訂造機械人方案','50–55 sec','Present robotic dog rental, STEAM events, 3D printing and robotic prototyping clearly.','Open the technology toolbox.',services,'Discuss your event or engineering project / 聯絡我哋傾活動或工程項目。')
add_storyboard(doc,'Video 04 — R&D Overview','ARGUS、雙臂機械人與陪伴 AI','55–60 sec','Introduce the connected physical-AI research portfolio without overclaiming readiness.','One human, many robot bodies?',rnd,'Explore, pilot or co-develop / 探索、試驗或共同開發。')
add_storyboard(doc,'Video 05 — Meet the Team','四種專長，一個共同創造嘅團隊','50–55 sec','Introduce CHUM, Kelvin Chan, Damon Mo and Lucy Lu using approved website biographies.','Different minds build better systems.',team,'Meet our team / 認識我哋嘅團隊。')
add_storyboard(doc,'Fun STEM Short 01 — Friction Mission','小AT Matrix 嘅摩擦力任務','25–30 sec','Explain force and friction through a visual engineering gag.','Why will the box not move?',fun1,'Try the friction challenge / 試下搵出生活中嘅摩擦力。')

doc.add_heading('Fun-series episode bank / 趣味短片題材庫',level=1)
episodes=[
('Robot Balance Rescue','Centre of mass','小AT Matrix stacks parts too high; the robot tips until the mass is lowered.','重心越低，通常越穩定。'),
('Tiny Gear, Big Strength','Gear ratio','Small and large gears race; one wins speed, the other wins torque.','齒輪比幫工程師交換速度同扭力。'),
('Bridge for One Bolt','Structures','Character tests flat paper, folded beams and a simple truss.','形狀可以令同一種材料變得更堅固。'),
('Sensor Detective','Sensors & feedback','Eyes closed, character uses distance and touch sensors to find a safe route.','感測器俾機械人資料，回饋令系統可以修正。'),
('Why Wheels Slip','Traction','Different tyre surfaces are tested on dry and smooth ramps.','物料、表面同重量都會影響抓地力。'),
('Code Loop Chaos','Programming loops','Character repeats a task forever until a stop condition is added.','循環要有清晰條件，程式先會做啱嘅事。'),
('3D Print Support Hero','Additive manufacturing','An overhang fails, then succeeds with better orientation and support.','打印方向同支撐會影響成品質素。'),
('Satellite Signal Delay','Space communication','Character sends a message to a mini satellite and waits for the return.','訊號要時間傳播，距離會造成延遲。')]
t=doc.add_table(rows=1,cols=4); t.alignment=WD_TABLE_ALIGNMENT.CENTER
for i,h in enumerate(['Episode','Concept','Visual story','Key takeaway / 重點']): set_cell_text(t.rows[0].cells[i],h,True,WHITE,8); shade(t.rows[0].cells[i],NAVY)
for row in episodes:
    c=t.add_row().cells
    for i,val in enumerate(row): set_cell_text(c[i],val,False,INK,8)
doc.add_page_break()

doc.add_heading('AI video generation workflow',level=1)
steps=[
('1. Lock character reference','Use front, back and side turnaround PNGs plus one approved expressive pose. Never rely on text-only generation for identity-critical shots.'),
('2. Generate keyframes','Create start and end frames at the final aspect ratio. Keep action readable and backgrounds simple.'),
('3. Animate one action','One shot should contain one primary body action and one camera move. Avoid simultaneous complex hand, face and object animation.'),
('4. Add voice after picture lock','Use the supplied Cantonese or English narration. Keep lip-sync optional because the character communicates well through eyes, head tilt and gesture.'),
('5. Composite text separately','Do not ask the video model to render important copy. Add titles, subtitles and CTA in the editor.'),
('6. QC every shot','Check logo geometry, red accent, antenna, eye count, fingers, feet, flicker, object intersections and crop safety.')]
for title,body in steps:
    doc.add_heading(title,level=2); doc.add_paragraph(body)

doc.add_heading('Reusable image-to-video prompt',level=1)
doc.add_paragraph('Animate the supplied keyframe of 小AT Matrix / Little AT Matrix while preserving the character exactly. [ACTION]. The character keeps the same logo-shaped white head, navy face panel, two circular cyan-highlighted eyes, red lower-left face accent, single antenna, compact white/navy body and cyan diamond chest light. [CAMERA MOVE]. Smooth polished 3D animation, physically plausible joints, gentle secondary motion, stable lighting, consistent background, no identity drift. Duration [X] seconds, [FPS], [ASPECT RATIO].')
doc.add_heading('Reusable negative prompt',level=2)
doc.add_paragraph('identity drift, redesigned robot, missing or moved red accent, extra eyes, extra antenna, extra fingers, duplicated limbs, deformed hands, disconnected joints, face distortion, changing body proportions, flicker, texture crawling, morphing background, floating objects, camera shake, unreadable generated text, watermark, crop through antenna or feet')

doc.add_heading('Delivery checklist',level=1)
add_bullets(doc,['Storyboard approved for claims and tone.','Traditional Chinese narration proofread; English alternate checked.','Character keyframes match turnaround references.','Start/end frames use the same environment and lighting.','All important copy added in editing software, not generated in-frame.','Music and sound effects are licensed or generated for permitted use.','Final export checked in 16:9 and cropped 9:16/1:1 versions.','CTA and website/contact details checked against the live site before publishing.'])

doc.save(DOCX)
print(DOCX)
