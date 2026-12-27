/* ---------- tabs ---------- */
const TABS=[['m1','1','อุปสรรคก่อนรับงาน'],['m2','2','วันส่งความเห็นเป็นหนังสือ'],['m3','3','เทียบข้อสมมติสองรายงาน'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1'||k==='m2'||k==='m3')return !!st.checked;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>{const i=c.querySelector('input,select');return i?i.value:c.innerText}).join('\t')).join('\n');const b=document.activeElement;const say=m=>{if(b&&b.tagName==='BUTTON'){const o=b.textContent;b.textContent=m;setTimeout(()=>b.textContent=o,1800)}};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(()=>say('คัดลอกตารางแล้ว'),()=>say('คัดลอกไม่ได้ ให้เลือกข้อความเอง'));return}}catch(e){}say('คัดลอกไม่ได้ ให้เลือกข้อความเอง')}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const f2=x=>(Math.round(x*100)/100).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
const f3=x=>(Math.round(x*1000)/1000).toLocaleString('th-TH',{minimumFractionDigits:3,maximumFractionDigits:3});
const f1=x=>(Math.round(x*10)/10).toFixed(1);
const num=v=>{const n=parseFloat(String(v).replace(/,/g,''));return isFinite(n)?n:0};

/* ---------- module 1: แบบตรวจอุปสรรคก่อนรับงาน ตารางที่ 16.6 ---------- */
const TH=[
 ['aud','เคยสอบบัญชี ทำบัญชี หรือให้บริการอื่นที่เกี่ยวกับบัญชีหรืองบการเงินที่เป็นประเด็นในคดี','การสอบทานผลงานตนเอง (Self-review Threat)','ปฏิเสธงาน เพราะต้องให้ความเห็นต่องานที่ตนจัดทำหรือสอบบัญชี',true],
 ['fee','ค่าตอบแทนขึ้นกับผลคดีหรือจำนวนเงินที่ได้คืน','ผลประโยชน์ส่วนตน (Self-interest Threat)','เปลี่ยนเป็นค่าตอบแทนตามเวลาและงาน ถ้าเปลี่ยนไม่ได้ให้ปฏิเสธ',true],
 ['adv','เคยวางแนวคดีให้ทนายความในฐานะที่ปรึกษาเบื้องหลัง','การเป็นผู้ให้การสนับสนุน (Advocacy Threat)','เปิดเผยในความเห็นเป็นหนังสือ และแยกเอกสารที่ใช้เป็นฐานของความเห็นออกจากบันทึกที่ปรึกษา',false],
 ['fam','มีความสัมพันธ์ส่วนตัวกับคู่ความหรือพยาน','ความคุ้นเคย (Familiarity Threat)','เปิดเผย และปฏิเสธถ้าความสัมพันธ์ใกล้ชิด',false],
 ['lim','ผู้ว่าจ้างจำกัดเอกสารที่ให้ดู','การถูกข่มขู่ (Intimidation Threat)','เขียนข้อจำกัดในความเห็น และปฏิเสธถ้าการจำกัดทำให้ความเห็นไม่มีฐาน',false]];
function m1(){const st=store.get('m1')||{};const C=st.c||{};const cl=st.cl||{};
 const hit=TH.filter(t=>C[t[0]]);const stop=hit.filter(t=>t[4]&&!(t[0]==='fee'&&cl.fee)||(t[0]==='fam'&&cl.fam)||(t[0]==='lim'&&cl.lim));
 let h=hd('โมดูล 1 จาก 3','แบบตรวจอุปสรรคก่อนรับงานพยานผู้เชี่ยวชาญ','ติ๊กข้อที่ตรงกับงานที่ได้รับการติดต่อ แอปบอกอุปสรรคตามกรอบแนวคิดของประมวลจรรยาบรรณ วิธีลดอุปสรรค และเสนอว่าควรรับงาน รับโดยมีเงื่อนไข หรือปฏิเสธ',['ตารางที่ 16.6','LO 16.3','หัวข้อ 16.3.2'])+
 TH.map(([k,q,t,s],i)=>`<div class="card"><label class="ck"><input type="checkbox" data-c="${k}" ${C[k]?'checked':''}> <span><b>${i+1}.</b> ${q}</span></label>${C[k]?`<div class="mini" style="margin:6px 0 0 28px">อุปสรรค: ${t}<br>วิธีลดอุปสรรค: ${s}${(k==='fee'||k==='fam'||k==='lim')?`<br><label class="ck"><input type="checkbox" data-l="${k}" ${cl[k]?'checked':''}> ${k==='fee'?'ผู้ว่าจ้างยอมเปลี่ยนวิธีคิดค่าตอบแทน':k==='fam'?'ความสัมพันธ์ใกล้ชิด':'การจำกัดทำให้ความเห็นไม่มีฐาน'}</label>`:''}</div>`:''}</div>`).join('');
 const block=hit.filter(t=>t[0]==='aud'||(t[0]==='fee'&&!cl.fee)||(t[0]==='fam'&&cl.fam)||(t[0]==='lim'&&cl.lim));
 const cond=hit.filter(t=>!block.includes(t));
 const answered=!!st.checked;
 h+=!answered?`<div class="fb">ตอบคำถามทั้งห้าข้อก่อน ติ๊กข้อที่ตรงกับงาน ถ้าไม่มีข้อใดตรง กดปุ่ม ไม่มีข้อใดตรง</div>`:`<div class="fb ${block.length?'no':(cond.length?'':'ok')}">${!hit.length?'ไม่พบอุปสรรคจากคำถามห้าข้อนี้ รับงานได้ และบันทึกผลการตรวจไว้ในแฟ้มงาน':block.length?`<b>ควรปฏิเสธงาน</b> เพราะลดอุปสรรคจาก${block.map(t=>t[2].split(' (')[0]).join('และ')}ให้อยู่ในระดับที่ยอมรับได้ไม่ได้`:`<b>รับงานได้โดยมีเงื่อนไข</b> ${cond.map(t=>t[3]).join(' · ')}`}</div>`;
 h+=`
 <div class="box o">ในตอนที่ 16 ทนายความฝ่ายจำเลยถามว่าพยานเป็นกลางได้อย่างไรเมื่อรับค่าตอบแทนจากผู้เสียหาย คำตอบที่ดีคือบอกจำนวนและวิธีคิดค่าตอบแทน ชี้ว่าค่าตอบแทนไม่ขึ้นกับผลคดี และความเห็นทุกข้อตรวจซ้ำได้จากเอกสารในภาคผนวก ผลการตรวจนี้ใช้ประกอบดุลยพินิจทางวิชาชีพ ไม่ใช่คำวินิจฉัยทางจรรยาบรรณ</div>
 <div class="row noprint"><button class="btn" id="nz">ไม่มีข้อใดตรง</button><button class="btn" id="r1">ล้างค่า</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m1',s);keep(m1)};
 document.querySelectorAll('[data-c]').forEach(x=>x.onchange=()=>{const s=store.get('m1')||{};s.c=s.c||{};s.c[x.dataset.c]=x.checked;save(s)});
 document.querySelectorAll('[data-l]').forEach(x=>x.onchange=()=>{const s=store.get('m1')||{};s.cl=s.cl||{};s.cl[x.dataset.l]=x.checked;save(s)});
 $('#r1').onclick=()=>{store.set('m1',{});keep(m1)};
 $('#nz').onclick=()=>save({c:{},cl:{}});
}

/* ---------- module 2: วันส่งความเห็นเป็นหนังสือ ตารางที่ 16.8 ---------- */
const PL=[[30,'ทนายความแจ้งประเด็นที่จะสืบ ทีมทบทวนรายงานความเสียหาย'],[20,'ปรับความเห็นเป็นหนังสือ ตรวจตัวเลขซ้ำ ให้ผู้ตรวจอิสระในสำนักงานอ่าน'],[10,'ส่งสำเนาความเห็นต่อศาลในจำนวนที่เพียงพอ (แผนของตำรา)'],[7,'อ่านรายงานฝ่ายตรงข้าม และทำตารางเทียบข้อสมมติ'],[1,'ทบทวนเอกสารที่อ้างและเลขหน้าในภาคผนวก']];
const TM=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const TW=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];
const thDate=d=>`วัน${TW[d.getUTCDay()]}ที่ ${d.getUTCDate()} ${TM[d.getUTCMonth()]} ${d.getUTCFullYear()+543}`;
function m2(){const st=store.get('m2')||{};const dv=st.d||'2027-03-24';const kind=st.k||'crim';
 const D0=new Date(dv+'T00:00:00Z');const ok=!isNaN(D0);const add=n=>new Date(D0.getTime()-n*864e5);
 const isWk=d=>d.getUTCDay()===0||d.getUTCDay()===6;const prevWd=d=>{let x=new Date(d.getTime());while(isWk(x))x=new Date(x.getTime()-864e5);return x};
 const last=ok?add(7):null;const wk=last&&isWk(last);
 let h=hd('โมดูล 2 จาก 3','วางแผนวันส่งความเห็นเป็นหนังสือ','ใส่วันเบิกความ แอปนับถอยหลังตามแผนในตารางที่ 16.8 และบอกวันสุดท้ายที่ต้องส่งสำเนาความเห็นต่อศาลตามประมวลกฎหมายวิธีพิจารณาความอาญา (ป.วิ.อ.) มาตรา 243 ในคดีอาญา ส่วนคดีแพ่งอยู่ใต้ประมวลกฎหมายวิธีพิจารณาความแพ่ง (ป.วิ.พ.)',['ตารางที่ 16.8','LO 16.2 และ 16.4','หัวข้อ 16.2.1 และ 16.4.2'])+
 `<div class="grid2"><div class="fld"><label for="i_d">วันเบิกความ</label><input type="date" id="i_d" value="${esc(dv)}"></div>
 <div class="fld"><label for="i_k">ประเภทคดี</label><select id="i_k"><option value="crim" ${kind==='crim'?'selected':''}>คดีอาญา (ป.วิ.อ. มาตรา 243)</option><option value="civ" ${kind==='civ'?'selected':''}>คดีแพ่ง</option></select></div></div>`;
 if(ok){h+=`<div class="tw"><table id="t2"><tr><th>ก่อนวันเบิกความ</th><th>วันที่</th><th>งาน</th></tr>${PL.map(([n,t])=>{const d=add(n);return `<tr><td>${n} วัน</td><td>${thDate(d)}${isWk(d)?`<br><span class="warn">วันหยุด เลื่อนเป็น${thDate(prevWd(d))}</span>`:''}</td><td>${t}</td></tr>`}).join('')}<tr><td>0</td><td><b>${thDate(D0)}</b>${isWk(D0)?'<br><span class="warn">วันเบิกความตรงกับวันหยุด โปรดตรวจวันที่</span>':''}</td><td><b>วันเบิกความ</b></td></tr></table></div>`;
  h+=kind==='crim'?`<div class="box">วันสุดท้ายที่ส่งสำเนาความเห็นต่อศาลได้ตามกำหนดขั้นต่ำ: <b>${thDate(last)}</b> (เจ็ดวันก่อนวันเบิกความ)${wk?`<br><span class="warn">วันนั้นตรงกับวันหยุดสุดสัปดาห์ ให้ส่งไม่ช้ากว่า${thDate(prevWd(last))}</span>`:''}<br>แผนของตำรากำหนดส่ง ${thDate(isWk(add(10))?prevWd(add(10)):add(10))} เพื่อเผื่อเวลา${isWk(add(10))?' (เลื่อนจากวันหยุด)':''}</div>
  <div class="box o">มาตรา 243 ให้ส่งสำเนาต่อศาลในจำนวนที่เพียงพอ ไม่น้อยกว่าเจ็ดวันก่อนวันเบิกความ เพื่อให้คู่ความอีกฝ่ายมารับ การนับวันให้ยืนยันกับทนายความ เพราะวิธีนับวันแรกและวันหยุดอาจทำให้วันสุดท้ายเลื่อน</div>`
  :`<div class="box">คดีแพ่ง: ผู้เชี่ยวชาญที่คู่ความอ้างและศาลแต่งตั้งอยู่ใต้ ป.วิ.พ. ถ้าศาลอนุญาตให้ยื่นบันทึกถ้อยคำแทนการซักถามตาม ป.วิ.พ. มาตรา 120/1 ต้องส่งสำเนาให้คู่ความอีกฝ่ายไม่น้อยกว่าเจ็ดวันก่อนวันสืบพยานปากนั้น ให้ยืนยันกับทนายความ กรณีอื่นให้ถามทนายความว่าศาลกำหนดไว้อย่างไร แผนนับถอยหลังข้างบนยังใช้วางงานได้</div>`}
 else h+='<div class="fb no">รูปแบบวันที่ไม่ถูกต้อง</div>';
 h+=`<div class="row noprint"><button class="btn" id="r2">คืนค่าตัวอย่าง</button>${ok?`<button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button>`:''}</div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m2',s);keep(m2)};
 $('#i_d').onchange=e=>{const s=store.get('m2')||{};s.d=e.target.value;save(s)};
 $('#i_k').onchange=e=>{const s=store.get('m2')||{};s.k=e.target.value;save(s)};
 $('#r2').onclick=()=>{store.set('m2',{});keep(m2)};
}

/* ---------- module 3: เทียบข้อสมมติของสองรายงาน ตารางที่ 16.10 ---------- */
const C0={buy:172.4,pt:15,pd:6,svc:3.7,svd:0};
function m3(){const st=store.get('m3')||{};const g=k=>st[k]!==undefined?st[k]:C0[k];const v=k=>num(g(k));
 const calc=(p,sv)=>{const fair=v('buy')/(1+p/100);return v('buy')-fair-sv/100*fair};
 const tU=calc(v('pt'),0),tL=calc(v('pt'),v('svc')),dF=calc(v('pd'),v('svd'));
 const pOnly=calc(v('pd'),0),sOnly=tU-tL;
 const e3=[];if(!(v('buy')>0))e3.push('ยอดซื้อต้องมากกว่าศูนย์');if(!(v('pt')>0&&v('pd')>0))e3.push('ส่วนต่างราคาต้องมากกว่าศูนย์');if(!(v('svc')>=0&&v('svc')<=v('pt')))e3.push('บริการส่วนเพิ่มของทีมต้องอยู่ระหว่างศูนย์ถึงส่วนต่างราคาของทีม');if(!(v('svd')>=0&&v('svd')<=v('pd')))e3.push('บริการส่วนเพิ่มของฝ่ายจำเลยต้องอยู่ระหว่างศูนย์ถึงส่วนต่างราคาของฝ่ายจำเลย');if(['buy','pt','pd','svc','svd'].some(k=>String(g(k)).trim()===''))e3.push('ทุกช่องต้องมีตัวเลข');
 const dP=tU-pOnly,dS=pOnly-dF,dT=tU-dF;const say=Math.abs(dT)<1e-9?'ทั้งสองรายงานได้ตัวเลขเท่ากันที่ขอบบน':Math.abs(dP)>=0.9*Math.abs(dT)?'ผลต่างเกือบทั้งหมดมาจากแหล่งราคาที่เป็นธรรม คำถามที่ต้องตอบคือในช่วงที่บริษัทซื้อ ราคาชุดใดสะท้อนตลาดได้ดีกว่า':Math.abs(dS)>=0.9*Math.abs(dT)?'ผลต่างเกือบทั้งหมดมาจากการหักบริการส่วนเพิ่ม คำถามที่ต้องตอบคือผู้ขายให้บริการส่วนเพิ่มจริงเท่าใด':`ผลต่างมาจากสองข้อสมมติ แหล่งราคาที่เป็นธรรม ${f3(dP)} ล้านบาท และบริการส่วนเพิ่ม ${f3(dS)} ล้านบาท`;
 const fl=(k,t)=>`<div class="fld"><label for="i_${k}">${t}</label><input type="text" inputmode="decimal" id="i_${k}" data-k="${k}" value="${esc(g(k))}"></div>`;
 let h=hd('โมดูล 3 จาก 3','เทียบข้อสมมติของสองรายงาน','ใส่ข้อสมมติของทีมผู้เสียหายและของผู้เชี่ยวชาญฝ่ายจำเลย แอปแยกว่าผลต่างมาจากข้อสมมติใด เพื่อให้ศาลเห็นคำถามที่ต้องตอบ ค่าเริ่มต้นตรงกับตารางที่ 16.10',['ตารางที่ 16.10','LO 16.5','หัวข้อ 16.5.2'])+
 `<div class="grid2">${fl('buy','ยอดซื้อที่เทียบราคาได้ (ล้านบาท)')}${fl('pt','ส่วนต่างราคาตามทีม (ร้อยละ)')}${fl('pd','ส่วนต่างราคาตามฝ่ายจำเลย (ร้อยละ)')}${fl('svc','บริการส่วนเพิ่มที่ทีมหักในขอบล่าง (ร้อยละ)')}${fl('svd','บริการส่วนเพิ่มที่ฝ่ายจำเลยหัก (ร้อยละ)')}</div>
 <div class="tw"><table id="t3"><tr><th>ข้อสมมติ</th><th>ทีมผู้เสียหาย</th><th>ผู้เชี่ยวชาญฝ่ายจำเลย</th></tr>
 <tr><td>ยอดซื้อที่เทียบราคาได้</td><td>${f3(v('buy'))}</td><td>${f3(v('buy'))}</td></tr>
 <tr><td>ส่วนต่างจากราคาที่เป็นธรรม</td><td>ร้อยละ ${esc(g('pt'))}</td><td>ร้อยละ ${esc(g('pd'))}</td></tr>
 <tr><td>บริการส่วนเพิ่ม</td><td>ขอบล่างหักร้อยละ ${esc(g('svc'))}</td><td>${v('svd')?'หักร้อยละ '+esc(g('svd')):'ไม่หัก'}</td></tr>
 <tr><td><b>ผลลัพธ์</b></td><td><b>${e3.length?'–':f3(tL)+' ถึง '+f3(tU)}</b></td><td><b>${e3.length?'–':f3(dF)}</b></td></tr></table></div>
 <p class="mini">หน่วย: ล้านบาท · เงินที่จ่ายเกิน = ยอดซื้อ − ยอดซื้อ ÷ (1 + ส่วนต่าง) − บริการส่วนเพิ่ม × ราคาที่เป็นธรรม</p>
 ${e3.length?`<div class="box o"><span class="warn">ยังคำนวณไม่ได้:</span> ${e3.join(' · ')}</div>`:`<div class="box">ผลต่างระหว่างขอบบนของทีมกับฝ่ายจำเลย <b>${f3(tU-dF)}</b> ล้านบาท<br>
 · จากแหล่งราคาที่เป็นธรรม (ร้อยละ ${esc(g('pt'))} เทียบร้อยละ ${esc(g('pd'))}): <b>${f3(tU-pOnly)}</b> ล้านบาท<br>
 · จากการหักบริการส่วนเพิ่มของฝ่ายจำเลย: ${f3(pOnly-dF)} ล้านบาท<br>
 · ช่วงของทีมเองกว้าง ${f3(sOnly)} ล้านบาท จากบริการส่วนเพิ่ม</div>
 <div class="box o"><b>ถ้อยคำที่เขียนได้:</b> “${say}”<br><b>ไม่เขียน:</b> ว่าผู้เชี่ยวชาญฝ่ายจำเลยไม่มีความรู้หรือจงใจเลือกราคาต่ำ เพราะเป็นการโจมตีตัวบุคคล</div>`}
 <div class="row noprint"><button class="btn" id="r3">คืนค่าตามตำรา</button><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m3',s);keep(m3)};
 document.querySelectorAll('[data-k]').forEach(x=>x.onchange=()=>{const s=store.get('m3')||{};s[x.dataset.k]=x.value;save(s)});
 $('#r3').onclick=()=>{store.set('m3',{});keep(m3)};
}
