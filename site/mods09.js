/* ---------- tabs ---------- */
const TABS=[['m1','1','ทะเบียนความเสี่ยง'],['m2','2','ความคุ้มค่าของการควบคุม'],['m3','3','ประเมินโปรแกรม'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!st.touched;
 if(k==='m2')return !!st.touched;
 if(k==='m3')return Object.keys(st.r||{}).length>=D.M3.frmg.length+D.M3.nacc.length;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const f1=x=>x.toLocaleString('th-TH',{minimumFractionDigits:1,maximumFractionDigits:1});
const f2=x=>(x<0?'−':'')+Math.abs(x).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
function dl(name,rows){const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['﻿'+rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download=name;a.click()}
/* ---------- module 1: ทะเบียนความเสี่ยงและแผนภาพความเสี่ยง ---------- */
function m1(){const st=store.get('m1')||{};const ap=st.ap??D.M1.appetite;
 const R=D.M1.R.map(r=>Object.assign({},r,(st.r||{})[r.id]||{})).map(r=>({...r,inh:r.L*r.I,res:r.L*r.I*(1-r.E/100)}));
 const sorted=[...R].sort((a,b)=>b.res-a.res);
 const sel=(id,k,v,max)=>`<select data-id="${id}" data-k="${k}" style="min-width:58px;padding:4px 6px">${Array.from({length:max},(_,i)=>i+1).map(n=>`<option ${n===v?'selected':''}>${n}</option>`).join('')}</select>`;
 const cell=(l,i)=>{const s=l*i;const c=s>=15?'#f2c4bd':s>=8?'#f9dca4':'#dcefd9';const here=R.filter(r=>r.L===l&&r.I===i).map(r=>r.id).join(' ');
  return `<td style="background:${c};text-align:center;width:52px;height:40px;font-weight:600">${here}</td>`};
 let h=hd('โมดูล 1 จาก 3','ทะเบียนความเสี่ยงและแผนภาพความเสี่ยง','เปลี่ยนโอกาสเกิด ผลกระทบ และประสิทธิผลของการควบคุมของแต่ละแผน แอปคำนวณความเสี่ยงโดยธรรมชาติและความเสี่ยงที่เหลืออยู่ แล้วบอกว่าแผนใดสูงกว่าระดับความเสี่ยงที่ยอมรับได้',['LO 9.3','หัวข้อ 9.3','ตัวอย่างที่ 9.1'])+`
 <div class="box o">ค่าตั้งต้นเป็นข้อเท็จจริงสมมติของตัวอย่างที่ 9.1 สูตรเป็นการประมาณเพื่อจัดลำดับ ไม่ใช่การวัดเชิงสถิติ ประสิทธิผลของการควบคุมควรมาจากหลักฐานว่าการควบคุมทำงาน ถ้าไม่มีหลักฐาน ให้ใช้ร้อยละ 0</div>
 <div class="card"><div class="fld"><label for="ap">ระดับความเสี่ยงที่ยอมรับได้ (คะแนนความเสี่ยงที่เหลืออยู่ไม่เกิน)</label><input type="number" id="ap" value="${ap}" min="1" max="25" step="0.5"></div></div>
 <div class="tw"><table id="t1" class="wide"><tr><th>รหัส</th><th>แผนการทุจริต (บทที่)</th><th>โอกาสเกิด</th><th>ผลกระทบ</th><th>ความเสี่ยงโดยธรรมชาติ</th><th>ประสิทธิผลของการควบคุม (ร้อยละ)</th><th>ความเสี่ยงที่เหลืออยู่</th><th>เทียบระดับที่ยอมรับได้</th></tr>
 ${R.map(r=>`<tr><td>${r.id}</td><td>${esc(r.name)}</td><td>${sel(r.id,'L',r.L,5)}</td><td>${sel(r.id,'I',r.I,5)}</td><td>${r.inh}</td><td><input type="number" data-id="${r.id}" data-k="E" value="${r.E}" min="0" max="100" step="5" style="width:70px"></td><td><b>${f1(r.res)}</b></td><td class="${r.res>ap?'warn':''}">${r.res>ap?'สูงกว่า':'ไม่เกิน'}</td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" id="rst">กลับค่าตัวอย่างที่ 9.1</button><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" id="csv1">ดาวน์โหลด CSV</button></div>
 <h3 class="section">แผนภาพความเสี่ยง (ก่อนพิจารณาการควบคุม)</h3>
 <div class="tw"><table style="width:auto;border-collapse:separate;border-spacing:3px"><tr><td style="padding:2px 6px;font-weight:600">ผลกระทบ</td>${[1,2,3,4,5].map(()=>'<td></td>').join('')}</tr>
 ${[5,4,3,2,1].map(i=>`<tr><td style="text-align:center;font-weight:600;width:52px">${i}</td>${[1,2,3,4,5].map(l=>cell(l,i)).join('')}</tr>`).join('')}
 <tr><td></td>${[1,2,3,4,5].map(l=>`<td style="text-align:center;font-weight:600">${l}</td>`).join('')}</tr><tr><td></td><td colspan="5" style="text-align:center;font-weight:600">โอกาสเกิด</td></tr></table></div>
 <p class="mini">สีแสดงความเสี่ยงโดยธรรมชาติ เขียว ต่ำกว่า 8 · เหลือง 8–14 · แดง 15 ขึ้นไป แผนภาพนี้ไม่แสดงผลของการควบคุม จึงต้องอ่านคู่กับคอลัมน์ความเสี่ยงที่เหลืออยู่</p>
 <div class="fb ${sorted.some(r=>r.res>ap)?'no':'ok'}">${sorted.some(r=>r.res>ap)?`<b>ต้องตอบสนองก่อน: ${sorted.filter(r=>r.res>ap).map(r=>r.id+' ('+f1(r.res)+')').join(' · ')}</b> ความเสี่ยงที่เหลืออยู่สูงกว่าระดับที่ยอมรับได้ ให้เสนอการควบคุมพร้อมผู้รับผิดชอบและกำหนดเวลา หรือให้คณะกรรมการยอมรับความเสี่ยงเป็นลายลักษณ์อักษร`:'<b>ทุกแผนไม่เกินระดับที่ยอมรับได้</b> ยังต้องดูแผนที่ประสิทธิผลของการควบคุมต่ำ เพราะถ้าโอกาสเกิดเพิ่มขึ้น ความเสี่ยงที่เหลืออยู่อาจเกินระดับได้เร็ว'}</div>
 <div class="box">ลองเปลี่ยนโอกาสเกิดของ R4 จาก 3 เป็น 4 แล้วดูว่าความเสี่ยงที่เหลืออยู่เปลี่ยนจาก 6.3 เป็นเท่าใด (หัวข้อ 9.3.2)</div>`;
 $('#main').innerHTML=h;
 const save=(id,k,v)=>{const s=store.get('m1')||{};s.r=s.r||{};s.r[id]=Object.assign({},s.r[id]||{},{[k]:v});s.touched=true;store.set('m1',s);keep(m1)};
 document.querySelectorAll('#t1 select').forEach(e=>e.onchange=()=>save(e.dataset.id,e.dataset.k,Number(e.value)));
 document.querySelectorAll('#t1 input').forEach(e=>e.onchange=()=>{const v=Number(e.value);if(!isFinite(v)||v<0||v>100){keep(m1);return}save(e.dataset.id,'E',v)});
 $('#ap').onchange=e=>{const v=Number(e.target.value);if(!(v>0&&v<=25))return keep(m1);const s=store.get('m1')||{};s.ap=v;s.touched=true;store.set('m1',s);keep(m1)};
 $('#rst').onclick=()=>{store.set('m1',{});keep(m1)};
 $('#csv1').onclick=()=>dl('FA-9_ทะเบียนความเสี่ยง.csv',[['รหัส','แผนการทุจริต','โอกาสเกิด','ผลกระทบ','ความเสี่ยงโดยธรรมชาติ','ประสิทธิผลของการควบคุม (ร้อยละ)','ความเสี่ยงที่เหลืออยู่','เทียบระดับที่ยอมรับได้ ('+ap+')']].concat(R.map(r=>[r.id,r.name,r.L,r.I,r.inh,r.E,r.res.toFixed(1),r.res>ap?'สูงกว่า':'ไม่เกิน'])))}
/* ---------- module 2: ความคุ้มค่าของการควบคุม ---------- */
function m2(){const st=store.get('m2')||{};const P=Object.assign({},D.M2,st.p||{});
 const e0=P.p0*P.l0, e1=P.p1*P.l1, red=e0-e1, net=red-P.cost;
 const F=[['p0','โอกาสเกิดต่อปี ก่อนมีการควบคุม (0–1)',0.01],['l0','ความเสียหายเมื่อเกิด ก่อนมีการควบคุม (ล้านบาท)',0.1],['p1','โอกาสเกิดต่อปี หลังมีการควบคุม (0–1)',0.01],['l1','ความเสียหายเมื่อเกิด หลังมีการควบคุม (ล้านบาท)',0.1],['cost','ต้นทุนการควบคุมต่อปี (ล้านบาท)',0.05]];
 const sens=[-50,-25,0,25,50].map(d=>{const p0=P.p0*(1+d/100);const r=p0*P.l0-Math.min(P.p1,p0)*P.l1-P.cost;return [d,p0,r]});
 const be=P.l0>0?(P.cost+P.p1*P.l1)/P.l0:0;
 let h=hd('โมดูล 2 จาก 3','ความคุ้มค่าของการควบคุม','เปรียบเทียบความเสียหายที่คาดว่าจะเกิดต่อปีก่อนและหลังมีการควบคุมกับต้นทุนของการควบคุม แล้วทดสอบว่าผลเปลี่ยนเท่าใดเมื่อประมาณการโอกาสเกิดคลาดไป',['LO 9.4','หัวข้อ 9.4.2','ตัวอย่างที่ 9.2'])+`
 <div class="box o">ค่าตั้งต้นเป็นประมาณการสมมติของตัวอย่างที่ 9.2 (การทดสอบงานขอราคา แผน R2) ความคุ้มค่าไม่ใช่เกณฑ์เดียว การควบคุมที่กฎหมายกำหนดหรือที่ปกป้องชื่อเสียงอาจต้องทำแม้คำนวณแล้วไม่คุ้ม</div>
 <div class="card"><div class="grid2">${F.map(([k,l,s])=>`<div class="fld"><label for="${k}">${l}</label><input type="number" id="${k}" value="${P[k]}" step="${s}" min="0"></div>`).join('')}</div>
 <div class="row noprint"><button class="btn" id="rst">กลับค่าตัวอย่างที่ 9.2</button></div></div>
 <div class="tw"><table id="t2" class="wide"><tr><th>รายการ</th><th>ก่อนมีการควบคุม</th><th>หลังมีการควบคุม</th></tr>
 <tr><td>โอกาสเกิดต่อปี</td><td>${f2(P.p0)}</td><td>${f2(P.p1)}</td></tr>
 <tr><td>ความเสียหายเมื่อเกิด (ล้านบาท)</td><td>${f2(P.l0)}</td><td>${f2(P.l1)}</td></tr>
 <tr><td>ความเสียหายที่คาดว่าจะเกิดต่อปี (ล้านบาท)</td><td>${f2(P.p0)} × ${f2(P.l0)} = <b>${f2(e0)}</b></td><td>${f2(P.p1)} × ${f2(P.l1)} = <b>${f2(e1)}</b></td></tr>
 <tr><td>ความเสียหายที่ลดลงต่อปี (ล้านบาท)</td><td colspan="2">${f2(e0)} − ${f2(e1)} = <b>${f2(red)}</b></td></tr>
 <tr><td>ประโยชน์สุทธิต่อปี (ล้านบาท)</td><td colspan="2">${f2(red)} − ${f2(P.cost)} = <b>${f2(net)}</b></td></tr></table></div>
 <div class="fb ${net>=0?'ok':'no'}"><b>${net>=0?'การควบคุมนี้คุ้มค่าภายใต้ประมาณการนี้':'การควบคุมนี้ไม่คุ้มค่าภายใต้ประมาณการนี้'}</b> ${net>=0?'ความเสียหายที่ลดลงสูงกว่าต้นทุน':'ต้นทุนสูงกว่าความเสียหายที่ลดลง ให้พิจารณาการควบคุมที่ถูกกว่า หรือเหตุผลอื่นที่ทำให้ต้องควบคุม'} · การควบคุมเริ่มคุ้มเมื่อโอกาสเกิดก่อนมีการควบคุมไม่ต่ำกว่า <b>${f2(be)}</b> ต่อปี (ถ้าค่าอื่นคงเดิม)</div>
 <h3 class="section">การวิเคราะห์ความไว: ถ้าประมาณการโอกาสเกิดก่อนมีการควบคุมคลาดไป</h3>
 <div class="tw"><table id="t3"><tr><th>เปลี่ยนโอกาสเกิด</th><th>โอกาสเกิดก่อนมีการควบคุม</th><th>ประโยชน์สุทธิต่อปี (ล้านบาท)</th></tr>
 ${sens.map(([d,p,r])=>`<tr><td>${d>0?'+':''}${d}%</td><td>${f2(p)}</td><td class="${r<0?'warn':''}">${f2(r)}</td></tr>`).join('')}</table></div>
 <p class="mini">ตารางความไวคงโอกาสเกิดหลังมีการควบคุมไว้ แต่ไม่ให้สูงกว่าโอกาสเกิดก่อนมีการควบคุม · ผลงานนี้ใช้ประกอบช่องที่ 6 การตอบสนอง ของแบบ FA-9.1</p>
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`;
 $('#main').innerHTML=h;
 F.forEach(([k])=>{const el=document.getElementById(k);el.onchange=()=>{const v=Number(el.value);if(!isFinite(v)||v<0||((k==='p0'||k==='p1')&&v>1)){el.value=P[k];return}
  const s=store.get('m2')||{};s.p=Object.assign({},s.p||{},{[k]:v});s.touched=true;store.set('m2',s);keep(m2)}});
 $('#rst').onclick=()=>{const s=store.get('m2')||{};s.p={};store.set('m2',s);keep(m2)}}
/* ---------- module 3: ประเมินโปรแกรมเทียบหลักการ ---------- */
const LV3=[['y','มีและทำงาน'],['p','มีแต่ไม่มีหลักฐานว่าทำงาน'],['n','ไม่มี']];
function m3(){const st=store.get('m3')||{};const r=st.r||{}, ev=st.ev||{};
 const items=[...D.M3.frmg.map((t,i)=>['F'+(i+1),'FRMG หลักการที่ '+(i+1),t]),...D.M3.nacc.map((t,i)=>['N'+(i+1),'ป.ป.ช. หลักการที่ '+(i+1),t])];
 const cnt=k=>items.filter(([id])=>r[id]===k).length;
 const row=([id,src,t])=>`<tr><td>${src}</td><td>${esc(t)}</td><td>${LV3.map(([k,l])=>`<label style="display:block;white-space:nowrap"><input type="radio" name="${id}" value="${k}" ${r[id]===k?'checked':''}> ${l}</label>`).join('')}</td><td><input type="text" data-ev="${id}" value="${esc(ev[id]||'')}" placeholder="เอกสาร ผลทดสอบ หรือผู้ให้ข้อมูล" style="width:100%"></td></tr>`;
 let h=hd('โมดูล 3 จาก 3','ประเมินโปรแกรมเทียบห้าหลักการของ FRMG และแปดหลักการของสำนักงาน ป.ป.ช.','ประเมินแต่ละหลักการเป็นสามระดับ แล้วบันทึกหลักฐาน แอปสรุปจุดที่ต้องแก้ก่อน',['LO 9.5','หัวข้อ 9.8','แบบ FA-9.2'])+`
 <div class="box o">ใบรับรองระบบหรือคู่มือนโยบายไม่ใช่หลักฐานว่าการควบคุมทำงาน ให้ใช้ระดับ มีและทำงาน เมื่อมีผลทดสอบหรือเอกสารการปฏิบัติจริงเท่านั้น</div>
 <div class="tw"><table id="t4" class="wide"><tr><th>แหล่ง</th><th>หลักการ</th><th>ผลประเมิน</th><th>หลักฐาน</th></tr>${items.map(row).join('')}</table></div>
 <div class="fb ${cnt('n')+cnt('p')?'no':'ok'}">ประเมินแล้ว ${items.filter(([id])=>r[id]).length} จาก ${items.length} หลักการ · มีและทำงาน ${cnt('y')} · มีแต่ไม่มีหลักฐาน ${cnt('p')} · ไม่มี ${cnt('n')}${cnt('n')?`<br><b>ต้องแก้ก่อน:</b> ${items.filter(([id])=>r[id]==='n').map(([,s,t])=>s+' '+t).join(' · ')}`:''}</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t4')">คัดลอกตาราง</button><button class="btn" id="csv3">ดาวน์โหลด CSV</button><button class="btn" id="clr">ล้างผลประเมิน</button></div>
 <p class="mini">หลักการของสำนักงาน ป.ป.ช. เป็นแนวทางสำหรับนิติบุคคลตามมาตรา 176 ของพระราชบัญญัติประกอบรัฐธรรมนูญว่าด้วยการป้องกันและปราบปรามการทุจริต พ.ศ. 2561 ตารางที่ 9.10 ในบทแสดงว่าหลักการใดตรงกับหลักการของ FRMG</p>`;
 $('#main').innerHTML=h;
 document.querySelectorAll('#t4 input[type=radio]').forEach(e=>e.onchange=()=>{const s=store.get('m3')||{};s.r=Object.assign({},s.r||{},{[e.name]:e.value});store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-ev]').forEach(e=>e.onchange=()=>{const s=store.get('m3')||{};s.ev=Object.assign({},s.ev||{},{[e.dataset.ev]:e.value});store.set('m3',s)});
 $('#csv3').onclick=()=>dl('FA-9.2_ประเมินโปรแกรม.csv',[['แหล่ง','หลักการ','ผลประเมิน','หลักฐาน']].concat(items.map(([id,s,t])=>[s,t,(LV3.find(x=>x[0]===r[id])||['',''])[1],ev[id]||''])));
 const clr=$('#clr');clr.onclick=()=>{if(clr.dataset.c){store.set('m3',{});keep(m3)}else{clr.dataset.c=1;clr.textContent='กดอีกครั้งเพื่อยืนยันการล้าง'}}}
