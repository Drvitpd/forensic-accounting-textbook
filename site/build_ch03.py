#!/usr/bin/env python3
"""สร้างหน้าแอปประจำบทที่ 3 (ฉบับผู้เรียน) จาก data/ch03.json และ data/ch03_modules.json
สไตล์และหน้ากั้นรหัสใช้ชุดเดียวกับแอป 01 (ดึงจาก build_app.py)"""
import json, hashlib, pathlib, base64, re
from theme import skin, CSS as THEME_CSS
ROOT = pathlib.Path(__file__).parent
src = (ROOT / 'build_app.py').read_text(encoding='utf-8')
CSS = THEME_CSS
GATE = src[src.index('<div id="gate">'):src.index('<div class="brand">')].replace('แอป 01 จำแนกงานนิติวิทยา', 'แอป 03 จากข้อเท็จจริงสู่องค์ประกอบความผิด')
GATE_JS = src[src.index('/* ---------- gate ---------- */'):src.index('/* ---------- tabs ---------- */')]
d = json.load(open(ROOT / 'data/ch03.json')); m = json.load(open(ROOT / 'data/ch03_modules.json'))
GATE_CODE = 'LOCKED-BY-CHAPTER'  # หน้ากั้นเดิมถูกตัดออกโดย site/lock_apps.py แอปล็อกด้วยรหัสรายบท (ไม่เก็บรหัสใน repo)
GATE_HASH = hashlib.sha256(GATE_CODE.upper().encode()).hexdigest()
DATA = json.dumps({**d, **m}, ensure_ascii=False)
LOGO = 'data:image/png;base64,' + base64.b64encode(open(ROOT / 'img/logo_q.png', 'rb').read()).decode()
EXTRA_CSS = '<style>.opt.sel{border-color:var(--navy);background:var(--b1)}.dsel{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.dsel select{font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:8px}.warn{color:#8a2f25;font-weight:600}</style>'

page = r'''<!DOCTYPE html>
<html lang="th"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#1F3864">
<title>แอป 03 จากข้อเท็จจริงสู่องค์ประกอบความผิด · การบัญชีนิติวิทยา</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
__CSS____EXTRA__</head><body>
__GATE__<div class="brand"><img src="__LOGO__" alt="Dr.VIT &amp; PD"><span>แอปประจำเล่ม<br>การบัญชีนิติวิทยา</span></div>
<header><div class="k">ตำรา การบัญชีนิติวิทยา · บทที่ 3 · QR 3.2</div>
<h1>แอป 03 จากข้อเท็จจริงสู่องค์ประกอบความผิด</h1>
<p>ใช้ราว 45 นาที · ฝึก LO 3.3 3.4 และ 3.5 · อ่านหัวข้อ 3.2 3.3 และ 3.6 ก่อน</p>
<nav role="tablist" id="tabs"></nav></header>
<main id="main"></main>
<footer>เนื้อหาเป็นการถอดความของคณะผู้เขียน ไม่ใช่ถ้อยคำของมาตรฐานหรือตัวบทกฎหมาย แอปไม่ให้คำปรึกษาทางกฎหมาย · กิจการ บุคคล และตัวเลขในแอปเป็นสมมติ · ฉบับต้นแบบ v0.1 พฤศจิกายน 2569<br>ดร.วิทยา อรุณศิริเพ็ชร อาจารย์พงษ์ธร ดวงปัญญา อาจารย์วิไล วัชรชัยสิริกุล และ รศ.ดร.อรุษ คงรุ่งโชค · Dr.VIT &amp; PD</footer>
<script>
const D=__DATA__, GATE_HASH='__HASH__';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem('fa03.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('fa03.'+k,JSON.stringify(v))}catch(e){}if(k!=='tab'){const a=document.querySelector('#tabs [aria-selected=true]');if(a)tabs(a.dataset.k)}}};
__GATEJS__
/* ---------- tabs ---------- */
const TABS=[['m1','1','จับคู่องค์ประกอบ'],['m2','2','ตัวนับเวลา'],['m3','3','ผังตัดสินใจ NOCLAR'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return D.m1.every(j=>st[j.id]&&st[j.id].checked)&&D.base.every(j=>st[j.id]&&st[j.id].checked);
 if(k==='m2')return !!st.done;
 if(k==='m3')return ['A','B'].some(n=>D.steps.every(s=>((st[n]||{})[s.id]||{}).checked));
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
function m1(){const st=store.get('m1')||{};const E=D.E;
 let h=hd('โมดูล 1 จาก 3','จับคู่ข้อเท็จจริงกับองค์ประกอบความผิด','ส่วนที่ 1 เลือกฐานความผิดที่ใกล้ที่สุดของสถานการณ์สี่ข้อ ส่วนที่ 2 จับคู่ข้อเท็จจริงตอนที่ 2 ของเรื่องต่อเนื่องกับองค์ประกอบของมาตรา 353 แล้วกดตรวจคำตอบ แอปบอกเหตุผลและองค์ประกอบที่ยังขาดหลักฐาน',['LO 3.3','หัวข้อ 3.2.1 และตารางที่ 3.4','ผลงาน: ตารางองค์ประกอบพร้อมหลักฐาน'])+`
 <div class="box o">นักบัญชีนิติวิทยาหาหลักฐานให้ตรงกับแต่ละองค์ประกอบ แต่ไม่ตัดสินว่าองค์ประกอบครบแล้วหรือไม่ (หัวข้อ 3.2.1) ผลของโมดูลนี้จึงเป็นแผนหาหลักฐาน ไม่ใช่ข้อสรุปว่าใครกระทำผิด</div>
 <h3 class="section">ส่วนที่ 1 ฐานความผิดที่ใกล้ที่สุด</h3>`;
 D.base.forEach((j,i)=>h+=card(j,'สถานการณ์ที่ '+(i+1),'',j.text,D.BASE,st,j.a,[],j.why));
 h+=`<h3 class="section">ส่วนที่ 2 ข้อเท็จจริงตอนที่ 2 กับองค์ประกอบของมาตรา 353</h3><p class="mini">ข้อเท็จจริงทั้งหมดมาจากเรื่องต่อเนื่องตอนที่ 2 (บทที่ 2) ไม่มีตัวเลขใหม่</p>`;
 D.m1.forEach((j,i)=>h+=card(j,'ข้อเท็จจริงที่ '+(i+1),j.src,j.text,E,st,j.e,j.alt,j.why));
 h+=`<h3 class="section">ผลงาน: ตารางองค์ประกอบพร้อมหลักฐาน (ใช้กรอกช่อง 2 ของ FA-3.1)</h3>${table1(st)}<div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <div class="box g">ใช้ตารางนี้ตอบอัตนัยข้อ 2 และกรณีศึกษาที่ 1 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 document.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const s=store.get('m1')||{};s[b.dataset.j]={v:b.dataset.v};store.set('m1',s);keep(m1)});
 document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const s=store.get('m1')||{};const a=s[b.dataset.c];if(!a){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;store.set('m1',s);keep(m1)});
 document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const s=store.get('m1')||{};delete s[b.dataset.r];store.set('m1',s);keep(m1)});
}
function card(j,tag,src,text,opts,st,ans,alt,why){const a=st[j.id];const done=a&&a.checked;const ok=a&&(a.v===ans||alt.includes(a.v));
 return `<div class="card"><span class="tag">${tag}</span>${src?`<span class="mini">${esc(src)}</span>`:''}<p>${esc(text)}</p>
 <div class="seg">${Object.entries(opts).map(([k,l])=>`<button class="btn ${a&&a.v===k?'on':''}" data-j="${j.id}" data-v="${k}" ${done?'disabled':''}>${esc(l)}</button>`).join('')}</div>
 <div class="row noprint" style="margin-top:10px">${done?`<button class="btn" data-r="${j.id}">ทำข้อนี้ใหม่</button>`:`<button class="btn p" data-c="${j.id}">ตรวจคำตอบ</button>`}</div>
 ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${esc(opts[ans])}${alt.length?' (รับ '+alt.map(x=>opts[x]).join(' ')+' ด้วย)':''}<br>${esc(why)}</div>`:''}</div>`}
function table1(st){let r='';const chk=D.m1.filter(j=>st[j.id]&&st[j.id].checked);
 ['a','b','c','d'].forEach(k=>{const mine=chk.filter(j=>st[j.id].v===k);const key=D.m1.filter(j=>j.e===k||j.alt.includes(k));
  r+=`<tr><td>${esc(D.E[k])}</td><td>${mine.length?mine.map(j=>'ข้อ '+(D.m1.indexOf(j)+1)+(j.e===k||j.alt.includes(k)?'':' (ไม่ตรงแนวตอบ)')).join(', '):'–'}</td><td>${key.every(j=>st[j.id]&&st[j.id].checked)?esc(D.miss[k]):'ตรวจข้อเท็จจริงให้ครบก่อน'}</td></tr>`});
 const xs=chk.filter(j=>st[j.id].v==='x');
 r+=`<tr><td>${esc(D.E.x)}</td><td>${xs.length?xs.map(j=>'ข้อ '+(D.m1.indexOf(j)+1)).join(', '):'–'}</td><td>บันทึกเป็นข้อสังเกต</td></tr>`;
 return `<p>ตรวจแล้ว ${chk.length} จาก ${D.m1.length} ข้อเท็จจริง · ตรงกับแนวตอบ ${chk.filter(j=>st[j.id].v===j.e||j.alt.includes(st[j.id].v)).length} ข้อ</p><div class="tw"><table id="t1" class="wide"><tr><th>องค์ประกอบของมาตรา 353</th><th>ข้อเท็จจริงที่ผู้เรียนจับคู่</th><th>หลักฐานที่ยังต้องหา</th></tr>${r}</table></div>`}
/* ---------- module 2 ---------- */
const TM=['','มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'],DIM=[0,31,28,31,30,31,30,31,31,30,31,30,31];
const fmt=d=>d?`${d[0]} ${TM[d[1]]} 25X${d[2]}`:'–', ord=d=>d[2]*400+d[1]*32+d[0];
function addM(d,n){let m=d[1]+n,y=d[2];while(m>12){m-=12;y++}return [Math.min(d[0],DIM[m]),m,y]}
function addD(d,n){let [a,m,y]=d;for(let i=0;i<n;i++){a++;if(a>DIM[m]){a=1;m++;if(m>12){m=1;y++}}}return [a,m,y]}
function diffD(a,b){let n=0,x=a.slice();while(ord(x)<ord(b)){x=addD(x,1);n++}return n}
function dsel(k,v,ymax){v=v||[1,1,0];return `<span class="dsel" data-d="${k}"><select data-p="0">${Array.from({length:31},(_,i)=>`<option ${v[0]===i+1?'selected':''}>${i+1}</option>`).join('')}</select><select data-p="1">${TM.slice(1).map((t,i)=>`<option value="${i+1}" ${v[1]===i+1?'selected':''}>${t}</option>`).join('')}</select><select data-p="2">${Array.from({length:ymax+1},(_,i)=>`<option value="${i}" ${v[2]===i?'selected':''}>25X${i}</option>`).join('')}</select></span>`}
function m2(){const s=store.get('m2')||{know:[10,3,2],aud:null,rep:null,close:[31,12,1]};
 const fix=d=>d&&[Math.min(d[0],DIM[d[1]]),d[1],d[2]];['know','aud','rep','close'].forEach(k=>s[k]=fix(s[k]));
 let h=hd('โมดูล 2 จาก 3','ตัวนับเวลาตามกฎหมาย','ใส่วันที่บริษัทรู้เรื่องความผิดและรู้ตัวผู้กระทำ วันที่ผู้สอบบัญชีแจ้งคณะกรรมการตรวจสอบ และวันปิดบัญชี แอปคำนวณวันสิ้นสุดของกำหนดทั้งสามรายการและเตือนเมื่อแผนงานเลยกำหนด',['LO 3.4','หัวข้อ 3.2.2 และ 3.3','ผลงาน: FA-3.2 ฉบับกรอกแล้ว'])+`
 <div class="box r">ข้อควรระวัง: แอปนับแบบทั่วไปเพื่อการเรียนรู้ คือไม่นับวันแรก นับเดือนตามปฏิทิน และถ้าเดือนสุดท้ายไม่มีวันที่ตรงกัน ให้สิ้นสุดวันสุดท้ายของเดือน (ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 193/3 และ 193/5) คดีจริงต้องให้ทนายความยืนยันวันที่ และวันที่ "รู้" ของนิติบุคคลเป็นประเด็นที่ทนายความตัดสิน (ตัวอย่างที่ 3.1) ปีในแอปเป็นปีสัญลักษณ์และถือว่าไม่ใช่ปีอธิกสุรทิน</div>
 <div class="row" style="flex-wrap:wrap;gap:6px;margin:8px 0">${D.presets.map(p=>`<button class="btn" data-pre="${p.id}">${esc(p.name)}</button>`).join('')}</div>
 <div class="card"><div class="fld"><label><input type="checkbox" id="hk" ${s.know?'checked':''}> วันที่บริษัทรู้เรื่องความผิดและรู้ตัวผู้กระทำ (ความผิดอันยอมความได้)</label>${s.know?dsel('know',s.know,9):''}</div>
 <div class="fld"><label><input type="checkbox" id="ha" ${s.aud?'checked':''}> วันที่ผู้สอบบัญชีแจ้งคณะกรรมการตรวจสอบตามมาตรา 89/25</label>${s.aud?dsel('aud',s.aud,9):''}</div>
 <div class="fld"><label><input type="checkbox" id="hr" ${s.rep?'checked':''}> วันที่คาดว่ารายงานนิติวิทยาฉบับสมบูรณ์จะเสร็จ</label>${s.rep?dsel('rep',s.rep,9):''}</div>
 <div class="fld"><label>วันปิดบัญชีของรอบบัญชีที่ต้องการเก็บเอกสาร</label>${dsel('close',s.close,4)}</div>${s.note?`<p class="mini">${esc(s.note)}</p>`:''}</div>`;
 const rows=[],warn=[];
 if(s.know){const e=addM(s.know,3);rows.push(['ร้องทุกข์ความผิดอันยอมความได้','ป.อ. มาตรา 96',fmt(s.know)+' (รู้เรื่องและรู้ตัว)',fmt(e),'ทนายความ']);
  warn.push(`กำหนดสามเดือนเหลือ ${diffD(s.know,e)} วันนับจากวันที่รู้ครบ`);
  if(s.rep&&ord(s.rep)>ord(e))warn.push(`<span class="warn">รายงานฉบับสมบูรณ์ (${fmt(s.rep)}) เสร็จหลังวันสิ้นสุดกำหนดสามเดือน (${fmt(e)}) ทีมควรแจ้งทนายความทันที และแยกขั้นพิสูจน์การกระทำออกจากขั้นระบุตัวบุคคล (ข้อสรุปเชิงวิเคราะห์หัวข้อ 3.2.3)</span>`);
  else if(s.rep)warn.push('รายงานฉบับสมบูรณ์เสร็จก่อนวันสิ้นสุดกำหนดสามเดือน แต่ทนายความควรยืนยันวันที่รู้ครบ');}
 if(s.aud){const e=addD(s.aud,30);rows.push(['รายงานผลการตรวจสอบเบื้องต้น','พ.ร.บ.หลักทรัพย์ฯ มาตรา 89/25',fmt(s.aud)+' (ผู้สอบบัญชีแจ้ง)',fmt(e),'คณะกรรมการตรวจสอบ']);warn.push(`กำหนด 30 วันนับวันถัดจาก ${fmt(s.aud)} และสิ้นสุด ${fmt(e)} หากไม่รายงานหรือผลไม่เป็นที่พอใจ ผู้สอบบัญชีรายงาน ก.ล.ต. เอง (หัวข้อ 3.3.3)`)}
 const ce=[s.close[0],s.close[1],s.close[2]+5];warn.push(`เอกสารของรอบบัญชีที่ปิดวันที่ ${fmt(s.close)} ต้องเก็บไม่น้อยกว่าห้าปี คือไม่ก่อน ${fmt(ce)} ทีมจึงขอเอกสารย้อนหลังได้ภายในระยะนี้ (โจทย์คำนวณข้อ 2)`);rows.push(['เก็บรักษาบัญชีและเอกสาร','พ.ร.บ.การบัญชี มาตรา 14',fmt(s.close)+' (วันปิดบัญชี)','ไม่ก่อน '+fmt(ce)+' (ห้าปี)','ฝ่ายบัญชี']);
 h+=`<h3 class="section">ผลงาน: FA-3.2 ตารางกำหนดเวลาทางกฎหมาย</h3><div class="tw"><table id="t2" class="wide"><tr><th>กำหนด</th><th>ฐานกฎหมาย</th><th>จุดเริ่มนับ</th><th>วันสิ้นสุด</th><th>ผู้รับผิดชอบ</th></tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>
 <div class="fb ${warn.some(w=>w.includes('warn'))?'no':'ok'}">${warn.join('<br>')||'เลือกวันที่เพื่อดูผล'}</div>
 <div class="row noprint"><button class="btn p" id="sv">${s.done?'บันทึกแล้ว':'บันทึกลง FA-3.2'}</button><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <p class="mini">เลขที่แบบ FA-3.2 · เวอร์ชัน 1.0 · พฤศจิกายน 2569 · เป็นแนวทางขั้นต่ำ วันสิ้นสุดของกำหนดทุกรายการควรให้ทนายความยืนยัน</p>
 <div class="box g">ใช้ตัวนับนี้ตรวจคำตอบโจทย์คำนวณข้อ 1 และ 2 และกรณีศึกษาที่ 2 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const save=x=>{store.set('m2',x);keep(m2)};
 document.querySelectorAll('.dsel select').forEach(e=>e.onchange=()=>{const x=store.get('m2')||s;const k=e.parentNode.dataset.d;x[k]=x[k]||[1,1,0];x[k][+e.dataset.p]=+e.value;x.done=false;delete x.note;save(x)});
 [['hk','know',[1,3,2]],['ha','aud',[1,3,2]],['hr','rep',[1,6,2]]].forEach(([id,k,d])=>$('#'+id).onchange=e=>{const x=store.get('m2')||s;x[k]=e.target.checked?d:null;x.done=false;save(x)});
 document.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>{const p=D.presets.find(p=>p.id===b.dataset.pre);save({know:p.know,aud:p.aud,rep:p.rep,close:p.close,note:p.note,done:false})});
 $('#sv').onclick=()=>{const x=store.get('m2')||s;x.done=true;save(x)};
}
/* ---------- module 3 ---------- */
function m3(){const all=store.get('m3')||{sc:'A'};const sc=all.sc||'A';const st=all[sc]||{};const N=D.N[sc];
 let h=hd('โมดูล 3 จาก 3','ผังตัดสินใจ NOCLAR สำหรับผู้อำนวยการฝ่ายการเงิน','ตอบคำถามตามขั้นตอนของหมวด 260 ในหัวข้อ 3.6.3 ทีละขั้น ในฐานะผู้ประกอบวิชาชีพบัญชีอาวุโสในหน่วยงานธุรกิจ เขียนเหตุผลของการตัดสินใจทุกขั้น แอปชี้ข้อกำหนดที่เกี่ยวข้องในแต่ละทางแยก',['LO 3.5','หัวข้อ 3.6.3','ผลงาน: บันทึกเหตุผลการตัดสินใจ'])+`
 <div class="seg" style="margin:8px 0">${Object.entries(D.N).map(([k,v])=>`<button class="btn ${k===sc?'on':''}" data-sc="${k}">สถานการณ์ ${k==='A'?'1':'2'}</button>`).join('')}</div>
 <div class="box"><b>${esc(N.name)}</b><br>${esc(N.ctx)}</div>`;
 let open=true;
 D.steps.forEach((s,i)=>{if(!open)return;const a=st[s.id]||{};const done=a.checked;const ok=done&&a.v===s.ans[sc];
  h+=`<div class="card"><span class="tag">ขั้น ${i}</span><span class="mini">${esc(s.ref)}</span><div class="q">${esc(s.q)}</div>
  ${s.opts.map((o,k)=>`<button class="opt ${done?(k===s.ans[sc]?'ok':(k===a.v?'no':'')):(a.v===k?'sel':'')}" data-s="${s.id}" data-v="${k}" ${done?'disabled':''}>${esc(o)}</button>`).join('')}
  <div class="fld"><label for="r${s.id}">เหตุผลของการตัดสินใจ</label><textarea id="r${s.id}" data-why="${s.id}" placeholder="บันทึกเหตุผลและข้อเท็จจริงที่ใช้">${esc(a.r||'')}</textarea></div>
  <div class="row noprint">${done?`<button class="btn" data-rs="${s.id}">ทำขั้นนี้ใหม่</button>`:`<button class="btn p" data-ck="${s.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${esc(s.opts[s.ans[sc]])}<br>${esc(s.why[sc])}</div>`:''}</div>`;
  if(!done)open=false;
  if(done&&i===0&&a.v===0)open=false});
 h+=`<h3 class="section">ผลงาน: บันทึกเหตุผลการตัดสินใจ</h3><div class="tw"><table id="t3" class="wide"><tr><th>ขั้น</th><th>ข้อกำหนด</th><th>การตัดสินใจ</th><th>ตรงกับแนวตอบ</th><th>เหตุผลที่บันทึก</th></tr>${D.steps.map((s,i)=>{const a=st[s.id]||{};return `<tr><td>${i}</td><td>${esc(s.ref)}</td><td>${a.checked?esc(s.opts[a.v]):'–'}</td><td>${a.checked?(a.v===s.ans[sc]?'ใช่':'ไม่ใช่'):'–'}</td><td>${esc(a.r||'')}</td></tr>`}).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <div class="box r">ข้อควรระวัง: หมวด 260 เป็นกรอบการตัดสินใจ ไม่ใช่คำสั่งให้รายงานทุกเรื่องต่อรัฐ มาตรฐานที่ใช้ตัดสินคือบุคคลที่สามซึ่งมีความรอบรู้และใช้วิจารณญาณจะเห็นว่าดำเนินการอย่างเหมาะสมหรือไม่ (R260.18) บันทึกเหตุผลจึงสำคัญเท่ากับการตัดสินใจ</div>
 <h3 class="section">ก่อนปิดงาน</h3><div class="card">${D.checks.map((c,i)=>`<label class="ck"><input type="checkbox" data-cl="${i}" ${(all.cl||[]).includes(i)?'checked':''}> ${esc(c)}</label>`).join('')}</div>
 <div class="box g">ใช้บันทึกนี้ตอบกรณีศึกษาที่ 3 คำถามที่ 3 และ 4 และอัตนัยข้อ 4 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const get=()=>store.get('m3')||{sc:'A'},put=x=>store.set('m3',x);
 document.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const x=get();x.sc=b.dataset.sc;put(x);keep(m3)});
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const x=get();x[sc]=x[sc]||{};const a=x[sc][b.dataset.s]||{};a.v=+b.dataset.v;x[sc][b.dataset.s]=a;put(x);keep(m3)});
 document.querySelectorAll('[data-why]').forEach(t=>t.oninput=()=>{const x=get();x[sc]=x[sc]||{};const a=x[sc][t.dataset.why]||{};a.r=t.value;x[sc][t.dataset.why]=a;try{localStorage.setItem('fa03.m3',JSON.stringify(x))}catch(e){}});
 document.querySelectorAll('[data-ck]').forEach(b=>b.onclick=()=>{const x=get();const a=(x[sc]||{})[b.dataset.ck];if(!a||a.v===undefined){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;put(x);keep(m3)});
 document.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{const x=get();const i=D.steps.findIndex(s=>s.id===b.dataset.rs);D.steps.slice(i).forEach(s=>{if(x[sc]&&x[sc][s.id])delete x[sc][s.id].checked});put(x);keep(m3)});
 document.querySelectorAll('[data-cl]').forEach(c=>c.onchange=()=>{const x=get();const z=new Set(x.cl||[]);c.checked?z.add(+c.dataset.cl):z.delete(+c.dataset.cl);x.cl=[...z];try{localStorage.setItem('fa03.m3',JSON.stringify(x))}catch(e){}});
}
/* ---------- quiz ---------- */
const L='กขคง';
function quiz(){const st=store.get('quiz')||{};
 let h=hd('แบบทดสอบท้ายบท','เฉลยและเหตุผลรายตัวเลือก','ทำแบบทดสอบในเล่มให้ครบก่อน แล้วกดตัวเลือกที่ตอบไว้เพื่อดูเฉลยและเหตุผลจากเล่มเฉลย',['ปรนัย 20 ข้อ','LO 3.1 ถึง 3.5'])+`<div id="qs"></div>`;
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
function gloss(){let h=hd('บทที่ 3','อภิธานศัพท์',`ศัพท์ ${D.glossary.length} คำ เรียงตามอักษรไทย ค้นได้ทั้งคำไทยและอังกฤษ`)+`<input type="search" id="gs" placeholder="ค้นคำไทยหรืออังกฤษ"><div id="gl"></div>`;$('#main').innerHTML=h;
 const r=()=>{const s=$('#gs').value.trim().toLowerCase();$('#gl').innerHTML=[...D.glossary].sort((a,b)=>a.th.localeCompare(b.th,'th')).filter(g=>!s||(g.th+g.en+g.def_).toLowerCase().includes(s)).map(g=>`<div class="card"><b>${esc(g.th)}</b> <span style="color:var(--mut)">(${esc(g.en)})</span><br>${esc(g.def_)}</div>`).join('')||'<p>ไม่พบคำที่ค้น</p>'};
 $('#gs').oninput=r;r()}
show(store.get('tab')||'m1');
</script></body></html>'''
out = skin(page.replace('__CSS__', CSS).replace('__EXTRA__', EXTRA_CSS).replace('__GATE__', GATE).replace('__GATEJS__', GATE_JS)
       .replace('__DATA__', DATA).replace('__HASH__', GATE_HASH).replace('__LOGO__', LOGO))
(ROOT.parent / 'docs/ch03.html').write_text(out, encoding='utf-8')
import qrcode
qrcode.make('https://drvitpd.github.io/forensic-accounting-textbook/ch03.html', border=1, box_size=12).save(ROOT.parent / 'docs/qr/ch03.png')
print('ok', len(out))
