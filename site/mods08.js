/* ---------- tabs ---------- */
const TABS=[['m1','1','ตามเส้นทางเงิน'],['m2','2','ผลตอบแทนต่อรายได้จริง'],['m3','3','ห่วงโซ่ใบกำกับภาษี'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!st.checked;
 if(k==='m2')return !!st.checked;
 if(k==='m3')return !!st.checked;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const f2=x=>(Math.round(x*100)/100).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
const f3=x=>(Math.round(x*1000)/1000).toLocaleString('th-TH',{minimumFractionDigits:3,maximumFractionDigits:3});
const f1=x=>(Math.round(x*10)/10).toFixed(1);
const num=v=>{const n=parseFloat(String(v).replace(/,/g,''));return isFinite(n)?n:0};

/* ---------- module 1: ตามเส้นทางเงินตามตารางที่ 8.4 ---------- */
const M1=[
 {id:'a',t:'เงินสมาชิกโอนออกไปบริษัท ก (จดทะเบียนในเดือนเดียวกัน)',amt:120,side:'out',ans:'1'},
 {id:'b',t:'เงินสมาชิกโอนออกไปบริษัท ข (จดทะเบียนในเดือนเดียวกัน)',amt:110,side:'out',ans:'1'},
 {id:'c',t:'เงินสมาชิกโอนออกไปบริษัท ค (จดทะเบียนในเดือนเดียวกัน)',amt:80,side:'out',ans:'1'},
 {id:'d',t:'บริษัททั้งสามโอนเงินระหว่างกันหลายทอด และบันทึกว่าเป็นเงินกู้ระหว่างกัน',amt:null,side:'mid',ans:'2'},
 {id:'e',t:'ซื้อห้องชุด',amt:95,side:'end',ans:'3'},
 {id:'f',t:'ซื้อทองคำ',amt:60,side:'end',ans:'3'},
 {id:'g',t:'ให้บุคคลกู้ยืม',amt:140,side:'end',ans:'3'},
 {id:'h',t:'คงเหลือในบัญชี',amt:15,side:'end',ans:'3'}];
const ACT={'':'เลือก','1':'มาตรา 5 (1) โอน รับโอน หรือเปลี่ยนสภาพ · Placement','2':'มาตรา 5 (2) ปกปิดหรืออำพราง · Layering','3':'มาตรา 5 (3) ได้มา ครอบครอง หรือใช้ · Integration'};
function m1(){const st=store.get('m1')||{};const A=st.a||{};const V=st.v||{};
 let h=hd('โมดูล 1 จาก 3','ตามเส้นทางเงินและกระทบยอด','จัดรายการที่ทีมพบในบริษัท ทรัพย์ทวีคูณ (สมมติ) เข้ากับการกระทำตามมาตรา 5 แล้วกระทบยอดเงินต้นทางกับปลายทาง แก้จำนวนเงินเพื่อดูว่ายอดกระทบกันหรือไม่',['ตารางที่ 8.4','LO 8.1','หัวข้อ 8.2.1 และ 8.6.1'])+
 `<div class="box o">การกระทบยอดแสดงเส้นทางของเงิน ไม่ได้พิสูจน์ความผิดฐานฟอกเงิน เพราะความผิดต้องมีเจตนา และต้องพิสูจน์ว่าทรัพย์สินเกี่ยวกับความผิดมูลฐาน</div>
 <div class="tw"><table id="t1" class="wide"><tr><th>รายการที่ทีมพบ</th><th>ล้านบาท</th><th>การกระทำตามมาตรา 5</th><th>ผล</th></tr>`;
 M1.forEach(r=>{const a=A[r.id]||'';const v=r.amt===null?'':(V[r.id]!==undefined?V[r.id]:r.amt);
  h+=`<tr><td>${esc(r.t)}</td><td>${r.amt===null?'–':`<input type="text" inputmode="decimal" data-v="${r.id}" value="${esc(v)}" style="width:80px">`}</td>
  <td><select data-a="${r.id}">${Object.entries(ACT).map(([k,t])=>`<option value="${k}" ${a===k?'selected':''}>${t}</option>`).join('')}</select></td>
  <td>${!a?'':(a===r.ans?'<span class="ok">ตรงกับตารางที่ 8.4</span>':'<span class="warn">ยังไม่ตรง</span>')}</td></tr>`});
 h+='</table></div>';
 const val=r=>num(V[r.id]!==undefined?V[r.id]:r.amt);
 const out=M1.filter(r=>r.side==='out').reduce((s,r)=>s+val(r),0), end=M1.filter(r=>r.side==='end').reduce((s,r)=>s+val(r),0);
 const nA=M1.filter(r=>A[r.id]).length, nOk=M1.filter(r=>A[r.id]===r.ans).length, diff=out-end;
 h+=`<h3 class="section">กระทบยอด</h3><div class="box">เงินโอนออกต้นทาง <b>${f2(out)}</b> ล้านบาท · ปลายทางที่ตามได้ <b>${f2(end)}</b> ล้านบาท<br>
 ${Math.abs(diff)<0.005?'<span class="ok">ยอดกระทบกันได้</span> ทีมเขียนได้ว่า เงินที่โอนออกจากบัญชีของบริษัทไปยังบริษัทสามแห่ง ตามไปถึงปลายทางได้ครบตามจำนวน':`<span class="warn">ต่างกัน ${f2(Math.abs(diff))} ล้านบาท</span> ${diff>0?'ยังมีเงินที่ตามไปไม่ถึงปลายทาง ให้ระบุเป็นยอดที่ยังตามไม่ได้ และไม่เดาว่าไปที่ใด':'ปลายทางมากกว่าต้นทาง ให้ตรวจว่ามีเงินจากแหล่งอื่นเข้ามาปน หรือนับรายการซ้ำ'}`}
 <br>จัดการกระทำแล้ว ${nA} จาก ${M1.length} รายการ · ตรงกับตาราง ${nOk} รายการ</div>
 <div class="row noprint"><button class="btn" id="r1">คืนค่าตามตำรา</button><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=M1.every(r=>s.a&&s.a[r.id]===r.ans);store.set('m1',s);keep(m1)};
 document.querySelectorAll('[data-a]').forEach(x=>x.onchange=()=>{const s=store.get('m1')||{};s.a=s.a||{};s.a[x.dataset.a]=x.value;save(s)});
 document.querySelectorAll('[data-v]').forEach(x=>x.onchange=()=>{const s=store.get('m1')||{};s.v=s.v||{};s.v[x.dataset.v]=x.value;save(s)});
 $('#r1').onclick=()=>{store.set('m1',{});keep(m1)};
}

/* ---------- module 2: ผลตอบแทนที่จ่ายเทียบกับรายได้จริง ตารางที่ 8.5 ---------- */
const NEW0=[20,35,60,90,120,80];
function m2(){const st=store.get('m2')||{};const nw=st.nw||NEW0.slice();const rate=st.rate!==undefined?st.rate:3;const inc=st.inc!==undefined?st.inc:0.4;
 let p=0,R=[];nw.forEach((n,i)=>{const pay=p*num(rate)/100,real=p*num(inc)/100;R.push({m:i+1,p,n:num(n),pay,real});p+=num(n)});
 const T=R.reduce((s,r)=>({n:s.n+r.n,pay:s.pay+r.pay,real:s.real+r.real}),{n:0,pay:0,real:0});
 const cov=T.pay?T.real/T.pay*100:0, gap=T.pay-T.real;
 const last=R[R.length-1], prev=R[R.length-2];
 let h=hd('โมดูล 2 จาก 3','ผลตอบแทนที่จ่ายเทียบกับรายได้จากการลงทุนจริง','ใส่เงินจากสมาชิกใหม่รายเดือน อัตราผลตอบแทนที่สัญญา และอัตรารายได้จริงที่พบในรายการเดินบัญชี แอปคำนวณแบบเดียวกับตารางที่ 8.5 ค่าเริ่มต้นตรงกับตำรา',['ตารางที่ 8.5','LO 8.2','หัวข้อ 8.3.2'])+
 `<div class="grid2"><div class="fld"><label for="rt">ผลตอบแทนที่สัญญา (ร้อยละต่อเดือนของเงินต้นต้นเดือน)</label><input type="text" inputmode="decimal" id="rt" value="${esc(rate)}"></div>
 <div class="fld"><label for="ic">รายได้จริงที่พบ (ร้อยละต่อเดือนของเงินต้นต้นเดือน)</label><input type="text" inputmode="decimal" id="ic" value="${esc(inc)}"></div></div>
 <div class="tw"><table id="t2" class="wide"><tr><th>เดือนที่</th><th>เงินต้นของสมาชิกต้นเดือน</th><th>เงินจากสมาชิกใหม่</th><th>ผลตอบแทนที่จ่าย</th><th>รายได้จากการลงทุนจริง</th></tr>
 ${R.map((r,i)=>`<tr><td>${r.m}</td><td>${f2(r.p)}</td><td><input type="text" inputmode="decimal" data-n="${i}" value="${esc(nw[i])}" style="width:80px"></td><td>${f2(r.pay)}</td><td>${f2(r.real)}</td></tr>`).join('')}
 <tr><td><b>รวม</b></td><td></td><td><b>${f2(T.n)}</b></td><td><b>${f2(T.pay)}</b></td><td><b>${f2(T.real)}</b></td></tr></table></div>
 <p class="mini">หน่วย: ล้านบาท · ข้อเท็จจริงสมมติ</p>
 <div class="box"><span class="score">ร้อยละ ${f1(cov)}</span> ของผลตอบแทนที่จ่ายมีรายได้จากการลงทุนจริงรองรับ<br>ส่วนที่ไม่พบรายได้รองรับ <b>${f2(gap)}</b> ล้านบาท
 ${last&&prev&&last.pay>prev.pay&&last.n<prev.n?`<br><span class="warn">สัญญาณเตือนในเดือนที่ ${last.m}:</span> ผลตอบแทนที่ต้องจ่ายสูงขึ้นเป็น ${f2(last.pay)} ล้านบาท ขณะที่เงินจากสมาชิกใหม่ลดจาก ${f2(prev.n)} เหลือ ${f2(last.n)} ล้านบาท`:''}</div>
 <div class="box o"><b>ถ้อยคำที่เขียนได้:</b> ${cov<100?`“ผลตอบแทนที่จ่ายเกินรายได้จากการลงทุนที่พบในรายการเดินบัญชี รายได้ที่พบรองรับผลตอบแทนได้ร้อยละ ${f1(cov)}”`:'“รายได้จากการลงทุนที่พบในรายการเดินบัญชีรองรับผลตอบแทนที่จ่ายได้ครบ”'}<br><b>ไม่เขียน:</b> ว่าบุคคลใดฉ้อโกง หรือว่าโครงการเป็นแชร์ลูกโซ่ เพราะเป็นข้อสรุปทางกฎหมาย</div>
 <div class="row noprint"><button class="btn" id="r2">คืนค่าตามตำรา</button><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m2',s);keep(m2)};
 document.querySelectorAll('[data-n]').forEach(x=>x.onchange=()=>{const s=store.get('m2')||{};s.nw=(s.nw||NEW0.slice());s.nw[+x.dataset.n]=x.value;save(s)});
 $('#rt').onchange=e=>{const s=store.get('m2')||{};s.rate=e.target.value;save(s)};
 $('#ic').onchange=e=>{const s=store.get('m2')||{};s.inc=e.target.value;save(s)};
 $('#r2').onclick=()=>{store.set('m2',{});keep(m2)};
}

/* ---------- module 3: แบบตรวจห่วงโซ่ใบกำกับภาษี ตารางที่ 8.7 ---------- */
const CK=[
 ['reg','ผู้ขายจดทะเบียนภาษีมูลค่าเพิ่ม',true],
 ['site','มีสถานประกอบการจริงตามที่อยู่ในทะเบียน',false],
 ['goods','พบใบส่งสินค้า ใบรับสินค้า หรือบันทึกรถขนส่ง',false],
 ['up','ต้นทางภาษีซื้อของผู้ขายมีผู้เสียภาษีจริง',false]];
function m3(){const st=store.get('m3')||{};const g=k=>st[k]!==undefined?st[k]:({val:58.5,vr:7,paid:62.595,back:59.47,n:42})[k];
 const C=st.c||Object.fromEntries(CK.map(([k,,d])=>[k,d]));
 const vat=num(g('val'))*num(g('vr'))/100, back=num(g('paid'))?num(g('back'))/num(g('paid'))*100:0;
 const F=[];
 if(!C.site)F.push('ที่อยู่ของผู้ขายไม่ใช่สถานประกอบการ ต้องหาพยานหลักฐานอื่นว่าผู้ขายมีสินค้า');
 if(!C.goods)F.push(`ทีมไม่พบพยานหลักฐานว่ามีการส่งมอบสินค้าตามใบกำกับภาษี ${esc(g('n'))} ฉบับ`);
 if(back>=50)F.push(`เงินร้อยละ ${f1(back)} ที่จ่ายให้ผู้ขายโอนกลับเข้าบัญชีของผู้ซื้อ`);
 if(!C.up)F.push('ไม่พบต้นทางของห่วงโซ่ที่เสียภาษีจริง');
 let h=hd('โมดูล 3 จาก 3','แบบตรวจห่วงโซ่ใบกำกับภาษี','ใส่ข้อมูลใบกำกับภาษีของผู้ขายหนึ่งราย แล้วติ๊กสิ่งที่ทีมพบ แอปคำนวณภาษีและสัดส่วนเงินที่วนกลับ และเสนอถ้อยคำที่บอกเฉพาะข้อเท็จจริง ค่าเริ่มต้นตรงกับตารางที่ 8.7',['ตารางที่ 8.7','LO 8.3','หัวข้อ 8.4.2'])+
 `<div class="grid2">
 <div class="fld"><label for="i_n">จำนวนใบกำกับภาษี (ฉบับ)</label><input type="text" inputmode="numeric" id="i_n" data-k="n" value="${esc(g('n'))}"></div>
 <div class="fld"><label for="i_val">มูลค่าสินค้า (ล้านบาท)</label><input type="text" inputmode="decimal" id="i_val" data-k="val" value="${esc(g('val'))}"></div>
 <div class="fld"><label for="i_vr">อัตราภาษีมูลค่าเพิ่ม (ร้อยละ)</label><input type="text" inputmode="decimal" id="i_vr" data-k="vr" value="${esc(g('vr'))}"></div>
 <div class="fld"><label for="i_paid">เงินที่จ่ายให้ผู้ขาย (ล้านบาท)</label><input type="text" inputmode="decimal" id="i_paid" data-k="paid" value="${esc(g('paid'))}"></div>
 <div class="fld"><label for="i_back">เงินที่โอนกลับเข้าบัญชีผู้ซื้อ (ล้านบาท)</label><input type="text" inputmode="decimal" id="i_back" data-k="back" value="${esc(g('back'))}"></div></div>
 ${CK.map(([k,t])=>`<label class="ck"><input type="checkbox" data-c="${k}" ${C[k]?'checked':''}> ${t}</label>`).join('')}
 <div class="box">ภาษีมูลค่าเพิ่มตามใบกำกับภาษี <b>${f3(vat)}</b> ล้านบาท · มูลค่ารวมภาษี ${f3(num(g('val'))+vat)} ล้านบาท<br>เงินที่วนกลับ <b>ร้อยละ ${f1(back)}</b> ของเงินที่จ่าย</div>
 <h3 class="section">ถ้อยคำที่เสนอสำหรับรายงาน</h3>
 <div class="fb ${F.length?'no':'ok'}">${F.length?'“'+F.join(' และ')+'”':'ไม่พบข้อเท็จจริงที่ต้องรายงานเพิ่มจากการทดสอบสี่ข้อนี้'}</div>
 <div class="box o">รายงานไม่เรียกเอกสารว่า “ใบกำกับภาษีปลอม” เพราะการวินิจฉัยว่าใบกำกับภาษีออกโดยไม่มีสิทธิเป็นอำนาจของพนักงานเจ้าหน้าที่และศาล ทีมส่งข้อเท็จจริงให้ทนายความ และทนายความพิจารณาว่าจะแจ้งกรมสรรพากรหรือไม่</div>
 <div class="row noprint"><button class="btn" id="r3">คืนค่าตามตำรา</button></div>`;
 $('#main').innerHTML=h;
 const save=s=>{s.checked=true;store.set('m3',s);keep(m3)};
 document.querySelectorAll('[data-k]').forEach(x=>x.onchange=()=>{const s=store.get('m3')||{};s[x.dataset.k]=x.value;save(s)});
 document.querySelectorAll('[data-c]').forEach(x=>x.onchange=()=>{const s=store.get('m3')||{};s.c=Object.assign({},C,s.c||{});s.c[x.dataset.c]=x.checked;save(s)});
 $('#r3').onclick=()=>{store.set('m3',{});keep(m3)};
}
