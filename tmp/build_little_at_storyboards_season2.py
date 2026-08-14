from pathlib import Path
import runpy

base = runpy.run_path(str(Path(__file__).with_name('build_little_at_storyboards.py')))
doc = base['doc']; add_storyboard = base['add_storyboard']; ROOT = base['ROOT']

day = [
('1. 0:00–0:05','Morning: 小AT Matrix unlocks the quiet studio and switches on the lights.','EN: Good morning! Let’s see what happens inside A.T.Matrix today.\n中：早晨！一齊睇下 A.T.Matrix 今日會發生咩事。','Door-follow dolly','Soft boot chime; morning ambience.'),
('2. 0:05–0:14','Checks a 3D printer and organises safe workshop tools.','EN: First, prepare the tools and check every system safely.\n中：第一步，準備工具，同安全檢查每個系統。','Quick tidy montage','Clicks, printer self-check.'),
('3. 0:14–0:25','Welcomes students and helps them test a small robot.','EN: Questions become experiments when we build and test together.\n中：一齊製作同測試，問題就會變成實驗。','Warm tracking shot','Friendly class ambience.'),
('4. 0:25–0:36','Carries a prototype between design desk and robotics bench.','EN: Design, code and engineering meet in the same workspace.\n中：設計、編程同工程，喺同一個空間互相連繫。','Match cuts across zones','Rhythmic workshop sounds.'),
('5. 0:36–0:47','A test fails; mascot takes notes and adjusts one component.','EN: A failed test is not the end—it tells us what to improve.\n中：測試失敗唔係終點，而係話俾我哋知點樣改良。','Close-up to retry','Short error beep, then success tone.'),
('6. 0:47–0:55','Sunset: waves beside a successful prototype and powers down.','EN: One day, many lessons—and tomorrow, we build again.\n中：一日有好多新發現，聽日再繼續創造。','Warm pull-back','Gentle end theme.')]

idea = [
('1. 0:00–0:06','A student sketches a helpful robot while 小AT Matrix listens.','EN: Every invention begins with a problem worth solving.\n中：每個發明，都由一個值得解決嘅問題開始。','Sketch macro','Pencil and thought sparkle.'),
('2. 0:06–0:16','Mascot helps break the idea into function, users and constraints.','EN: Engineers ask: who is it for, what must it do, and what are the limits?\n中：工程師會問：為邊個而設？要做到咩？有咩限制？','Three clean visual cards','Soft UI ticks.'),
('3. 0:16–0:27','Builds a rough cardboard and electronic prototype.','EN: Build a simple version first, so ideas can be tested quickly.\n中：先做簡單版本，就可以快速測試想法。','Top-down build montage','Cutting, clicks, safe solder station.'),
('4. 0:27–0:38','Prototype test reveals a wheel alignment problem.','EN: Measure what happened—do not guess.\n中：量度實際結果，唔好只靠估。','Slow-motion wheel test','Data ping; no fake metrics.'),
('5. 0:38–0:49','Student adjusts CAD and prints an improved wheel bracket.','EN: Improve one thing, test again, and keep the evidence.\n中：逐樣改良，再測試，同時記錄證據。','CAD-to-print transition','Layer-line sound.'),
('6. 0:49–0:60','Working prototype completes a small useful task.','EN: That is how an idea becomes an engineered solution.\n中：創意就係咁樣，一步步變成工程方案。','Hero test and reaction','Warm success sting.')]

rescue = [
('1. 0:00–0:06','CONCEPT VISION: storm-damaged industrial site, no people in danger on screen.','EN: Future response teams may need to inspect places that are unsafe to enter.\n中：未來應變團隊可能要檢查一啲人類難以安全進入嘅地方。','Wide establishing','On-screen editor label: CONCEPT VISION.'),
('2. 0:06–0:17','Operator enters an ARGUS-inspired control cockpit; 小AT Matrix assists.','EN: A human-centred interface could connect judgement with remote robot bodies.\n中：以人為本嘅介面，可以將人類判斷同遙距機械人連接。','Cockpit push-in','System boot; calm serious tone.'),
('3. 0:17–0:29','Mobile bimanual robot navigates debris and relays camera views.','EN: Cameras, mobility and two-arm control could support remote inspection.\n中：鏡頭、移動同雙臂控制，可以支援遙距檢查。','Robot POV to exterior','No autonomous claims.'),
('4. 0:29–0:40','Robot carefully moves a light obstruction and marks a safe path.','EN: The operator remains responsible for each important decision.\n中：每個重要決定，仍然由操作員負責。','Precise close-up','Measured mechanical SFX.'),
('5. 0:40–0:51','Team reviews captured information and plans the next safe step.','EN: Better information can help teams choose safer actions.\n中：更清晰嘅資料，可以幫團隊作出更安全嘅決定。','Data review dissolve','No fabricated readings.'),
('6. 0:51–0:60','Concept fades back to present-day lab prototype.','EN: This is a future concept guiding today’s research and testing.\n中：呢個係未來概念，指引我哋今日嘅研究同測試。','Vision-to-lab match cut','Hold “Concept, not deployment” label in edit.')]

logistics = [
('1. 0:00–0:06','CONCEPT VISION: dense future city with a small parcel at a hub.','EN: One delivery can face roads, stairs, buildings and limited landing space.\n中：一次運送，可能要面對道路、樓梯、建築同有限降落空間。','City map dive','Concept label added in edit.'),
('2. 0:06–0:17','Hybrid VTOL carries parcel between distant hubs.','EN: Air mobility could handle the long connection between locations.\n中：空中移動，可以處理地點之間較長嘅距離。','Aerial tracking','Safe urban altitude; no brand logos.'),
('3. 0:17–0:27','Drone docks at an automated station and transfers parcel.','EN: A docking station links aerial and ground systems.\n中：自動對接站，將空中同地面系統連接。','Precision dock close-up','Mechanical lock sound.'),
('4. 0:27–0:38','Wheeled robot navigates a smooth local route.','EN: A ground robot could handle efficient last-stage movement.\n中：地面機械人可以處理最後一段路程。','Low tracking','Pedestrian-safe slow movement.'),
('5. 0:38–0:49','Legged platform crosses a small step where wheels cannot.','EN: Different robot forms solve different parts of the journey.\n中：唔同機械人形態，負責解決路程中唔同問題。','Match cut wheel to leg','No claim of current deployment.'),
('6. 0:49–0:60','小AT Matrix joins the system diagram as routes connect.','EN: Our long-term goal is to study how these systems can work together.\n中：我哋長遠目標，係研究唔同系統點樣協同工作。','Pull back to network','Future research CTA.')]

companion = [
('1. 0:00–0:06','A person arrives home tired; robotic dog waits calmly.','EN: A helpful companion begins by noticing, not interrupting.\n中：貼心陪伴，由留意需要開始，而唔係打擾。','Warm quiet wide','Gentle room tone.'),
('2. 0:06–0:17','Companion recognises an invitation gesture and approaches safely.','EN: Future companion AI should understand signals and approach safely.\n中：未來陪伴 AI 應該理解訊號，同安全接近使用者。','Eye-level close-up','Concept behaviour, not medical claim.'),
('3. 0:17–0:28','Owner walks; robot follows at respectful distance.','EN: Following is not just movement—it needs distance, awareness and trust.\n中：跟隨唔只係移動，仲需要距離、感知同信任。','Side tracking','Soft servo steps.'),
('4. 0:28–0:39','Battery becomes low; lightweight voice mode continues on a portable device.','EN: When hardware rests, a lighter interaction mode could continue the connection.\n中：硬件休息時，輕量互動模式仍然可以保持連繫。','Robot-to-device dissolve','No health or therapy claims.'),
('5. 0:39–0:50','Same intelligence appears as a gentle penguin-shaped concept silhouette.','EN: The intelligence layer may one day move between different friendly forms.\n中：同一套智能，將來可以轉移到唔同親切形態。','Form silhouette transition','Clearly conceptual.'),
('6. 0:50–0:60','Back in lab, 小AT Matrix records user comfort and safety questions.','EN: Our goal is responsible companionship built through careful testing.\n中：我哋目標，係透過審慎測試建立負責任嘅陪伴科技。','Lab close; notebook','Research CTA.')]

future = [
('1. 0:00–0:06','CONCEPT VISION: 小AT Matrix opens the doors to a 2030 learning studio.','EN: Imagine a learning space where every idea can become a testable project.\n中：想像一個學習空間，每個創意都可以變成可測試嘅項目。','Door reveal','Bright optimistic theme.'),
('2. 0:06–0:17','Learners move between coding, electronics, design and fabrication zones.','EN: Subjects stop feeling separate when one project connects them.\n中：當一個項目將知識連起來，學科就唔再各自分開。','Flowing one-shot','Inclusive mixed-age learners.'),
('3. 0:17–0:28','AI helps suggest options while students make final design choices.','EN: AI supports thinking—but learners still decide, build and explain.\n中：AI 支援思考，但學生仍然要決定、製作同解釋。','Over-shoulder UI','No autonomous replacement message.'),
('4. 0:28–0:39','Digital twin and physical prototype update side by side.','EN: Virtual testing and physical evidence work together.\n中：虛擬測試同實體證據，可以互相配合。','Split-world match cut','Abstract, no fake metrics.'),
('5. 0:39–0:50','Students present solutions to teachers, engineers and community partners.','EN: Learning becomes stronger when ideas meet real feedback.\n中：當創意遇上真實回饋，學習就會變得更深入。','Presentation orbit','Warm applause.'),
('6. 0:50–0:60','Mascot holds a glowing seed that becomes a network of future projects.','EN: Our goal is to help more young people build the future with confidence.\n中：我哋目標，係幫更多年輕人有信心親手建設未來。','Seed-to-network wide','Vision CTA; no promise language.')]

add_storyboard(doc,'Season 2 — Story 01: A Day with 小AT Matrix','品牌日常短片：工作室由早到晚','50–55 sec','Build affection for the mascot while showing safe, iterative studio culture.','What happens inside A.T.Matrix in one day?',day,'Follow 小AT Matrix for more studio stories / 留意小AT Matrix 更多工作室故事。')
add_storyboard(doc,'Season 2 — Story 02: From Idea to Prototype','學生構思變成工程方案','55–60 sec','Explain the engineering design cycle through one learner-centred story.','Every invention begins with a problem.',idea,'Bring an idea—then build, test and improve it / 帶住創意，一齊製作、測試同改良。')
add_storyboard(doc,'Season 2 — Story 03: ARGUS Future Rescue Concept','未來救援任務願景（概念短片）','55–60 sec','Visualise a future research direction while clearly separating concept from current deployment.','How could humans inspect unsafe places from a distance?',rescue,'Explore or co-develop responsible teleoperation research / 探索或共同開發負責任嘅遙距操作研究。')
add_storyboard(doc,'Season 2 — Story 04: Connected City Logistics','空地協作與未來城市物流（概念短片）','55–60 sec','Explain how aerial, docking and ground systems could divide a complex journey.','One parcel, many environments.',logistics,'Discuss future aerial-ground research / 探討未來空地協作研究。')
add_storyboard(doc,'Season 2 — Story 05: Companion Intelligence Journey','陪伴 AI 嘅成長旅程（概念短片）','55–60 sec','Present the long-term companion-AI direction with safety and responsible-design framing.','A companion begins by noticing, not interrupting.',companion,'Follow the companion AI research journey / 留意陪伴 AI 研究進展。')
add_storyboard(doc,'Season 2 — Story 06: The 2030 Learning Studio','未來學習工作室願景（概念短片）','55–60 sec','Express the company’s aspiration for connected, project-based STEAM learning.','What if every idea could become a testable project?',future,'Help more young people build with confidence / 一齊幫更多年輕人有信心創造未來。')

doc.add_heading('Season 2 selection guide / 選片指南', level=1)
doc.add_paragraph('Use “A Day with 小AT Matrix” for frequent social posting; “From Idea to Prototype” for parents and schools; the three research concepts for partners, pilots and investors; and “The 2030 Learning Studio” for brand vision, recruitment and collaboration conversations.')
doc.add_paragraph('Future-facing videos must carry a visible editor-added label such as “CONCEPT VISION / 未來概念” and avoid language suggesting current deployment, guaranteed outcomes or completed commercial availability.')

out = ROOT / 'Editable Sources' / 'Little AT Matrix - Storyboard Library Season 2.docx'
doc.save(out)
print(out)
