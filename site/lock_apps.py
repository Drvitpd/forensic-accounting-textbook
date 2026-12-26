"""ล็อกแอปรายบทด้วยรหัสเข้าแอปแยกตามบท (สกิล chapter-app-access-code)
ใช้: python3 site/lock_apps.py <codes.json นอก repo> [NN ...]
ขั้นตอน: build_chNN.py เขียน docs/chNN.html (ยังมีหน้ากั้นแบบเดิม) -> ไฟล์นี้ตัดหน้ากั้นเดิมออก เก็บฉบับไม่เข้ารหัสที่ site/plain/ (ไม่ขึ้น git) แล้วเข้ารหัสทับ docs/chNN.html
ห้ามใส่รหัสใน repo"""
import json,subprocess,sys,re
from pathlib import Path
R=Path(__file__).resolve().parent.parent
codes=json.load(open(sys.argv[1])); only=sys.argv[2:] or sorted(codes)
TITLES={'01':'การบัญชีนิติวิทยาและวิชาชีพ','02':'ทฤษฎีการทุจริตและอาชญาวิทยา','03':'กฎหมาย มาตรฐาน และจรรยาบรรณ','04':'การใช้สินทรัพย์ในทางที่ไม่เหมาะสม: เงินสดและสินทรัพย์อื่น','05':'การใช้สินทรัพย์ในทางที่ไม่เหมาะสม: การจ่ายเงินอันเป็นเท็จ','06':'การคอร์รัปชันและการจัดซื้อจัดจ้าง','07':'การจัดทำรายงานทางการเงินที่ทุจริต','08':'อาชญากรรมทางเศรษฐกิจที่ซับซ้อน','09':'การบริหารความเสี่ยงการทุจริตและการป้องกัน','10':'สัญญาณเตือนและการวิเคราะห์ข้อมูลเชิงนิติ','11':'กระบวนการสืบสวนและพยานหลักฐาน','12':'การสัมภาษณ์และการซักถาม','13':'นิติวิทยาศาสตร์ดิจิทัล อาชญากรรมไซเบอร์ และ AI','14':'การเขียนรายงานการบัญชีนิติวิทยา','15':'การประเมินความเสียหายและมูลค่ากิจการ','16':'พยานผู้เชี่ยวชาญ การสนับสนุนคดี และการเยียวยา'}
for nn in only:
    f=R/'docs'/f'ch{nn}.html'; s=f.read_text(encoding='utf-8')
    if 'const P={s:' in s: sys.exit(f'ch{nn}: docs เป็นฉบับเข้ารหัสแล้ว ให้รัน build_ch{nn}.py ใหม่ก่อน')
    assert s.count('if(v===GATE_HASH)okGate()')==1, nn
    s=s.replace('if(v===GATE_HASH)okGate()','okGate()')
    s=re.sub(r"GATE_HASH='[0-9a-f]{64}'","GATE_HASH=''",s)
    p=R/'site'/'plain'/f'ch{nn}.html'; p.write_text(s,encoding='utf-8')
    r=subprocess.run(['node',str(R/'site/tools/mkgate.js'),str(p),str(f),codes[nn],str(int(nn)),TITLES[nn],'การบัญชีนิติวิทยา','FA'],capture_output=True,text=True)
    print(nn,r.stdout.strip() or r.stderr.strip())
