/* ---------- tabs ---------- */
const TABS=[['m1','1','รายได้ปลายงวด'],['m2','2','M-Score'],['m3','3','จับคู่แผน ACFE'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return (st.ev||[]).length>0&&st.gm!==undefined&&st.gm!==D.M1.gm;
 if(k==='m2')return !!(st.fsSeen&&st.ixSeen);
 if(k==='m3')return D.facts.every(f=>st[f.id]&&st[f.id].checked);
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function alertBox(el,msg){let n=el.parentNode.querySelector('.err');if(!n){n=document.createElement('span');n.className='err';n.style.marginLeft='8px';el.parentNode.appendChild(n)}n.textContent=msg}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const fx=(x,d)=>(x<0?'−':'')+Math.abs(x).toLocaleString('th-TH',{minimumFractionDigits:d,maximumFractionDigits:d});
const r3=x=>Math.round(x*1000)/1000;
/* ---------- module 1 ---------- */
function m1(){const st=store.get('m1')||{};const P=Object.assign({},D.M1,st.p||{});if(st.gm!==undefined)P.gm=st.gm;
 const g=P.gm/100,c=1-g,ev=st.ev||[];
 const cut=new Set(D.EV.filter(e=>ev.includes(e.id)).flatMap(e=>e.cut));
 const S=[
  {k:'a',n:'ก. เข้าเงื่อนไขการขายที่แจ้งหนี้แล้วแต่ยังไม่ส่งมอบสินค้าครบ ไม่มีสิทธิคืน',rev:P.rev,gp:0,adj:'ไม่มี'},
  {k:'b',n:'ข. การควบคุมยังไม่โอน',rev:P.rev-P.inv,gp:P.inv*g,adj:`กลับรายการขาย ${fx(P.inv,1)} · บันทึกสินค้าคงเหลือกลับ ${fx(r3(P.inv*c),3)}`},
  {k:'c',n:'ค. โอนการควบคุมแล้วแต่มีสิทธิคืนที่ซ่อนไว้ ใช้การคืนจริงเป็นประมาณการ',rev:P.rev-P.cn,gp:P.cn*g,adj:`หนี้สินเงินคืน ${fx(P.cn,1)} · สินทรัพย์สำหรับสิทธิที่จะได้รับสินค้าคืน ${fx(r3(P.cn*c),3)}`}];
 const left=S.filter(s=>!cut.has(s.k));
 const lo=left.length?Math.min(...left.map(s=>s.rev)):null,hi=left.length?Math.max(...left.map(s=>s.rev)):null;
 const fld=(id,l,v,step)=>`<div class="fld"><label for="${id}">${l}</label><input type="number" id="${id}" value="${v}" step="${step}" min="0"></div>`;
 let h=hd('โมดูล 1 จาก 3','ทดสอบรายได้ปลายงวดตามสถานการณ์','เปลี่ยนยอดขายปลายงวด ใบลดหนี้ และอัตรากำไรขั้นต้น แล้วดูผลต่อรายได้และเกณฑ์โบนัสตามสถานการณ์ ก ข ค ของตัวอย่างที่ 7.1 จากนั้นเลือกหลักฐานที่ได้มาเพื่อดูว่าสถานการณ์ใดตกไป',['LO 7.3','LO 7.4','หัวข้อ 7.3.5'])+`
 <div class="box o">ตัวเลขเริ่มต้นเป็นข้อเท็จจริงสมมติของตอนที่ 7 (ตารางที่ 7.3) แอปคำนวณผลต่อรายได้และกำไรขั้นต้นเท่านั้น ไม่รวมผลต่อภาษีเงินได้ และไม่ได้ตัดสินว่าผู้ใดมีเจตนา</div>
 <div class="card"><div class="grid2">${fld('rev','รายได้ทั้งปีตามงบ (ล้านบาท)',P.rev,0.1)}${fld('inv','ใบแจ้งหนี้ปลายงวดที่สงสัย (ล้านบาท)',P.inv,0.1)}${fld('cn','ใบลดหนี้ต้นงวดถัดไป (ล้านบาท)',P.cn,0.1)}${fld('th','เกณฑ์โบนัส: รายได้ไม่ต่ำกว่า (ล้านบาท)',P.th,0.1)}</div>
 <div class="fld"><label for="gm">อัตรากำไรขั้นต้น (ร้อยละ): <b>${P.gm}</b></label><input type="range" id="gm" min="5" max="40" step="1" value="${P.gm}"></div>
 <div class="row noprint"><button class="btn" id="rst">กลับค่าตัวอย่างที่ 7.1</button><button class="btn" id="gm20">ใช้ร้อยละ 20 ตามกรณีศึกษาที่ 3</button></div></div>
 <div class="tw"><table id="t1" class="wide"><tr><th>สถานการณ์</th><th>รายได้ทั้งปี (ล้านบาท)</th><th>เทียบเกณฑ์โบนัส</th><th>กำไรขั้นต้นลดลง (ล้านบาท)</th><th>รายการที่ต้องปรับ (ล้านบาท)</th><th>สถานะ</th></tr>
 ${S.map(s=>{const d=s.rev-P.th;return `<tr${cut.has(s.k)?' style="color:var(--mut);text-decoration:line-through"':''}><td>${s.n}</td><td>${fx(r3(s.rev),1)}</td><td>${d>=0?'ผ่าน':'ต่ำกว่า '+fx(r3(-d),1)}</td><td>${s.gp?fx(r3(s.gp),3):'ไม่เปลี่ยน'}</td><td>${s.adj}</td><td>${cut.has(s.k)?'ตกไป':'ยังเป็นไปได้'}</td></tr>`}).join('')}</table></div>
 <p class="mini">ต้นทุนขายเท่ากับร้อยละ ${100-P.gm} ของราคาขาย · ใบลดหนี้ต่อใบแจ้งหนี้ปลายงวด ร้อยละ ${P.inv?fx(P.cn/P.inv*100,1):'–'}</p>
 <h3 class="section">หลักฐานที่ได้มา</h3><div class="card">${D.EV.map(e=>`<label class="ck"><input type="checkbox" data-ev="${e.id}" ${ev.includes(e.id)?'checked':''}> ${esc(e.t)}</label>${ev.includes(e.id)?`<p class="mini" style="margin:0 0 8px 28px">${esc(e.why)}</p>`:''}`).join('')}</div>
 <div class="fb ${left.length===1?'ok':'no'}">${left.length===0?'<b>หลักฐานที่เลือกขัดกันเอง</b> ทุกสถานการณ์ตกไป ตรวจความน่าเชื่อถือของหลักฐานแต่ละชิ้นอีกครั้ง':left.length===1?`<b>เหลือสถานการณ์เดียว</b> รายได้ทั้งปีที่ถูกต้องเท่ากับ ${fx(r3(lo),1)} ล้านบาท ${lo>=P.th?'ยังถึง':'ต่ำกว่า'}เกณฑ์โบนัส ผลนี้ยังไม่แสดงเจตนา ทีมต้องหาว่าผู้ใดรู้ข้อเท็จจริงนั้นก่อนปิดงบ`:`<b>ยังเหลือ ${left.length} สถานการณ์</b> รายงานรายได้เป็นช่วง ${fx(r3(lo),1)} ถึง ${fx(r3(hi),1)} ล้านบาท และระบุหลักฐานที่จะทำให้สถานการณ์ที่เหลือตกไป`}</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>
 <p class="mini">ผลงานนี้ใช้เป็นช่อง 5 ของแบบ FA-7.1 ตารางทดสอบรายได้ปลายงวด · ช่องอื่นของแบบกรอกจากเอกสารจริง</p>
 <div class="box g">ใช้โมดูลนี้ตรวจคำตอบตัวอย่างที่ 7.1 กรณีศึกษาที่ 3 โจทย์คำนวณข้อ 1 และอัตนัยข้อ 2 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const get=()=>store.get('m1')||{};
 ['rev','inv','cn','th'].forEach(id=>$('#'+id).onchange=e=>{const v=parseFloat(e.target.value);if(!(v>=0)){alertBox(e.target,'ใส่ตัวเลขตั้งแต่ศูนย์ขึ้นไป');return}const s=get();s.p=s.p||{};s.p[id]=v;store.set('m1',s);keep(m1)});
 $('#gm').oninput=e=>{e.target.closest('.fld').querySelector('b').textContent=e.target.value};
 $('#gm').onchange=e=>{const s=get();s.gm=+e.target.value;store.set('m1',s);keep(m1)};
 $('#gm20').onclick=()=>{const s=get();s.gm=20;store.set('m1',s);keep(m1)};
 $('#rst').onclick=()=>{const s=get();delete s.p;delete s.gm;store.set('m1',s);keep(m1)};
 document.querySelectorAll('[data-ev]').forEach(x=>x.onchange=()=>{const s=get();const z=new Set(s.ev||[]);x.checked?z.add(x.dataset.ev):z.delete(x.dataset.ev);s.ev=[...z];store.set('m1',s);keep(m1)});
}
/* ---------- module 2 ---------- */
function mIdx(F){const t=k=>F[k][0],p=k=>F[k][1];const gm=(s,c)=>(s-c)/s;
 return {DSRI:(t('ar')/t('sales'))/(p('ar')/p('sales')),GMI:gm(p('sales'),p('cogs'))/gm(t('sales'),t('cogs')),
  AQI:(1-(t('ca')+t('ppe'))/t('ta'))/(1-(p('ca')+p('ppe'))/p('ta')),SGI:t('sales')/p('sales'),
  DEPI:(p('dep')/(p('dep')+p('ppe')))/(t('dep')/(t('dep')+t('ppe'))),SGAI:(t('sga')/t('sales'))/(p('sga')/p('sales')),
  TATA:(t('ni')-t('cfo'))/t('ta'),LEVI:((t('cl')+t('ltd'))/t('ta'))/((p('cl')+p('ltd'))/p('ta'))}}
function m2(){const st=store.get('m2')||{};const mode=st.mode||'fs';
 const F={};D.FS.forEach(([k,l,a,b])=>{const u=(st.fs||{})[k]||[];F[k]=[u[0]!==undefined?u[0]:a,u[1]!==undefined?u[1]:b]});
 let V;if(mode==='fs')V=mIdx(F);else{V={};D.IDX.forEach(k=>{const u=(st.ix||{})[k];V[k]=u!==undefined?u:D.EX72[k]})}
 const bad=D.IDX.filter(k=>!isFinite(V[k]));
 const prod={},push={};let sum=0;D.IDX.forEach(k=>{prod[k]=D.COEF[k]*V[k];sum+=prod[k];push[k]=D.COEF[k]*(V[k]-D.NONM[k])});
 const M=-4.84+sum;const order=D.IDX.slice().sort((a,b)=>push[b]-push[a]);const mx=Math.max(...D.IDX.map(k=>Math.abs(push[k])),0.0001);
 let h=hd('โมดูล 2 จาก 3','คำนวณ M-Score ของ Beneish','ใส่งบการเงินสองปีหรือใส่ดัชนีที่คำนวณไว้แล้ว แอปคำนวณดัชนีแปดตัว ผลคูณ และค่า M แล้วแสดงว่าดัชนีใดดันค่า M ขึ้นมากที่สุด',['LO 7.3','หัวข้อ 7.6.2','ตัวอย่างที่ 7.2'])+`
 <div class="box o">M-Score เป็นตัวคัดกรองเพื่อเลือกจุดที่จะตรวจก่อน ไม่ใช่หลักฐานว่ามีการทุจริต และแบบจำลองสร้างจากข้อมูลบริษัทสหรัฐอเมริกา (หัวข้อ 7.6.3) ค่าเริ่มต้นของทั้งสองแบบให้ผลเท่ากับตัวอย่างที่ 7.2</div>
 <div class="seg"><button class="btn ${mode==='fs'?'on':''}" data-md="fs">ใส่งบการเงินสองปี</button><button class="btn ${mode==='ix'?'on':''}" data-md="ix">ใส่ดัชนีเอง</button><button class="btn" id="rst2">กลับค่าเริ่มต้น</button></div>`;
 if(mode==='fs')h+=`<div class="tw"><table class="wide"><tr><th>รายการ (ล้านบาท)</th><th>ปีปัจจุบัน</th><th>ปีก่อน</th></tr>${D.FS.map(([k,l,a,b])=>`<tr><td>${l}</td><td><input type="number" step="any" data-fs="${k}" data-y="0" value="${F[k][0]}" style="width:110px"></td><td>${b===null?'<span class="mini">ไม่ใช้</span>':`<input type="number" step="any" data-fs="${k}" data-y="1" value="${F[k][1]}" style="width:110px">`}</td></tr>`).join('')}</table></div>
 <p class="mini">TATA ในแอปใช้ (กำไรจากการดำเนินงานต่อเนื่อง − เงินสดจากกิจกรรมดำเนินงาน) ÷ สินทรัพย์รวม ซึ่งเป็นรูปที่นิยมใช้ AQI ไม่รวมเงินลงทุนระยะยาว ผู้ใช้ที่ต้องการรูปตาม Beneish (1999) ทุกตัวให้ใช้แบบใส่ดัชนีเอง</p>`;
 else h+=`<div class="card"><div class="grid2">${D.IDX.map(k=>`<div class="fld"><label for="ix_${k}">${k}</label><input type="number" step="any" id="ix_${k}" data-ix="${k}" value="${V[k]}"></div>`).join('')}</div></div>`;
 if(bad.length)h+=`<div class="fb no"><b>คำนวณไม่ได้</b> ดัชนี ${bad.join(' ')} มีตัวหารเป็นศูนย์หรือข้อมูลไม่ครบ ตรวจตัวเลขที่ใส่</div>`;
 else h+=`<div class="tw"><table id="t2" class="wide"><tr><th>ดัชนี</th><th>ค่า</th><th>สัมประสิทธิ์</th><th>ผลคูณ</th><th>ค่าเฉลี่ยกลุ่มที่ไม่ได้ตกแต่งกำไร</th><th>ส่วนที่ดันค่า M เทียบค่าเฉลี่ยนั้น</th></tr>${D.IDX.map(k=>`<tr><td>${k}</td><td>${fx(V[k],k==='TATA'?3:3)}</td><td>${fx(D.COEF[k],3)}</td><td>${fx(prod[k],4)}</td><td>${fx(D.NONM[k],3)}</td><td><div style="display:flex;align-items:center;gap:6px"><span style="display:inline-block;height:10px;width:${Math.abs(push[k])/mx*90}px;background:${push[k]>=0?'var(--navy)':'#c9a14a'}"></span>${fx(push[k],4)}</div></td></tr>`).join('')}<tr><td><b>รวม</b></td><td></td><td></td><td><b>${fx(sum,4)}</b></td><td></td><td></td></tr></table></div>
 <div class="fb ${M>-1.78?'no':'ok'}"><b>M = −4.84 + ${fx(sum,4)} = ${fx(M,3)}</b> ${M>-1.78?'สูงกว่าจุดตัด −1.78 ควรเลือกกิจการนี้ตรวจต่อ':'ต่ำกว่าจุดตัด −1.78 แบบจำลองไม่ได้ชี้ให้เลือกตรวจก่อน แต่ไม่ได้แสดงว่าไม่มีการบิดเบือนตัวเลข'}<br>ดัชนีที่ดันค่า M ขึ้นมากที่สุดสามลำดับแรก: ${order.slice(0,3).map(k=>`${k} (${fx(push[k],3)})`).join(' · ')}</div>
 <p class="mini">ส่วนที่ดันค่า M คือ สัมประสิทธิ์ × (ค่าดัชนี − ค่าเฉลี่ยของกลุ่มบริษัทที่ไม่ได้ตกแต่งกำไรใน Beneish (1999)) ส่วนนี้บอกว่าดัชนีใดทำให้ค่า M ห่างจากกิจการทั่วไป ผลคูณอย่างเดียวบอกเรื่องนี้ไม่ได้ เพราะรวมส่วนที่กิจการทั่วไปก็มีอยู่แล้ว ดัชนีที่สูงถึงค่าเฉลี่ยของกลุ่มที่ตกแต่งกำไร (${D.IDX.filter(k=>k!=='SGAI'&&V[k]>=D.MANI[k]).join(' ')||'ไม่มี'}) ควรตรวจก่อน · ค่าเฉลี่ยกลุ่มที่ตกแต่งกำไร: ${D.IDX.map(k=>k+' '+fx(D.MANI[k],3)).join(' · ')}</p>
 ${mode==='fs'?`<p class="mini">ระยะเวลาเก็บหนี้: ปีก่อน ${fx(F.ar[1]/F.sales[1]*365,1)} วัน · ปีปัจจุบัน ${fx(F.ar[0]/F.sales[0]*365,1)} วัน</p>`:''}
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`;
 h+=`<p class="mini">ผลงานนี้ใช้เป็นแบบ FA-7.2 ตารางคำนวณ M-Score · ช่องแหล่งตัวเลขกรอกเองจากงบการเงินที่ใช้</p><div class="box g">ใช้โมดูลนี้ตรวจคำตอบตัวอย่างที่ 7.2 ปรนัยข้อ 11 และ 12 และโจทย์คำนวณข้อ 2 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 const get=()=>store.get('m2')||{};
 const s0=get();if(mode==='fs'&&!s0.fsSeen){s0.fsSeen=1;try{localStorage.setItem('fa07.m2',JSON.stringify(s0))}catch(e){}}if(mode==='ix'&&!s0.ixSeen){s0.ixSeen=1;try{localStorage.setItem('fa07.m2',JSON.stringify(s0))}catch(e){}}
 document.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>{const s=get();s.mode=b.dataset.md;store.set('m2',s);keep(m2)});
 $('#rst2').onclick=()=>{const s=get();if(mode==='fs')delete s.fs;else delete s.ix;store.set('m2',s);keep(m2)};
 document.querySelectorAll('[data-fs]').forEach(x=>x.onchange=()=>{const v=parseFloat(x.value);if(!isFinite(v)){alertBox(x,'ใส่ตัวเลข');return}const s=get();s.fs=s.fs||{};const a=s.fs[x.dataset.fs]||[];a[+x.dataset.y]=v;s.fs[x.dataset.fs]=a;store.set('m2',s);keep(m2)});
 document.querySelectorAll('[data-ix]').forEach(x=>x.onchange=()=>{const v=parseFloat(x.value);if(!isFinite(v)){alertBox(x,'ใส่ตัวเลข');return}const s=get();s.ix=s.ix||{};s.ix[x.dataset.ix]=v;store.set('m2',s);keep(m2)});
}
/* ---------- module 3 ---------- */
function m3(){const st=store.get('m3')||{};const K=D.SCH;
 let h=hd('โมดูล 3 จาก 3','จับคู่ข้อเท็จจริงกับแผนในผังของ ACFE','เลือกแผนที่เข้ากับข้อเท็จจริงแต่ละข้อมากที่สุด บางข้อเข้าได้สองแผน แนวตอบจะบอกทั้งสองแผน',['LO 7.4','ตารางที่ 7.5','ตารางที่ 7.11'])+`
 <div class="box o">ข้อมูลกรณี STARK และ EARTH เป็นข้อมูลที่บริษัทเปิดเผยและข้อกล่าวหาของสำนักงาน ก.ล.ต. ไม่ใช่คำพิพากษา การจัดแผนเป็นการฝึกวิเคราะห์ ไม่ได้สรุปว่าบุคคลใดกระทำผิด</div>`;
 D.facts.forEach(f=>{const a=st[f.id]||{};const done=a.checked;const ok=f.a.includes(a.v);
  h+=`<div class="card"><span class="tag">${f.id}</span><span class="mini">${esc(f.src)}</span><p><b>${esc(f.t)}</b></p>
  <div class="seg">${Object.entries(K).map(([k,l])=>`<button class="btn ${a.v===k?'on':''}" data-v3="${f.id}" data-v="${k}" ${done?'disabled':''}>${l}</button>`).join('')}</div>
  <div class="row noprint" style="margin-top:10px">${done?`<button class="btn" data-r3="${f.id}">ทำข้อนี้ใหม่</button>`:`<button class="btn p" data-c3="${f.id}">ตรวจคำตอบ</button>`}</div>
  ${done?`<div class="fb ${ok?'ok':'no'}"><b>${ok?'ตรงกับแนวตอบ':'ยังไม่ตรงกับแนวตอบ'}</b> แนวตอบคือ ${f.a.map(x=>K[x]).join(' หรือ ')}<br>${esc(f.why)}</div>`:''}</div>`});
 const chk=D.facts.filter(f=>st[f.id]&&st[f.id].checked);
 h+=`<h3 class="section">ผลงาน: FA-7.3 ตารางจับคู่ข้อเท็จจริงกับแผน</h3><p>ตรวจแล้ว ${chk.length} จาก ${D.facts.length} ข้อ · ตรงกับแนวตอบ ${chk.filter(f=>f.a.includes(st[f.id].v)).length} ข้อ</p>
 ${chk.length?`<div class="tw"><table id="t3" class="wide"><tr><th>ข้อเท็จจริง</th><th>แหล่ง</th><th>แผนที่เลือก</th><th>แนวตอบ</th></tr>${chk.map(f=>`<tr><td>${f.id} ${esc(f.t)}</td><td>${esc(f.src)}</td><td>${K[st[f.id].v]}</td><td>${f.a.map(x=>K[x]).join(' หรือ ')}</td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`:'<p class="mini">ตรวจคำตอบเพื่อสร้างตาราง</p>'}
 <p class="mini">เลขที่แบบ FA-7.3 · ช่องปัจจัยเสี่ยงตาม TSA 240 (ปรับปรุง) และหลักฐานที่ยังขาด กรอกเองตามตารางที่ 7.11</p>
 <h3 class="section">ก่อนรายงานข้อค้นพบ (จากรายการตรวจ 7.1)</h3><div class="card">${D.checks.map((c,i)=>`<label class="ck"><input type="checkbox" data-cl="${i}" ${(st._cl||[]).includes(i)?'checked':''}> ${esc(c)}</label>`).join('')}</div>
 <div class="box g">ใช้โมดูลนี้ตอบอัตนัยข้อ 3 กรณีศึกษาที่ 1 และ 2 และปรนัยข้อ 4 และ 14 ในเล่ม</div>`;
 $('#main').innerHTML=h;
 document.querySelectorAll('[data-v3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};s[b.dataset.v3]={v:b.dataset.v};store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-c3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};const a=s[b.dataset.c3];if(!a){alertBox(b,'เลือกคำตอบก่อนตรวจ');return}a.checked=true;store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-r3]').forEach(b=>b.onclick=()=>{const s=store.get('m3')||{};delete s[b.dataset.r3];store.set('m3',s);keep(m3)});
 document.querySelectorAll('[data-cl]').forEach(c=>c.onchange=()=>{const s=store.get('m3')||{};const z=new Set(s._cl||[]);c.checked?z.add(+c.dataset.cl):z.delete(+c.dataset.cl);s._cl=[...z];try{localStorage.setItem('fa07.m3',JSON.stringify(s))}catch(e){}});
}
