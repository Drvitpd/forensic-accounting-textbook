
/* ---------- tabs ---------- */
const TABS=[['m1','1','ตัวคัดกรองใบเสนอราคา'],['m2','2','จับคู่ความเกี่ยวข้อง'],['m3','3','ของขวัญและค่ารับรอง'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return Object.keys(D.SCREENS).every(s=>(st.tried||[]).includes(s));
 if(k==='m2')return D.pairs.every(p=>(st.c||{})[p.id]&&st.c[p.id].checked);
 if(k==='m3')return D.gifts.every(v=>st[v.id]&&st[v.id].checked);
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function alertBox(el,msg){let n=el.parentNode.querySelector('.err');if(!n){n=document.createElement('span');n.className='err';n.style.marginLeft='8px';el.parentNode.appendChild(n)}n.textContent=msg}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const f2=x=>x.toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
/* ---------- module 1 ---------- */
function m1(){const st=store.get('m1')||{};const sk=st.s||'gap';const S=D.SCREENS[sk];const t=(st.t&&st.t[sk]!==undefined)?st.t[sk]:S.def;
 const flag=j=>S.op==='ge'?j[sk]>=t:j[sk]<=t;const T=D.tenders;const F=T.filter(flag);
 const spAll=T.filter(j=>j.w==='SP').length,spF=F.filter(j=>j.w==='SP').length,otF=F.length-spF,otAll=T.length-spAll;
 let h=hd('โมดูล 1 จาก 3','ตัวคัดกรองใบเสนอราคา 30 งาน','เลือกตัวคัดกรองและเกณฑ์ แล้วดูว่าคัดงานใดบ้าง เทียบงานที่เอสพีวัสดุภัณฑ์ชนะ 24 งานกับงานของผู้ขายรายอื่น 6 งาน ลองครบทั้งสามตัวคัดกรอง',['LO 6.3 และ 6.4','หัวข้อ 6.4.3 ตัวอย่างที่ 6.1 ตารางที่ 6.8','ผลงาน: FA-6.1 งานที่ควรตรวจต่อ'])+`
 <div class="box o">ข้อมูลงานขอราคาเป็นข้อเท็จจริงสมมติของตอนที่ 6 ตัวคัดกรองชี้ได้เพียงงานที่ควรตรวจต่อ ไม่ใช่หลักฐานว่าผู้เสนอราคาสมยอมกัน และเกณฑ์ในโมดูลนี้ใช้ฝึกการตัดสินใจ ไม่ใช่เกณฑ์ที่ใช้ได้กับทุกตลาด</div>
 <div class="card"><div class="seg">${Object.entries(D.SCREENS).map(([k,s])=>`<button class="btn ${k===sk?'on':''}" data-sk="${k}">${s.t}</button>`).join('')}</div>
 <div class="fld"><label>${S.rule} (ร้อยละ): <b>${f2(t)}</b></label><input type="range" min="${S.min}" max="${S.max}" step="${S.step}" value="${t}" id="th"></div></div>
 <div class="fb ${spF===spAll&&otF===0?'ok':'no'}"><b>คัดได้ ${F.length} งาน: งานที่เอสพีวัสดุภัณฑ์ชนะ ${spF} จาก ${spAll} งาน · งานของผู้ขายรายอื่น ${otF} จาก ${otAll} งาน</b><br>${spF===spAll&&otF===0?'เกณฑ์นี้แยกสองกลุ่มได้ครบ':'เกณฑ์นี้ยังแยกสองกลุ่มไม่ได้ครบ ลองปรับเกณฑ์หรือตัวคัดกรอง'}<br>${esc(S.note)}</div>
 <div class="tw"><table id="t1" class="wide"><tr><th>งาน</th><th>ผู้ชนะ</th><th>ราคาสามราย (บาท)</th><th>ช่องห่าง</th><th>ผู้แพ้ต่างกัน</th><th>CV</th><th>คัด</th></tr>${T.map(j=>`<tr${flag(j)?' style="background:var(--b1)"':''}><td>${j.no}</td><td>${D.NAMES[j.w]}</td><td>${Object.entries(j.b).map(([k,v])=>`${k} ${v.toLocaleString('th-TH')}`).join(' · ')}</td><td>${f2(j.gap)}</td><td>${f2(j.ld)}</td><td>${f2(j.cv)}</td><td>${flag(j)?'✓':''}</td></tr>`).join('')}</table></div>
 <p class="mini">ช่องห่าง คือ ผลต่างระหว่างราคาอันดับสองกับราคาต่ำสุด หารด้วยราคาต่ำสุด · ผู้แพ้ต่างกัน คือ ผลต่างระหว่างราคาอันดับสามกับอันดับสอง หารด้วยราคาต่ำสุด · CV คือ ส่วนเบี่ยงเบนมาตรฐานของประชากรหารด้วยค่าเฉลี่ย ทุกค่าเป็นร้อยละ (ตัวอย่างที่ 6.1)</p>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <h3 class="section">ผลงาน: FA-6.1 สรุปตัวคัดกรอง</h3><div class="tw"><table id="t1b" class="wide"><tr><th>ตัวคัดกรอง</th><th>ลองแล้ว</th><th>สิ่งที่พบ</th></tr>${Object.entries(D.SCREENS).map(([k,s])=>`<tr><td>${s.t}</td><td>${(st.tried||[]).includes(k)?'✓':'–'}</td><td>${(st.tried||[]).includes(k)?esc(s.note):''}</td></tr>`).join('')}
 <tr><td>รูปแบบผู้แพ้</td><td>–</td><td>X และ Y เสนอราคาทุกงาน แพ้ทุกงาน ไม่เคยชนะ และใช้เบอร์โทรศัพท์เดียวกัน (ตารางที่ 6.8) ตรวจต่อในโมดูล 2</td></tr></table></div>
 <p class="mini">เลขที่แบบ FA-6.1 · เวอร์ชัน 1.0 · ธันวาคม 2569 · ช่อง 6 (กลุ่มอ้างอิง ผู้คำนวณ ผู้สอบทาน ที่เก็บสคริปต์) กรอกเอง</p>
 <div class="box g">ใช้ผลงานนี้ตอบโจทย์คำนวณข้อ 1 อัตนัยข้อ 2 และกรณีศึกษาที่ 1 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const get=()=>store.get('m1')||{};
 const mark=(s,k)=>{s.tried=[...new Set([...(s.tried||[]),k])]};
 document.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const s=get();s.s=b.dataset.sk;mark(s,s.s);store.set('m1',s);keep(m1)});
 $('#th').oninput=e=>{e.target.closest('.fld').querySelector('b').textContent=f2(+e.target.value)};
 $('#th').onchange=e=>{const s=get();s.t=s.t||{};s.t[sk]=+e.target.value;mark(s,sk);store.set('m1',s);keep(m1)};
}
/* ---------- module 2 ---------- */
function m2(){const st=store.get('m2')||{};const keys=st.keys||[];const c=st.c||{};const F=D.pairs.filter(p=>keys.includes(p.key));
 let h=hd('โมดูล 2 จาก 3','จับคู่ความเกี่ยวข้อง','เลือกเกณฑ์จับคู่ข้อมูลผู้ขาย ผู้เสนอราคา และพนักงาน แล้วจัดคู่ที่พบเป็นสองกลุ่ม คือ ตรวจต่อ และผลบวกลวงหลังตรวจ แต่ละเกณฑ์บอกฐานข้อมูลที่ใช้และสิ่งที่ต้องขออนุมัติ',['LO 6.4','หัวข้อ 6.3 และ 6.6.1','ผลงาน: บันทึก FA-6.2'])+`
 <div class="box o">ข้อมูลบุคคลในโมดูลนี้สมมติทั้งหมด การเทียบข้อมูลส่วนบุคคลต้องมีฐานทางกฎหมายและให้ทนายความอนุมัติขอบเขตก่อน (หัวข้อ 6.3) ความเกี่ยวข้องอย่างเดียวยังไม่เป็นการทุจริต</div>
 <div class="card"><b>เกณฑ์จับคู่</b><div class="keys" style="margin-top:6px">${Object.entries(D.KEYS).map(([k,l])=>`<label><input type="checkbox" data-key="${k}" ${keys.includes(k)?'checked':''}> ${l}</label>`).join('')}</div>
 ${keys.length?`<ul class="mini">${keys.map(k=>`<li>${D.KEYS[k]}: ${esc(D.DB[k])}</li>`).join('')}</ul>`:''}<p class="mini">พบ ${F.length} คู่จากเกณฑ์ที่เลือก${keys.length<5?' · ยังมีเกณฑ์ที่ไม่ได้เลือก':''}</p></div>`;
 F.forEach(p=>{const a=c[p.id]||{};const done=a.checked;const ok=a.v===p.a;
  h+=`<div class="card"><span class="tag">${p.id}</span><span class="tag">${D.KEYS[p.key]}</span><p><b>${esc(p.a1)}</b> กับ <b>${esc(p.a2)}</b><br>${esc(p.what)}</p>
  <div class="seg">${Object.entries(D.PCAT).map(([k,l])=>`<button class="btn ${a.v===k?'on':''}" data-p="${p.id}" data-v="${k}" ${done?'disabled':''}>${l}</button>`).join('')}</div>
  <div class="row noprint" style="margin-top:10px">${done?`<button class="btn" data-pr="${p.id}">ทำข้อนี้ใหม่</button>`:`<button class="btn p" data-pc="${p.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${D.PCAT[p.a]}<br>${esc(p.why)}</div>`:''}</div>`});
 const done=D.pairs.filter(p=>c[p.id]&&c[p.id].checked);
 h+=`<h3 class="section">ผลงาน: บันทึก FA-6.2</h3>${done.length?`<div class="tw"><table id="t2" class="wide"><tr><th>คู่</th><th>ลักษณะความเกี่ยวข้อง</th><th>แหล่งข้อมูลและฐานการใช้</th><th>ผล</th></tr>${done.map(p=>`<tr><td>${esc(p.a1)} กับ ${esc(p.a2)}</td><td>${esc(p.what)}</td><td>${esc(D.DB[p.key])}</td><td>${D.PCAT[p.a]}</td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`:'<p class="mini">ตรวจคำตอบคู่ที่พบเพื่อสร้างบันทึก</p>'}
 <p class="mini">เลขที่แบบ FA-6.2 · เวอร์ชัน 1.0 · ธันวาคม 2569 · ช่อง 5 (ผู้อนุมัติขอบเขตการเทียบข้อมูล) กรอกเอง</p>
 <div class="box g">ใช้ผลงานนี้ตอบอัตนัยข้อ 3 และกรณีศึกษาที่ 1 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const get=()=>store.get('m2')||{};
 document.querySelectorAll('[data-key]').forEach(x=>x.onchange=()=>{const s=get();const z=new Set(s.keys||[]);x.checked?z.add(x.dataset.key):z.delete(x.dataset.key);s.keys=[...z];store.set('m2',s);keep(m2)});
 document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const s=get();s.c=s.c||{};s.c[b.dataset.p]={v:b.dataset.v};store.set('m2',s);keep(m2)});
 document.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{const s=get();const a=(s.c||{})[b.dataset.pc];if(!a){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;store.set('m2',s);keep(m2)});
 document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const s=get();delete s.c[b.dataset.pr];store.set('m2',s);keep(m2)});
}
/* ---------- module 3 ---------- */
function m3(){const st=store.get('m3')||{};const V=D.gifts,K=D.CAT;
 let h=hd('โมดูล 3 จาก 3','จัดรายการของขวัญและค่ารับรอง 20 รายการ','จัดแต่ละรายการตามนโยบายของกิจการเป็นสามกลุ่ม คือ เป็นไปตามนโยบาย ควรสอบถามเพิ่ม และควรรายงาน โดยอ้างข้อของนโยบาย และดูสามเรื่องพร้อมกัน คือ เวลาเทียบกับการตัดสินใจ รูปแบบซ้ำ และการเปิดเผยตามนโยบาย',['LO 6.3 และ 6.5','หัวข้อ 6.5','ผลงาน: รายการที่ควรรายงาน'])+`
 <div class="card"><b>นโยบายของขวัญและค่ารับรองของรุ่งเรืองวัสดุ (สมมติเพื่อการฝึก)</b><ol>${D.POLICY.map(p=>`<li>${esc(p)}</li>`).join('')}</ol><p class="mini">นโยบายนี้เป็นแบบงดรับ เว้นแต่ข้อยกเว้น ซึ่งบริษัทจดทะเบียนไทยหลายแห่งใช้ วงเงิน 3,000 บาทเป็นเกณฑ์ที่รุ่งเรืองวัสดุเลือกเองโดยเทียบเคียงข้อ 6 ของประกาศคณะกรรมการ ป.ป.ช. พ.ศ. 2563 ซึ่งใช้กับเจ้าพนักงานของรัฐ ไม่ใช้บังคับกับพนักงานเอกชน ช่วงห้ามรับในข้อ 3 มาจากเกณฑ์เรื่องเวลาของ ISO 37001 (หัวข้อ 6.5.2 และ 6.5.3)</p></div>`;
 V.forEach(v=>{const a=st[v.id]||{};const done=a.checked;const ok=a.v===v.a;
  h+=`<div class="card"><span class="tag">${v.id}</span><span class="mini">${esc(v.who)} · ${v.amt.toLocaleString('th-TH')} บาท</span><p><b>${esc(v.item)}</b><br>เวลา: ${esc(v.when)} · การเปิดเผย: ${esc(v.disc)}</p>
  <div class="seg">${Object.entries(K).map(([k,l])=>`<button class="btn ${a.v===k?'on':''}" data-v3="${v.id}" data-v="${k}" ${done?'disabled':''}>${l}</button>`).join('')}</div>
  <div class="row noprint" style="margin-top:10px">${done?`<button class="btn" data-r3="${v.id}">ทำข้อนี้ใหม่</button>`:`<button class="btn p" data-c3="${v.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${K[v.a]}<br>${esc(v.why)}</div>`:''}</div>`});
 const chk=V.filter(v=>st[v.id]&&st[v.id].checked);
 h+=`<h3 class="section">ผลงาน: รายการที่ควรรายงานและสอบถามเพิ่ม</h3><p>ตรวจแล้ว ${chk.length} จาก ${V.length} รายการ · ตรงกับแนวตอบ ${chk.filter(v=>st[v.id].v===v.a).length} รายการ</p>
 ${chk.length===V.length?`<div class="tw"><table id="t3" class="wide"><tr><th>รายการ</th><th>ผู้รับ</th><th>มูลค่า (บาท)</th><th>กลุ่ม</th><th>เหตุผล</th></tr>${V.filter(v=>v.a!=='n').map(v=>`<tr><td>${v.id} ${esc(v.item)}</td><td>${esc(v.who)}</td><td>${v.amt.toLocaleString('th-TH')}</td><td>${K[v.a]}</td><td>${esc(v.why)}</td></tr>`).join('')}</table></div>
 <div class="fb ok">รายการของเจ้าหน้าที่ ก มีรูปแบบซ้ำ คือได้รับหลังการตัดสินใจซื้อ ระหว่างการขอราคา หรือจากผู้ที่เกี่ยวข้องกับผู้ขาย ทีมรายงานข้อเท็จจริงเรื่องเวลา รูปแบบ และการเปิดเผย โดยไม่สรุปเจตนา</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`:'<p class="mini">ตรวจคำตอบให้ครบ 20 รายการเพื่อดูรายการ</p>'}
 <h3 class="section">ก่อนส่งผลให้ทนายความ</h3><div class="card">${D.checks.map((c,i)=>`<label class="ck"><input type="checkbox" data-cl="${i}" ${(st._cl||[]).includes(i)?'checked':''}> ${esc(c)}</label>`).join('')}</div>
 <div class="box g">ใช้ผลงานนี้ตอบกรณีศึกษาที่ 3 และอัตนัยข้อ 3 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 document.querySelectorAll('[data-v3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};s[b.dataset.v3]={v:b.dataset.v};store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-c3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};const a=s[b.dataset.c3];if(!a){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-r3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};delete s[b.dataset.r3];store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-cl]').forEach(c=>c.onchange=()=>{const s=store.get('m3')||{};const z=new Set(s._cl||[]);c.checked?z.add(+c.dataset.cl):z.delete(+c.dataset.cl);s._cl=[...z];try{localStorage.setItem('fa06.m3',JSON.stringify(s))}catch(e){}});
}
