/* ---------- tabs ---------- */
const TABS=[['m1','1','ทดสอบเบนฟอร์ด'],['m2','2','รายการซ้ำ'],['m3','3','คัดกรองรายการบันทึกบัญชี'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!st.touched;
 if(k==='m2')return Object.keys(st.ok||{}).length>0;
 if(k==='m3')return !!st.touched;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
const fx=(x,d)=>(x<0?'−':'')+Math.abs(x).toLocaleString('th-TH',{minimumFractionDigits:d,maximumFractionDigits:d});
const fi=x=>Math.round(x).toLocaleString('th-TH');
function dl(name,rows){const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['﻿'+rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download=name;a.click()}
/* ---------- สถิติของ Nigrini ---------- */
function zstat(p,e,n){const d=Math.abs(p-e),cc=1/(2*n);return (d-(cc<d?cc:0))/Math.sqrt(e*(1-e)/n)}
const MADT={1:[[0.006,'เข้ากันใกล้มาก'],[0.012,'เข้ากันยอมรับได้'],[0.015,'เข้ากันระดับก้ำกึ่ง'],[Infinity,'ไม่เข้ากัน']],
 2:[[0.0012,'เข้ากันใกล้มาก'],[0.0018,'เข้ากันยอมรับได้'],[0.0022,'เข้ากันระดับก้ำกึ่ง'],[Infinity,'ไม่เข้ากัน']]};
const lvl=(m,k)=>MADT[k].find(([t])=>m<=t)[1];
function benford(counts,first){const n=counts.reduce((a,b)=>a+b,0);
 const rows=counts.map((c,i)=>{const d=first+i,e=Math.log10(1+1/d),p=n?c/n:0;return {d,c,p,e,diff:p-e,z:n?zstat(p,e,n):0,chi:n?n*(p-e)**2/e:0}});
 const mad=rows.reduce((a,r)=>a+Math.abs(r.diff),0)/rows.length, chi=rows.reduce((a,r)=>a+r.chi,0);return {n,rows,mad,chi}}
function lead(x,k){const s=String(Math.abs(Number(x))).replace(/^[0.]+/,'').replace('.','');if(s.length<k)return null;const v=Number(s.slice(0,k));return (k===1?v>=1:v>=10)?v:null}
function parseNums(t){return t.split(/[\s,;\t]+/).map(x=>x.replace(/[^\d.\-]/g,'')).filter(x=>x&&isFinite(Number(x))&&Math.abs(Number(x))>=10).map(Number)}
/* ---------- module 1: ทดสอบเบนฟอร์ด ---------- */
function m1(){const st=store.get('m1')||{};const mode=st.mode||'count';const C=st.c||D.M1.c;
 let res1,res2=null,note='';
 if(mode==='paste'){const v=parseNums(st.txt||'');const c1=Array(9).fill(0),c2=Array(90).fill(0);
  v.forEach(x=>{const a=lead(x,1);if(a)c1[a-1]++;const b=lead(x,2);if(b)c2[b-10]++});res1=benford(c1,1);res2=benford(c2,10);note=`ใช้ ${fi(v.length)} จำนวน (ตัดค่าต่ำกว่า 10 ออก)`}
 else res1=benford(C,1);
 const R=Object.assign({rn:D.M1.rn,rk:D.M1.rk,r1:D.M1.r1,r2:D.M1.r2},st.r||{});
 const re=Math.log10((R.r2+1)/R.r1), rp=R.rn?R.rk/R.rn:0, rz=R.rn?zstat(rp,re,R.rn):0;
 let h=hd('โมดูล 1 จาก 3','ทดสอบเลขหลักแรกและเลขสองหลักแรกตามกฎของเบนฟอร์ด','แอปคำนวณสัดส่วนจริงเทียบสัดส่วนที่คาดหมาย MAD สถิติ Z และไคสแควร์ ใช้จำนวนรายการตามเลขหลักแรกจากตัวอย่างที่ 10.2 หรือวางจำนวนเงินของตนเอง',['LO 10.3','หัวข้อ 10.4','ตัวอย่างที่ 10.2 และ 10.3'])+`
 <div class="box o">ผลการทดสอบบอกว่าควรตรวจที่จุดใด ไม่ได้แสดงว่ามีการทุจริต ข้อมูลที่ใช้ต้องเป็นขนาดของสิ่งที่วัดเป็นเงินหรือจำนวน และไม่มีเพดานหรือค่าต่ำสุดกำหนดไว้ (ตารางที่ 10.8) ข้อมูลที่วางในแอปประมวลผลในเครื่องของผู้เรียนเท่านั้น</div>
 <div class="card"><div class="keys"><label><input type="radio" name="mode" value="count" ${mode==='count'?'checked':''}> กรอกจำนวนรายการตามเลขหลักแรก</label><label><input type="radio" name="mode" value="paste" ${mode==='paste'?'checked':''}> วางจำนวนเงิน</label></div>
 ${mode==='count'?`<div class="grid2">${C.map((c,i)=>`<div class="fld"><label for="c${i}">เลขหลักแรก ${i+1}</label><input type="number" id="c${i}" value="${c}" min="0" step="1"></div>`).join('')}</div><div class="row noprint"><button class="btn" id="rst">กลับค่าตัวอย่างที่ 10.2</button></div>`
 :`<div class="fld"><label for="txt">วางจำนวนเงิน คั่นด้วยการขึ้นบรรทัดใหม่ เว้นวรรค หรือจุลภาค (ควรมีอย่างน้อย 1,000 จำนวน)</label><textarea id="txt" rows="6" style="width:100%">${esc(st.txt||'')}</textarea></div><div class="row noprint"><button class="btn" id="run">คำนวณ</button></div><p class="mini">${note}</p>`}</div>
 <h3 class="section">เลขหลักแรก (n = ${fi(res1.n)})</h3>
 <div class="tw"><table id="t1" class="wide"><tr><th>เลขหลักแรก</th><th>จำนวนรายการ</th><th>สัดส่วนจริง (ร้อยละ)</th><th>สัดส่วนที่คาดหมาย (ร้อยละ)</th><th>ผลต่าง (จุดร้อยละ)</th><th>สถิติ Z</th></tr>
 ${res1.rows.map(r=>`<tr><td>${r.d}</td><td>${fi(r.c)}</td><td>${fx(r.p*100,2)}</td><td>${fx(r.e*100,2)}</td><td>${fx(r.diff*100,2)}</td><td class="${r.z>1.96?'warn':''}">${fx(r.z,2)}</td></tr>`).join('')}</table></div>
 ${res1.n?`<div class="fb ${res1.mad>0.012?'no':'ok'}">MAD = <b>${fx(res1.mad,4)}</b> ระดับ <b>${lvl(res1.mad,1)}</b> (ตารางที่ 10.9) · ไคสแควร์ = <b>${fx(res1.chi,1)}</b> ${res1.chi>15.51?'สูงกว่า':'ไม่เกิน'}ค่าวิกฤต 15.51 · เลขที่สถิติ Z เกิน 1.96: <b>${res1.rows.filter(r=>r.z>1.96).map(r=>r.d).join(' ')||'ไม่มี'}</b>
 ${res1.n>10000?'<br>เมื่อจำนวนรายการมาก ไคสแควร์และสถิติ Z ปฏิเสธความเข้ากันได้ง่ายเกินไป ให้อ่านคู่กับ MAD และเจาะต่อเฉพาะเลขที่ผลต่างมีขนาดเป็นสาระ':''}</div>`:''}
 ${res2&&res2.n?`<h3 class="section">เลขสองหลักแรก (n = ${fi(res2.n)})</h3><div class="fb ${res2.mad>0.0018?'no':'ok'}">MAD = <b>${fx(res2.mad,5)}</b> ระดับ <b>${lvl(res2.mad,2)}</b> · สิบอันดับที่สถิติ Z สูงสุด</div>
 <div class="tw"><table id="t2"><tr><th>เลขสองหลักแรก</th><th>จำนวน</th><th>สัดส่วนจริง (ร้อยละ)</th><th>คาดหมาย (ร้อยละ)</th><th>สถิติ Z</th></tr>
 ${[...res2.rows].sort((a,b)=>b.z-a.z).slice(0,10).map(r=>`<tr><td>${r.d}</td><td>${fi(r.c)}</td><td>${fx(r.p*100,2)}</td><td>${fx(r.e*100,2)}</td><td class="${r.z>1.96?'warn':''}">${fx(r.z,2)}</td></tr>`).join('')}</table></div>`:''}
 <h3 class="section">เจาะต่อ: ช่วงเลขสองหลักแรก</h3>
 <div class="card"><div class="grid2"><div class="fld"><label for="rn">จำนวนเอกสารในกลุ่มที่ทดสอบ</label><input type="number" id="rn" value="${R.rn}" min="1"></div><div class="fld"><label for="rk">จำนวนที่เลขสองหลักแรกอยู่ในช่วง</label><input type="number" id="rk" value="${R.rk}" min="0"></div>
 <div class="fld"><label for="r1">ช่วงจาก</label><input type="number" id="r1" value="${R.r1}" min="10" max="99"></div><div class="fld"><label for="r2">ถึง</label><input type="number" id="r2" value="${R.r2}" min="10" max="99"></div></div>
 <p>สัดส่วนที่คาดหมาย log₁₀(${R.r2+1}/${R.r1}) = <b>${fx(re,5)}</b> · คาดหมาย ${fx(re*R.rn,1)} ใบ · พบจริง ${fi(R.rk)} ใบ (ร้อยละ ${fx(rp*100,2)}) · สถิติ Z = <b class="${rz>1.96?'warn':''}">${fx(rz,2)}</b></p>
 <p class="mini">ค่าตั้งต้นคือใบสั่งซื้อหมวดสายไฟในตัวอย่างที่ 10.3 · ขั้นต่อไปคือดูมูลค่าของเอกสารในช่วงนี้เทียบกับวงเงินอนุมัติ แล้วขอเอกสารประกอบ</p></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button></div>`;
 $('#main').innerHTML=h;
 const sv=o=>{const s=store.get('m1')||{};Object.assign(s,o,{touched:true});store.set('m1',s);keep(m1)};
 document.querySelectorAll('[name=mode]').forEach(e=>e.onchange=()=>sv({mode:e.value}));
 if(mode==='count'){C.forEach((c,i)=>{const el=document.getElementById('c'+i);el.onchange=()=>{const v=Math.round(Number(el.value));if(!(v>=0)){el.value=c;return}const n=[...C];n[i]=v;sv({c:n})}});$('#rst').onclick=()=>sv({c:null})}
 else $('#run').onclick=()=>sv({txt:$('#txt').value});
 ['rn','rk','r1','r2'].forEach(k=>{const el=document.getElementById(k);el.onchange=()=>{const v=Math.round(Number(el.value));const r=Object.assign({},R,{[k]:v});
  if(!(r.rn>0&&r.rk>=0&&r.rk<=r.rn&&r.r1>=10&&r.r2<=99&&r.r1<=r.r2)){keep(m1);return}sv({r})}})}
/* ---------- module 2: รายการซ้ำ ---------- */
const SAMPLE2=`V-0101,INV-2310,2025-01-06,48500
V-0101,INV-2310A,2025-01-20,48500
V-0102,8811,2025-01-08,120000
V-0102,8811,2025-02-08,120000
V-0102,8812,2025-03-08,120000
V-0103,A-552,2025-01-15,36750
V-0103,A-525,2025-01-29,36750
V-0104,TX-90,2025-02-01,15000
V-0105,TX-90,2025-02-03,15000
V-0106,R-1001,2025-02-10,87200
V-0106,R-1001,2025-02-11,87200
V-0107,Q-77,2025-02-12,45000
V-0107,Q-78,2025-02-26,45000
V-0107,Q-79,2025-03-12,45000
V-0108,M-300,2025-03-01,9990
V-0108,M-301,2025-05-15,9990
V-0109,K-41,2025-03-05,250000
V-0109,K-41,2025-03-05,25000
V-0110,Z-15,2025-03-20,64300
V-0110,Z-15,2025-04-02,64300`;
function editDist1(a,b){if(a===b)return true;if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;
 while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}
 return e+(a.length-i)+(b.length-j)<=1}
function parse2(t){return t.split('\n').map(l=>l.trim()).filter(Boolean).map((l,i)=>{const[v,inv,d,a]=l.split(/[,\t]/).map(x=>(x||'').trim());return {i,v,inv,d,a:Number(String(a).replace(/[^\d.\-]/g,'')),t:Date.parse(d)}}).filter(r=>r.v&&r.inv&&isFinite(r.a)&&isFinite(r.t))}
function m2(){const st=store.get('m2')||{};const txt=st.txt??SAMPLE2;const K=Object.assign({amt:true,inv:true,days:30},st.k||{});const ok=st.ok||{};
 const R=parse2(txt);const P=[];
 for(let x=0;x<R.length;x++)for(let y=x+1;y<R.length;y++){const a=R[x],b=R[y];
  if(a.v!==b.v)continue;if(K.amt&&a.a!==b.a)continue;if(K.inv&&!editDist1(a.inv.toUpperCase(),b.inv.toUpperCase()))continue;if(Math.abs(a.t-b.t)/864e5>K.days)continue;P.push([a,b])}
 const key=([a,b])=>a.v+'|'+a.inv+'|'+b.inv+'|'+a.t+'|'+b.t;const nOk=P.filter(p=>ok[key(p)]).length;const amt=P.reduce((s,[a])=>s+a.a,0);
 let h=hd('โมดูล 2 จาก 3','หาคู่รายการซ้ำและอัตราผลบวกลวง','ตั้งเกณฑ์ก่อนรัน แล้วตรวจเอกสารของทุกคู่ที่ระบบแจ้ง ทำเครื่องหมายคู่ที่อธิบายได้ แอปคำนวณอัตราผลบวกลวงให้',['LO 10.4','หัวข้อ 10.5.1','ตัวอย่างที่ 10.4'])+`
 <div class="box o">ข้อมูลตั้งต้นเป็นข้อมูลฝึกสมมติ 20 รายการ ไม่ใช่ข้อมูลของตัวอย่างที่ 10.4 รูปแบบแต่ละบรรทัดคือ รหัสผู้ขาย,เลขใบแจ้งหนี้,วันที่ (ปปปป-ดด-วว),จำนวนเงิน ข้อมูลที่วางประมวลผลในเครื่องของผู้เรียนเท่านั้น</div>
 <div class="card"><div class="fld"><label for="txt">ข้อมูลใบแจ้งหนี้</label><textarea id="txt" rows="7" style="width:100%;font-family:monospace;font-size:13px">${esc(txt)}</textarea></div>
 <p class="mini">เกณฑ์ (ผู้ขายรายเดียวกันเสมอ)</p><div class="keys"><label><input type="checkbox" id="kamt" ${K.amt?'checked':''}> จำนวนเงินเท่ากัน</label><label><input type="checkbox" id="kinv" ${K.inv?'checked':''}> เลขใบแจ้งหนี้เหมือนกันหรือต่างกันไม่เกินหนึ่งอักขระ</label><label>วันที่ห่างกันไม่เกิน <input type="number" id="kdays" value="${K.days}" min="0" max="365" style="width:70px"> วัน</label></div>
 <div class="row noprint"><button class="btn" id="run">รันตามเกณฑ์</button><button class="btn" id="rst">กลับข้อมูลฝึกและเกณฑ์ของตัวอย่างที่ 10.4</button></div></div>
 <div class="tw"><table id="t3" class="wide"><tr><th>คู่</th><th>ผู้ขาย</th><th>เลขใบแจ้งหนี้</th><th>วันที่</th><th>จำนวนเงิน (บาท)</th><th>อธิบายได้ด้วยสัญญาหรือเอกสาร</th></tr>
 ${P.map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p[0].v)}</td><td>${esc(p[0].inv)} · ${esc(p[1].inv)}</td><td>${new Date(p[0].t).toLocaleDateString('th-TH')} · ${new Date(p[1].t).toLocaleDateString('th-TH')}</td><td>${fi(p[0].a)}</td><td><input type="checkbox" data-k="${esc(key(p))}" ${ok[key(p)]?'checked':''}></td></tr>`).join('')||'<tr><td colspan="6">ไม่มีคู่ที่เข้าเกณฑ์</td></tr>'}</table></div>
 ${P.length?`<div class="fb ${nOk<P.length?'no':'ok'}">ระบบแจ้ง <b>${P.length}</b> คู่ รวม ${fi(amt)} บาท · อธิบายได้ ${nOk} คู่ · ต้องติดตาม <b>${P.length-nOk}</b> คู่ · อัตราผลบวกลวง <b>${fx(nOk/P.length*100,1)}%</b><br>ผลบวกลวงที่สูงไม่ใช่เหตุให้ปิดการทดสอบ ให้ปรับเกณฑ์ในรอบถัดไป เช่น ยกเว้นรายการที่ผูกกับสัญญาผ่อนชำระ แล้วบันทึกเหตุผลของการปรับ</div>`:''}
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกตาราง</button><button class="btn" id="csv">ดาวน์โหลด CSV</button></div>`;
 $('#main').innerHTML=h;
 const sv=o=>{const s=store.get('m2')||{};Object.assign(s,o);store.set('m2',s);keep(m2)};
 $('#run').onclick=()=>sv({txt:$('#txt').value,k:{amt:$('#kamt').checked,inv:$('#kinv').checked,days:Math.max(0,Math.round(Number($('#kdays').value)||0))}});
 $('#rst').onclick=()=>{store.set('m2',{});keep(m2)};
 document.querySelectorAll('[data-k]').forEach(e=>e.onchange=()=>{const s=store.get('m2')||{};s.ok=Object.assign({},s.ok||{},{[e.dataset.k]:e.checked});if(!e.checked)delete s.ok[e.dataset.k];store.set('m2',s);keep(m2)});
 $('#csv').onclick=()=>dl('FA-10_คู่รายการซ้ำ.csv',[['คู่','ผู้ขาย','เลขใบแจ้งหนี้ 1','เลขใบแจ้งหนี้ 2','วันที่ 1','วันที่ 2','จำนวนเงิน','อธิบายได้']].concat(P.map((p,i)=>[i+1,p[0].v,p[0].inv,p[1].inv,new Date(p[0].t).toISOString().slice(0,10),new Date(p[1].t).toISOString().slice(0,10),p[0].a,ok[key(p)]?'ใช่':'ไม่'])))}
/* ---------- module 3: คัดกรองรายการบันทึกบัญชี ---------- */
function sample3(){let s=20251;const r=()=>(s=(s*16807)%2147483647)/2147483647;const W=[1,.18,.06,.05,.12,.22,.15,.08];const out=[];
 for(let i=1;i<=120;i++){const f=W.map(w=>r()<w?1:0);f[0]=1;out.push({id:'JE-'+String(i).padStart(4,'0'),amt:Math.round((r()*r()*2e6+5000)/100)*100,f})}return out}
function m3(){const st=store.get('m3')||{};const on=st.on||D.M3.crit.map(()=>true);const min=st.min||3;const rows=sample3();
 const sc=rows.map(x=>({...x,s:x.f.reduce((a,v,i)=>a+(on[i]?v:0),0)}));
 const dist=[...Array(on.filter(Boolean).length+1).keys()].map(k=>[k,sc.filter(x=>x.s>=k).length]);
 const pick=sc.filter(x=>x.s>=min).sort((a,b)=>b.s-a.s||b.amt-a.amt);
 let h=hd('โมดูล 3 จาก 3','ให้คะแนนรายการบันทึกบัญชีตามเกณฑ์ในตารางที่ 10.10','เลือกเกณฑ์ที่ใช้ และจำนวนเกณฑ์ขั้นต่ำ แอปแสดงว่าจำนวนรายการที่ต้องติดตามเปลี่ยนไปอย่างไร',['LO 10.4','หัวข้อ 10.6','ตัวอย่างที่ 10.5'])+`
 <div class="box o">ข้อมูลเป็นรายการบันทึกด้วยมือสมมติ 120 รายการที่สร้างขึ้นเพื่อฝึก ไม่ใช่ข้อมูลของตัวอย่างที่ 10.5 ทุกรายการเข้าเกณฑ์ที่ 1 อยู่แล้ว · ต้องเขียนเกณฑ์และจำนวนเกณฑ์ขั้นต่ำไว้ก่อนรัน ถ้าเปลี่ยนหลังเห็นผล ให้บันทึกเหตุผล</div>
 <div class="card"><p class="mini">เกณฑ์ที่ใช้</p>${D.M3.crit.map((c,i)=>`<label style="display:block"><input type="checkbox" data-c="${i}" ${on[i]?'checked':''}> ${i+1}. ${esc(c)}</label>`).join('')}
 <div class="fld" style="margin-top:8px"><label for="min">จำนวนเกณฑ์ขั้นต่ำ: <b>${min}</b></label><input type="range" id="min" min="1" max="${Math.max(1,on.filter(Boolean).length)}" value="${min}"></div></div>
 <div class="tw"><table id="t4"><tr><th>เข้าเกณฑ์อย่างน้อย</th>${dist.slice(1).map(([k])=>`<th>${k}</th>`).join('')}</tr><tr><td>จำนวนรายการ</td>${dist.slice(1).map(([k,n])=>`<td class="${k===min?'warn':''}">${n}</td>`).join('')}</tr></table></div>
 <div class="fb ${pick.length>40?'no':'ok'}">ที่เกณฑ์ขั้นต่ำ ${min} ข้อ ต้องติดตาม <b>${pick.length}</b> รายการ จาก ${rows.length} รายการ (ร้อยละ ${fx(pick.length/rows.length*100,1)}) รวม ${fi(pick.reduce((a,x)=>a+x.amt,0))} บาท ${pick.length>40?'· จำนวนมากเกินกำลังตรวจ ลองเพิ่มเกณฑ์ขั้นต่ำ':pick.length===0?'· ไม่มีรายการเลย ลองลดเกณฑ์ขั้นต่ำ':''}</div>
 <div class="tw"><table id="t5" class="wide"><tr><th>รายการ</th><th>จำนวนเงิน (บาท)</th><th>คะแนน</th><th>เกณฑ์ที่เข้า</th></tr>
 ${pick.slice(0,40).map(x=>`<tr><td>${x.id}</td><td>${fi(x.amt)}</td><td>${x.s}</td><td>${x.f.map((v,i)=>v&&on[i]?i+1:null).filter(Boolean).join(' · ')}</td></tr>`).join('')}</table></div>
 <p class="mini">ขั้นต่อไปคือขอเอกสารและคำอธิบายของแต่ละรายการ ห้ามสรุปว่ารายการไม่เหมาะสมจากคะแนนอย่างเดียว เพราะรายการค้างจ่ายสิ้นปีและรายการปรับปรุงที่ผู้สอบบัญชีเสนอเข้าหลายเกณฑ์ได้ตามปกติ</p>
 <div class="row noprint"><button class="btn" onclick="copyT('t5')">คัดลอกตาราง</button><button class="btn" id="csv">ดาวน์โหลด CSV</button></div>`;
 $('#main').innerHTML=h;
 const sv=o=>{const s=store.get('m3')||{};Object.assign(s,o,{touched:true});store.set('m3',s);keep(m3)};
 document.querySelectorAll('[data-c]').forEach(e=>e.onchange=()=>{const n=[...on];n[+e.dataset.c]=e.checked;const mx=Math.max(1,n.filter(Boolean).length);sv({on:n,min:Math.min(min,mx)})});
 $('#min').oninput=e=>sv({min:+e.target.value});
 $('#csv').onclick=()=>dl('FA-10_รายการบันทึกบัญชีที่ต้องติดตาม.csv',[['รายการ','จำนวนเงิน','คะแนน','เกณฑ์ที่เข้า']].concat(pick.map(x=>[x.id,x.amt,x.s,x.f.map((v,i)=>v&&on[i]?i+1:null).filter(Boolean).join(' ')])))}
