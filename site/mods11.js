/* ---------- tabs ---------- */
const TABS=[['m1','1','รายได้ไม่ทราบแหล่ง'],['m2','2','ทะเบียนพยานและค่าแฮช'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!st.hoardSeen;
 if(k==='m2')return (st.rows||[]).length>0;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const fb=x=>(x<0?'−':'')+Math.abs(Math.round(x)).toLocaleString('th-TH');
/* ---------- module 1: วิธีพิสูจน์รายได้โดยอ้อม ---------- */
function calc(P){
 const nw0=P.a1-P.l1+P.hoard, nw1=P.a2-P.l2;
 const r1=(nw1-nw0)+P.pers-P.known-P.nonInc;
 const r2=(P.buy+P.pers)-P.loan-P.known-P.nonInc-P.hoard;
 const r3=P.dep-P.trf-P.loan+P.cash-P.known-P.nonInc-P.hoard;
 return {nw0,nw1,r1,r2,r3}}
function m1(){const st=store.get('m1')||{};const P=Object.assign({},D.M1,st.p||{});
 const R=calc(P), B=calc(Object.assign({},P,{hoard:0}));
 const F=[['a1','สินทรัพย์ต้นงวด (ราคาทุน)'],['l1','หนี้สินต้นงวด'],['a2','สินทรัพย์ปลายงวด (ราคาทุน)'],['l2','หนี้สินปลายงวด'],['pers','ค่าใช้จ่ายส่วนตัวของงวด'],['known','รายได้ที่ทราบแหล่ง'],['buy','การซื้อสินทรัพย์ของงวด'],['loan','เงินกู้ใหม่สุทธิ'],['dep','เงินฝากทุกบัญชีรวม'],['trf','รายการโอนระหว่างบัญชีของตนเอง'],['cash','รายจ่ายเงินสดที่ไม่ผ่านบัญชี'],['nonInc','เงินที่ไม่ใช่รายได้อื่น (มรดก เงินที่ได้รับจากการให้โดยเสน่หา)']];
 const fld=(id,l,v)=>`<div class="fld"><label for="${id}">${l}</label><input type="number" id="${id}" value="${v}" step="10000" min="0"></div>`;
 const rows=[['ความมั่งคั่งสุทธิ',`(${fb(R.nw1)} − ${fb(R.nw0)}) + ${fb(P.pers)} − ${fb(P.known)}${P.nonInc?' − '+fb(P.nonInc):''}`,R.r1,B.r1],
  ['รายจ่าย',`(${fb(P.buy)} + ${fb(P.pers)}) − ${fb(P.loan)} − ${fb(P.known)}${P.nonInc?' − '+fb(P.nonInc):''}${P.hoard?' − '+fb(P.hoard):''}`,R.r2,B.r2],
  ['เงินฝาก',`${fb(P.dep)} − ${fb(P.trf)} − ${fb(P.loan)} + ${fb(P.cash)} − ${fb(P.known)}${P.nonInc?' − '+fb(P.nonInc):''}${P.hoard?' − '+fb(P.hoard):''}`,R.r3,B.r3]];
 const vals=[R.r1,R.r2,R.r3], spread=Math.max(...vals)-Math.min(...vals);
 const drop=B.r1?((B.r1-R.r1)/B.r1*100):0;
 let h=hd('โมดูล 1 จาก 2','วิธีพิสูจน์รายได้โดยอ้อมสามวิธี','กรอกข้อมูลของผู้ถูกกล่าวหา แอปคำนวณรายได้ไม่ทราบแหล่งด้วยวิธีวิเคราะห์ความมั่งคั่งสุทธิ วิธีวิเคราะห์รายจ่าย และวิธีวิเคราะห์เงินฝากพร้อมกัน แล้วให้ทดสอบความไวต่อข้อต่อสู้เรื่องเงินสดที่เก็บสะสม',['LO 11.5','หัวข้อ 11.6','เครื่องมือ FA-11.2'])+`
 <div class="box o">ข้อมูลตั้งต้นเป็นตัวเลขสมมติของตัวอย่างที่ 11.2 (หน่วย: บาท) ผลคำนวณเป็นพยานแวดล้อม ไม่พิสูจน์ว่าเงินมาจากการทุจริต และไม่สรุปว่าบุคคลใดกระทำผิด</div>
 <div class="card"><div class="grid2">${F.map(([k,l])=>fld(k,l,P[k])).join('')}</div>
 <div class="row noprint"><button class="btn" id="rst">กลับค่าตัวอย่างที่ 11.2</button></div></div>
 <h3 class="section">ผลคำนวณ</h3>
 <div class="tw"><table id="t1" class="wide"><tr><th>วิธี</th><th>การคำนวณ (บาท)</th><th>รายได้ไม่ทราบแหล่ง (บาท)</th><th>ก่อนหักเงินสดที่อ้างว่าเก็บสะสม (บาท)</th></tr>
 ${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><b>${fb(r[2])}</b></td><td>${fb(r[3])}</td></tr>`).join('')}</table></div>
 <div class="fb ${spread===0?'ok':'no'}">${spread===0?'<b>ทั้งสามวิธีให้ผลเท่ากัน</b> เพราะเป็นสมการเดียวกันที่จัดรูปต่างกัน และใช้ข้อมูลชุดเดียวกัน':`<b>ผลต่างระหว่างวิธี ${fb(spread)} บาท</b> ในงานจริงผลมักต่างกันเพราะข้อมูลแต่ละด้านครบไม่เท่ากัน ให้หาว่ารายการใดอยู่ในวิธีหนึ่งแต่ขาดจากอีกวิธี แล้วบันทึกพยานของรายการนั้นในทะเบียนพยาน`}</div>
 <h3 class="section">ทดสอบความไว: ข้อต่อสู้เรื่องเงินสดที่เก็บสะสม (Cash Hoard Defense)</h3>
 <div class="card"><div class="fld"><label for="hoard">เงินสดที่ผู้ถูกกล่าวหาอ้างว่าเก็บไว้ก่อนต้นงวด: <b>${fb(P.hoard)}</b> บาท</label><input type="range" id="hoard" min="0" max="2000000" step="50000" value="${P.hoard}"></div>
 <div class="row noprint"><button class="btn" id="h1m">ใช้ 1,000,000 บาท ตามหัวข้อ 11.6.3</button><button class="btn" id="h0">ไม่มีข้อต่อสู้</button></div></div>
 <div class="fb ${P.hoard?'no':'ok'}">${P.hoard?`ถ้าพิสูจน์ได้ว่ามีเงินสด ${fb(P.hoard)} บาทจริง รายได้ไม่ทราบแหล่งตามวิธีวิเคราะห์ความมั่งคั่งสุทธิลดจาก ${fb(B.r1)} เป็น ${fb(R.r1)} บาท หรือลดลงร้อยละ ${drop.toLocaleString('th-TH',{maximumFractionDigits:2})} ทีมจึงต้องตรวจพยานที่ตัดข้อต่อสู้นี้ เช่น การยื่นภาษีย้อนหลัง การกู้ยืมในช่วงที่อ้างว่ามีเงินสด และรูปแบบการใช้จ่ายในอดีต`:'ยังไม่มีข้อต่อสู้ เลื่อนแถบเพื่อดูว่าผลเปลี่ยนเท่าใดเมื่อผู้ถูกกล่าวหาอ้างว่ามีเงินสดเก็บไว้'}</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <p class="mini">ผลงานนี้ใช้กรอกแถว ผล และ การทดสอบความไว ของเครื่องมือ FA-11.2 · แถว พยานของแต่ละรายการ ให้ใส่รหัสพยานจากโมดูล 2</p>`;
 $('#main').innerHTML=h;
 const save=p=>{const s=store.get('m1')||{};s.p=Object.assign({},s.p||{},p);if(p.hoard!==undefined&&p.hoard>0)s.hoardSeen=true;store.set('m1',s);keep(m1)};
 F.forEach(([k])=>{const el=document.getElementById(k);el.onchange=()=>{const v=Number(el.value);if(!isFinite(v)||v<0){el.value=P[k];return}save({[k]:v})}});
 $('#hoard').oninput=e=>save({hoard:Number(e.target.value)});
 $('#h1m').onclick=()=>save({hoard:1000000});$('#h0').onclick=()=>save({hoard:0});
 $('#rst').onclick=()=>{const s=store.get('m1')||{};s.p={};store.set('m1',s);keep(m1)}}
/* ---------- module 2: ทะเบียนพยานหลักฐานและค่าแฮช ---------- */
async function sha256(file){const buf=await file.arrayBuffer();const d=await crypto.subtle.digest('SHA-256',buf);return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const kb=n=>n<1024?n+' ไบต์':n<1048576?(n/1024).toLocaleString('th-TH',{maximumFractionDigits:1})+' KB':(n/1048576).toLocaleString('th-TH',{maximumFractionDigits:1})+' MB';
const EL=['การลักทรัพย์','การปกปิด','การแปลงทรัพย์'];
function m2(){const st=store.get('m2')||{};const rows=st.rows||[];const cur=st.cur||null;const nid='E-'+String(rows.length+1).padStart(2,'0');
 const f=(id,l,ph,v)=>`<div class="fld"><label for="${id}">${l}</label><input type="text" id="${id}" placeholder="${ph}" value="${esc(v||'')}"></div>`;
 let h=hd('โมดูล 2 จาก 2','ทะเบียนพยานหลักฐานและค่าแฮช','เลือกไฟล์ในเครื่องของตนเอง แอปคำนวณค่าแฮช SHA-256 แล้วสร้างบรรทัดทะเบียนพยานหลักฐานตามเครื่องมือ FA-11.1 เมื่อต้องการตรวจซ้ำ ให้เลือกไฟล์เดิมอีกครั้งแล้วเทียบค่าแฮช',['LO 11.3','หัวข้อ 11.4','เครื่องมือ FA-11.1'])+`
 <div class="box o">แอปอ่านไฟล์ในเบราว์เซอร์เท่านั้น ไม่ส่งไฟล์หรือค่าแฮชออกจากเครื่อง ทะเบียนเก็บไว้ในเบราว์เซอร์เครื่องนี้ ให้คัดลอกหรือพิมพ์เก็บในแฟ้มงานทุกครั้ง ค่าแฮชพิสูจน์ได้ว่าไฟล์ไม่เปลี่ยนแปลงนับแต่คำนวณ แต่ไม่พิสูจน์ว่าใครสร้างไฟล์หรือเนื้อหาเป็นความจริง</div>
 <div class="card"><div class="fld"><label for="fi">1. เลือกไฟล์พยาน</label><input type="file" id="fi"></div>
 <div id="hs">${cur?`<p class="mini">ไฟล์: <b>${esc(cur.name)}</b> · ${kb(cur.size)} · แก้ไขล่าสุด ${new Date(cur.mod).toLocaleString('th-TH')}</p><p class="mini" style="word-break:break-all">SHA-256: <code>${cur.hash}</code></p>`:'<p class="mini">ยังไม่ได้เลือกไฟล์</p>'}</div>
 <p class="mini" style="margin-top:6px">2. กรอกรายละเอียดตามเขตข้อมูลของเครื่องมือ FA-11.1 รหัสพยานถัดไปคือ <b>${nid}</b></p>
 <div class="grid2">${f('ds','คำบรรยาย','ชนิดของพยาน จำนวน ช่วงเวลาที่ครอบคลุม',cur&&cur.ds)}${f('src','แหล่งและวิธีได้มา','ผู้ส่งมอบ สถานที่ ฐานสิทธิหรืออำนาจ')}${f('loc','สถานที่เก็บ','ตู้หรือเครื่องจัดเก็บ ผู้มีสิทธิเข้าถึง')}${f('frm','ส่งมอบ: ผู้ส่ง','ชื่อและตำแหน่ง')}${f('to','ส่งมอบ: ผู้รับ','ชื่อและตำแหน่ง')}${f('why','เหตุผลและสภาพของพยาน','เช่น ส่งให้ทีมทำสำเนา ซองปิดผนึก')}${f('lim','ข้อจำกัด','สิ่งที่พยานชิ้นนี้พิสูจน์ไม่ได้')}
 <div class="fld"><label for="el">องค์ประกอบที่พยานเกี่ยวข้อง</label><select id="el">${EL.map(x=>`<option>${x}</option>`).join('')}</select></div></div>
 <div class="row noprint"><button class="btn" id="add" ${cur?'':'disabled'}>3. เพิ่มลงทะเบียนเป็น ${nid}</button></div></div>
 <h3 class="section">ทะเบียนพยานหลักฐาน</h3>
 ${rows.length?`<div class="tw"><table id="t2" class="wide"><tr><th>รหัสพยาน</th><th>คำบรรยาย</th><th>แหล่งและวิธีได้มา</th><th>ค่าแฮช SHA-256</th><th>สถานที่เก็บ</th><th>การส่งมอบ</th><th>องค์ประกอบ</th><th>ข้อจำกัด</th><th>ตรวจซ้ำ</th></tr>
 ${rows.map((r,i)=>`<tr><td>${r.id}</td><td>${esc(r.ds||r.name)}<br><span class="mini">${esc(r.name)} · ${kb(r.size)}</span></td><td>${esc(r.src)}</td><td style="word-break:break-all;font-family:monospace;font-size:12px">${r.hash}<br><span class="mini">คำนวณ ${new Date(r.at).toLocaleString('th-TH')}</span>${(r.checks||[]).map(c=>`<br><span class="mini">ตรวจซ้ำ ${new Date(c.at).toLocaleString('th-TH')}: ${c.ok?'ตรงกัน':'<b class="warn">ไม่ตรง</b>'}</span>`).join('')}</td><td>${esc(r.loc)}</td><td>${esc(r.frm)}${r.to?' ถึง '+esc(r.to):''}<br><span class="mini">${new Date(r.at).toLocaleString('th-TH')} · ${esc(r.why)}</span></td><td>${r.el}</td><td>${esc(r.lim)}</td><td class="noprint"><label class="btn" style="display:inline-block">เลือกไฟล์<input type="file" data-re="${i}" style="display:none"></label></td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" id="csv">ดาวน์โหลด CSV</button><button class="btn" onclick="print()">พิมพ์</button><button class="btn" id="clr">ล้างทะเบียน</button></div>`:'<p class="mini">ยังไม่มีรายการ</p>'}
 <div id="msg"></div>
 <p class="mini">ถ้าค่าแฮชตอนตรวจซ้ำไม่ตรงกับค่าเดิม ให้หยุดใช้สำเนานั้น ตรวจบันทึกการครอบครอง แล้วทำสำเนาใหม่จากต้นฉบับ (หัวข้อ 11.4.2)</p>`;
 $('#main').innerHTML=h;
 $('#fi').onchange=async e=>{const file=e.target.files[0];if(!file)return;$('#hs').innerHTML='<p class="mini">กำลังคำนวณค่าแฮช…</p>';
  try{const hash=await sha256(file);const s=store.get('m2')||{};s.cur={name:file.name,size:file.size,mod:file.lastModified,hash};store.set('m2',s);keep(m2)}
  catch(err){$('#hs').innerHTML='<p class="warn">คำนวณค่าแฮชไม่ได้ในเบราว์เซอร์นี้ ลองเปิดแอปผ่าน https หรือใช้เบราว์เซอร์รุ่นใหม่</p>'}};
 const add=$('#add');if(add)add.onclick=()=>{const s=store.get('m2')||{};const v=id=>document.getElementById(id).value.trim();
  s.rows=(s.rows||[]).concat([{id:nid,...s.cur,at:Date.now(),ds:v('ds'),src:v('src'),loc:v('loc'),frm:v('frm'),to:v('to'),why:v('why'),lim:v('lim'),el:v('el'),checks:[]}]);s.cur=null;store.set('m2',s);keep(m2)};
 document.querySelectorAll('[data-re]').forEach(inp=>inp.onchange=async e=>{const file=e.target.files[0];if(!file)return;const i=+inp.dataset.re;const hash=await sha256(file);
  const s=store.get('m2');const r=s.rows[i];const ok=hash===r.hash;r.checks=(r.checks||[]).concat([{at:Date.now(),ok}]);store.set('m2',s);keep(m2);
  $('#msg').innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?`<b>${r.id} ค่าแฮชตรงกัน</b> ไฟล์ไม่เปลี่ยนแปลงนับแต่คำนวณครั้งแรก`:`<b>${r.id} ค่าแฮชไม่ตรงกัน</b> ไฟล์ที่เลือกต่างจากไฟล์เดิมอย่างน้อยหนึ่งบิต หยุดใช้สำเนานี้และตรวจบันทึกการครอบครอง`}</div>`});
 const csv=$('#csv');if(csv)csv.onclick=()=>{const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';
  const lines=[['รหัสพยาน','คำบรรยาย','ชื่อไฟล์','ขนาด (ไบต์)','แหล่งและวิธีได้มา','SHA-256','วันเวลาคำนวณ','สถานที่เก็บ','ผู้ส่ง','ผู้รับ','เหตุผลและสภาพ','องค์ประกอบ','ข้อจำกัด','ผลตรวจซ้ำ'].map(q).join(',')]
   .concat(rows.map(r=>[r.id,r.ds,r.name,r.size,r.src,r.hash,new Date(r.at).toISOString(),r.loc,r.frm,r.to,r.why,r.el,r.lim,(r.checks||[]).map(c=>new Date(c.at).toISOString()+(c.ok?' ตรงกัน':' ไม่ตรง')).join('; ')].map(q).join(',')));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+lines.join('\n')],{type:'text/csv'}));a.download='FA-11.1_ทะเบียนพยานหลักฐาน.csv';a.click()};
 const clr=$('#clr');if(clr)clr.onclick=()=>{if(clr.dataset.c){store.set('m2',{});keep(m2)}else{clr.dataset.c=1;clr.textContent='กดอีกครั้งเพื่อยืนยันการล้าง'}}}
