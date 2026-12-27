/* ---------- tabs ---------- */
const TABS=[['m1','1','เงินที่จ่ายเกินและดอกเบี้ย'],['m2','2','การสูญเสียกำไร'],['m3','3','ความไวของมูลค่ากิจการ'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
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
/* ปี 25X1 และ 25X2 ใช้ปฏิทินปีที่ไม่ใช่ปีอธิกสุรทินเพื่อนับวัน */
const MON=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const DN=[31,28,31,30,31,30,31,31,30,31,30,31];
const dayNo=(y,m,d)=>(y-1)*365+DN.slice(0,m-1).reduce((a,b)=>a+b,0)+d;
const thD=(y,m,d)=>`${d} ${MON[m-1]} 25X${y}`;

/* ---------- module 1: เงินที่จ่ายเกินรายงวดและดอกเบี้ย ตารางที่ 15.6 และ 15.11 ---------- */
const P0=[{m:2,d:15,a:30},{m:5,d:15,a:45},{m:8,d:15,a:50},{m:11,d:15,a:47.4}];
function m1(){const st=store.get('m1')||{};const g=(k,d)=>st[k]!==undefined?st[k]:d;
 const P=st.p||P0.map(x=>({...x}));const prem=num(g('prem',15)),svc=num(g('svc',3.7)),rate=num(g('rate',5));
 const cm=Math.min(12,Math.max(1,Math.round(num(g('cm',9))))),cd=num(g('cd',30));const calc=dayNo(2,cm,cd);
 const raw=k=>String(g(k,'')).trim(),bad=k=>raw(k)===''||!isFinite(parseFloat(raw(k).replace(/,/g,'')));
 const err=[];if(['prem','svc','rate','cd'].some(k=>st[k]!==undefined&&bad(k))||P.some(p=>String(p.a).trim()===''||!isFinite(parseFloat(String(p.a).replace(/,/g,'')))))err.push('ทุกช่องต้องเป็นตัวเลข');if(!(Number.isInteger(cd)&&cd>=1&&cd<=DN[cm-1]))err.push(`วันที่ต้องอยู่ระหว่าง 1 ถึง ${DN[cm-1]} ของเดือน${MON[cm-1]}`);if(!(prem>0))err.push('ส่วนต่างราคาต้องมากกว่าศูนย์');if(!(svc>=0&&svc<=prem))err.push('บริการส่วนเพิ่มต้องอยู่ระหว่างศูนย์ถึงส่วนต่างราคา');if(!(rate>=0))err.push('อัตราดอกเบี้ยต้องไม่ติดลบ');if(P.some(p=>!(num(p.a)>=0)))err.push('ยอดจ่ายต้องไม่ติดลบ');if(P.some(p=>calc-dayNo(1,p.m,p.d)<0))err.push('วันที่คำนวณต้องอยู่หลังวันจ่ายทุกงวด');
 let U=0,L=0,IU=0,IL=0,A=0,F=0;
 const R=P.map(p=>{const a=num(p.a),fair=a/(1+prem/100),up=a-fair,lo=up-svc/100*fair,days=calc-dayNo(1,p.m,p.d),iu=up*rate/100*days/365,il=lo*rate/100*days/365;
  A+=a;F+=fair;U+=up;L+=lo;IU+=iu;IL+=il;return{...p,a,fair,up,lo,days,iu,il}});
 let h=hd('โมดูล 1 จาก 3','เงินที่จ่ายเกินรายงวดและดอกเบี้ย','แยกเงินที่จ่ายเกินของงาน A เป็นรายงวด แล้วคิดดอกเบี้ยนับแต่วันจ่ายแต่ละงวดถึงวันที่คำนวณ ค่าเริ่มต้นตรงกับตารางที่ 15.6 และ 15.11 แก้ยอดจ่าย ส่วนต่าง หรืออัตราดอกเบี้ยเพื่อดูผล',['ตารางที่ 15.6','ตารางที่ 15.11','LO 15.3','หัวข้อ 15.3.2 และ 15.6.1'])+
 `<div class="grid2">
 <div class="fld"><label for="i_prem">ราคาที่จ่ายสูงกว่าราคาที่เป็นธรรม (ร้อยละ)</label><input type="text" inputmode="decimal" id="i_prem" data-k="prem" value="${esc(g('prem',15))}"></div>
 <div class="fld"><label for="i_svc">บริการส่วนเพิ่มที่หักในขอบล่าง (ร้อยละของราคาที่เป็นธรรม)</label><input type="text" inputmode="decimal" id="i_svc" data-k="svc" value="${esc(g('svc',3.7))}"></div>
 <div class="fld"><label for="i_rate">อัตราดอกเบี้ย (ร้อยละต่อปี)</label><input type="text" inputmode="decimal" id="i_rate" data-k="rate" value="${esc(g('rate',5))}"></div>
 <div class="fld"><label>วันที่คำนวณ (ปี 25X2)</label><div class="keys"><input type="text" inputmode="numeric" data-k="cd" value="${esc(g('cd',30))}" style="width:56px"><select data-k="cm">${MON.map((t,i)=>`<option value="${i+1}" ${cm===i+1?'selected':''}>${t}</option>`).join('')}</select></div></div></div>
 <div class="tw" id="t1w"><table id="t1" class="wide"><tr><th>งวด</th><th>วันจ่าย</th><th>ยอดจ่าย</th><th>ราคาที่เป็นธรรม</th><th>ขอบบน</th><th>ขอบล่าง</th><th>จำนวนวัน</th><th>ดอกเบี้ยบนขอบบน</th><th>ดอกเบี้ยบนขอบล่าง</th></tr>
 ${R.map((r,i)=>`<tr><td>${i+1}</td><td>${thD(1,r.m,r.d)}</td><td><input type="text" inputmode="decimal" data-a="${i}" value="${esc(P[i].a)}" style="width:76px"></td>${err.length?'<td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td>':`<td>${f3(r.fair)}</td><td>${f3(r.up)}</td><td>${f3(r.lo)}</td><td>${r.days}</td><td>${f3(r.iu)}</td><td>${f3(r.il)}</td>`}</tr>`).join('')}
 <tr><td><b>รวม</b></td><td></td>${err.length?'<td>–</td><td>–</td><td>–</td><td>–</td><td></td><td>–</td><td>–</td>':`<td><b>${f3(A)}</b></td><td><b>${f3(F)}</b></td><td><b>${f3(U)}</b></td><td><b>${f3(L)}</b></td><td></td><td><b>${f3(IU)}</b></td><td><b>${f3(IL)}</b></td>`}</tr></table></div>
 <style>.mcards{display:none}@media(max-width:560px){#t1w{display:none}.mcards{display:block}}</style><div class="mcards">${R.map((r,i)=>`<div class="card"><b>งวด ${i+1}</b> · ${thD(1,r.m,r.d)}<br><label>ยอดจ่าย <input type="text" inputmode="decimal" data-a="${i}" value="${esc(P[i].a)}" style="width:90px"></label>${err.length?'':`<br>ขอบบน ${f3(r.up)} · ขอบล่าง ${f3(r.lo)}<br>จำนวนวัน ${r.days} · ดอกเบี้ย ${f3(r.il)} ถึง ${f3(r.iu)}`}</div>`).join('')}</div>
 <p class="mini">หน่วย: ล้านบาท · ข้อเท็จจริงสมมติ · ผลรวมคำนวณจากตัวเลขก่อนปัดเศษ</p>
 ${err.length?`<div class="box o"><span class="warn">ยังคำนวณไม่ได้:</span> ${err.join(' · ')}</div>`:`<div class="box">ความเสียหายรวมดอกเบี้ยถึงวันที่ ${thD(2,cm,cd)} อยู่ในช่วง <b>${f3(L+IL)}</b> ถึง <b>${f3(U+IU)}</b> ล้านบาท<br>ดอกเบี้ยต่อวันบนขอบบนราว <b>${Math.round(U*rate/100/365*1e6).toLocaleString('th-TH')}</b> บาท</div>`}
 <div class="box o">ตัวเลขนี้ยังไม่รวมใบสั่งซื้อ 13.6 ล้านบาทที่ไม่มีราคาเปรียบเทียบ รายงานต้องบอกว่าไม่ได้รวม และไม่หักเงิน 9.60 ล้านบาทที่ยังถูกอายัด เพราะเงินนั้นเป็นส่วนหนึ่งของเงินที่จ่ายเกิน (หัวข้อ 15.3.3) อัตราร้อยละ 5 ต่อปีใช้กับดอกเบี้ยตั้งแต่วันที่ 11 เมษายน 2564 ถ้าหนี้ผิดนัดก่อนวันนั้น ช่วงก่อนวันที่ 11 เมษายน 2564 คิดร้อยละ 7.5 (หัวข้อ 15.6.2) จำนวนวันนับไม่รวมวันจ่าย และถือว่าปี 25X1 และ 25X2 ไม่ใช่ปีอธิกสุรทิน</div>
 <div class="row noprint"><button class="btn" id="r1">คืนค่าตามตำรา</button><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m1',s);keep(m1)};
 document.querySelectorAll('[data-k]').forEach(x=>x.onchange=()=>{const s=store.get('m1')||{};s[x.dataset.k]=x.value;save(s)});
 document.querySelectorAll('[data-a]').forEach(x=>x.onchange=()=>{const s=store.get('m1')||{};s.p=s.p||P0.map(y=>({...y}));s.p[+x.dataset.a].a=x.value;save(s)});
 $('#r1').onclick=()=>{store.set('m1',{});keep(m1)};
}

/* ---------- module 2: การสูญเสียกำไรตามวิธีก่อนและหลัง ตารางที่ 15.8 ---------- */
const L0={mo:9,sales:4.0,gm:30,cm:18,fx:0.10,nsales:1.2,nmo:6,yd:5};
function m2(){const st=store.get('m2')||{};const g=k=>st[k]!==undefined?st[k]:L0[k];const v=k=>num(g(k));
 const lost=v('mo')*v('sales'), claim=lost*v('gm')/100, gp=lost*v('cm')/100, fx=v('mo')*v('fx'), mit=v('nsales')*v('nmo')*v('cm')/100, lp=gp-fx-mit;
 const lp2=v('mo')*v('sales')*(1-v('yd')/100)*v('cm')/100-fx-mit;
 const err2=[];if(v('nmo')>v('mo'))err2.push('จำนวนเดือนที่ขายลูกค้าใหม่ต้องไม่เกินจำนวนเดือนที่สัญญาเหลือ');if(['mo','sales','cm','fx','nsales','nmo'].some(k=>v(k)<0))err2.push('ค่าที่ใส่ต้องไม่ติดลบ');const neg=lp<0||lp2<0;
 const fl=(k,t)=>`<div class="fld"><label for="i_${k}">${t}</label><input type="text" inputmode="decimal" id="i_${k}" data-k="${k}" value="${esc(g(k))}"></div>`;
 let h=hd('โมดูล 2 จาก 3','การสูญเสียกำไรของผู้ขายที่ฟ้อง','ทบทวนตัวเลข 10.80 ล้านบาทของธาราโลหะ (สมมติ) ด้วยวิธีก่อนและหลัง แยกกำไรส่วนเพิ่ม ต้นทุนที่ประหยัดได้ และกำไรจากลูกค้าใหม่ที่ได้แทน แล้วเทียบกับวิธีเทียบเกณฑ์ ค่าเริ่มต้นตรงกับตารางที่ 15.8',['ตารางที่ 15.8','LO 15.4','หัวข้อ 15.4.3 และ 15.4.4'])+
 `<div class="grid2">${fl('mo','จำนวนเดือนที่สัญญาเหลือ')}${fl('sales','ยอดขายเฉลี่ยต่อเดือน (ล้านบาท)')}${fl('gm','อัตรากำไรขั้นต้นที่โจทก์ใช้ (ร้อยละ)')}${fl('cm','อัตรากำไรส่วนเพิ่ม (ร้อยละ)')}${fl('fx','ต้นทุนคงที่ที่ประหยัดได้ต่อเดือน (ล้านบาท)')}${fl('nsales','ยอดขายลูกค้าใหม่ต่อเดือน (ล้านบาท)')}${fl('nmo','จำนวนเดือนที่ขายลูกค้าใหม่')}${fl('yd','ยอดขายของกลุ่มเทียบลดลง (ร้อยละ)')}</div>
 <div class="tw"><table id="t2"><tr><th>รายการ</th><th>ตัวเลขของโจทก์</th><th>ตัวเลขที่คำนวณ</th></tr>
 <tr><td>ยอดขายที่เสียไป</td><td>${f3(lost)}</td><td>${f3(lost)}</td></tr>
 <tr><td>กำไรที่เสียไปก่อนหัก</td><td>${f3(claim)}</td><td>${f3(gp)}</td></tr>
 <tr><td>หักต้นทุนคงที่ที่ประหยัดได้</td><td>–</td><td>${f3(fx)}</td></tr>
 <tr><td>หักกำไรจากลูกค้าใหม่ที่ได้แทน</td><td>–</td><td>${f3(mit)}</td></tr>
 <tr><td><b>การสูญเสียกำไร</b></td><td><b>${f3(claim)}</b></td><td><b>${f3(lp)}</b></td></tr></table></div>
 <p class="mini">หน่วย: ล้านบาท · ข้อเท็จจริงสมมติ</p>
 ${err2.length?`<div class="box o"><span class="warn">ยังคำนวณไม่ได้:</span> ${err2.join(' · ')}</div>`:''}${neg&&!err2.length?`<div class="box o">ไม่มีการสูญเสียกำไรตามข้อสมมตินี้ เพราะกำไรที่ได้แทนและต้นทุนที่ประหยัดได้สูงกว่ากำไรที่เสียไป</div>`:''}${err2.length||neg?'':`<div class="box">ผลต่างจากตัวเลขของโจทก์ <b>${f3(claim-lp)}</b> ล้านบาท แยกได้สามส่วน: อัตรากำไร ${f3(claim-gp)} · ต้นทุนที่ประหยัดได้ ${f3(fx)} · กำไรจากลูกค้าใหม่ ${f3(mit)}<br>ถ้าใช้วิธีเทียบเกณฑ์ ปรับยอดขายลงร้อยละ ${esc(g('yd'))} ตามกลุ่มเทียบ การสูญเสียกำไรเท่ากับ <b>${f3(lp2)}</b> ล้านบาท ช่วงที่ควรรายงานจึงเป็น ${f3(Math.min(lp,lp2))} ถึง ${f3(Math.max(lp,lp2))} ล้านบาท</div>`}
 <div class="box o">รายงานบอกผลต่างเป็นรายข้อพร้อมที่มาของข้อสมมติ ไม่เขียนเพียงว่าตัวเลขของโจทก์สูงเกินไป กำไรจากลูกค้าใหม่ที่ได้จริงหักเพราะเป็นผลที่เกิดขึ้นจริง และต้องมีพยานหลักฐานว่าถ้าสัญญาไม่ถูกเลิก ธาราโลหะจะขายให้ลูกค้าใหม่ไม่ได้ ส่วนกรณีที่หาลูกค้าใหม่ได้แต่ไม่ได้หา ศาลพิจารณาตามมาตรา 223</div>
 <div class="row noprint"><button class="btn" id="r2">คืนค่าตามตำรา</button><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m2',s);keep(m2)};
 document.querySelectorAll('[data-k]').forEach(x=>x.onchange=()=>{const s=store.get('m2')||{};s[x.dataset.k]=x.value;save(s)});
 $('#r2').onclick=()=>{store.set('m2',{});keep(m2)};
}

/* ---------- module 3: ความไวของมูลค่ากิจการ ตารางที่ 15.10 ---------- */
const V0={f:[10.0,10.8,11.5,12.0,12.4],nd:20,sh:30,r1:12,r2:14,g1:1,g2:2,g3:3,eb:16.0,x1:5.5,x2:6.5};
function m3(){const st=store.get('m3')||{};const g=k=>st[k]!==undefined?st[k]:V0[k];const v=k=>num(g(k));const F=(st.f||V0.f).map(num);
 const eq=(r,gg)=>{r/=100;gg/=100;if(r<=gg)return NaN;const pv=F.reduce((s,x,i)=>s+x/Math.pow(1+r,i+1),0);const tv=F[4]*(1+gg)/(r-gg)/Math.pow(1+r,5);return pv+tv-v('nd')};
 const R=[v('r1'),v('r2')],G=[v('g1'),v('g2'),v('g3')];
 const seller=eq(R[0],G[1]),buyer=eq(R[1],G[0]);
 const mlo=v('eb')*v('x1')-v('nd'),mhi=v('eb')*v('x2')-v('nd');
 const xbad=!(v('x1')>0&&v('x2')>=v('x1'));
 const pos=x=>x<mlo?'ต่ำกว่าช่วงนี้':x>mhi?'สูงกว่าช่วงนี้':'อยู่ในช่วงนี้';
 const fl=(k,t)=>`<div class="fld"><label for="i_${k}">${t}</label><input type="text" inputmode="decimal" id="i_${k}" data-k="${k}" value="${esc(g(k))}"></div>`;
 let h=hd('โมดูล 3 จาก 3','ความไวของมูลค่ากิจการต่อข้อสมมติ','คำนวณมูลค่าส่วนของผู้ถือหุ้นของเอ็มเทค (สมมติ) ตามวิธีรายได้ เมื่ออัตราคิดลดและอัตราการเติบโตระยะยาวเปลี่ยน แล้วเทียบกับช่วงจากวิธีราคาตลาด ค่าเริ่มต้นตรงกับตารางที่ 15.10',['ตารางที่ 15.10','LO 15.5','หัวข้อ 15.5.3'])+
 `<div class="tw"><table><tr><th>ปีที่</th>${F.map((x,i)=>`<th>${i+1}</th>`).join('')}</tr><tr><td>กระแสเงินสดอิสระ</td>${F.map((x,i)=>`<td><input type="text" inputmode="decimal" data-f="${i}" value="${esc((st.f||V0.f)[i])}" style="width:64px"></td>`).join('')}</tr></table></div>
 <div class="grid2">${fl('nd','หนี้สินสุทธิ (ล้านบาท)')}${fl('sh','สัดส่วนหุ้นที่ขาย (ร้อยละ)')}${fl('r1','อัตราคิดลดของผู้ขาย (ร้อยละ)')}${fl('r2','อัตราคิดลดของผู้ซื้อ (ร้อยละ)')}${fl('g1','อัตราการเติบโตของผู้ซื้อ (ร้อยละ)')}${fl('g2','อัตราการเติบโตของผู้ขาย (ร้อยละ)')}${fl('g3','อัตราการเติบโตที่ทดสอบเพิ่ม (ร้อยละ)')}${fl('eb','กำไรก่อนดอกเบี้ย ภาษี ค่าเสื่อมราคา และค่าตัดจำหน่าย (EBITDA) (ล้านบาท)')}${fl('x1','ตัวคูณต่ำสุด (เท่า)')}${fl('x2','ตัวคูณสูงสุด (เท่า)')}</div>
 <div class="tw"><table id="t3"><tr><th>อัตราการเติบโตระยะยาว</th>${R.map(r=>`<th>อัตราคิดลดร้อยละ ${r}</th>`).join('')}</tr>
 ${G.map(gg=>`<tr><td>ร้อยละ ${gg}</td>${R.map(r=>{const x=eq(r,gg);return `<td>${isFinite(x)?f2(x):'อัตราคิดลดต้องสูงกว่าอัตราการเติบโต'}</td>`}).join('')}</tr>`).join('')}</table></div>
 <p class="mini">มูลค่าส่วนของผู้ถือหุ้นทั้งหมด (ล้านบาท) = มูลค่าปัจจุบันของกระแสเงินสดห้าปี + มูลค่าปลายงวด − หนี้สินสุทธิ</p>
 ${xbad?`<div class="box o"><span class="warn">ยังคำนวณไม่ได้:</span> ตัวคูณต่ำสุดต้องมากกว่าศูนย์และไม่เกินตัวคูณสูงสุด</div>`:''}${!(isFinite(seller)&&isFinite(buyer))?`<div class="box o"><span class="warn">ยังคำนวณไม่ได้:</span> อัตราคิดลดต้องสูงกว่าอัตราการเติบโต และทุกช่องต้องเป็นตัวเลข</div>`:`<div class="box">ผู้ขาย (อัตราคิดลดร้อยละ ${R[0]} เติบโตร้อยละ ${G[1]}) <b>${f2(seller)}</b> · ผู้ซื้อ (ร้อยละ ${R[1]} และร้อยละ ${G[0]}) <b>${f2(buyer)}</b> · ผลต่าง <b>${f2(seller-buyer)}</b> ล้านบาท<br>
 ผลจากอัตราคิดลดอย่างเดียว ${f2(eq(R[0],G[1])-eq(R[1],G[1]))} · ผลจากอัตราการเติบโตอย่างเดียว ${f2(eq(R[0],G[1])-eq(R[0],G[0]))} ล้านบาท<br>
 ${xbad?'':`วิธีราคาตลาดได้ ${f2(mlo)} ถึง ${f2(mhi)} ล้านบาท ตัวเลขของผู้ซื้อ${pos(buyer)} ตัวเลขของผู้ขาย${pos(seller)}<br>`}
 ราคาหุ้นร้อยละ ${esc(g('sh'))} ก่อนพิจารณาส่วนลด: ผู้ขาย ${f2(seller*v('sh')/100)} · ผู้ซื้อ ${f2(buyer*v('sh')/100)} ล้านบาท</div>`}
 <div class="box o">นักบัญชีนิติวิทยาแสดงว่าผลต่างมาจากข้อสมมติใด และช่วยให้ผู้วินิจฉัยข้อเท็จจริงเห็นคำถามที่ต้องตอบ ส่วนการหักส่วนลดผู้ถือหุ้นส่วนน้อยหรือไม่ขึ้นกับถ้อยคำในสัญญา ซึ่งทนายความตีความและศาลวินิจฉัย</div>
 <div class="row noprint"><button class="btn" id="r3">คืนค่าตามตำรา</button><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m3',s);keep(m3)};
 document.querySelectorAll('[data-k]').forEach(x=>x.onchange=()=>{const s=store.get('m3')||{};s[x.dataset.k]=x.value;save(s)});
 document.querySelectorAll('[data-f]').forEach(x=>x.onchange=()=>{const s=store.get('m3')||{};s.f=s.f||V0.f.slice();s.f[+x.dataset.f]=x.value;save(s)});
 $('#r3').onclick=()=>{store.set('m3',{});keep(m3)};
}
