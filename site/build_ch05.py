#!/usr/bin/env python3
"""สร้างหน้าแอปประจำบทที่ 5 (ฉบับผู้เรียน) จาก data/ch05.json และ data/ch05_modules.json
โครงหน้า หน้ากั้นรหัส แบบทดสอบ ประเมินตนเอง และอภิธานศัพท์ ใช้ชุดเดียวกับแอป 04 (ดึงจาก build_ch04.py)"""
import json, hashlib, pathlib, base64, re
from theme import skin, CSS as THEME_CSS
ROOT = pathlib.Path(__file__).parent
N, NN = '5', '05'
TITLE = 'แอป 05 ทดสอบวงจรจัดซื้อถึงจ่ายเงิน'
app4 = (ROOT / 'build_ch04.py').read_text(encoding='utf-8')
src1 = (ROOT / 'build_app.py').read_text(encoding='utf-8')
GATE = src1[src1.index('<div id="gate">'):src1.index('<div class="brand">')].replace('แอป 01 จำแนกงานนิติวิทยา', TITLE)
GATE_JS = src1[src1.index('/* ---------- gate ---------- */'):src1.index('/* ---------- tabs ---------- */')]
COMMON = app4[app4.index('/* ---------- quiz ---------- */'):app4.index("show(store.get('tab')||'m1');")]
COMMON = COMMON.replace("'LO 4.1 ถึง 4.5'", "'LO 5.1 ถึง 5.5'").replace("hd('บทที่ 4'", "hd('บทที่ 5'")
d = json.load(open(ROOT / f'data/ch{NN}.json')); m = json.load(open(ROOT / f'data/ch{NN}_modules.json'))
GATE_HASH = hashlib.sha256(b'LOCKED-BY-CHAPTER').hexdigest()  # หน้ากั้นเดิมถูกตัดออกโดย site/lock_apps.py
DATA = json.dumps({**d, **m}, ensure_ascii=False)
LOGO = 'data:image/png;base64,' + base64.b64encode(open(ROOT / 'img/logo_q.png', 'rb').read()).decode()
EXTRA_CSS = '<style>.opt.sel{border-color:var(--navy);background:var(--b1)}.warn{color:#8a2f25;font-weight:600}input[type=range]{width:100%;max-width:520px;display:block}.keys{display:flex;gap:8px;flex-wrap:wrap}.keys label{border:1px solid var(--line);border-radius:8px;padding:6px 10px;background:#fff}</style>'

MODS = r'''
/* ---------- tabs ---------- */
const TABS=[['m1','1','จับคู่ผู้ขายกับพนักงาน'],['m2','2','ตัวคำนวณเงินที่จ่ายเกิน'],['m3','3','คัดแยกคำขอเบิก'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function found1(){const k=(store.get('m1')||{}).keys||[];return D.pairs.filter(p=>k.includes(p.key))}
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1'){return D.pairs.every(p=>(st.c||{})[p.id]&&st.c[p.id].checked)}
 if(k==='m2')return !!(store.get('m2'));
 if(k==='m3')return D.claims.every(v=>st[v.id]&&st[v.id].checked);
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function alertBox(el,msg){let n=el.parentNode.querySelector('.err');if(!n){n=document.createElement('span');n.className='err';n.style.marginLeft='8px';el.parentNode.appendChild(n)}n.textContent=msg}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const f3=x=>x.toLocaleString('th-TH',{minimumFractionDigits:3,maximumFractionDigits:3});
/* ---------- module 1 ---------- */
function m1(){const st=store.get('m1')||{};const keys=st.keys||[];const c=st.c||{};const F=found1();
 let h=hd('โมดูล 1 จาก 3','จับคู่ผู้ขายกับพนักงาน','เลือกเกณฑ์จับคู่ระหว่างแฟ้มข้อมูลหลักผู้ขายกับแฟ้มบุคคล แล้วจัดคู่ที่พบเป็น ตรวจต่อ หรือ ผลบวกลวงหลังตรวจ ทุกเกณฑ์ต้องเลือกครบจึงเห็นคู่ทั้งหมด',['LO 5.4','หัวข้อ 5.2 และ 5.6.2 ตารางที่ 5.9','ผลงาน: คู่ที่ควรตรวจต่อใน FA-5.1'])+`
 <div class="box o">ทนายความอนุมัติให้ทีมเทียบข้อมูลพนักงานตามขอบเขตงานแล้ว (เรื่องเปิดบท) ข้อมูลบุคคลในโมดูลนี้สมมติทั้งหมด คำว่า "ตรวจต่อ" หมายถึงคู่ที่ควรหาหลักฐานเพิ่ม ไม่ได้หมายความว่าบุคคลใดกระทำผิด</div>
 <div class="card"><b>เกณฑ์จับคู่</b><div class="keys" style="margin-top:6px">${Object.entries(D.KEYS).map(([k,l])=>`<label><input type="checkbox" data-key="${k}" ${keys.includes(k)?'checked':''}> ${l}</label>`).join('')}</div>
 <p class="mini">พบ ${F.length} คู่จากเกณฑ์ที่เลือก${keys.length<4?' · ยังมีเกณฑ์ที่ไม่ได้เลือก':''}</p></div>`;
 F.forEach(p=>{const a=c[p.id]||{};const done=a.checked;const ok=a.v===p.a;
  h+=`<div class="card"><span class="tag">${p.id}</span><span class="tag">${D.KEYS[p.key]}</span><p><b>${esc(p.v)}</b> กับ <b>${esc(p.e)}</b><br>${esc(p.what)}</p>
  <div class="seg">${Object.entries(D.PCAT).map(([k,l])=>`<button class="btn ${a.v===k?'on':''}" data-p="${p.id}" data-v="${k}" ${done?'disabled':''}>${l}</button>`).join('')}</div>
  <div class="row noprint" style="margin-top:10px">${done?`<button class="btn" data-pr="${p.id}">ทำข้อนี้ใหม่</button>`:`<button class="btn p" data-pc="${p.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${D.PCAT[p.a]}<br>${esc(p.why)}</div>`:''}</div>`});
 const fol=D.pairs.filter(p=>p.a==='f'&&c[p.id]&&c[p.id].checked);
 h+=`<h3 class="section">ผลงาน: คู่ที่ควรตรวจต่อใน FA-5.1</h3>${fol.length?`<div class="tw"><table id="t1" class="wide"><tr><th>คู่</th><th>ข้อมูลที่ตรงกัน</th><th>การทดสอบถัดไป</th></tr>${fol.map(p=>`<tr><td>${esc(p.v)} กับ ${esc(p.e)}</td><td>${D.KEYS[p.key]}</td><td>ข้อมูลนิติบุคคล การส่งมอบ และประวัติการแก้ไขข้อมูลหลักผู้ขาย (FA-5.1)</td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`:'<p class="mini">ตรวจคำตอบคู่ที่พบเพื่อสร้างรายการ</p>'}
 <p class="mini">เลขที่แบบ FA-5.1 · เวอร์ชัน 1.0 · ธันวาคม 2569 · เป็นแนวทางขั้นต่ำ ผู้ใช้ควรปรับตามลักษณะธุรกิจและความเสี่ยง</p>
 <div class="box g">ใช้ผลงานนี้ตอบอัตนัยข้อ 3 และกรณีศึกษาที่ 2 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const get=()=>store.get('m1')||{};
 document.querySelectorAll('[data-key]').forEach(x=>x.onchange=()=>{const s=get();const z=new Set(s.keys||[]);x.checked?z.add(x.dataset.key):z.delete(x.dataset.key);s.keys=[...z];store.set('m1',s);keep(m1)});
 document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const s=get();s.c=s.c||{};s.c[b.dataset.p]={v:b.dataset.v};store.set('m1',s);keep(m1)});
 document.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{const s=get();const a=(s.c||{})[b.dataset.pc];if(!a){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;store.set('m1',s);keep(m1)});
 document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const s=get();delete s.c[b.dataset.pr];store.set('m1',s);keep(m1)});
}
/* ---------- module 2 ---------- */
function calc(p){const fair=p.buy/(1+p.mk/100);const up=p.buy-fair;const sv=fair*p.sv/100;return {fair,up,sv,lo:up-sv,wrong:p.buy*p.mk/100}}
function m2(){const C=D.calc;const p=Object.assign({buy:C.buy,mk:C.mk,sv:C.sv,base:false},store.get('m2')||{});const r=calc(p);
 const def=p.buy===C.buy&&p.mk===C.mk&&p.sv===C.sv;
 let h=hd('โมดูล 2 จาก 3','ตัวคำนวณเงินที่จ่ายเกินราคาที่เป็นธรรม','ปรับร้อยละส่วนต่างราคาและมูลค่าบริการส่วนเพิ่ม แล้วดูว่าช่วงเงินที่จ่ายเกินเปลี่ยนอย่างไร ค่าตั้งต้นตรงกับตัวอย่างที่ 5.2',['LO 5.3','หัวข้อ 5.6.3','ผลงาน: FA-5.2 ฉบับกรอกแล้ว'])+`
 <div class="box">ข้อเท็จจริงตอนที่ 5 (สมมติ): สินค้า 38 รหัสที่เทียบราคาได้ มูลค่าซื้อจากเอสพีวัสดุภัณฑ์ ${C.buy.toFixed(1)} ล้านบาท ราคาสูงกว่าราคาถัวเฉลี่ยของผู้ขายรายอื่นร้อยละ ${C.mk.toFixed(1)} ของราคาที่เป็นธรรม · ยอดที่เทียบราคาไม่ได้ ${C.nc.toFixed(1)} ล้านบาท · บริการส่งถึงหน้างานและเครดิต 60 วัน ทีมประเมินไว้ร้อยละ ${C.sv.toFixed(1)}</div>
 <div class="card">
 <div class="fld"><label>มูลค่าซื้อของสินค้าที่เทียบได้ (ล้านบาท): <b>${p.buy.toFixed(1)}</b></label><input type="range" min="100" max="200" step="0.1" value="${p.buy}" data-k="buy"></div>
 <div class="fld"><label>ส่วนต่างราคา (ร้อยละของราคาที่เป็นธรรม): <b>${p.mk.toFixed(1)}</b></label><input type="range" min="0" max="30" step="0.1" value="${p.mk}" data-k="mk"></div>
 <div class="fld"><label>มูลค่าบริการส่วนเพิ่ม (ร้อยละของราคาที่เป็นธรรม): <b>${p.sv.toFixed(1)}</b></label><input type="range" min="0" max="10" step="0.1" value="${p.sv}" data-k="sv"></div>
 <label class="ck"><input type="checkbox" id="base" ${p.base?'checked':''}> ลองคิดร้อยละจากราคาที่จ่าย (คูณ ${p.buy.toFixed(1)} ด้วยร้อยละ ${p.mk.toFixed(1)})</label>
 <div class="row noprint"><button class="btn" id="rs">กลับค่าตั้งต้นของตัวอย่างที่ 5.2</button></div></div>
 <div class="tw"><table class="wide"><tr><th>ขั้น</th><th>รายการ</th><th>การคำนวณ</th><th>ผล (ล้านบาท)</th></tr>
 <tr><td>1</td><td>ราคาที่เป็นธรรมของยอดที่เทียบได้</td><td>${p.buy.toFixed(1)} หารด้วย ${(1+p.mk/100).toFixed(3)}</td><td>${f3(r.fair)}</td></tr>
 <tr><td>2</td><td>ขอบบน: ส่วนเกินทั้งหมด</td><td>${p.buy.toFixed(1)} ลบ ${f3(r.fair)}</td><td>${f3(r.up)}</td></tr>
 <tr><td>3</td><td>มูลค่าบริการส่วนเพิ่ม</td><td>${f3(r.fair)} คูณร้อยละ ${p.sv.toFixed(1)}</td><td>${f3(r.sv)}</td></tr>
 <tr><td>4</td><td>ขอบล่าง: ส่วนเกินหลังหักบริการ</td><td>${f3(r.up)} ลบ ${f3(r.sv)}</td><td>${f3(r.lo)}</td></tr></table></div>
 ${r.lo<0?`<div class="fb no"><b>ขอบล่างติดลบ</b> มูลค่าบริการส่วนเพิ่มที่ประเมินสูงกว่าส่วนต่างราคา ข้อเท็จจริงนี้อธิบายส่วนต่างราคาได้ทั้งหมด ทีมควรทบทวนหลักฐานของบริการก่อนรายงานว่ากิจการจ่ายเกิน</div>`:`<div class="fb ok"><b>ช่วงเงินที่จ่ายเกิน ${f3(r.lo)} ถึง ${f3(r.up)} ล้านบาท</b><br>ขอบบนถือว่าส่วนต่างราคาทั้งหมดเป็นการจ่ายเกิน ขอบล่างหักมูลค่าบริการที่ผู้ขายรายอื่นไม่มี ยอด ${C.nc.toFixed(1)} ล้านบาทที่เทียบราคาไม่ได้ไม่รวมในช่วงนี้${def?' · ตรงกับตัวอย่างที่ 5.2':''}</div>`}
 ${p.base?`<div class="fb no"><b>ฐานผิด: ${p.buy.toFixed(1)} คูณร้อยละ ${p.mk.toFixed(1)} ได้ ${r.wrong.toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2})} ล้านบาท ซึ่งสูงเกินจริง</b> ร้อยละ ${p.mk.toFixed(1)} คิดจากราคาที่เป็นธรรม ไม่ใช่ราคาที่จ่าย จึงต้องหารด้วย ${(1+p.mk/100).toFixed(3)} ก่อน (ตัวอย่างที่ 5.2)</div>`:''}
 <h3 class="section">ผลงาน: FA-5.2 ตารางประมาณช่วงเงินที่จ่ายเกินราคาที่เป็นธรรม</h3>
 <div class="tw"><table id="t2" class="wide"><tr><th>ช่อง</th><th>สิ่งที่บันทึก</th><th>ค่าที่กรอก</th></tr>
 <tr><td>1</td><td>รหัสสินค้าที่เทียบได้ มูลค่าซื้อ และผู้ขายที่ใช้เทียบ</td><td>38 รหัส ${p.buy.toFixed(1)} ล้านบาท เทียบกับราคาถัวเฉลี่ยของผู้ขายรายอื่นในเดือนเดียวกัน</td></tr>
 <tr><td>2</td><td>ร้อยละส่วนต่างราคาเทียบกับราคาที่เป็นธรรม</td><td>ร้อยละ ${p.mk.toFixed(1)}</td></tr>
 <tr><td>3</td><td>ราคาที่เป็นธรรมและส่วนเกินทั้งหมด (ขอบบน)</td><td>${f3(r.fair)} และ ${f3(r.up)} ล้านบาท</td></tr>
 <tr><td>4</td><td>บริการส่วนเพิ่มแต่ละรายการ หลักฐาน และมูลค่า</td><td>ส่งถึงหน้างานและเครดิต 60 วัน ร้อยละ ${p.sv.toFixed(1)} = ${f3(r.sv)} ล้านบาท · หลักฐาน: คำชี้แจงฝ่ายจัดซื้อ (ควรมีเอกสารยืนยันเพิ่ม)</td></tr>
 <tr><td>5</td><td>ขอบล่างหลังหักบริการส่วนเพิ่ม</td><td>${f3(r.lo)} ล้านบาท</td></tr>
 <tr><td>6</td><td>ยอดที่เทียบไม่ได้ ผู้คำนวณ ผู้สอบทาน และที่เก็บสคริปต์</td><td>${C.nc.toFixed(1)} ล้านบาท ไม่ได้ทดสอบ · (กรอกเอง)</td></tr></table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <p class="mini">เลขที่แบบ FA-5.2 · เวอร์ชัน 1.0 · ธันวาคม 2569 · เป็นแนวทางขั้นต่ำ ผู้ใช้ควรปรับตามลักษณะธุรกิจและความเสี่ยง</p>
 <div class="box g">ใช้ตัวคำนวณนี้ตรวจคำตอบโจทย์คำนวณข้อ 1 อัตนัยข้อ 2 และกรณีศึกษาที่ 1 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const save=x=>{store.set('m2',x);keep(m2)};
 document.querySelectorAll('input[type=range]').forEach(e=>e.oninput=()=>{e.closest('.fld').querySelector('b').textContent=(+e.value).toFixed(1)});
 document.querySelectorAll('input[type=range]').forEach(e=>e.onchange=()=>{const x=Object.assign({},p);x[e.dataset.k]=+e.value;save(x)});
 $('#base').onchange=e=>{const x=Object.assign({},p);x.base=e.target.checked;save(x)};
 $('#rs').onclick=()=>save({buy:C.buy,mk:C.mk,sv:C.sv,base:false});
}
/* ---------- module 3 ---------- */
function m3(){const st=store.get('m3')||{};const V=D.claims,K=D.CAT;
 let h=hd('โมดูล 3 จาก 3','คัดแยกคำขอเบิก 20 รายการ','จัดคำขอเบิกแต่ละรายการเป็น ปกติ น่าสงสัย หรือต้องหาหลักฐานเพิ่ม แล้วกดตรวจคำตอบ แอปบอกแบบของการเบิกตาม ACFE และการทดสอบที่ควรใช้',['LO 5.2 และ 5.4','หัวข้อ 5.4 ตารางที่ 5.7','ผลงาน: ตารางผลคัดแยกพร้อมเหตุผล'])+`
 <div class="box o">คำขอเบิกในโมดูลนี้สมมติ วงเงินที่ผู้จัดการต้องอนุมัติคือ 3,000 บาทต่อรายการ คำว่า "น่าสงสัย" หมายถึงรายการที่ควรเลือกทดสอบก่อน ไม่ได้หมายความว่าผู้เบิกกระทำผิด</div>`;
 V.forEach(v=>{const a=st[v.id]||{};const done=a.checked;const ok=a.v===v.a;
  h+=`<div class="card"><span class="tag">${v.id}</span><span class="mini">${esc(v.who)} · ${esc(v.item)} · ${v.amt.toLocaleString('th-TH')} บาท</span><p>ข้อมูลประกอบ: ${esc(v.doc)}</p>
  <div class="seg">${Object.entries(K).map(([k,l])=>`<button class="btn ${a.v===k?'on':''}" data-v3="${v.id}" data-v="${k}" ${done?'disabled':''}>${l}</button>`).join('')}</div>
  <div class="row noprint" style="margin-top:10px">${done?`<button class="btn" data-r3="${v.id}">ทำข้อนี้ใหม่</button>`:`<button class="btn p" data-c3="${v.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${K[v.a]} · แบบ: ${esc(v.type)}<br>${esc(v.why)}</div>`:''}</div>`});
 const chk=V.filter(v=>st[v.id]&&st[v.id].checked);
 h+=`<h3 class="section">ผลงาน: ตารางผลคัดแยกพร้อมเหตุผล</h3><p>ตรวจแล้ว ${chk.length} จาก ${V.length} รายการ · ตรงกับแนวตอบ ${chk.filter(v=>st[v.id].v===v.a).length} รายการ</p>
 ${chk.length===V.length?`<div class="tw"><table id="t3" class="wide"><tr><th>รายการ</th><th>กลุ่มตามแนวตอบ</th><th>แบบ</th><th>การทดสอบ</th></tr>${V.filter(v=>v.a!=='n').map(v=>`<tr><td>${v.id} ${esc(v.item)} (${v.amt.toLocaleString('th-TH')} บาท)</td><td>${K[v.a]}</td><td>${esc(v.type)}</td><td>${esc(v.why)}</td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`:'<p class="mini">ตรวจคำตอบให้ครบ 20 รายการเพื่อดูตาราง</p>'}
 <h3 class="section">ก่อนส่งผลให้ทนายความ</h3><div class="card">${D.checks.map((c,i)=>`<label class="ck"><input type="checkbox" data-cl="${i}" ${(st._cl||[]).includes(i)?'checked':''}> ${esc(c)}</label>`).join('')}</div>
 <div class="box g">ใช้ผลงานนี้ตอบอัตนัยข้อ 1 และข้อ 4 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 document.querySelectorAll('[data-v3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};s[b.dataset.v3]={v:b.dataset.v};store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-c3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};const a=s[b.dataset.c3];if(!a){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-r3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};delete s[b.dataset.r3];store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-cl]').forEach(c=>c.onchange=()=>{const s=store.get('m3')||{};const z=new Set(s._cl||[]);c.checked?z.add(+c.dataset.cl):z.delete(+c.dataset.cl);s._cl=[...z];try{localStorage.setItem('fa05.m3',JSON.stringify(s))}catch(e){}});
}
'''

page = r'''<!DOCTYPE html>
<html lang="th"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#1F3864">
<title>__TITLE__ · การบัญชีนิติวิทยา</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
__CSS____EXTRA__</head><body>
__GATE__<div class="brand"><img src="__LOGO__" alt="Dr.VIT &amp; PD"><span>แอปประจำเล่ม<br>การบัญชีนิติวิทยา</span></div>
<header><div class="k">ตำรา การบัญชีนิติวิทยา · บทที่ 5 · QR 5.2</div>
<h1>__TITLE__</h1>
<p>ใช้ราว 40 นาที · ฝึก LO 5.3 ถึง 5.5 · อ่านหัวข้อ 5.2 5.4 และ 5.6 ก่อน</p>
<nav role="tablist" id="tabs"></nav></header>
<main id="main"></main>
<footer>เนื้อหาเป็นการถอดความของคณะผู้เขียน ไม่ใช่ถ้อยคำของมาตรฐานหรือตัวบทกฎหมาย แอปไม่สรุปว่าบุคคลใดกระทำผิดและไม่ให้คำปรึกษาทางกฎหมาย · กิจการ บุคคล และตัวเลขในแอปเป็นสมมติ · ฉบับต้นแบบ v0.1 ธันวาคม 2569<br>ดร.วิทยา อรุณศิริเพ็ชร อาจารย์พงษ์ธร ดวงปัญญา อาจารย์วิไล วัชรชัยสิริกุล และ รศ.ดร.อรุษ คงรุ่งโชค · Dr.VIT &amp; PD</footer>
<script>
const D=__DATA__, GATE_HASH='__HASH__';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem('fa__NN__.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('fa__NN__.'+k,JSON.stringify(v))}catch(e){}if(k!=='tab'){const a=document.querySelector('#tabs [aria-selected=true]');if(a)tabs(a.dataset.k)}}};
__GATEJS____MODS____COMMON__show(store.get('tab')||'m1');
</script></body></html>'''
out = skin(page.replace('__CSS__', THEME_CSS).replace('__EXTRA__', EXTRA_CSS).replace('__GATE__', GATE).replace('__GATEJS__', GATE_JS)
       .replace('__MODS__', MODS).replace('__COMMON__', COMMON).replace('__TITLE__', TITLE).replace('__NN__', NN)
       .replace('__DATA__', DATA).replace('__HASH__', GATE_HASH).replace('__LOGO__', LOGO))
(ROOT.parent / f'docs/ch{NN}.html').write_text(out, encoding='utf-8')
import qrcode
qrcode.make(f'https://drvitpd.github.io/forensic-accounting-textbook/ch{NN}.html', border=1, box_size=12).save(ROOT.parent / f'docs/qr/ch{NN}.png')
print('ok', len(out))
