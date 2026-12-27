/* ---------- tabs ---------- */
const TABS=[['m1','1','วางแผนคำถาม'],['m2','2','ตรวจถ้อยคำคำถาม'],['m3','3','แบบบันทึกถ้อยคำ'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!st.seen;
 if(k==='m2')return !!st.checked;
 if(k==='m3')return !!st.saved;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const selOf=e=>{if(!e||e===document.body||!e.closest||!e.closest('#main'))return null;if(e.id)return '#'+e.id;if(e.type==='radio'&&e.name)return `[name="${e.name}"][value="${e.value}"]`;const ds=Object.entries(e.dataset||{});return ds.length?ds.map(([k,v])=>`[data-${k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}="${v}"]`).join(''):null};
const keep=f=>setTimeout(()=>{const sel=selOf(document.activeElement);const y=window.scrollY;f();window.scrollTo(0,y);if(sel){const e=document.querySelector(sel);if(e)try{e.focus({preventScroll:true})}catch(x){}}},0);
const clone=x=>JSON.parse(JSON.stringify(x));
/* ---------- module 1: วางแผนคำถาม ---------- */
const GRP={1:'พยานที่เป็นกลาง',2:'ผู้ที่อาจร่วมกระทำ',3:'ผู้ต้องสงสัยหลัก'};
const GHOW={1:'การสัมภาษณ์เชิงความจำ คำถามปลายเปิดแล้วตามด้วยคำถามเจาะจง',2:'คำถามปลายเปิดแล้วตามด้วยคำถามเจาะจง',3:'ให้เล่าเองก่อน แล้วจึงเปิดพยานหลักฐานทีละส่วน'};
function m1(){const st=store.get('m1')||{};const P=st.people||clone(D.M1.people);const I=st.issues||clone(D.M1.issues);
 const ord=P.map((p,i)=>({...p,i})).sort((a,b)=>a.g-b.g||a.i-b.i);
 const fld=(k,i,f,v,ph)=>`<input type="text" data-${k}="${i}" data-f="${f}" value="${esc(v||'')}" placeholder="${ph||''}">`;
 let h=hd('โมดูล 1 จาก 3','วางแผนลำดับผู้ให้ถ้อยคำและลำดับคำถาม','ใส่ผู้ให้ถ้อยคำพร้อมกลุ่ม แอปเรียงลำดับจากพยานที่เป็นกลางไปหาผู้ต้องสงสัยหลัก ในกลุ่มเดียวกันแอปคงลำดับที่ใส่ จึงควรใส่จากผู้ที่รู้เรื่องน้อยไปหาผู้ที่รู้เรื่องมาก จากนั้นใส่ประเด็น สิ่งที่ควรเป็น เหตุการณ์จริง และพยานหลักฐาน แอปจัดลำดับคำถามจากสิ่งที่ควรเป็นไปหาเหตุการณ์จริง',['ตารางที่ 12.4 และ 12.5','หัวข้อ 12.1.3 12.2 12.5.1','LO 12.3'])+`
 <div class="box o">ข้อมูลตั้งต้นมาจากตารางที่ 12.4 และ 12.5 ซึ่งเป็นข้อเท็จจริงสมมติของงาน A แผนนี้ไม่ได้บอกว่าผู้ใดกระทำผิด กลุ่มผู้ต้องสงสัยหลักหมายถึงผู้ที่ทีมต้องฟังคำอธิบายต่อข้อเท็จจริงทั้งหมด</div>
 <h3 class="section">ก. ผู้ให้ถ้อยคำ</h3>
 <div class="tw"><table class="wide" id="tp"><tr><th>ผู้ให้ถ้อยคำ</th><th>กลุ่ม</th><th class="noprint"></th></tr>
 ${P.map((p,i)=>`<tr><td>${fld('p',i,'n',p.n,'ตำแหน่งหรือบทบาท ไม่ต้องใส่ชื่อจริง')}</td><td><select data-p="${i}" data-f="g">${[1,2,3].map(g=>`<option value="${g}" ${p.g==g?'selected':''}>${GRP[g]}</option>`).join('')}</select></td><td class="noprint"><button class="btn" data-dp="${i}">ลบ</button></td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" id="ap">เพิ่มผู้ให้ถ้อยคำ</button></div>
 <h3 class="section">ลำดับการสัมภาษณ์ที่แอปเสนอ</h3>
 <div class="tw"><table class="wide" id="t1"><tr><th>ลำดับ</th><th>ผู้ให้ถ้อยคำ</th><th>กลุ่ม</th><th>วิธีที่เหมาะ</th></tr>
 ${ord.map((p,k)=>`<tr><td>${k+1}</td><td>${esc(p.n)}</td><td>${GRP[p.g]}</td><td>${GHOW[p.g]}</td></tr>`).join('')}</table></div>
 ${ord.filter(p=>p.g==3).length>1?'<p class="warn">มีผู้ต้องสงสัยหลักมากกว่าหนึ่งคน ให้ทนายความเห็นชอบลำดับระหว่างกันก่อน</p>':''}
 ${ord.length&&ord[0].g!=1?'<p class="warn">ยังไม่มีพยานที่เป็นกลาง การสัมภาษณ์ผู้ที่ใกล้เรื่องก่อนทำให้ผู้ต้องสงสัยรู้ประเด็นได้ (ตารางที่ 12.13)</p>':''}
 <h3 class="section">ข. ประเด็นคำถาม (ตัวอย่างตั้งต้นคือเจ้าหน้าที่ ก ตามตารางที่ 12.5)</h3>
 <div class="tw"><table class="wide" id="ti"><tr><th>ประเด็น</th><th>สิ่งที่ควรเป็น</th><th>เหตุการณ์จริง</th><th>พยานหลักฐานที่ใช้ทดสอบ</th><th>สมมติฐาน</th><th class="noprint"></th></tr>
 ${I.map((r,i)=>`<tr><td>${fld('i',i,'i',r.i)}</td><td>${fld('i',i,'should',r.should)}</td><td>${fld('i',i,'actual',r.actual)}</td><td>${fld('i',i,'ev',r.ev)}</td><td>${fld('i',i,'h',r.h)}</td><td class="noprint"><button class="btn" data-di="${i}">ลบ</button></td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" id="ai">เพิ่มประเด็น</button><button class="btn" id="rs1">กลับค่าตารางที่ 12.5</button></div>
 <h3 class="section">ลำดับคำถามที่แอปจัดให้</h3>
 <div class="card" id="qplan"><ol>
 <li><b>คำถามนำ</b> แจ้งวัตถุประสงค์ แจ้งว่าไม่ต้องตอบก็ได้ ออกจากห้องหรือปรึกษาทนายความได้ และแจ้งการบันทึกเสียง</li>
 <li><b>ช่วงที่ 1 สิ่งที่ควรเป็น</b> (ถามทุกประเด็นก่อน และยังไม่เปิดเอกสาร)<ul>${I.map(r=>`<li>${esc(r.i)}: ขอให้ช่วยอธิบาย${esc(r.should)}</li>`).join('')}</ul></li>
 <li><b>ช่วงที่ 2 เหตุการณ์จริง</b> (ให้เล่าเองด้วยคำถามปลายเปิด)<ul>${I.map(r=>`<li>${esc(r.i)}: หัวข้อเหตุการณ์จริง ${esc(r.actual)} <span class="mini">(เรียบเรียงเป็นคำถามปลายเปิดที่ไม่บอกพยานหลักฐานหรือข้อสรุปของทีม)</span></li>`).join('')}</ul></li>
 <li><b>ช่วงที่ 3 เปิดพยานหลักฐานทีละส่วน</b> แล้วขอคำอธิบาย บันทึกเวลาที่เปิดแต่ละชิ้น<ul>${I.map(r=>`<li>${esc(r.ev)} <span class="mini">(ทดสอบ ${esc(r.h)})</span></li>`).join('')}</ul></li>
 <li><b>คำถามปิด</b> มีอะไรเพิ่มเติม มีเอกสารใดที่ทีมควรดู นัดติดต่อ และให้อ่านแก้ถ้อยคำก่อนลงชื่อ</li>
 <li><b>ข้อห้าม</b> ไม่ให้คำมั่นเรื่องคดีหรือการจ้างงาน ไม่ขู่เข็ญ ไม่อ้างพยานหลักฐานที่ไม่มีจริง และไม่ให้ผู้บังคับบัญชาของผู้ถูกสัมภาษณ์นั่งฟัง (ตารางที่ 12.13 หัวข้อ 12.2.3)</li></ol>
 <p class="mini">ภายในกลุ่มเดียวกัน แอปเรียงตามลำดับที่ใส่ในตาราง ก · ถ้อยคำในรายการเป็นหัวข้อให้ผู้สัมภาษณ์เรียบเรียงเอง ให้ตรวจถ้อยคำจริงด้วยโมดูล 2 ก่อนใช้</p></div>
 <div class="box">คำตอบเรื่องเหตุการณ์จริงที่ขัดกับสิ่งที่ควรเป็นอาจเกิดจากผู้ตอบไม่รู้ระเบียบ ให้ถามต่อและทดสอบกับเอกสารก่อนสรุป (หัวข้อ 12.2.1)</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกลำดับ</button><button class="btn" onclick="print()">พิมพ์แผน</button></div>`;
 $('#main').innerHTML=h;
 const save=p=>{const s=store.get('m1')||{};Object.assign(s,p);s.seen=true;store.set('m1',s);keep(m1)};
 document.querySelectorAll('[data-p]').forEach(el=>el.onchange=()=>{const x=clone(P);x[+el.dataset.p][el.dataset.f]=el.dataset.f==='g'?Number(el.value):el.value;save({people:x})});
 document.querySelectorAll('[data-i]').forEach(el=>el.onchange=()=>{const x=clone(I);x[+el.dataset.i][el.dataset.f]=el.value;save({issues:x})});
 document.querySelectorAll('[data-dp]').forEach(b=>b.onclick=()=>save({people:P.filter((_,i)=>i!==+b.dataset.dp)}));
 document.querySelectorAll('[data-di]').forEach(b=>b.onclick=()=>save({issues:I.filter((_,i)=>i!==+b.dataset.di)}));
 $('#ap').onclick=()=>save({people:P.concat([{n:'ผู้ให้ถ้อยคำใหม่',g:1}])});
 $('#ai').onclick=()=>save({issues:I.concat([{i:'ประเด็นใหม่',should:'',actual:'',ev:'',h:''}])});
 $('#rs1').onclick=()=>save({people:clone(D.M1.people),issues:clone(D.M1.issues)});
 if(!st.seen){const s=store.get('m1')||{};s.seen=true;store.set('m1',s)}}
/* ---------- module 2: ตรวจถ้อยคำคำถาม ---------- */
const IF='(ถ้า|หาก)\\s*(คุณ\\s*)?';
const RULES=[
 {k:'promise',lv:'no',t:'อาจเป็นการให้คำมั่นสัญญาหรือการจูงใจ ซึ่งเสี่ยงต่อการรับฟังตามมาตรา 226',re:new RegExp(IF+'(ยอม)?(รับ(?!สินค้า|ของ|เงิน|เช็ค|ชำระ|คืน|ใบ)|สารภาพ|ยอมรับ|บอกความจริง|พูดความจริง)|จะไม่(แจ้งความ|ดำเนินคดี|เลิกจ้าง|ไล่ออก|ลงโทษ|เอาเรื่อง)|ไม่ต้องติดคุก|สัญญาว่าจะ|เราจะช่วย|ช่วยลดโทษ|กันไว้เป็นพยาน|เรื่องจะจบ|เรื่องจะเงียบ|ทำงานต่อได้|ให้ทำงานต่อ|ไม่เสียงาน|ยอมรับเสีย|ให้ลาออกเอง')},
 {k:'threat',lv:'no',t:'อาจเป็นการขู่เข็ญ ซึ่งเสี่ยงต่อการรับฟังตามมาตรา 226',re:new RegExp(IF+'ไม่(ยอม|รับ(?!สินค้า|ของ|เงิน)|สารภาพ|พูด|บอก)|จะ(ถูก)?(ไล่ออก|เลิกจ้าง|แจ้งความ|ติดคุก|ดำเนินคดี|ฟ้อง)|ถึงตำรวจ|ครอบครัว(ของคุณ)?จะ|อย่าหวังว่า|ไม่มีทางรอด|จนกว่าจะ(พูด|รับ|ยอม|สารภาพ)|ไม่ต้องกลับ')},
 {k:'deceit',lv:'warn',t:'อ้างพยานหลักฐานหรือคำรับของผู้อื่น ให้ตรวจว่ามีจริงก่อนใช้ การอ้างสิ่งที่ไม่มีจริงอาจเป็นการหลอกลวงตามมาตรา 226 (ตารางที่ 12.9 ขั้นที่ 3 และ 5)',re:/(เรา|ทีม)(มี|ได้)(พยาน)?(หลักฐาน|พยาน)(ครบ|ชัด|แล้ว|ว่า)|(คนอื่น|เขา|ผู้อำนวยการ\S*|หัวหน้า\S*)(บอก|รับ|สารภาพ|ยอมรับ)(ทีม)?(หมด)?แล้ว|กล้องจับได้|ระบบยืนยันแล้วว่าคุณ/},
 {k:'legal',lv:'warn',t:'มีถ้อยคำทางกฎหมายหรือคำที่แสดงข้อสรุป ถ้าใช้กับผู้ถูกสัมภาษณ์ ให้ถามถึงข้อเท็จจริงแทน (ตารางที่ 12.9 ขั้นที่ 1) ถ้าเป็นคำถามเรื่องระเบียบหรือคำถามประเมิน ให้ทนายความทบทวน',re:/ทุจริต|ยักยอก|โกง|ฉ้อโกง|ขโมย|รับสินบน|กระทำผิด|มีพิรุธ|โกหก|พูดเท็จ|ให้การเท็จ|ฮั้ว|ใต้โต๊ะ|เงินทอน|คอ(ร์)?รัปชั่?น/},
 {k:'lead',lv:'warn',t:'อาจเป็นคำถามชี้นำ ถ้าคำถามใส่คำตอบไว้ ให้ใช้คำถามปลายเปิด (12.4.1) ถ้าใช้ยืนยันข้อเท็จจริงในช่วงปิดก็ใช้ได้',re:/(ใช่ไหม|ใช่หรือไม่|ใช่มั้ย|หรือเปล่า|ไม่ใช่หรือ|จริงไหม|จริงหรือไม่|ถูกไหม|ถูกต้องไหม|ใช่ไม๊|ใช่เปล่า)\s*(ครับ|คะ|ค่ะ|นะ|นะครับ|นะคะ)?\s*[?？]?\s*["”]?$|^(คุณ)?(รู้|ทราบ)(อยู่)?แล้วใช่/},
 {k:'person',lv:'warn',t:'ระบุตัวบุคคลในคำถาม ถ้าถามพยาน อาจบอกให้พยานรู้ว่าทีมสงสัยใคร (ตารางที่ 12.8)',re:/(เจ้าหน้าที่|พนักงาน|นาย|นาง|นางสาว|คุณ)\s*[ก-ฮ]\.?(\s|$)/},
 {k:'broad',lv:'warn',t:'กว้างจนตอบยาก ให้ระบุเหตุการณ์หรือช่วงเวลา (ตารางที่ 12.8)',re:/มีอะไรผิดปกติ|จำได้ไหมว่า(วันนั้น)?มีอะไร|เล่าทุกอย่างที่รู้/},
 {k:'double',lv:'warn',t:'ถามสองเรื่องในคำถามเดียว ใช้ได้ถ้าผู้ตอบตอบครบ ให้ตรวจในบันทึกว่าได้คำตอบทั้งสองเรื่อง',re:/(อย่างไร|ใคร|เมื่อใด|เท่าใด|ไหม|หรือไม่).*\s(และ|แล้ว)\s*.*(อย่างไร|ใคร|เมื่อใด|เท่าใด|ไหม|หรือไม่)/}];
const OPEN=/^(ช่วย)?(เล่า|อธิบาย)|^ขอให้(ช่วย)?(เล่า|อธิบาย)|อย่างไร/, CLOSED=/ใคร|เมื่อใด|ที่ไหน|เท่าใด|กี่|หรือไม่|ไหม|อะไร/;
function checkQ(q){const s=q.trim().replace(/^["“]|["”]$/g,'');const f=RULES.filter(r=>r.re.test(s));
 const lead=f.some(x=>x.k==='lead');const form=lead?'ชี้นำหรือปลายปิด':OPEN.test(s)?'ปลายเปิด':CLOSED.test(s)?'ปลายปิด':'ไม่ชัด';return {q:s,f,form}}
const EXQ=['เอสพีวัสดุภัณฑ์ไม่เคยส่งของเองใช่ไหม','ใครเป็นผู้ส่งสินค้าที่ออกใบแจ้งหนี้ในชื่อเอสพีวัสดุภัณฑ์','ถ้ายอมรับวันนี้ บริษัทจะไม่แจ้งความ','เราได้หลักฐานครบแล้ว คุณจะอธิบายอย่างไร','ตามระเบียบ การเปลี่ยนเลขบัญชีผู้ขายต้องทำอย่างไรและใครอนุมัติ','จำได้ไหมว่าวันนั้นมีอะไรผิดปกติ'];
function m2(){const st=store.get('m2')||{};const txt=st.txt!==undefined?st.txt:EXQ.join('\n');
 const R=txt.split('\n').map(x=>x.trim()).filter(Boolean).map(checkQ);
 const nNo=R.filter(r=>r.f.some(x=>x.lv==='no')).length,nW=R.filter(r=>!r.f.some(x=>x.lv==='no')&&r.f.length).length;
 let h=hd('โมดูล 2 จาก 3','ตรวจถ้อยคำของคำถาม','พิมพ์คำถามบรรทัดละหนึ่งข้อ แอปทำเครื่องหมายคำถามชี้นำ คำถามที่กว้างเกินไป และถ้อยคำที่อาจเป็นการจูงใจ ให้คำมั่น ขู่เข็ญ หรือหลอกลวงตามมาตรา 226',['ตารางที่ 12.8 และ 12.9','หัวข้อ 12.4.1 และ 12.7.1','LO 12.3 และ 12.5'])+`
 <div class="box o">แอปตรวจจากรูปคำที่พบบ่อยเท่านั้น แอปไม่จับคำจูงใจหรือขู่เข็ญที่ไม่มีรูปคำเหล่านี้ คำถามที่ไม่ถูกทำเครื่องหมายอาจยังมีปัญหาได้ และคำถามที่ถูกทำเครื่องหมายอาจเหมาะในบริบทเฉพาะ ผู้สัมภาษณ์และทนายความต้องอ่านทบทวนเอง ผลนี้ไม่ใช่ความเห็นทางกฎหมาย</div>
 <div class="card"><div class="fld"><label for="qt">คำถามที่จะใช้</label><textarea id="qt" style="min-height:150px">${esc(txt)}</textarea></div>
 <div class="row noprint"><button class="btn p" id="chk">ตรวจ</button><button class="btn" id="exq">ใช้ตัวอย่าง</button><button class="btn" id="clq">ล้าง</button></div></div>
 <div class="box"><b>${R.length}</b> คำถาม · ต้องแก้ <b>${nNo}</b> · ควรทบทวน <b>${nW}</b> · ไม่พบรูปคำที่เป็นปัญหา <b>${R.length-nNo-nW}</b></div>
 <div class="tw"><table class="wide" id="t2"><tr><th>คำถาม</th><th>ผล</th><th>รูปแบบ</th></tr>
 ${R.map(r=>{const no=r.f.some(x=>x.lv==='no');return `<tr><td>${esc(r.q)}</td><td>${r.f.length?r.f.map(x=>`<span class="${x.lv==='no'?'warn':''}">${x.lv==='no'?'ต้องแก้: ':'ทบทวน: '}${esc(x.t)}</span>`).join('<br>'):'ไม่พบรูปคำที่เป็นปัญหา'}</td><td>${r.form}</td></tr>`}).join('')}</table></div>
 <div class="box">ลำดับที่บทแนะนำคือคำถามปลายเปิดก่อน แล้วจึงใช้คำถามปลายปิดเจาะรายละเอียด และใช้คำถามชี้นำให้น้อยที่สุด (แบบกรวย หัวข้อ 12.4.1) ห้ามให้คำมั่นเรื่องคดีหรือการจ้างงาน และห้ามอ้างพยานหลักฐานที่ไม่มีจริง</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกผลตรวจ</button><button class="btn" onclick="print()">พิมพ์</button></div>`;
 $('#main').innerHTML=h;
 const save=t=>{const s=store.get('m2')||{};s.txt=t;s.checked=true;store.set('m2',s);keep(m2)};
 $('#chk').onclick=()=>save($('#qt').value);$('#exq').onclick=()=>save(EXQ.join('\n'));$('#clq').onclick=()=>save('')}
/* ---------- module 3: แบบบันทึกถ้อยคำ ---------- */
const OPIN=/(น่าจะ|คง(จะ)?(?!คลัง|ค้าง|เหลือ|ที่|อยู่)|ดูเหมือน|มีพิรุธ|โกหก|ไม่น่าเชื่อ|ทีมเห็น|สันนิษฐาน)/;
const BLANK={info:{date:'',start:'',end:'',place:'',lead:'',note:'',wit:'',file:''},tell:{purpose:false,noforce:false,record:false,lawyer:false,leave:false},stm:[],obs:'',fu:[],cert:'read',nodoc:false};
function m3(){const st=store.get('m3')||{};const F=Object.assign(clone(BLANK),st.f||{});
 const iF=(k,l,ph)=>`<div class="fld"><label for="i_${k}">${l}</label><input type="text" id="i_${k}" value="${esc(F.info[k]||'')}" placeholder="${ph||''}"></div>`;
 const TELL=[['purpose','แจ้งวัตถุประสงค์ของการสัมภาษณ์'],['noforce','แจ้งว่าไม่บังคับให้ตอบ และไม่ใช่การสอบสวนของเจ้าพนักงาน'],['record','แจ้งการบันทึกเสียงหรือภาพ และระยะเวลาเก็บ'],['lawyer','แจ้งว่าปรึกษาทนายความได้'],['leave','แจ้งว่าหยุด ขอพัก หรือออกจากห้องได้']];
 const CERT=[['read','อ่านแล้วและลงชื่อ'],['edit','อ่าน แก้ไข แล้วลงชื่อ'],['lawyer','ขอปรึกษาทนายความก่อนลงชื่อ'],['refuse','ไม่ลงชื่อ (ระบุเหตุในข้อสังเกต)']];
 // checks (the three questions in 12.8.3 box)
 const opinStm=F.stm.filter(s=>OPIN.test(s.a||'')&&!s.own);const emptyStm=F.stm.filter(s=>!(s.a||'').trim());
 const c1=opinStm.length===0&&emptyStm.length===0&&F.stm.length>0;
 const docStm=F.stm.filter(s=>s.doc);const c2=docStm.length?docStm.every(s=>s.t&&!/^\(/.test(s.t)):!!F.nodoc;
 const untested=F.stm.filter(s=>s.test);const c3=untested.length===0||untested.every(s=>F.fu.some(f=>(f.link||'')===s.id&&f.what));
 const tellOK=TELL.every(([k])=>F.tell[k]);
 const sid=i=>'S'+String(i+1).padStart(2,'0');
 let h=hd('โมดูล 3 จาก 3','แบบบันทึกถ้อยคำ','กรอกตามตารางที่ 12.12 แอปตรวจสามข้อในกล่องนำไปใช้ของหัวข้อ 12.8.3 ได้แก่ แยกถ้อยคำกับความเห็นหรือไม่ ระบุเอกสารที่เปิดและเวลาหรือไม่ และทุกคำอธิบายที่ยังไม่ได้ทดสอบมีงานติดตามหรือไม่',['ตารางที่ 12.12','หัวข้อ 12.8','LO 12.6'])+`
 <div class="box o">ข้อมูลเก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น ไม่ส่งออกจากเครื่อง ห้ามใช้เครื่องที่ใช้ร่วมกันบันทึกถ้อยคำในงานจริง ให้ใช้ระบุบทบาทแทนชื่อเมื่อฝึก</div>
 <h3 class="section">1. ข้อมูลการสัมภาษณ์</h3><div class="card"><div class="grid2">${iF('date','วันที่','เช่น 26 มิ.ย. 25X2')}${iF('start','เวลาเริ่ม','เช่น 09:30')}${iF('end','เวลาเลิก','เช่น 11:10')}${iF('place','สถานที่')}${iF('lead','ผู้ถามหลัก')}${iF('note','ผู้จดบันทึก')}${iF('wit','พยานในห้อง')}${iF('file','ชื่อไฟล์เสียงหรือภาพ')}</div></div>
 <h3 class="section">2. การแจ้งก่อนเริ่ม</h3><div class="card">${TELL.map(([k,l])=>`<label class="ck"><input type="checkbox" data-tell="${k}" ${F.tell[k]?'checked':''}> ${l}</label>`).join('')}</div>
 <h3 class="section">3. ถ้อยคำ</h3>
 <div class="tw"><table class="wide" id="ts"><tr><th>รหัส</th><th>คำถามสำคัญ</th><th>คำตอบตามถ้อยคำ</th><th>เอกสารที่เปิดก่อนตอบ</th><th>เวลาที่เปิด</th><th>ยังต้องทดสอบ</th><th>เป็นคำพูดของผู้ให้ถ้อยคำเอง</th><th class="noprint"></th></tr>
 ${F.stm.map((s,i)=>`<tr><td>${s.id||sid(i)}</td><td><input type="text" data-s="${i}" data-f="q" value="${esc(s.q||'')}"></td><td><input type="text" data-s="${i}" data-f="a" value="${esc(s.a||'')}" ${OPIN.test(s.a||'')?'class="warn"':''}></td><td><input type="text" data-s="${i}" data-f="doc" value="${esc(s.doc||'')}" placeholder="ไม่มี"></td><td><input type="text" data-s="${i}" data-f="t" value="${esc(s.t||'')}" placeholder="เช่น 10:05"></td><td><input type="checkbox" data-s="${i}" data-f="test" ${s.test?'checked':''} aria-label="ยังต้องทดสอบ"></td><td><input type="checkbox" data-s="${i}" data-f="own" ${s.own?'checked':''} aria-label="เป็นคำพูดของผู้ให้ถ้อยคำเอง"></td><td class="noprint"><button class="btn" data-ds="${i}">ลบ</button></td></tr>`).join('')}</table></div>
 <label class="ck"><input type="checkbox" id="nodoc" ${F.nodoc?'checked':''}> ไม่ได้เปิดเอกสารในการสัมภาษณ์ครั้งนี้</label>
 <div class="row noprint"><button class="btn" id="as">เพิ่มถ้อยคำ</button><button class="btn" id="ex3">ใส่ตัวอย่างการสัมภาษณ์ผู้ดูแลระบบ ERP</button></div><p class="mini">ตัวอย่างนี้เว้นคำตอบของ S01 และเวลาที่เปิดเอกสารไว้ให้ฝึกเติม</p>
 <h3 class="section">4. ข้อสังเกตของผู้สัมภาษณ์ (แยกจากถ้อยคำ)</h3><div class="card"><textarea id="obs" placeholder="สิ่งที่ผู้สัมภาษณ์สังเกตเห็น ระบุว่าเป็นความเห็นของทีม">${esc(F.obs)}</textarea></div>
 <h3 class="section">5. สิ่งที่ต้องทดสอบต่อ</h3>
 <div class="tw"><table class="wide" id="tf"><tr><th>ถ้อยคำที่เกี่ยว</th><th>สิ่งที่ต้องทำหรือพยานหลักฐานที่ต้องขอ</th><th>ผู้รับผิดชอบ</th><th>กำหนดเสร็จ</th><th class="noprint"></th></tr>
 ${F.fu.map((f,i)=>`<tr><td><select data-u="${i}" data-f="link"><option value="">ไม่ระบุ</option>${F.stm.map((s,j)=>`<option value="${s.id||sid(j)}" ${(f.link||'')===(s.id||sid(j))?'selected':''}>${s.id||sid(j)}</option>`).join('')}</select></td><td><input type="text" data-u="${i}" data-f="what" value="${esc(f.what||'')}"></td><td><input type="text" data-u="${i}" data-f="who" value="${esc(f.who||'')}"></td><td><input type="text" data-u="${i}" data-f="due" value="${esc(f.due||'')}"></td><td class="noprint"><button class="btn" data-du="${i}">ลบ</button></td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" id="au">เพิ่มงานติดตาม</button></div>
 <h3 class="section">6. การรับรอง</h3><div class="card">${CERT.map(([k,l])=>`<label class="ck"><input type="radio" name="cert" value="${k}" ${F.cert===k?'checked':''}> ${l}</label>`).join('')}
 ${F.cert==='lawyer'?'<p class="mini">ให้โอกาสปรึกษาทนายความ บันทึกคำขอไว้ และไม่ถือว่าการขอปรึกษาเป็นการยอมรับ (12.8.2)</p>':''}</div>
 <h3 class="section">ผลตรวจก่อนส่งบันทึก</h3>
 <div class="tw"><table class="wide" id="t3"><tr><th>ข้อตรวจ</th><th>ผล</th></tr>
 <tr><td>การแจ้งก่อนเริ่มครบห้าเรื่อง</td><td>${tellOK?'ครบ':'<span class="warn">ยังไม่ครบ บันทึกจะแสดงได้ไม่ครบว่าไม่มีการบังคับตามมาตรา 226</span>'}</td></tr>
 <tr><td>1. แยกถ้อยคำกับความเห็นของทีม</td><td>${F.stm.length?(c1?'ผ่าน ไม่พบคำแสดงความเห็นในช่องคำตอบ':`<span class="warn">${emptyStm.length?emptyStm.map(s=>s.id).join(' ')+' ยังไม่มีคำตอบตามถ้อยคำ ':''}${opinStm.length?'ช่องคำตอบของ '+opinStm.map(s=>s.id).join(' ')+' มีคำที่อาจเป็นความเห็น ให้ย้ายไปข้อสังเกต หรือติ๊กว่าเป็นคำพูดของผู้ให้ถ้อยคำเอง':''}</span>`):'ยังไม่มีถ้อยคำ'}</td></tr>
 <tr><td>2. ระบุเอกสารที่เปิดและเวลาที่เปิด</td><td>${docStm.length?(c2?'ผ่าน':'<span class="warn">มีเอกสารที่เปิดแต่ไม่ได้ระบุเวลา</span>'):(F.nodoc?'ผ่าน ระบุว่าไม่ได้เปิดเอกสาร':'<span class="warn">ยังไม่ได้ระบุเอกสารที่เปิด ถ้าไม่ได้เปิดเอกสารเลย ให้ติ๊กช่องไม่ได้เปิดเอกสาร</span>')}</td></tr>
 <tr><td>3. ทุกคำอธิบายที่ยังไม่ได้ทดสอบมีงานติดตาม</td><td>${c3?(untested.length?'ผ่าน':'ไม่มีถ้อยคำที่ทำเครื่องหมายว่ายังต้องทดสอบ'):`<span class="warn">${untested.filter(s=>!F.fu.some(f=>(f.link||'')===s.id&&f.what)).map(s=>s.id).join(' ')} ยังไม่มีงานติดตาม</span>`}</td></tr></table></div>
 <div class="box">บันทึกนี้บอกได้ว่าผู้ให้ถ้อยคำพูดอะไร และถ้อยคำสอดคล้องหรือขัดกับพยานหลักฐานใด แต่ไม่สรุปว่าบุคคลใดกระทำผิด (หัวข้อ 12.8.3) ให้จัดทำภายในวันเดียวกับการสัมภาษณ์</div>
 <div class="row noprint"><button class="btn" onclick="print()">พิมพ์แบบบันทึก</button><button class="btn" id="dl">ดาวน์โหลดไฟล์ข้อความ</button><button class="btn" id="clr3">ล้างแบบ</button></div>`;
 $('#main').innerHTML=h;
 const save=f=>{const s=store.get('m3')||{};s.f=f;s.saved=true;store.set('m3',s);keep(m3)};
 const ren=x=>{x.stm.forEach((s,i)=>s.id=sid(i));return x};
 Object.keys(BLANK.info).forEach(k=>document.getElementById('i_'+k).onchange=e=>{const x=clone(F);x.info[k]=e.target.value;save(x)});
 document.querySelectorAll('[data-tell]').forEach(c=>c.onchange=()=>{const x=clone(F);x.tell[c.dataset.tell]=c.checked;save(x)});
 document.querySelectorAll('[data-s]').forEach(el=>el.onchange=()=>{const x=clone(F);x.stm[+el.dataset.s][el.dataset.f]=el.type==='checkbox'?el.checked:el.value;save(x)});
 document.querySelectorAll('[data-u]').forEach(el=>el.onchange=()=>{const x=clone(F);x.fu[+el.dataset.u][el.dataset.f]=el.value;save(x)});
 document.querySelectorAll('[data-ds]').forEach(b=>b.onclick=()=>{const x=clone(F);x.stm.forEach((s,i)=>{s.id=s.id||sid(i)});const gone=x.stm[+b.dataset.ds].id;x.stm.splice(+b.dataset.ds,1);const oldIds=x.stm.map(s=>s.id);ren(x);const map={};oldIds.forEach((o,i)=>map[o]=x.stm[i].id);x.fu.forEach(f=>{f.link=f.link===gone?'':(map[f.link]||'')});save(x)});
 document.querySelectorAll('[data-du]').forEach(b=>b.onclick=()=>{const x=clone(F);x.fu.splice(+b.dataset.du,1);save(x)});
 $('#as').onclick=()=>{const x=clone(F);x.stm.push({q:'',a:'',doc:'',t:'',test:false});ren(x);save(x)};
 $('#au').onclick=()=>{const x=clone(F);x.fu.push({link:'',what:'',who:'',due:''});save(x)};
 $('#nodoc').onchange=e=>{const x=clone(F);x.nodoc=e.target.checked;save(x)};
 $('#obs').onchange=e=>{const x=clone(F);x.obs=e.target.value;save(x)};
 document.querySelectorAll('[name=cert]').forEach(r=>r.onchange=()=>{const x=clone(F);x.cert=r.value;save(x)});
 $('#ex3').onclick=()=>{const x=clone(BLANK);x.info={date:'(ฝึก) วันสัมภาษณ์',start:'',end:'',place:'ห้องประชุมสำนักงานกฎหมาย',lead:'ผู้สัมภาษณ์ 1',note:'ผู้สัมภาษณ์ 2',wit:'ผู้แทนฝ่ายทรัพยากรบุคคล',file:''};
  x.tell={purpose:true,noforce:true,record:true,lawyer:true,leave:true};
  x.stm=[{q:'ขอให้อธิบายขั้นตอนแก้ข้อมูลหลักผู้ขายตามระเบียบ',a:'',doc:'',t:'',test:false},
   {q:'ในแฟ้มมีหนังสือขอเปลี่ยนเลขบัญชีของเอสพีวัสดุภัณฑ์หรือไม่',a:'ไม่มีหนังสือขอเปลี่ยนในแฟ้ม',doc:'',t:'',test:false},
   {q:'การเปลี่ยนเมื่อวันที่ 14 มี.ค. 25X1 ทำจากที่ใด',a:'ทำจากเครื่องที่เข้าระบบผ่าน VPN',doc:'E-03',t:'(ใส่เวลาที่เปิด)',test:true}];
  x.fu=[{link:'S03',what:'ขอบันทึก VPN วันที่ 14 มี.ค. 25X1',who:'',due:''}];x.obs='';ren(x);save(x)};
 $('#clr3').onclick=()=>{if($('#clr3').dataset.c){save(clone(BLANK))}else{$('#clr3').dataset.c=1;$('#clr3').textContent='กดอีกครั้งเพื่อยืนยันการล้าง'}};
 $('#dl').onclick=()=>{const L=[];const i=F.info;L.push('แบบบันทึกถ้อยคำ','1. ข้อมูลการสัมภาษณ์',`วันที่ ${i.date} · เวลา ${i.start}–${i.end} · สถานที่ ${i.place}`,`ผู้ถามหลัก ${i.lead} · ผู้จดบันทึก ${i.note} · พยานในห้อง ${i.wit} · ไฟล์ ${i.file}`,
  '2. การแจ้งก่อนเริ่ม',...TELL.map(([k,l])=>(F.tell[k]?'[x] ':'[ ] ')+l),'3. ถ้อยคำ',...F.stm.map(s=>`${s.id} ถาม: ${s.q} | ตอบ: ${s.a} | เอกสารที่เปิด: ${s.doc||'-'} ${s.t?('เวลา '+s.t):''}${s.test?' | ยังต้องทดสอบ':''}`),
  '4. ข้อสังเกตของผู้สัมภาษณ์',F.obs||'-','5. สิ่งที่ต้องทดสอบต่อ',...F.fu.map(f=>`${f.link||'-'}: ${f.what} | ${f.who} | ${f.due}`),'6. การรับรอง',(CERT.find(c=>c[0]===F.cert)||['',''])[1]);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+L.join('\n')],{type:'text/plain'}));a.download='แบบบันทึกถ้อยคำ.txt';a.click()}}
