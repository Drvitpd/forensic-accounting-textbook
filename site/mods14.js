/* ---------- tabs ---------- */
const TABS=[['m1','1','ตรวจถ้อยคำ'],['m2','2','โครงรายงานเก้าส่วน'],['m3','3','ทะเบียนผู้รับ'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!st.checked;
 if(k==='m2')return !!st.sorted;
 if(k==='m3')return !!st.checked;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
/* ---------- module 1: ตรวจถ้อยคำตามบันไดถ้อยคำ ---------- */
const LV={0:'ขั้น 0 ข้อเท็จจริงจากเอกสารหรือข้อมูล',1:'ขั้น 1 ความไม่สอดคล้องหรือข้อยกเว้น',2:'ขั้น 2 สอดคล้องกับรูปแบบหรือองค์ประกอบ',3:'ขั้น 3 เทียบกับคำอธิบายอื่นที่เป็นไปได้',9:'ขั้นห้าม ข้อสรุปทางกฎหมาย'};
const ALLOW=/(องค์ประกอบ[^ ]{0,12}ของการ|ข้อสงสัยการ|ความเสี่ยงการ|แผนการ|รูปแบบการ|สอดคล้องกับการ|ตรวจสอบการ)ทุจริต/g;
const BAN=[[/ทุจริตต่อหน้าที่/,'ทุจริตต่อหน้าที่','ถ้อยคำในกฎหมายแรงงานที่ผู้ตัดสินต้องวินิจฉัยเอง (หัวข้อ 14.5.2)'],
 [/ผู้กระทำ(ความ)?ผิด|ผู้ทุจริต/,'ผู้กระทำผิด · ผู้ทุจริต','วินิจฉัยความผิด ใช้ผู้ถูกกล่าวหา หรือระบุบทบาทในงาน (ตารางที่ 14.10)'],
 [/ทุจริต/,'ทุจริต','ข้อสรุปว่าบุคคลหรือเหตุการณ์เป็นการทุจริต ผู้วินิจฉัยข้อเท็จจริงเป็นผู้ตัดสิน (ตารางที่ 14.9)'],
 [/ยักยอก|ฉ้อโกง/,'ยักยอก · ฉ้อโกง','ชื่อความผิดอาญา เป็นข้อสรุปทางกฎหมาย'],
 [/เจตนา/,'เจตนา','สภาพจิตใจเป็นประเด็นที่ผู้วินิจฉัยข้อเท็จจริงตัดสิน (ปรนัยข้อ 12)'],
 [/มีความผิด|กระทำความผิด|ความผิดตามมาตรา|เป็นความผิด/,'มีความผิด · ความผิดตามมาตรา','ข้อสรุปทางกฎหมาย ห้ามในรายงานชนิดใดเลย']];
const FIX=[[/สารภาพ|ยอมรับว่า|ยอมรับ/,'ยอมรับ · สารภาพ','สื่อว่าเป็นคำรับผิด ให้เขียนว่า ให้ถ้อยคำว่า แล้วยกถ้อยคำตามที่บันทึก'],
 [/ความเสียหาย/,'ความเสียหาย','ความเสียหายต้องประเมินตามบทที่ 15 ให้เรียกตัวเลขตามวิธีที่ได้ เช่น ยอดที่เกี่ยวข้อง ช่วงเงินที่จ่ายเกิน หรือเงินที่ตามได้ (หัวข้อ 14.3.4)'],
 [/ยืนยันว่า|พิสูจน์(ว่า|ได้ว่า|แล้ว)/,'ยืนยันว่า · พิสูจน์ว่า','ข้ามจากความสอดคล้องไปเป็นข้อสรุป ให้ใช้ สอดคล้องกับ และบอกสิ่งที่ยังตัดออกไม่ได้'],
 [/พิรุธ|อย่างชัดแจ้ง|อย่างชัดเจน|อย่างแน่นอน|ไม่ต้องสงสัย|โดยไม่มีข้อสงสัย/,'พิรุธ · อย่างชัดแจ้ง','คำตัดสินที่ไม่บอกข้อเท็จจริง ให้บอกข้อเท็จจริงที่ทำให้ต้องตรวจต่อ และอ้างรหัสพยานหลักฐาน'],
 [/ไม่สามารถปฏิเสธ|ไม่อาจปฏิเสธ/,'ไม่สามารถปฏิเสธได้','ปฏิเสธซ้อนที่สื่อว่าผู้ให้ถ้อยคำจำนน ให้รายงานถ้อยคำตามที่ให้'],
 [/ทั้งหมด(ยืนยัน|แสดง|พิสูจน์)|พยานหลักฐานทั้งหมด/,'พยานหลักฐานทั้งหมด','ขยายเกินจริง ให้ระบุรหัสพยานหลักฐานที่รองรับแต่ละข้อ'],
 [/ใกล้ชิด|สมรู้|ร่วมมือกัน|รู้เห็น/,'ใกล้ชิด · รู้เห็น','การตีความความสัมพันธ์หรือความรู้ของบุคคล ให้บอกข้อเท็จจริงที่พบและแหล่ง']];
const PERSON=/(เจ้าหน้าที่|พนักงาน|นาย|นาง|นางสาว|ผู้จัดการ|ผู้อำนวยการ)\s?[ก-ฮA-Za-z.]{0,12}\s?(เปลี่ยน|แก้|โอน|อนุมัติ|ลบ|เชื่อมต่อ|เข้าระบบ|บันทึก|สร้าง|ออกใบ)/;
function lvOf(s){const t=s.replace(ALLOW,'');
 let u=t;const ban=BAN.filter(([re])=>{const m=re.test(u);if(m)u=u.replace(new RegExp(re.source,'g'),'');return m});
 let lv=0;
 if(/สมมติฐาน|H\d|คำอธิบายอื่น|ตัดออก(ไม่)?ได้|มากกว่า.{0,20}(สมมติฐาน|H\d)|เทียบกับ/.test(s))lv=3;
 else if(/สอดคล้องกับ|เข้ากับรูปแบบ|องค์ประกอบ|แผนบวกราคา|แผนการ|รูปแบบของ/.test(s))lv=2;
 else if(/ไม่พบ|ไม่ตรง|ต่างจาก|ไม่สอดคล้อง|ข้อยกเว้น|เกินวงเงิน|เกินอำนาจ|ผิดไปจาก|ไม่เป็นไปตาม|ขัดกับ|ไม่มี.{0,30}ตามที่/.test(s))lv=1;
 return {lv:ban.length?9:lv,base:lv,ban}}
function chkS(s,cap){const r=lvOf(s);const fix=FIX.filter(([re])=>re.test(s));const n=[];
 const code=/\bE-\d{2}\b|ภาคผนวก|ผลที่พบ\s?\d|ตัวอย่างที่|ตารางที่/.test(s);
 if(!code&&r.lv!==9)n.push('ยังไม่อ้างรหัสพยานหลักฐาน ภาคผนวก หรือผลที่พบที่รองรับ');
 if(PERSON.test(s)&&!/บัญชีผู้ใช้/.test(s)&&!/ให้ถ้อยคำ|เบิกความ/.test(s))n.push('ประโยคอาจสรุปตัวบุคคลจากบันทึกของระบบ ถ้าที่มาคือบันทึกของระบบ ให้เขียนว่า ทำด้วยบัญชีผู้ใช้ของ (หัวข้อ 13.4.4)');
 if(/ล้านบาท|บาท/.test(s)&&!/ช่วง|ยอดที่เกี่ยวข้อง|ตามได้|ใบสั่งซื้อ|ข้อสมมติ|ภาคผนวก/.test(s))n.push('จำนวนเงินยังไม่บอกว่าเป็นตัวเลขชนิดใดและคำนวณจากอะไร (หัวข้อ 14.3.4)');
 if(r.lv===2&&!/ตัดออกไม่ได้|ยังไม่|สมมติฐาน|ข้อจำกัด/.test(s))n.push('ขั้น 2 ควรบอกสิ่งที่ยังตัดออกไม่ได้ในประโยคเดียวกันหรือย่อหน้าเดียวกัน ตามหลักของ ENFSI ที่เล่มยืมมา');
 if(cap!==''&&r.lv!==9&&r.base>+cap)n.push(`ประโยคอยู่ขั้น ${r.base} สูงกว่าขั้นที่ผลที่พบรองรับ (ขั้น ${cap}) ถ้าเป็นบทสรุปผู้บริหาร ต้องลดลงให้อยู่ขั้นเดียวกับเนื้อรายงาน`);
 return {...r,fix,n}}
const EX1=['เจ้าหน้าที่ ก เปลี่ยนเลขบัญชีรับเงินของเอสพีวัสดุภัณฑ์','บันทึก E-09 แสดงการเปลี่ยนเลขบัญชีรับเงินด้วยบัญชีผู้ใช้ของเจ้าหน้าที่ ก เมื่อวันที่ 14 มี.ค. 25X1','ไม่พบหนังสือขอเปลี่ยนจากผู้ขายตามที่ระเบียบกำหนด (บันทึกการสัมภาษณ์ผู้ดูแลระบบ ERP)','บริษัทได้รับความเสียหาย 22.487 ล้านบาท','ยืนยันว่าเป็นแผนบวกราคาผ่านบริษัทบังหน้า','เจ้าหน้าที่ ก ยอมรับว่ารู้จักนาง จ.'];
function m1(){const st=store.get('m1')||{};const txt=st.txt!==undefined?st.txt:'';const cap=st.cap!==undefined?st.cap:'';
 const S=txt.split(/\n+/).map(x=>x.trim()).filter(Boolean);const R=S.map(s=>({s,...chkS(s,cap)}));
 const nb=R.filter(r=>r.lv===9).length,nf=R.filter(r=>r.fix.length).length,nn=R.filter(r=>r.n.length).length;
 let h=hd('โมดูล 1 จาก 3','ตรวจถ้อยคำตามบันไดถ้อยคำ','วางประโยคจากร่างรายงาน บรรทัดละหนึ่งประโยค แอปบอกขั้นของบันไดถ้อยคำ ถ้อยคำขั้นห้าม ถ้อยคำที่ควรแก้ตามตารางที่ 14.10 และการอ้างรหัสพยานหลักฐาน',['ตารางที่ 14.9 และ 14.10','หัวข้อ 14.4','LO 14.4'])+`
 <div class="box o">แอปจับถ้อยคำจากรายการคำที่กำหนดไว้ จึงพลาดได้ทั้งสองทาง ผลของแอปเป็นจุดเริ่มต้นของการทบทวนขั้นที่ 3 ตามตารางที่ 14.14 ไม่ใช่ผลทบทวน และไม่ใช่ความเห็นทางกฎหมาย ผู้ทบทวนต้องอ่านทุกประโยคเทียบกับพยานหลักฐานเอง</div>
 <div class="card"><div class="fld"><label for="tx">ประโยคจากร่างรายงาน (บรรทัดละหนึ่งประโยค)</label><textarea id="tx" rows="7" placeholder="เช่น บันทึก E-09 แสดงการเปลี่ยนเลขบัญชีรับเงินด้วยบัญชีผู้ใช้ของเจ้าหน้าที่ ก">${esc(txt)}</textarea></div>
 <div class="fld"><label for="cap">ขั้นสูงสุดที่ผลที่พบในเนื้อรายงานรองรับ (ใช้เมื่อตรวจบทสรุปผู้บริหาร)</label><select id="cap"><option value="" ${cap===''?'selected':''}>ไม่ระบุ</option>${[0,1,2,3].map(i=>`<option value="${i}" ${String(cap)===String(i)?'selected':''}>${LV[i]}</option>`).join('')}</select></div>
 <div class="row noprint" style="margin-top:10px"><button class="btn p" id="go1">ตรวจถ้อยคำ</button><button class="btn" id="ex1">ใส่ประโยคตัวอย่างจากร่างฉบับที่ 1</button><button class="btn" id="rs1">ล้างข้อความ</button></div></div>`;
 if(R.length){h+=`<h3 class="section">ผลตรวจ ${R.length} ประโยค</h3><div class="box"><span class="score">${nb}</span> ประโยคมีถ้อยคำขั้นห้าม · <b>${nf}</b> ประโยคมีถ้อยคำที่ควรแก้ · <b>${nn}</b> ประโยคมีข้อสังเกตอื่น</div>
 <div class="tw"><table id="t1" class="wide"><tr><th>ประโยค</th><th>ขั้น</th><th>ถ้อยคำที่พบ</th><th>ข้อสังเกต</th></tr>${R.map(r=>`<tr><td>${esc(r.s)}</td><td>${r.lv===9?`<span class="warn">${LV[9]}</span>`:LV[r.lv]}</td><td>${r.ban.map(b=>`<span class="warn">${b[1]}</span>: ${b[2]}`).concat(r.fix.map(f=>`<b>${f[1]}</b>: ${f[2]}`)).join('<br>')||'ไม่พบ'}</td><td>${r.n.map(esc).join('<br>')||'ไม่มี'}</td></tr>`).join('')}</table></div>
 <div class="box g"><b>สามคำถามก่อนส่งร่าง</b> (หัวข้อ 14.4.3) ประโยคนี้อยู่ขั้นใด พยานหลักฐานรหัสใดรองรับ และเนื้อรายงานใช้ขั้นเดียวกันหรือไม่ ขั้นที่แอปเสนอมาจากคำที่พบในประโยค ให้ตัดสินขั้นจริงจากพยานหลักฐาน</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกผลตรวจ</button><button class="btn" onclick="print()">พิมพ์</button></div>`}
 $('#main').innerHTML=h;
 const save=p=>{const s=store.get('m1')||{};Object.assign(s,p);store.set('m1',s);keep(m1)};
 $('#go1').onclick=()=>save({txt:$('#tx').value,cap:$('#cap').value,checked:true});
 $('#cap').onchange=e=>save({txt:$('#tx').value,cap:e.target.value});
 $('#ex1').onclick=()=>save({txt:EX1.join('\n'),checked:true});
 $('#rs1').onclick=()=>save({txt:''})}
/* ---------- module 2: โครงรายงานเก้าส่วน ---------- */
const SEC=['ปกและการควบคุมฉบับ','บทสรุปผู้บริหาร','ภูมิหลังและเหตุอันควรสงสัย','ขอบเขต','วิธีทำงาน','ผลที่พบ','คำอธิบายอื่นที่เป็นไปได้และข้อจำกัด','ข้อสรุปและข้อเสนอแนะ','ภาคผนวก'];
function m2(){const st=store.get('m2')||{};const A=st.a||{};const N=st.notes||{};const F=D.M2;
 const done=F.filter((f,i)=>A[i]!==undefined).length,ok=F.filter((f,i)=>+A[i]===f.s).length;
 let h=hd('โมดูล 2 จาก 3','จัดโครงรายงานเก้าส่วน','ส่วนแรกฝึกจัดข้อเท็จจริงของงาน A เข้าส่วนที่ถูกต้อง ส่วนที่สองเป็นโครงร่างรายงานของผู้ใช้เอง แอปเตือนเมื่อส่วนที่ต้องมียังว่าง โดยเฉพาะส่วนที่ 7',['ตารางที่ 14.7 และ 14.8','ตัวอย่างที่ 14.1','LO 14.3'])+`
 <h3 class="section">ฝึกจัดข้อเท็จจริงของงาน A</h3><p class="mini">ข้อเท็จจริงมาจากเรื่องต่อเนื่องตอนที่ 5 ถึง 14 ซึ่งเป็นกิจการสมมติ เลือกส่วนของรายงานที่ข้อเท็จจริงแต่ละข้อควรอยู่</p>
 <div class="box"><span class="score">${ok} จาก ${done}</span> ข้อที่เลือกแล้วตรงกับแนวตอบ (ทั้งหมด ${F.length} ข้อ)</div>
 ${F.map((f,i)=>{const a=A[i];const right=a!==undefined&&+a===f.s;return `<div class="card"><div class="q">${i+1}. ${esc(f.t)}</div><select data-a="${i}"><option value="">เลือกส่วน</option>${SEC.map((s,j)=>`<option value="${j+1}" ${+a===j+1?'selected':''}>ส่วนที่ ${j+1} ${s}</option>`).join('')}</select>
 ${a!==undefined?`<div class="fb ${right?'ok':'no'}"><b>${right?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือส่วนที่ ${f.s} ${SEC[f.s-1]} · ${esc(f.why)}</div>`:''}</div>`}).join('')}
 <div class="row noprint"><button class="btn" id="rsA">ล้างคำตอบ</button></div>
 <h3 class="section">โครงร่างรายงานของผู้ใช้</h3><p class="mini">จดสิ่งที่จะใส่ในแต่ละส่วนสั้น ๆ ข้อความเก็บในเครื่องนี้เท่านั้น อย่าใส่ชื่อบุคคลหรือข้อมูลของงานจริง</p>
 ${SEC.map((s,j)=>`<div class="fld ${N[j+1]&&N[j+1].trim()?'ok':''}"><label for="n${j+1}"><span class="num">${j+1}</span>${s}</label><textarea id="n${j+1}" data-n="${j+1}" rows="2" placeholder="${esc(D.M2need[j])}">${esc(N[j+1]||'')}</textarea></div>`).join('')}`;
 const miss=SEC.map((s,j)=>j+1).filter(j=>!(N[j]&&N[j].trim()));
 const any=Object.values(N).some(v=>v&&v.trim());
 if(any){const w=[];if(miss.includes(7))w.push('ส่วนที่ 7 ยังว่าง รายงานต้องมีส่วนนี้ทุกครั้ง ถ้าไม่มีข้อจำกัดสำคัญ ให้เขียนว่าไม่มี (ตารางที่ 14.15)');
  if(!miss.includes(2)&&miss.some(j=>j>=3&&j<=8))w.push('บทสรุปผู้บริหารมีข้อความแล้ว แต่เนื้อรายงานยังไม่ครบ บทสรุปควรเขียนเป็นส่วนสุดท้าย (หัวข้อ 14.3.1)');
  if(N[6]&&N[6].trim()&&!/E-\d{2}|ภาคผนวก|รหัส/.test(N[6]))w.push('ผลที่พบยังไม่อ้างรหัสพยานหลักฐาน ทุกข้อต้องอ้างรหัสและภาคผนวก');
  if(N[8]&&/ลงโทษ|เลิกจ้าง|ไล่ออก|ดำเนินคดีกับ/.test(N[8]))w.push('ส่วนที่ 8 มีข้อเสนอเรื่องบทลงโทษบุคคล ให้เสนอเรื่องให้ทนายความพิจารณาแทน (ตารางที่ 14.7)');
  if(N[3]&&/ผู้แจ้งเบาะแส|ผู้ร้องเรียน(ชื่อ|คือ)/.test(N[3]))w.push('ตรวจว่าส่วนที่ 3 ไม่เปิดเผยตัวผู้แจ้งเบาะแส');
  const other=miss.filter(j=>j!==7);if(other.length)w.push('ส่วนที่ยังว่าง: '+other.map(j=>`${j} ${SEC[j-1]}`).join(' · '));
  h+=`<div class="fb ${w.length?'no':'ok'}">${w.length?w.map(esc).join('<br>'):'<b>ครบทั้งเก้าส่วน</b> ทบทวนต่อด้วยห้าขั้นในตารางที่ 14.14'}</div>`}
 h+=`<div class="row noprint"><button class="btn" id="cpN">คัดลอกโครงร่าง</button><button class="btn" id="rsN">ล้างโครงร่าง</button></div>`;
 $('#main').innerHTML=h;
 document.querySelectorAll('[data-a]').forEach(x=>x.onchange=()=>{const s=store.get('m2')||{};s.a=Object.assign({},s.a);if(x.value)s.a[x.dataset.a]=+x.value;else delete s.a[x.dataset.a];s.sorted=true;store.set('m2',s);keep(m2)});
 document.querySelectorAll('[data-n]').forEach(x=>x.onchange=()=>{const s=store.get('m2')||{};s.notes=Object.assign({},s.notes,{[x.dataset.n]:x.value});store.set('m2',s);keep(m2)});
 $('#rsA').onclick=()=>{const s=store.get('m2')||{};s.a={};store.set('m2',s);keep(m2)};
 $('#rsN').onclick=()=>{const s=store.get('m2')||{};s.notes={};store.set('m2',s);keep(m2)};
 $('#cpN').onclick=()=>{const s=(store.get('m2')||{}).notes||{};try{navigator.clipboard.writeText(SEC.map((x,j)=>`${j+1}. ${x}\n${s[j+1]||''}`).join('\n\n'))}catch(e){}}}
/* ---------- module 3: ทะเบียนผู้รับ ---------- */
const ROLE={ac:'คณะกรรมการตรวจสอบหรือผู้สั่งงาน',law:'ทนายความของผู้ว่าจ้าง',aud:'ผู้สอบบัญชีของกิจการ',mg:'ผู้บริหารหรือฝ่ายบุคคลที่จะดำเนินการกับลูกจ้าง',gov:'พนักงานสอบสวนหรือหน่วยงานรัฐ',ins:'กรรมการหรือผู้บริหารที่ไม่อยู่ในคำสั่งงาน',pub:'สื่อมวลชนหรือบุคคลภายนอก'};
const VER={full:'ฉบับสุดท้ายเต็ม',part:'เฉพาะส่วนที่จำเป็นต่อหน้าที่',red:'ฉบับปิดชื่อพยานและบุคคลภายนอก',none:'ไม่ส่ง'};
const SUG={ac:['full','ฉบับสุดท้ายเต็ม ผ่านทนายความ พร้อมเลขสำเนา เพราะเป็นผู้สั่งงานและผู้ตัดสินใจ'],
 law:['full','ฉบับสุดท้ายเต็ม พร้อมภาคผนวกทะเบียนพยานหลักฐาน ทนายความเป็นผู้เลือกส่วนที่จะใช้ต่อ'],
 aud:['full','ส่งผ่านคณะกรรมการตรวจสอบตามข้อตกลง พร้อมส่วนข้อจำกัดทั้งหมด เพราะผู้สอบบัญชีต้องประเมินหน้าที่ของตนเอง'],
 mg:['part','ทีมไม่ส่งตรง เสนอให้ผู้ว่าจ้างตัดสิน ถ้าอนุมัติ ให้ได้เฉพาะส่วนที่เกี่ยวกับการปฏิบัติงานของลูกจ้าง และคงข้อจำกัดไว้'],
 gov:['part','ผู้เสียหายหรือทนายความเป็นผู้ส่ง รายงานเป็นเอกสารประกอบคำร้องทุกข์หรือคำขอตามอำนาจของกฎหมาย ไม่ใช่คำร้องทุกข์ (หัวข้อ 14.6.3)'],
 ins:['none','ไม่ส่ง เว้นแต่ผู้ว่าจ้างเห็นว่ามีหน้าที่ต้องใช้ และห้ามส่งต่อในช่องทางที่ผู้รับไม่มีหน้าที่ต้องรู้'],
 pub:['none','ไม่ส่ง ทีมส่งต่อคำขอไปยังผู้ว่าจ้าง และไม่ให้ข้อมูลเอง']};
const NEED={ac:true,law:true,aud:true,mg:false,gov:true,ins:false,pub:false};
function rWarn(r){const w=[];const sg=SUG[r.role];if(!sg)return w;
 if(r.ver==='full'&&sg[0]!=='full')w.push('ฉบับที่เลือกกว้างกว่าที่ผู้รับต้องใช้ตามหน้าที่');
 if(r.ver!=='none'&&!NEED[r.role]&&!r.order)w.push('ผู้รับไม่อยู่ในคำสั่งงานและยังไม่มีมติของผู้ว่าจ้างว่ามีหน้าที่ต้องรู้');
 if(r.ver!=='none'&&!r.via&&r.role!=='ac'&&r.role!=='law')w.push('ทีมส่งตรง ไม่ผ่านผู้ว่าจ้างหรือทนายความ');
 if(r.ver!=='none'&&!String(r.appr||'').trim())w.push('ยังไม่มีผู้อนุมัติ');
 if(r.ver!=='none'&&!String(r.copy||'').trim())w.push('ยังไม่มีเลขสำเนา');
 if(r.ver!=='none'&&r.cut)w.push('ฉบับที่ตัดส่วนข้อจำกัดออกทำให้ผู้รับเห็นภาพเกินพยานหลักฐาน ต้องคงส่วนที่ 7 ไว้ (หัวข้อ 14.7.2)');
 if(r.ver!=='none'&&/กลุ่ม|ไลน์|LINE|แชต|สื่อ|ข่าว|โพสต์/.test(r.purp||''))w.push('วัตถุประสงค์เป็นการเผยแพร่เกินผู้ที่ต้องใช้ (คำพิพากษาศาลฎีกาที่ 7256/2567 ในตารางที่ 14.11)');
 return w}
function m3(){const st=store.get('m3')||{};const R=st.rows||[];
 const blank=()=>({who:'',role:'ac',purp:'',order:false,via:false,ver:'full',appr:'',copy:'',cut:false});
 let h=hd('โมดูล 3 จาก 3','ทะเบียนผู้รับรายงาน','ใส่ผู้ขอแต่ละคน บทบาท และวัตถุประสงค์ แอปเสนอฉบับที่ควรได้ตามหลักในหัวข้อ 14.6 และเตือนเมื่อผู้รับไม่มีหน้าที่ต้องรู้ ไม่มีผู้อนุมัติ หรือไม่มีเลขสำเนา',['ตารางที่ 14.12','หัวข้อ 14.5 และ 14.6','LO 14.5'])+`
 <div class="box o">ทีมไม่ตัดสินเองว่าจะส่งรายงานให้ผู้ใด แต่เสนอผ่านผู้ว่าจ้างและทนายความ แอปใช้ประกอบการเรียน ไม่ใช่ความเห็นทางกฎหมาย ทนายความต้องทบทวนรายชื่อผู้รับก่อนส่งทุกครั้ง</div>`;
 h+=R.map((r,i)=>{const w=rWarn(r);const sg=SUG[r.role];return `<div class="card"><div class="grid2">
  <div class="fld"><label for="w${i}">ผู้ขอ</label><input type="text" id="w${i}" data-f="who" data-i="${i}" value="${esc(r.who)}" placeholder="ตำแหน่ง ไม่ใช่ชื่อบุคคล"></div>
  <div class="fld"><label for="r${i}">บทบาท</label><select id="r${i}" data-f="role" data-i="${i}">${Object.entries(ROLE).map(([k,v])=>`<option value="${k}" ${r.role===k?'selected':''}>${v}</option>`).join('')}</select></div>
  <div class="fld"><label for="p${i}">วัตถุประสงค์</label><input type="text" id="p${i}" data-f="purp" data-i="${i}" value="${esc(r.purp)}"></div>
  <div class="fld"><label for="v${i}">ฉบับที่ทีมเสนอ</label><select id="v${i}" data-f="ver" data-i="${i}">${Object.entries(VER).map(([k,v])=>`<option value="${k}" ${r.ver===k?'selected':''}>${v}</option>`).join('')}</select></div>
  <div class="fld"><label for="a${i}">ผู้อนุมัติ</label><input type="text" id="a${i}" data-f="appr" data-i="${i}" value="${esc(r.appr)}" placeholder="เช่น คณะกรรมการตรวจสอบ"></div>
  <div class="fld"><label for="c${i}">เลขสำเนา</label><input type="text" id="c${i}" data-f="copy" data-i="${i}" value="${esc(r.copy)}" placeholder="เช่น 4"></div></div>
  <label class="ck"><input type="checkbox" data-f="order" data-i="${i}" ${r.order?'checked':''}> ผู้รับอยู่ในคำสั่งงาน หรือผู้ว่าจ้างมีมติว่ามีหน้าที่ต้องใช้รายงาน</label>
  <label class="ck"><input type="checkbox" data-f="via" data-i="${i}" ${r.via?'checked':''}> ส่งผ่านผู้ว่าจ้างหรือทนายความ</label>
  <label class="ck"><input type="checkbox" data-f="cut" data-i="${i}" ${r.cut?'checked':''}> ฉบับนี้ตัดส่วนข้อจำกัดออก</label>
  <p class="mini"><b>หลักในบท:</b> ${esc(sg[1])}</p>
  <div class="fb ${w.length?'no':'ok'}">${w.length?w.map(esc).join('<br>'):'ไม่พบข้อที่ขัดกับหลักในหัวข้อ 14.6'}</div>
  <div class="row noprint"><button class="btn" data-del="${i}">ลบผู้ขอนี้</button></div></div>`}).join('');
 const nW=R.filter(r=>rWarn(r).length).length;
 h+=`<div class="row noprint"><button class="btn p" id="add3">เพิ่มผู้ขอ</button><button class="btn" id="ex3">ใส่คำขอสี่ทางของตอนที่ 14 (ยังไม่ได้ตัดสิน)</button><button class="btn" id="rs3">ล้างทะเบียน</button></div>`;
 if(R.length)h+=`<h3 class="section">ทะเบียนผู้รับ</h3><div class="box">ผู้ขอ ${R.length} ราย · มีข้อเตือน ${nW} ราย</div><div class="tw"><table id="t3" class="wide"><tr><th>เลขสำเนา</th><th>ผู้ขอ</th><th>บทบาท</th><th>วัตถุประสงค์</th><th>ฉบับ</th><th>ผู้อนุมัติ</th><th>ข้อเตือน</th></tr>${R.map(r=>`<tr><td>${esc(r.copy)}</td><td>${esc(r.who)}</td><td>${ROLE[r.role]}</td><td>${esc(r.purp)}</td><td>${VER[r.ver]}${r.cut?' (ตัดข้อจำกัด)':''}</td><td>${esc(r.appr)}</td><td>${rWarn(r).map(esc).join('<br>')||'ไม่มี'}</td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกทะเบียน</button><button class="btn" onclick="print()">พิมพ์</button></div>`;
 $('#main').innerHTML=h;
 const save=rows=>{const s=store.get('m3')||{};s.rows=rows;s.checked=rows.length>0;store.set('m3',s);keep(m3)};
 document.querySelectorAll('[data-f]').forEach(x=>x.onchange=()=>{const rows=JSON.parse(JSON.stringify(R));const r=rows[+x.dataset.i];r[x.dataset.f]=x.type==='checkbox'?x.checked:x.value;save(rows)});
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const rows=R.filter((r,i)=>i!==+b.dataset.del);save(rows)});
 $('#add3').onclick=()=>save(R.concat([blank()]));
 $('#ex3').onclick=()=>save(JSON.parse(JSON.stringify(D.M3)));
 $('#rs3').onclick=()=>save([])}
