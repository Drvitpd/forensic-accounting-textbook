#!/usr/bin/env python3
"""สร้างหน้าแอปประจำบทที่ 4 (ฉบับผู้เรียน) จาก data/ch04.json และ data/ch04_modules.json
สไตล์และหน้ากั้นรหัสใช้ชุดเดียวกับแอป 01 (ดึงจาก build_app.py)"""
import json, hashlib, pathlib, base64, re
from theme import skin, CSS as THEME_CSS
ROOT = pathlib.Path(__file__).parent
src = (ROOT / 'build_app.py').read_text(encoding='utf-8')
CSS = THEME_CSS
GATE = src[src.index('<div id="gate">'):src.index('<div class="brand">')].replace('แอป 01 จำแนกงานนิติวิทยา', 'แอป 04 ประมาณช่วงความเสียหายจากหลักฐานทางอ้อม')
GATE_JS = src[src.index('/* ---------- gate ---------- */'):src.index('/* ---------- tabs ---------- */')]
d = json.load(open(ROOT / 'data/ch04.json')); m = json.load(open(ROOT / 'data/ch04_modules.json'))
GATE_CODE = 'LOCKED-BY-CHAPTER'  # หน้ากั้นเดิมถูกตัดออกโดย site/lock_apps.py แอปล็อกด้วยรหัสรายบท (ไม่เก็บรหัสใน repo)
GATE_HASH = hashlib.sha256(GATE_CODE.upper().encode()).hexdigest()
DATA = json.dumps({**d, **m}, ensure_ascii=False)
LOGO = 'data:image/png;base64,' + base64.b64encode(open(ROOT / 'img/logo_q.png', 'rb').read()).decode()
EXTRA_CSS = '<style>.opt.sel{border-color:var(--navy);background:var(--b1)}.dsel{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.dsel select{font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:8px}.warn{color:#8a2f25;font-weight:600}input[type=range]{width:100%;max-width:520px;display:block}</style>'

page = r'''<!DOCTYPE html>
<html lang="th"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#1F3864">
<title>แอป 04 ประมาณช่วงความเสียหายจากหลักฐานทางอ้อม · การบัญชีนิติวิทยา</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
__CSS____EXTRA__</head><body>
__GATE__<div class="brand"><img src="__LOGO__" alt="Dr.VIT &amp; PD"><span>แอปประจำเล่ม<br>การบัญชีนิติวิทยา</span></div>
<header><div class="k">ตำรา การบัญชีนิติวิทยา · บทที่ 4 · QR 4.2</div>
<h1>แอป 04 ประมาณช่วงความเสียหายจากหลักฐานทางอ้อม</h1>
<p>ใช้ราว 40 นาที · ฝึก LO 4.3 ถึง 4.5 · อ่านหัวข้อ 4.2 4.5 และ 4.6 ก่อน</p>
<nav role="tablist" id="tabs"></nav></header>
<main id="main"></main>
<footer>เนื้อหาเป็นการถอดความของคณะผู้เขียน ไม่ใช่ถ้อยคำของมาตรฐานหรือตัวบทกฎหมาย แอปไม่สรุปว่าบุคคลใดกระทำผิดและไม่ให้คำปรึกษาทางกฎหมาย · กิจการ บุคคล และตัวเลขในแอปเป็นสมมติ · ฉบับต้นแบบ v0.1 ธันวาคม 2569<br>ดร.วิทยา อรุณศิริเพ็ชร อาจารย์พงษ์ธร ดวงปัญญา อาจารย์วิไล วัชรชัยสิริกุล และ รศ.ดร.อรุษ คงรุ่งโชค · Dr.VIT &amp; PD</footer>
<script>
const D=__DATA__, GATE_HASH='__HASH__';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem('fa04.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('fa04.'+k,JSON.stringify(v))}catch(e){}if(k!=='tab'){const a=document.querySelector('#tabs [aria-selected=true]');if(a)tabs(a.dataset.k)}}};
__GATEJS__
/* ---------- tabs ---------- */
const TABS=[['m1','1','ตัวคำนวณช่วงความเสียหาย'],['m2','2','คัดแยกการยกเลิกรายการขาย'],['m3','3','ผังตัดสินใจ'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!(store.get('m1'));
 if(k==='m2')return D.voids.every(v=>st[v.id]&&st[v.id].checked);
 if(k==='m3')return D.steps.every(s=>((st.st||{})[s.id]||{}).checked);
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function alertBox(el,msg){let n=el.parentNode.querySelector('.err');if(!n){n=document.createElement('span');n.className='err';n.style.marginLeft='8px';el.parentNode.appendChild(n)}n.textContent=msg}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
/* ---------- module 1 ---------- */
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const f3=x=>x.toLocaleString('th-TH',{minimumFractionDigits:3,maximumFractionDigits:3});
function calc(p){const C=D.calc;const g=C.sales*(p.bm-C.gm)/100;const up=g-p.disc-p.alt;const cogs=C.sales*(1-C.gm/100);const lc=cogs*(C.sh-p.shn)/100;const lo=lc/(1-p.bm/100);return {g,up,cogs,lc,lo}}
function m1(){const C=D.calc;const p=Object.assign({bm:C.bm,disc:C.disc,shn:C.shn,alt:0,altTxt:'',add:false},store.get('m1')||{});const r=calc(p);
 const def=p.bm===C.bm&&p.disc===C.disc&&p.shn===C.shn&&p.alt===0;
 let h=hd('โมดูล 1 จาก 3','ตัวคำนวณช่วงความเสียหาย','ปรับอัตรากำไรขั้นต้นเทียบเคียง ส่วนลดที่หัก และอัตราสินค้าขาดปกติ แล้วดูว่าช่วงความเสียหายของคลังขอนแก่นเปลี่ยนอย่างไร ตัวเลขตั้งต้นตรงกับตัวอย่างที่ 4.2',['LO 4.3','หัวข้อ 4.4 และ 4.5.2','ผลงาน: FA-4.1 ฉบับกรอกแล้ว'])+`
 <div class="box">ข้อเท็จจริงตอนที่ 4 (สมมติ): ยอดขายหน้าคลังขอนแก่นปี 25X1 ${C.sales.toFixed(1)} ล้านบาท · อัตรากำไรขั้นต้นร้อยละ ${C.gm} · สินค้าขาดร้อยละ ${C.sh} ของต้นทุนขาย · บางนาร้อยละ ${C.bmA} และนครราชสีมาร้อยละ ${C.bmB} · ส่วนลดพิเศษที่อนุมัติเป็นลายลักษณ์อักษร ${C.disc.toFixed(2)} ล้านบาท</div>
 <div class="card">
 <div class="fld"><label>อัตรากำไรขั้นต้นเทียบเคียง (ร้อยละ): <b>${p.bm.toFixed(1)}</b></label><input type="range" min="15" max="20" step="0.1" value="${p.bm}" data-k="bm"><div class="seg"><button class="btn" data-set="bm" data-v="${C.bm}">เฉลี่ยสองคลัง ${C.bm}</button><button class="btn" data-set="bm" data-v="${C.bmB}">ใช้ค่าต่ำ ${C.bmB}</button><button class="btn" data-set="bm" data-v="${C.bmA}">ใช้ค่าสูง ${C.bmA}</button></div></div>
 <div class="fld"><label>ส่วนลดที่อนุมัติเป็นลายลักษณ์อักษรที่หัก (ล้านบาท): <b>${p.disc.toFixed(2)}</b></label><input type="range" min="0" max="2" step="0.05" value="${p.disc}" data-k="disc"></div>
 <div class="fld"><label>อัตราสินค้าขาดปกติของหน่วยเทียบเคียง (ร้อยละของต้นทุนขาย): <b>${p.shn.toFixed(2)}</b></label><input type="range" min="0" max="1.5" step="0.05" value="${p.shn}" data-k="shn"></div>
 <div class="fld"><label>สมมติฐานทางเลือกอื่นที่มีหลักฐานแล้ว เช่น ส่วนผสมสินค้า หรือของเสียหายที่ยังไม่ตัดบัญชี (ล้านบาท): <b>${p.alt.toFixed(2)}</b></label><input type="range" min="0" max="2" step="0.05" value="${p.alt}" data-k="alt"><input type="text" id="altTxt" placeholder="ระบุสมมติฐานและหลักฐาน" value="${esc(p.altTxt)}" style="width:100%;margin-top:6px"></div>
 <div class="row noprint"><button class="btn" id="rs">กลับค่าตั้งต้นของตัวอย่างที่ 4.2</button></div></div>
 <div class="tw"><table class="wide"><tr><th>ขั้น</th><th>รายการ</th><th>การคำนวณ</th><th>ผล (ล้านบาท)</th></tr>
 <tr><td>1</td><td>ผลต่างอัตรากำไรขั้นต้นคิดเป็นเงิน</td><td>${C.sales.toFixed(1)} คูณ (ร้อยละ ${p.bm.toFixed(1)} ลบร้อยละ ${C.gm})</td><td>${f3(r.g)}</td></tr>
 <tr><td>2</td><td>หักส่วนลดที่อนุมัติและสมมติฐานทางเลือก (ขอบบน)</td><td>${f3(r.g)} ลบ ${p.disc.toFixed(2)}${p.alt?' ลบ '+p.alt.toFixed(2):''}</td><td>${f3(r.up)}</td></tr>
 <tr><td>3</td><td>ต้นทุนขายหน้าคลัง</td><td>${C.sales.toFixed(1)} คูณ (1 ลบร้อยละ ${C.gm})</td><td>${f3(r.cogs)}</td></tr>
 <tr><td>4</td><td>สินค้าขาดส่วนเกินคิดเป็นต้นทุน</td><td>${f3(r.cogs)} คูณ (ร้อยละ ${C.sh} ลบร้อยละ ${p.shn.toFixed(2)})</td><td>${f3(r.lc)}</td></tr>
 <tr><td>5</td><td>สินค้าขาดส่วนเกินคิดเป็นราคาขาย (ขอบล่าง)</td><td>${f3(r.lc)} หาร (1 ลบร้อยละ ${p.bm.toFixed(1)})</td><td>${f3(r.lo)}</td></tr></table></div>
 ${r.up<r.lo?`<div class="fb no"><b>ขอบบนต่ำกว่าขอบล่าง</b> สมมติฐานทางเลือกที่หักอธิบายผลต่างอัตรากำไรขั้นต้นได้เกือบทั้งหมด ทีมควรทบทวนว่าสินค้าขาดส่วนเกินมีคำอธิบายอื่นหรือไม่ และรายงานว่าผลต่างส่วนใหญ่อธิบายได้</div>`:`<div class="fb ok"><b>ช่วงความเสียหายที่หลักฐานทางอ้อมรองรับ ${f3(r.lo)} ถึง ${f3(r.up)} ล้านบาท</b><br>ขอบล่างถือว่าเงินหายเฉพาะจากการขายโดยไม่บันทึกซึ่งทำให้เกิดสินค้าขาด ขอบบนถือว่าผลต่างอัตรากำไรขั้นต้นที่เหลือหลังหักสมมติฐานทางเลือกมาจากยอดขายที่หายไปทั้งหมด${def?' · ตรงกับตัวอย่างที่ 4.2':''}</div>`}
 <label class="ck"><input type="checkbox" id="add" ${p.add?'checked':''}> ลองบวกผลสองวิธีเข้าด้วยกัน</label>
 ${p.add?`<div class="fb no"><b>ไม่ควรบวก ${f3(r.lo)} กับ ${f3(r.up)} เป็น ${f3(r.lo+r.up)} ล้านบาท</b> สองวิธีวัดสิ่งที่ซ้อนกัน เพราะสินค้าขาดที่ปรับเข้าต้นทุนขายก็ทำให้อัตรากำไรขั้นต้นลดลงด้วย ผลรวมจึงนับความเสียหายซ้ำ (ตัวอย่างที่ 4.2 และข้อผิดพลาดที่พบบ่อย)</div>`:''}
 <div class="box o">มูลค่าการยกเลิกของพนักงานขาย ข 4.37 ล้านบาท สูงกว่าขอบบน ${f3(r.up)} ล้านบาท แสดงว่าการยกเลิกบางส่วนน่าจะเป็นการยกเลิกปกติ ทีมจึงไม่ถือมูลค่าการยกเลิกทั้งหมดเป็นความเสียหาย (หัวข้อ 4.5.3) ฝึกคัดแยกต่อในโมดูล 2</div>
 <h3 class="section">ผลงาน: FA-4.1 ตารางประมาณช่วงความเสียหาย</h3>
 <div class="tw"><table id="t1" class="wide"><tr><th>ช่อง</th><th>สิ่งที่บันทึก</th><th>ค่าที่กรอก</th></tr>
 <tr><td>1</td><td>หน่วยที่สงสัย หน่วยเทียบเคียง และเหตุผล</td><td>คลังขอนแก่น เทียบกับบางนาและนครราชสีมา ซึ่งขายวัสดุก่อสร้างหน้าคลังแบบเดียวกัน</td></tr>
 <tr><td>2</td><td>ตัวชี้วัดและแหล่งข้อมูล</td><td>อัตรากำไรขั้นต้นจากข้อมูลขายในระบบ ERP ปี 25X1 (เทียบเคียงร้อยละ ${p.bm.toFixed(1)}) และสินค้าขาดจากการตรวจนับสิ้นปี (ปกติร้อยละ ${p.shn.toFixed(2)})</td></tr>
 <tr><td>3</td><td>ผลต่างก่อนหักสมมติฐานทางเลือก</td><td>${f3(r.g)} ล้านบาท</td></tr>
 <tr><td>4</td><td>สมมติฐานทางเลือก หลักฐาน และจำนวนที่หัก</td><td>ส่วนลดที่อนุมัติเป็นลายลักษณ์อักษร ${p.disc.toFixed(2)} ล้านบาท${p.alt?` · ${esc(p.altTxt||'สมมติฐานทางเลือกอื่น')} ${p.alt.toFixed(2)} ล้านบาท`:''} · ยังต้องทดสอบส่วนผสมสินค้า ส่วนลดที่ไม่มีเอกสาร และของเสียหาย</td></tr>
 <tr><td>5</td><td>ขอบล่าง ขอบบน และสมมติฐาน</td><td>${f3(r.lo)} ถึง ${f3(r.up)} ล้านบาท ไม่บวกผลสองวิธี</td></tr>
 <tr><td>6</td><td>ผู้คำนวณ ผู้สอบทาน และที่เก็บสคริปต์</td><td>(กรอกเอง)</td></tr></table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <p class="mini">เลขที่แบบ FA-4.1 · เวอร์ชัน 1.0 · พฤศจิกายน 2569 · เป็นแนวทางขั้นต่ำ ผู้ใช้ควรปรับตามลักษณะธุรกิจและหลักฐานที่มี</p>
 <div class="box g">ใช้ตัวคำนวณนี้ตรวจคำตอบโจทย์คำนวณข้อ 1 อัตนัยข้อ 2 และกรณีศึกษาที่ 1 ในเล่ม (กรณีศึกษาที่ 1 ใช้ตัวเลขของสาขาชลบุรี ให้คำนวณด้วยมือตามขั้นเดียวกัน)</div>`;
 $('#main').innerHTML=h;
 const save=x=>{store.set('m1',x);keep(m1)};
 document.querySelectorAll('input[type=range]').forEach(e=>e.oninput=()=>{e.closest('.fld').querySelector('b').textContent=(+e.value).toFixed(e.dataset.k==='bm'?1:2)});
 document.querySelectorAll('input[type=range]').forEach(e=>e.onchange=()=>{const x=Object.assign({},p);x[e.dataset.k]=+e.value;save(x)});
 document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{const x=Object.assign({},p);x[b.dataset.set]=+b.dataset.v;save(x)});
 $('#altTxt').onchange=e=>{const x=Object.assign({},p);x.altTxt=e.target.value;save(x)};
 $('#add').onchange=e=>{const x=Object.assign({},p);x.add=e.target.checked;save(x)};
 $('#rs').onclick=()=>save({bm:C.bm,disc:C.disc,shn:C.shn,alt:0,altTxt:'',add:false});
}
/* ---------- module 2 ---------- */
function m2(){const st=store.get('m2')||{};const V=D.voids,K=D.CAT;
 let h=hd('โมดูล 2 จาก 3','คัดแยกการยกเลิกรายการขาย','ใบกำกับภาษีที่ยกเลิก 20 รายการนี้สุ่มจากคลังขอนแก่นปี 25X1 (สมมติ) จัดแต่ละรายการเป็น ปกติ น่าสงสัย หรือต้องหาหลักฐานเพิ่ม แล้วกดตรวจคำตอบ แอปบอกเหตุผลจากเวลาที่ยกเลิกและเอกสารประกอบ',['LO 4.4','หัวข้อ 4.5.3 และ 4.5.4','ผลงาน: รายการทดสอบใน FA-4.2'])+`
 <div class="box o">สมมติว่าคลังปิดยอดเงินสดประจำวันเวลา 17:00 น. คำว่า "น่าสงสัย" ในโมดูลนี้หมายถึงรายการที่ควรเลือกทดสอบก่อน เช่น ขอคำยืนยันจากลูกค้า ไม่ได้หมายความว่าบุคคลใดกระทำผิด</div>`;
 V.forEach((v,i)=>{const a=st[v.id]||{};const done=a.checked;const ok=a.v===v.a;
  h+=`<div class="card"><span class="tag">${v.id}</span><span class="mini">${v.date} · ยกเลิกเวลา ${v.t} น. · ${esc(v.user)} · ${v.amt.toLocaleString('th-TH')} บาท · ${v.ch}</span><p>เอกสารประกอบ: ${esc(v.doc)}</p>
  <div class="seg">${Object.entries(K).map(([k,l])=>`<button class="btn ${a.v===k?'on':''}" data-v2="${v.id}" data-v="${k}" ${done?'disabled':''}>${l}</button>`).join('')}</div>
  <div class="row noprint" style="margin-top:10px">${done?`<button class="btn" data-r2="${v.id}">ทำข้อนี้ใหม่</button>`:`<button class="btn p" data-c2="${v.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${K[v.a]}<br>${esc(v.why)}</div>`:''}</div>`});
 const chk=V.filter(v=>st[v.id]&&st[v.id].checked);const sel=V.filter(v=>v.a!=='n');
 const sum=k=>V.filter(v=>v.a===k).reduce((s,v)=>s+v.amt,0);
 h+=`<h3 class="section">ผลงาน: รายการทดสอบใน FA-4.2</h3><p>ตรวจแล้ว ${chk.length} จาก ${V.length} รายการ · ตรงกับแนวตอบ ${chk.filter(v=>st[v.id].v===v.a).length} รายการ</p>
 ${chk.length===V.length?`<div class="tw"><table id="t2" class="wide"><tr><th>รายการ</th><th>กลุ่มตามแนวตอบ</th><th>การทดสอบใน FA-4.2</th><th>ข้อมูลที่ใช้</th></tr>${sel.map(v=>`<tr><td>${v.id} (${v.amt.toLocaleString('th-TH')} บาท)</td><td>${K[v.a]}</td><td>${v.ch==='คิวอาร์โค้ด'?'จับคู่เงินโอน แล้วขอคำยืนยันจากลูกค้า':'ลำดับเวลา และขอคำยืนยันจากลูกค้า'}</td><td>${v.ch==='คิวอาร์โค้ด'?'รายการเดินบัญชีธนาคารของบริษัท หลักฐานการโอนและชื่อบัญชีผู้รับ':'เวลายกเลิก เวลาปิดยอด เวลาส่งเงิน และคำตอบของลูกค้า'}</td></tr>`).join('')}</table></div>
 <div class="fb ok">กลุ่มปกติ ${sum('n').toLocaleString('th-TH')} บาท แยกออกได้ด้วยเอกสารประกอบ · กลุ่มน่าสงสัย ${sum('s').toLocaleString('th-TH')} บาท และกลุ่มต้องหาหลักฐานเพิ่ม ${sum('e').toLocaleString('th-TH')} บาท เข้าแผนทดสอบ ตัวอย่างนี้แสดงว่ามูลค่าการยกเลิกทั้งหมดไม่ใช่ความเสียหาย</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`:'<p class="mini">ตรวจคำตอบให้ครบ 20 รายการเพื่อดูรายการทดสอบ</p>'}
 <div class="box g">ใช้ผลงานนี้ตอบอัตนัยข้อ 3 และกรณีศึกษาที่ 2 คำถามที่ 3 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 document.querySelectorAll('[data-v2]').forEach(b=>b.onclick=()=>{const s=store.get('m2')||{};s[b.dataset.v2]={v:b.dataset.v};store.set('m2',s);keep(m2)});
 document.querySelectorAll('[data-c2]').forEach(b=>b.onclick=()=>{const s=store.get('m2')||{};const a=s[b.dataset.c2];if(!a){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;store.set('m2',s);keep(m2)});
 document.querySelectorAll('[data-r2]').forEach(b=>b.onclick=()=>{const s=store.get('m2')||{};delete s[b.dataset.r2];store.set('m2',s);keep(m2)});
}
/* ---------- module 3 ---------- */
function m3(){const all=store.get('m3')||{};const st=all.st||{};
 let h=hd('โมดูล 3 จาก 3','ผังตัดสินใจ: จากสัญญาณผิดปกติสู่แผนทดสอบ','ตอบคำถามตามภาพที่ 4.3 ทีละขั้นสำหรับคลังขอนแก่น เขียนเหตุผลของการตัดสินใจทุกขั้น แอปชี้ว่าเหตุใดข้ามขั้นไม่ได้',['LO 4.4 และ 4.5','ภาพที่ 4.3 และหัวข้อ 4.6','ผลงาน: บันทึกเหตุผลการตัดสินใจ'])+`
 <div class="box">วันที่ 11 มีนาคม 25X2 ทีมพบสัญญาณสามชุดที่คลังขอนแก่นระหว่างทดสอบเรื่องเอสพีวัสดุภัณฑ์ และมีผู้รับเหมาร้องเรียนว่าโอนชำระ 48,500 บาทแล้วยังถูกทวงหนี้ (เรื่องเปิดบท)</div>`;
 let open=true;
 D.steps.forEach((s,i)=>{if(!open)return;const a=st[s.id]||{};const done=a.checked;const ok=done&&a.v===s.ans;
  h+=`<div class="card"><span class="tag">ขั้น ${i+1}</span><span class="mini">${esc(s.lane)}</span><div class="q">${esc(s.q)}</div>
  ${s.opts.map((o,k)=>`<button class="opt ${done?(k===s.ans?'ok':(k===a.v?'no':'')):(a.v===k?'sel':'')}" data-s="${s.id}" data-v="${k}" ${done?'disabled':''}>${esc(o)}</button>`).join('')}
  <div class="fld"><label for="r${s.id}">เหตุผลของการตัดสินใจ</label><textarea id="r${s.id}" data-why="${s.id}" placeholder="บันทึกเหตุผลและข้อเท็จจริงที่ใช้">${esc(a.r||'')}</textarea></div>
  <div class="row noprint">${done?`<button class="btn" data-rs="${s.id}">ทำขั้นนี้ใหม่</button>`:`<button class="btn p" data-ck="${s.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${esc(s.opts[s.ans])}<br>${esc(s.why)}</div>`:''}</div>`;
  if(!done||!ok)open=false});
 h+=`<h3 class="section">ผลงาน: บันทึกเหตุผลการตัดสินใจ</h3><div class="tw"><table id="t3" class="wide"><tr><th>ขั้น</th><th>ช่อง</th><th>การตัดสินใจ</th><th>ตรงกับแนวตอบ</th><th>เหตุผลที่บันทึก</th></tr>${D.steps.map((s,i)=>{const a=st[s.id]||{};return `<tr><td>${i+1}</td><td>${esc(s.lane)}</td><td>${a.checked?esc(s.opts[a.v]):'–'}</td><td>${a.checked?(a.v===s.ans?'ใช่':'ไม่ใช่'):'–'}</td><td>${esc(a.r||'')}</td></tr>`}).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <p class="mini">ขั้นถัดไปเปิดเมื่อขั้นก่อนตรงกับแนวตอบ เพราะแต่ละขั้นเป็นฐานของขั้นต่อไป เช่น ทีมทดสอบเรื่องใหม่ไม่ได้ก่อนคณะกรรมการตรวจสอบอนุมัติขอบเขตงาน</p>
 <h3 class="section">ก่อนส่งตัวเลขให้ทนายความ (จากรายการตรวจ 4.1)</h3><div class="card">${D.checks.map((c,i)=>`<label class="ck"><input type="checkbox" data-cl="${i}" ${(all.cl||[]).includes(i)?'checked':''}> ${esc(c)}</label>`).join('')}</div>
 <div class="box g">ใช้บันทึกนี้ตอบอัตนัยข้อ 4 และกรณีศึกษาที่ 2 คำถามที่ 5 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const get=()=>store.get('m3')||{},put=x=>store.set('m3',x);
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const x=get();x.st=x.st||{};const a=x.st[b.dataset.s]||{};a.v=+b.dataset.v;x.st[b.dataset.s]=a;put(x);keep(m3)});
 document.querySelectorAll('[data-why]').forEach(t=>t.oninput=()=>{const x=get();x.st=x.st||{};const a=x.st[t.dataset.why]||{};a.r=t.value;x.st[t.dataset.why]=a;try{localStorage.setItem('fa04.m3',JSON.stringify(x))}catch(e){}});
 document.querySelectorAll('[data-ck]').forEach(b=>b.onclick=()=>{const x=get();const a=(x.st||{})[b.dataset.ck];if(!a||a.v===undefined){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;put(x);keep(m3)});
 document.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{const x=get();const i=D.steps.findIndex(s=>s.id===b.dataset.rs);D.steps.slice(i).forEach(s=>{if(x.st&&x.st[s.id])delete x.st[s.id].checked});put(x);keep(m3)});
 document.querySelectorAll('[data-cl]').forEach(c=>c.onchange=()=>{const x=get();const z=new Set(x.cl||[]);c.checked?z.add(+c.dataset.cl):z.delete(+c.dataset.cl);x.cl=[...z];try{localStorage.setItem('fa04.m3',JSON.stringify(x))}catch(e){}});
}
/* ---------- quiz ---------- */
const L='กขคง';
function quiz(){const st=store.get('quiz')||{};
 let h=hd('แบบทดสอบท้ายบท','เฉลยและเหตุผลรายตัวเลือก','ทำแบบทดสอบในเล่มให้ครบก่อน แล้วกดตัวเลือกที่ตอบไว้เพื่อดูเฉลยและเหตุผลจากเล่มเฉลย',['ปรนัย 20 ข้อ','LO 4.1 ถึง 4.5'])+`<div id="qs"></div>`;
 D.quiz.forEach(q=>{const a=st[q.no];h+=`<div class="card"><span class="tag">ข้อ ${q.no}</span><span class="tag">${q.part} · LO ${q.lo} · ${q.level}</span><div class="q">${esc(q.q)}</div>
  ${q.opts.map((o,i)=>`<button class="opt ${a!==undefined?(i===q.ans?'ok':(i===a?'no':'')):''}" data-q="${q.no}" data-i="${i}" ${a!==undefined?'disabled':''}>${L[i]}. ${esc(o)}</button>`).join('')}
  ${a!==undefined?`<div class="fb ${a===q.ans?'ok':'no'}"><b>${a===q.ans?'ตอบตรงกับเฉลย':'ยังไม่ตรงกับเฉลย'}</b> ผู้เรียนตอบ ${L[a]}<br>${esc(q.why)}</div>`:''}</div>`});
 h+=`<div class="row noprint"><button class="btn" id="qr">ล้างคำตอบทั้งหมด</button></div>`;
 $('#main').innerHTML=h;
 const n=Object.keys(st).length,ok=D.quiz.filter(q=>st[q.no]===q.ans).length;
 $('#qs').innerHTML=`<div class="box"><span class="score">${ok} จาก ${n}</span> ข้อที่ตอบแล้ว (ทั้งหมด ${D.quiz.length} ข้อ)<div class="bar" style="margin-top:6px"><i style="width:${n?ok/n*100:0}%"></i></div>${byLO(st)}</div>`;
 document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const s=store.get('quiz')||{};s[b.dataset.q]=+b.dataset.i;store.set('quiz',s);const y=window.scrollY;quiz();window.scrollTo(0,y)});
 $('#qr').onclick=()=>{store.set('quiz',{});quiz()};
}
function byLO(st){const g={};D.quiz.forEach(q=>{g[q.lo]=g[q.lo]||[0,0];if(st[q.no]!==undefined){g[q.lo][1]++;if(st[q.no]===q.ans)g[q.lo][0]++}});
 return `<div class="tw"><table><tr><th>LO</th><th>ตรงกับเฉลย</th></tr>${Object.entries(g).map(([k,v])=>`<tr><td>LO ${k}</td><td>${v[0]} จาก ${v[1]} ข้อที่ตอบ</td></tr>`).join('')}</table></div>`}
/* ---------- self check ---------- */
function self(){const st=store.get('self')||{};const n=D.selfcheck.filter(r=>st[r.lo]).length;
 let h=hd('ตารางตรวจสอบตนเอง','ประเมินตนเองตาม LO','ติ๊กเมื่อมีหลักฐานว่าบรรลุแล้ว หากยังไม่บรรลุ ให้กลับไปอ่านหัวข้อที่ระบุ')+`
 <div class="box"><span class="score">${Math.round(n/D.selfcheck.length*100)}%</span> บรรลุแล้ว ${n} จาก ${D.selfcheck.length} LO<div class="bar" style="margin-top:6px"><i style="width:${n/D.selfcheck.length*100}%"></i></div></div>`;
 D.selfcheck.forEach(r=>h+=`<div class="card"><label class="ck"><input type="checkbox" data-lo="${r.lo}" ${st[r.lo]?'checked':''}><span><b>${r.lo}</b> <span class="tag">${r.level}</span><br>${esc(D.lo[r.lo]||'')}<br><span style="color:var(--mut)">หลักฐาน: ${esc(r.evidence)}</span><br><span style="color:var(--mut)">หากยังไม่บรรลุ อ่านหัวข้อ ${esc(r.goto)}</span></span></label></div>`);
 $('#main').innerHTML=h;
 document.querySelectorAll('[data-lo]').forEach(c=>c.onchange=()=>{const s=store.get('self')||{};s[c.dataset.lo]=c.checked;store.set('self',s);self()});
}
/* ---------- glossary ---------- */
function gloss(){let h=hd('บทที่ 4','อภิธานศัพท์',`ศัพท์ ${D.glossary.length} คำ เรียงตามอักษรไทย ค้นได้ทั้งคำไทยและอังกฤษ`)+`<input type="search" id="gs" placeholder="ค้นคำไทยหรืออังกฤษ"><div id="gl"></div>`;$('#main').innerHTML=h;
 const r=()=>{const s=$('#gs').value.trim().toLowerCase();$('#gl').innerHTML=[...D.glossary].sort((a,b)=>a.th.localeCompare(b.th,'th')).filter(g=>!s||(g.th+g.en+g.def_).toLowerCase().includes(s)).map(g=>`<div class="card"><b>${esc(g.th)}</b> <span style="color:var(--mut)">(${esc(g.en)})</span><br>${esc(g.def_)}</div>`).join('')||'<p>ไม่พบคำที่ค้น</p>'};
 $('#gs').oninput=r;r()}
show(store.get('tab')||'m1');
</script></body></html>'''
out = skin(page.replace('__CSS__', CSS).replace('__EXTRA__', EXTRA_CSS).replace('__GATE__', GATE).replace('__GATEJS__', GATE_JS)
       .replace('__DATA__', DATA).replace('__HASH__', GATE_HASH).replace('__LOGO__', LOGO))
(ROOT.parent / 'docs/ch04.html').write_text(out, encoding='utf-8')
import qrcode
qrcode.make('https://drvitpd.github.io/forensic-accounting-textbook/ch04.html', border=1, box_size=12).save(ROOT.parent / 'docs/qr/ch04.png')
print('ok', len(out))
