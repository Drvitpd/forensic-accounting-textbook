/* ---------- tabs ---------- */
const TABS=[['m1','1','ปรับเวลาและเทียบบันทึก'],['m2','2','ตรวจค่าแฮช'],['m3','3','คำขอเปลี่ยนเลขบัญชี'],['quiz','?','แบบทดสอบ'],['self','%','ประเมินตนเอง'],['gloss','ก','อภิธานศัพท์']];
function doneOf(k){const st=store.get(k)||{};
 if(k==='m1')return !!st.seen;
 if(k==='m2')return (st.log||[]).length>0;
 if(k==='m3')return !!st.checked;
 if(k==='quiz')return Object.keys(st).length===D.quiz.length;
 if(k==='self')return D.selfcheck.every(r=>st[r.lo]);return false}
function tabs(cur){$('#tabs').innerHTML=TABS.map(([k,n,t])=>`<button role="tab" aria-selected="${k===cur}" data-k="${k}"><span class="n ${doneOf(k)?'done':''}">${doneOf(k)?'✓':n}</span>${t}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k))}
function show(k){if(!TABS.some(t=>t[0]===k))k='m1';tabs(k);store.set('tab',k);({m1,m2,m3,quiz,self,gloss})[k]();window.scrollTo(0,0)}
function hd(eb,title,lead,chips){return `<div class="eyebrow">${eb}</div><h2>${title}</h2><p class="lead">${lead}</p>${chips?`<div class="chips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}`}
function copyT(id){const t=document.getElementById(id);const txt=[...t.rows].map(r=>[...r.cells].map(c=>c.innerText).join('\t')).join('\n');try{navigator.clipboard.writeText(txt)}catch(e){}}
const keep=f=>{const y=window.scrollY;f();window.scrollTo(0,y)};
/* ---------- module 1: ปรับเวลาและเทียบบันทึก ---------- */
const pad=n=>String(n).padStart(2,'0');
function secOf(t){const m=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(String(t).trim());if(!m)return null;const h=+m[1],mi=+m[2],s=+(m[3]||0);if(h>23||mi>59||s>59)return null;return h*3600+mi*60+s}
function hms(x){const d=Math.floor(x/86400),r=x-d*86400;return {d,t:`${pad(Math.floor(r/3600))}:${pad(Math.floor(r%3600/60))}:${pad(r%60)}`}}
function dur(x){x=Math.abs(Math.round(x));const h=Math.floor(x/3600),m=Math.floor(x%3600/60),s=x%60;return (h?h+' ชั่วโมง ':'')+(m?m+' นาที ':'')+s+' วินาที'}
const DAYL=d=>d===0?D.DAY:(d<0?`${-d} วันก่อน ${D.DAY}`:`${d} วันหลัง ${D.DAY}`);
function thai(r,o){const s=secOf(r.t);if(s===null)return null;return r.day*86400+s+(o.tz?(7-r.tz)*3600:0)-(o.skew?Number(r.skew)||0:0)}
function sessions(R,o){const out=[];const open={};R.map((r,i)=>({r,i,x:thai(r,o)})).filter(e=>e.x!==null).sort((a,b)=>a.x-b.x||(a.r.role==='start'?-1:1)).forEach(({r,i,x})=>{
  if(r.role==='start')open[r.sys]={i,x};else if(r.role==='end'&&open[r.sys]){out.push({sys:r.sys,a:open[r.sys].x,b:x,ia:open[r.sys].i,ib:i});delete open[r.sys]}});return out}
function m1(){const st=store.get('m1')||{};const R=st.rows||JSON.parse(JSON.stringify(D.M1));const o={tz:st.tz!==false,skew:st.skew!==false};
 const ROLE={start:'เริ่มช่วง',end:'สิ้นสุดช่วง',event:'เหตุการณ์'};
 const TZ=[[0,'UTC'],[7,'เวลาไทย (UTC+7)'],[8,'UTC+8'],[9,'UTC+9'],[-5,'UTC−5']];
 const bad=R.map(r=>secOf(r.t)===null);
 const S=sessions(R,o), S0=sessions(R,{tz:o.tz,skew:false}), S1=sessions(R,{tz:o.tz,skew:true});
 const tl=R.map((r,i)=>({r,i,x:thai(r,o)})).filter(e=>e.x!==null).sort((a,b)=>a.x-b.x);
 const ev=R.map((r,i)=>({r,i})).filter(e=>e.r.role==='event'&&!bad[e.i]);
 const inS=(x,SS)=>SS.find(s=>x>=s.a&&x<=s.b);
 const rowsH=R.map((r,i)=>`<tr><td><input type="text" data-f="ev" data-i="${i}" value="${esc(r.ev)}" aria-label="เหตุการณ์"></td>
  <td><input type="text" data-f="sys" data-i="${i}" value="${esc(r.sys)}" aria-label="ระบบ"></td>
  <td><select data-f="role" data-i="${i}">${Object.entries(ROLE).map(([k,v])=>`<option value="${k}" ${r.role===k?'selected':''}>${v}</option>`).join('')}</select></td>
  <td><select data-f="day" data-i="${i}">${[-1,0,1].map(d=>`<option value="${d}" ${r.day===d?'selected':''}>${d===0?'วันเกิดเหตุ':d<0?'วันก่อน':'วันถัดไป'}</option>`).join('')}</select></td>
  <td><input type="text" data-f="t" data-i="${i}" value="${esc(r.t)}" aria-label="เวลาที่ระบบบันทึก" ${bad[i]?'class="warn"':''}></td>
  <td><select data-f="tz" data-i="${i}">${TZ.map(([v,l])=>`<option value="${v}" ${Number(r.tz)===v?'selected':''}>${l}</option>`).join('')}</select></td>
  <td><input type="number" data-f="skew" data-i="${i}" value="${Number(r.skew)||0}" step="1" aria-label="ผลต่างนาฬิกา"></td>
  <td class="noprint"><button class="btn" data-del="${i}" aria-label="ลบแถว">ลบ</button></td></tr>`).join('');
 let h=hd('โมดูล 1 จาก 3','ปรับเวลาให้ตรงกันและเทียบบันทึก','ใส่เวลาตามที่แต่ละระบบบันทึก เขตเวลาของระบบนั้น และผลต่างของนาฬิกาที่วัดได้ แอปแปลงทุกเหตุการณ์เป็นเวลาไทยแล้วเรียงเป็นเส้นเวลาเดียว และบอกว่าเหตุการณ์อยู่ในช่วงการเชื่อมต่อหรือไม่',['ตัวอย่างที่ 13.2','หัวข้อ 13.4.2 และ 13.4.3','LO 13.4'])+`
 <div class="box o">ข้อมูลตั้งต้นเป็นข้อเท็จจริงสมมติของตอนที่ 13 (${esc(D.DAY)}) ผลต่างของนาฬิกาให้ใส่เป็นวินาที ค่าบวกหมายถึงนาฬิกาเร็วกว่าเวลามาตรฐาน แอปจึงหักออก ค่า 38 วินาทีของเครื่องแม่ข่าย ERP วัดเมื่อวันที่ 3 กรกฎาคม 25X2 ไม่ใช่วันเกิดเหตุ</div>
 <div class="tw"><table id="t0" class="wide"><tr><th>เหตุการณ์</th><th>ระบบ</th><th>บทบาท</th><th>วัน</th><th>เวลาที่ระบบบันทึก</th><th>เขตเวลาของบันทึก</th><th>นาฬิกาเร็ว (วินาที)</th><th class="noprint"></th></tr>${rowsH}</table></div>
 ${bad.some(x=>x)?'<p class="warn">มีเวลาที่อ่านไม่ได้ ให้ใส่เป็น ชั่วโมง:นาที:วินาที เช่น 09:46:52</p>':''}
 <div class="row noprint"><button class="btn" id="addr">เพิ่มแถว</button><button class="btn" id="rst1">กลับค่าตัวอย่างที่ 13.2</button></div>
 <div class="card"><label class="ck"><input type="checkbox" id="otz" ${o.tz?'checked':''}> แปลงเขตเวลาเป็นเวลาไทย (UTC+7)</label>
 <label class="ck"><input type="checkbox" id="osk" ${o.skew?'checked':''}> ปรับผลต่างของนาฬิกาที่วัดได้</label>
 <p class="mini">ลองเอาเครื่องหมายช่องแรกออก เพื่อดูผลของการลืมบวก 7 ชั่วโมงตามที่หัวข้อ 13.4.2 เตือนไว้</p></div>
 <h3 class="section">เส้นเวลาหลังปรับ</h3>
 <div class="tw"><table id="t1" class="wide"><tr><th>เวลาไทยหลังปรับ</th><th>วัน</th><th>ระบบ</th><th>เหตุการณ์</th><th>การปรับ</th></tr>
 ${tl.map(e=>{const v=hms(e.x),adj=[];if(o.tz&&Number(e.r.tz)!==7){const d=7-Number(e.r.tz);adj.push((d>0?'บวก ':'หัก ')+Math.abs(d)+' ชั่วโมง')}if(o.skew&&Number(e.r.skew))adj.push((e.r.skew>0?'หัก ':'บวก ')+Math.abs(e.r.skew)+' วินาที');
  return `<tr><td><b>${v.t}</b></td><td>${esc(DAYL(v.d))}</td><td>${esc(e.r.sys)}</td><td>${esc(e.r.ev)}</td><td>${adj.join(' · ')||'ไม่ปรับ'}</td></tr>`}).join('')}</table></div>`;
 const msgs=[];
 S.forEach(s=>msgs.push(`ช่วง ${esc(s.sys)} ${hms(s.a).t} ถึง ${hms(s.b).t} ยาว ${dur(s.b-s.a)}${s.b<s.a?' <span class="warn">(เวลาสิ้นสุดก่อนเวลาเริ่ม ให้ตรวจวันหรือเขตเวลา)</span>':''}`));
 let verdict='';
 ev.forEach(e=>{const x=thai(e.r,o),s=inS(x,S);
  const a0=inS(thai(e.r,{tz:o.tz,skew:false}),S0),a1=inS(thai(e.r,{tz:o.tz,skew:true}),S1);
  let rob='';
  const SS=o.skew?S1:S0;if(o.tz&&SS.length){const raw=thai(e.r,{tz:o.tz,skew:false});const sx=SS.find(q=>raw>=q.a-3600&&raw<=q.b+3600)||SS[0];
   const fast=raw-sx.a, slow=sx.b-raw;
   if(fast>=0&&slow>=0)rob=`<br><span class="mini">ทดสอบความไว: เหตุการณ์นี้ยังอยู่ในช่วงเดิม ถ้าในวันเกิดเหตุนาฬิกาของ ${esc(e.r.sys)} เร็วไม่เกิน ${dur(fast)} หรือช้าไม่เกิน ${dur(slow)} ค่าที่วัดได้ภายหลังอาจต่างจากวันเกิดเหตุ จึงควรรายงานช่วงนี้ไว้ด้วย</span>`}
  verdict+=`<div class="fb ${s?'ok':'no'}"><b>${esc(e.r.ev)} เวลา ${hms(x).t}</b> ${s?`อยู่ในช่วง ${esc(s.sys)} ${hms(s.a).t} ถึง ${hms(s.b).t}`:'ไม่อยู่ในช่วงการเชื่อมต่อใด'}${a0&&a1?' · ผลเหมือนกันทั้งเมื่อใช้เวลาตามระบบและเวลาที่ปรับผลต่างของนาฬิกา ข้อสรุปจึงไม่เปลี่ยนตามข้อสมมติเรื่องนาฬิกา':(a0||a1)?' · <span class="warn">ผลเปลี่ยนตามข้อสมมติเรื่องผลต่างของนาฬิกา ต้องรายงานทั้งสองแบบ</span>':''}${!o.tz?' · <span class="warn">ยังไม่ได้แปลงเขตเวลา ผลนี้อาจผิด</span>':''}${rob}</div>`});
 h+=`<div class="card">${msgs.length?msgs.map(m=>`<p class="mini">${m}</p>`).join(''):'<p class="mini">ยังไม่มีช่วงการเชื่อมต่อ ให้กำหนดแถวที่เป็น เริ่มช่วง และ สิ้นสุดช่วง ของระบบเดียวกัน</p>'}</div>${verdict}
 <div class="box">ผลนี้ตอบได้ว่าเหตุการณ์ในระบบหนึ่งเกิดระหว่างการเชื่อมต่อของอีกระบบหรือไม่ ไม่ได้ตอบว่าบุคคลใดอยู่หน้าเครื่อง (หัวข้อ 13.4.4) รายงานควรแสดงทั้งเวลาตามระบบ เวลาที่ปรับ และข้อสมมติของการปรับ</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t1')">คัดลอกเส้นเวลา</button><button class="btn" onclick="print()">พิมพ์</button></div>`;
 $('#main').innerHTML=h;
 const save=(p)=>{const s=store.get('m1')||{};Object.assign(s,p);s.seen=true;store.set('m1',s);keep(m1)};
 document.querySelectorAll('[data-f]').forEach(el=>el.onchange=()=>{const i=+el.dataset.i,f=el.dataset.f;const rows=JSON.parse(JSON.stringify(R));let v=el.value;
  if(f==='day'||f==='tz')v=Number(v);if(f==='skew'){v=Number(v);if(!isFinite(v))v=0}rows[i][f]=v;save({rows})});
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const rows=R.filter((_,i)=>i!==+b.dataset.del);save({rows})});
 $('#addr').onclick=()=>save({rows:R.concat([{ev:'เหตุการณ์ใหม่',sys:'ERP',day:0,t:'10:00:00',tz:7,skew:0,role:'event'}])});
 $('#rst1').onclick=()=>save({rows:JSON.parse(JSON.stringify(D.M1)),tz:true,skew:true});
 $('#otz').onchange=e=>save({tz:e.target.checked});$('#osk').onchange=e=>save({skew:e.target.checked});
 if(!st.seen){const s=store.get('m1')||{};s.seen=true;store.set('m1',s)}}
/* ---------- module 2: ตรวจค่าแฮช ---------- */
async function shaBuf(buf){const d=await crypto.subtle.digest('SHA-256',buf);return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const kb=n=>n<1024?n+' ไบต์':n<1048576?(n/1024).toLocaleString('th-TH',{maximumFractionDigits:1})+' KB':(n/1048576).toLocaleString('th-TH',{maximumFractionDigits:1})+' MB';
const normH=x=>String(x||'').toLowerCase().replace(/sha-?(256|1|512)|md5/g,' ').replace(/[^0-9a-f]/g,'');
function cmpH(exp,got){if(!String(exp||'').trim())return null;const e=normH(exp);if(!e)return 'nohex';if(e.length===64)return e===got?'ok':'no';if(got.startsWith(e)&&e.length>=8)return 'prefix';if(e.length!==64)return e.length>64?'bad':'len';return 'no'}
function m2(){const st=store.get('m2')||{};const log=st.log||[];const cur=st.cur||null;const c2=st.c2||{};
 let h=hd('โมดูล 2 จาก 3','คำนวณและเทียบค่าแฮช SHA-256','แอปคำนวณค่าแฮชในเบราว์เซอร์ ไฟล์และข้อความไม่ถูกส่งออกจากเครื่องของผู้ใช้',['ตัวอย่างที่ 13.1','หัวข้อ 13.3.2','LO 13.3'])+`
 <h3 class="section">ก. ค่าแฮชเปลี่ยนเมื่อข้อมูลเปลี่ยน</h3>
 <div class="card"><div class="fld"><label for="tx">พิมพ์ข้อความ แล้วลองแก้เพียงหนึ่งอักขระ</label><textarea id="tx">E-08 บันทึก VPN เดือนมีนาคม 25X1</textarea></div>
 <p class="mini" style="word-break:break-all">SHA-256: <code id="txh">…</code></p><p class="mini" id="txd"></p></div>
 <h3 class="section">ข. เทียบไฟล์ที่รับกับค่าแฮชต้นทาง</h3>
 <div class="card"><div class="fld"><label for="fi">1. เลือกไฟล์ที่ทีมได้รับ</label><input type="file" id="fi"></div>
 <div id="hs">${cur?`<p class="mini">ไฟล์: <b>${esc(cur.name)}</b> · ${kb(cur.size)}</p><p class="mini" style="word-break:break-all">SHA-256: <code>${cur.hash}</code></p>`:'<p class="mini">ยังไม่ได้เลือกไฟล์</p>'}</div>
 <div class="fld"><label for="ex">2. วางค่าแฮชที่คำนวณที่ต้นทาง (64 อักขระ)</label><input type="text" id="ex" value="${esc(st.ex||'')}" placeholder="เช่น ค่าที่ผู้ดูแลระบบคำนวณบนเครื่องแม่ข่ายก่อนคัดลอก"></div>
 <div class="row noprint"><button class="btn" id="cmp" ${cur?'':'disabled'}>3. เทียบและบันทึกผล</button></div><div id="msg"></div></div>
 <h3 class="section">ค. เทียบสองไฟล์โดยตรง</h3>
 <div class="card"><div class="grid2"><div class="fld"><label for="fa">ไฟล์ที่หนึ่ง เช่น สำเนาหลัก</label><input type="file" id="fa"></div><div class="fld"><label for="fb">ไฟล์ที่สอง เช่น สำเนาสำหรับทำงานก่อนแก้</label><input type="file" id="fb"></div></div>
 <div id="c2">${c2.a&&c2.b?`<div class="fb ${c2.a.hash===c2.b.hash?'ok':'no'}"><b>${c2.a.hash===c2.b.hash?'ค่าแฮชตรงกัน':'ค่าแฮชไม่ตรงกัน'}</b> ${esc(c2.a.name)} กับ ${esc(c2.b.name)}<br><span class="mini" style="word-break:break-all">${c2.a.hash}<br>${c2.b.hash}</span></div>`:'<p class="mini">เลือกไฟล์ให้ครบทั้งสองช่อง</p>'}</div></div>
 <h3 class="section">บันทึกผลการตรวจ</h3>
 ${log.length?`<div class="tw"><table id="t2" class="wide"><tr><th>วันเวลาที่ตรวจ</th><th>ไฟล์</th><th>ค่าแฮชที่คำนวณได้</th><th>ค่าต้นทาง</th><th>ผล</th></tr>${log.map(r=>`<tr><td>${new Date(r.at).toLocaleString('th-TH')}</td><td>${esc(r.name)}<br><span class="mini">${kb(r.size)}</span></td><td style="word-break:break-all;font-family:monospace;font-size:12px">${r.hash}</td><td style="word-break:break-all;font-family:monospace;font-size:12px">${esc(r.ex)}</td><td>${r.res==='ok'?'ตรงกัน':r.res==='prefix'?'ตรงเฉพาะส่วนต้น':'ไม่ตรงกัน'}</td></tr>`).join('')}</table></div>
 <div class="row noprint"><button class="btn" onclick="copyT('t2')">คัดลอกตาราง</button><button class="btn" onclick="print()">พิมพ์</button><button class="btn" id="clr">ล้างบันทึก</button></div>`:'<p class="mini">ยังไม่มีรายการ</p>'}
 <div class="box">ค่าแฮชที่ตรงกันพิสูจน์ว่าไฟล์ไม่เปลี่ยนนับแต่คำนวณที่ต้นทาง แต่ไม่ได้พิสูจน์ว่าไฟล์มีข้อมูลครบตั้งแต่ต้น ทีมจึงต้องทดสอบความครบถ้วนแยกต่างหาก (หัวข้อ 13.3.3)</div>`;
 $('#main').innerHTML=h;
 const enc=new TextEncoder();let prev=null;
 const th=async()=>{try{const v=await shaBuf(enc.encode($('#tx').value));$('#txh').textContent=v;
  if(prev&&prev!==v){let n=0;for(let i=0;i<64;i++)if(prev[i]!==v[i])n++;$('#txd').textContent=`อักขระของค่าแฮชเปลี่ยนไป ${n} จาก 64 ตำแหน่งเมื่อเทียบกับค่าก่อนแก้`}prev=v}catch(e){$('#txh').textContent='คำนวณไม่ได้ในเบราว์เซอร์นี้ ลองเปิดผ่าน https'}};
 $('#tx').oninput=th;th();
 const fileHash=async f=>({name:f.name,size:f.size,hash:await shaBuf(await f.arrayBuffer())});
 $('#fi').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#hs').innerHTML='<p class="mini">กำลังคำนวณค่าแฮช…</p>';
  try{const r=await fileHash(f);const s=store.get('m2')||{};s.cur=r;s.ex=$('#ex').value;store.set('m2',s);keep(m2)}catch(err){$('#hs').innerHTML='<p class="warn">คำนวณค่าแฮชไม่ได้ในเบราว์เซอร์นี้ ลองเปิดผ่าน https หรือใช้เบราว์เซอร์รุ่นใหม่</p>'}};
 const cb=$('#cmp');if(cb)cb.onclick=()=>{const ex=$('#ex').value;const res=cmpH(ex,cur.hash);
  if(res===null){$('#msg').innerHTML='<p class="warn">ยังไม่ได้วางค่าแฮชต้นทาง</p>';return}
  if(res==='nohex'){$('#msg').innerHTML='<p class="warn">ค่าที่วางไม่ใช่ค่าแฮชฐานสิบหก ให้คัดลอกค่าแฮชจากบันทึกการส่งออกใหม่</p>';return}
  if(res==='len'){$('#msg').innerHTML=`<p class="warn">ค่าที่วางมี ${normH(ex).length} อักขระ ค่า SHA-256 มี 64 อักขระ ให้ตรวจว่าต้นทางใช้อัลกอริทึมเดียวกันหรือคัดลอกครบ ก่อนสรุปว่าไฟล์ต่างกัน</p>`;return}
  if(res==='bad'){$('#msg').innerHTML='<p class="warn">ค่าที่วางยาวเกิน 64 อักขระ ค่าแฮช SHA-256 มี 64 อักขระฐานสิบหก</p>';return}
  const s=store.get('m2')||{};s.log=(s.log||[]).concat([{at:Date.now(),name:cur.name,size:cur.size,hash:cur.hash,ex:normH(ex),res}]);s.ex=ex;store.set('m2',s);keep(m2);
  $('#msg').innerHTML=res==='ok'?'<div class="fb ok"><b>ค่าแฮชตรงกันครบ 64 อักขระ</b> ไฟล์ที่รับเหมือนไฟล์ต้นทาง บันทึกผลในแบบบันทึกห่วงโซ่การครอบครอง</div>'
   :res==='prefix'?`<div class="fb no"><b>ตรงเฉพาะ ${normH(ex).length} อักขระแรก</b> การแสดงค่าแฮชบางส่วน เช่น 16 อักขระแรกในตัวอย่างที่ 13.1 ใช้เพื่ออ่านง่ายเท่านั้น การยืนยันต้องเทียบครบ 64 อักขระ</div>`
   :'<div class="fb no"><b>ค่าแฮชไม่ตรงกัน</b> ไฟล์ที่รับต่างจากไฟล์ต้นทาง ให้หยุดใช้ไฟล์นี้ บันทึกเหตุการณ์ และขอส่งออกใหม่ต่อหน้าพยาน (ปรนัยข้อ 9)</div>'};
 const two=async(k,f)=>{const s=store.get('m2')||{};s.c2=s.c2||{};s.c2[k]=await fileHash(f);store.set('m2',s);keep(m2)};
 $('#fa').onchange=e=>{if(e.target.files[0])two('a',e.target.files[0])};$('#fb').onchange=e=>{if(e.target.files[0])two('b',e.target.files[0])};
 const clr=$('#clr');if(clr)clr.onclick=()=>{if(clr.dataset.c){const s=store.get('m2')||{};s.log=[];store.set('m2',s);keep(m2)}else{clr.dataset.c=1;clr.textContent='กดอีกครั้งเพื่อยืนยันการล้าง'}}}
/* ---------- module 3: ตรวจคำขอเปลี่ยนเลขบัญชีผู้ขาย ---------- */
function lev(a,b){const m=a.length,n=b.length;const d=Array.from({length:m+1},(_,i)=>[i].concat(Array(n).fill(0)));for(let j=1;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
const dom=x=>String(x||'').trim().toLowerCase().replace(/^.*@/,'').replace(/^https?:\/\//,'').replace(/[\/>].*$/,'').replace(/[<>\s]/g,'').replace(/:\d+$/,'').replace(/^www\./,'');
const glyph=x=>x.replace(/rn/g,'m').replace(/vv/g,'w').replace(/0/g,'o').replace(/[1i]/g,'l');
function domCheck(a,b){a=dom(a);b=dom(b);if(!a||!b)return null;if(a===b)return {k:'same',t:'โดเมนเดียวกับที่มีในแฟ้ม'};
 if(b.endsWith('.'+a))return {k:'sub',t:'โดเมนย่อยของโดเมนในแฟ้ม ยังต้องยืนยันผ่านช่องทางอื่น'};
 const d=lev(a,b);if(glyph(a)===glyph(b)||(d<=2&&d/Math.max(a.length,b.length)<=0.2))return {k:'look',t:`โดเมนสะกดคล้ายโดเมนในแฟ้ม (ต่างกัน ${d} อักขระ${glyph(a)===glyph(b)?' และใช้อักขระที่หน้าตาคล้ายกัน':''})`};
 return {k:'diff',t:'โดเมนต่างจากที่มีในแฟ้ม'}}
const SIG=[['bank','บัญชีใหม่อยู่ต่างธนาคารจากบัญชีเดิม'],['abroad','บัญชีใหม่อยู่ต่างประเทศ'],['name','ชื่อบัญชีใหม่ไม่ตรงกับชื่อผู้ขายในข้อมูลหลัก'],['rush','เร่งให้แก้ก่อนรอบจ่าย หรือขอให้เก็บเป็นความลับ'],['newtel','คำขอให้หมายเลขโทรศัพท์หรือผู้ติดต่อใหม่สำหรับยืนยัน'],['big','มียอดค้างจ่ายจำนวนมากที่จะจ่ายเข้าบัญชีใหม่']];
const CH=[['email','อีเมล'],['doc','จดหมายหรือเอกสารที่ส่งมา'],['inbound','โทรศัพท์ที่ผู้ขายโทรเข้ามา'],['chat','ข้อความแชต'],['portal','พอร์ทัลผู้ขายที่กิจการกำหนดไว้']];
const CB=[['none','ยังไม่ได้ยืนยัน'],['given','โทรไปยังหมายเลขที่ให้มาในคำขอ'],['file','โทรตามหมายเลขในแฟ้มแล้ว ผู้ขายยืนยันว่าขอเปลี่ยน'],['deny','โทรตามหมายเลขในแฟ้มแล้ว ผู้ขายไม่ได้ขอเปลี่ยน หรือติดต่อไม่ได้']];
const EX={ch:'email',fileDom:'vendor-example.com',reqDom:'billing@vendor-examp1e.com',sig:{bank:true,rush:true,newtel:true,big:true},cb:'none',seg:false,orig:false,first:false};
function m3(){const st=store.get('m3')||{};const F=Object.assign({ch:'email',fileDom:'',reqDom:'',sig:{},cb:'none',seg:false,orig:false,first:false},st.f||{});
 const dc=domCheck(F.fileDom,F.reqDom);
 const sigs=SIG.filter(([k])=>F.sig[k]).map(x=>x[1]);
 if(dc&&(dc.k==='look'||dc.k==='diff'))sigs.unshift(dc.t);
 const nsig=sigs.length;
 if(['email','doc','chat','inbound'].includes(F.ch))sigs.push('คำขอมาทางช่องทางที่ผู้ส่งเลือกเอง ไม่ใช่ช่องทางที่กิจการกำหนด (ข้อสังเกต ไม่นับรวมในจำนวนสัญญาณ)');
 const miss=[];
 if(F.cb!=='file'&&F.cb!=='deny')miss.push(F.cb==='given'?'การโทรไปยังหมายเลขที่ให้มาในคำขอไม่ใช่การยืนยันผ่านช่องทางอื่น เพราะผู้ส่งคำขอควบคุมหมายเลขนั้นได้':'ยังไม่ได้ยืนยันผ่านช่องทางอื่นไปยังหมายเลขที่มีในแฟ้ม');
 if(F.ch==='inbound'&&F.cb!=='file'&&F.cb!=='deny')miss.push('สายที่ผู้ขายโทรเข้ามาไม่ใช่การโทรกลับ ต้องวางสายแล้วโทรไปยังหมายเลขที่มีในแฟ้ม');
 if(!F.seg)miss.push('ผู้แก้ข้อมูลหลักผู้ขายกับผู้อนุมัติยังไม่ใช่คนละคน');
 if(!F.orig)miss.push('ยังไม่ได้เก็บคำขอต้นฉบับ เช่น อีเมลในรูปแบบดั้งเดิมพร้อมส่วนหัว');
 if(!F.first)miss.push('ยังไม่ได้กำหนดให้ตรวจการจ่ายครั้งแรกเข้าบัญชีใหม่');
 const deny=F.cb==='deny';const ok=F.cb==='file'&&miss.length===0;
 const ck=(id,l,v)=>`<label class="ck"><input type="checkbox" id="${id}" ${v?'checked':''}> ${l}</label>`;
 let h=hd('โมดูล 3 จาก 3','ตรวจคำขอเปลี่ยนเลขบัญชีผู้ขาย','กรอกข้อมูลของคำขอหนึ่งรายการ แอปแสดงสัญญาณตามตารางที่ 13.9 และสัญญาณเพิ่มเติมที่ผู้เขียนเสนอ พร้อมการควบคุมที่ยังขาด ก่อนแก้ข้อมูลหลักผู้ขาย',['ตารางที่ 13.9','หัวข้อ 13.5.2','LO 13.5'])+`
 <div class="box o">แอปตรวจตามการควบคุม ไม่ได้ตัดสินว่าคำขอเป็นการหลอกหรือไม่ และไม่ได้บอกว่าบุคคลใดกระทำผิด ข้อมูลตัวอย่างเป็นกิจการสมมติ ไม่ใช่ข้อเท็จจริงของกรณีศึกษาที่ 13.3</div>
 <div class="card"><div class="grid2">
  <div class="fld"><label for="ch">ช่องทางที่ได้รับคำขอ</label><select id="ch">${CH.map(([k,v])=>`<option value="${k}" ${F.ch===k?'selected':''}>${v}</option>`).join('')}</select></div>
  <div class="fld"><label for="cb">การยืนยันกับผู้ขาย</label><select id="cb">${CB.map(([k,v])=>`<option value="${k}" ${F.cb===k?'selected':''}>${v}</option>`).join('')}</select></div>
  <div class="fld"><label for="fd">โดเมนอีเมลของผู้ขายที่มีในแฟ้ม</label><input type="text" id="fd" value="${esc(F.fileDom)}" placeholder="เช่น vendor.co.th"></div>
  <div class="fld"><label for="rd">อีเมลหรือโดเมนที่ส่งคำขอ</label><input type="text" id="rd" value="${esc(F.reqDom)}" placeholder="เช่น billing@vendor.co.th"></div></div>
  ${dc?`<p class="mini">${dc.k==='same'?'โดเมนตรงกับที่มีในแฟ้ม แต่กล่องอีเมลของผู้ขายตัวจริงอาจถูกเข้าใช้ได้ จึงยังต้องยืนยันผ่านช่องทางอื่น':esc(dc.t)}${dc.k==='diff'?' ถ้าเป็นโดเมนใหม่ของผู้ขายจริง ให้ยืนยันผ่านช่องทางอื่นก่อนบันทึกในแฟ้ม':''}</p>`:''}
  <h3 class="section">สัญญาณของคำขอ</h3>${SIG.map(([k,l])=>ck('s_'+k,l,F.sig[k])).join('')}
  <h3 class="section">การควบคุม</h3>${ck('seg','ผู้แก้ข้อมูลหลักผู้ขายกับผู้อนุมัติเป็นคนละคน',F.seg)}${ck('orig','เก็บคำขอต้นฉบับในรูปแบบดั้งเดิมแล้ว',F.orig)}${ck('first','กำหนดให้ตรวจการจ่ายครั้งแรกเข้าบัญชีใหม่',F.first)}
  <div class="row noprint"><button class="btn" id="ex3">ใส่ข้อมูลตัวอย่าง</button><button class="btn" id="rs3">ล้างข้อมูล</button></div></div>
 <h3 class="section">ผลตรวจ</h3>
 <div class="tw"><table id="t3" class="wide"><tr><th>หัวข้อ</th><th>ผล</th></tr>
 <tr><td>สัญญาณที่พบ (${nsig})</td><td>${sigs.length?sigs.map(esc).join('<br>'):'ไม่พบสัญญาณจากข้อมูลที่กรอก'}</td></tr>
 <tr><td>การควบคุมที่ยังขาด (${miss.length})</td><td>${miss.length?miss.map(esc).join('<br>'):'ครบตามตารางที่ 13.9'}</td></tr></table></div>
 <div class="fb ${ok?'ok':'no'}">${deny?'<b>ห้ามแก้ข้อมูลหลักผู้ขาย</b> ผู้ขายตามหมายเลขในแฟ้มไม่ได้ขอเปลี่ยน หรือยังยืนยันไม่ได้ ให้รักษาคำขอต้นฉบับและบันทึกของระบบไว้ แจ้งผู้บังคับบัญชาและผู้ตรวจสอบ และถ้าจ่ายเงินไปแล้ว ให้แจ้งธนาคารและแจ้งความทันที (หัวข้อ 13.5.3)'
  :ok?'<b>แก้ข้อมูลหลักผู้ขายได้ตามขั้นตอน</b> ผู้ติดต่อที่มีในแฟ้มยืนยันเลขบัญชีใหม่ ผู้อนุมัติเป็นคนละคนกับผู้แก้ เก็บคำขอต้นฉบับแล้ว และจะตรวจการจ่ายครั้งแรกเข้าบัญชีใหม่'
  :F.cb==='file'?'<b>ยังไม่ควรแก้ข้อมูลหลักผู้ขาย</b> จนกว่าจะทำการควบคุมที่ยังขาดในตารางให้ครบ'
  :'<b>ยังไม่ควรแก้ข้อมูลหลักผู้ขาย</b> จนกว่าจะยืนยันผ่านช่องทางอื่นไปยังหมายเลขที่มีในแฟ้ม และให้ผู้อนุมัติที่ไม่ใช่ผู้แก้ทบทวน'}${nsig>=3&&!deny?(F.cb==='file'?'<br>คำขอนี้มีสัญญาณหลายข้อพร้อมกัน ผู้อนุมัติควรพิจารณาสัญญาณเหล่านี้ประกอบ และตรวจว่าผู้ที่ยืนยันทางโทรศัพท์เป็นผู้ติดต่อที่มีในแฟ้มจริง':'<br>สัญญาณหลายข้อพร้อมกันเข้ากับรูปแบบของ BEC แอบอ้างผู้ขาย ถ้าจ่ายเงินไปแล้ว ให้แจ้งธนาคารและแจ้งความทันที และรักษาพยานหลักฐานก่อนแก้ระบบ (หัวข้อ 13.5.3)'):''}</div>
 <div class="row noprint"><button class="btn" onclick="copyT('t3')">คัดลอกผลตรวจ</button><button class="btn" onclick="print()">พิมพ์</button></div>`;
 $('#main').innerHTML=h;
 const save=p=>{const s=store.get('m3')||{};s.f=Object.assign({},F,p);s.checked=true;store.set('m3',s);keep(m3)};
 $('#ch').onchange=e=>save({ch:e.target.value});$('#cb').onchange=e=>save({cb:e.target.value});
 $('#fd').onchange=e=>save({fileDom:e.target.value});$('#rd').onchange=e=>save({reqDom:e.target.value});
 SIG.forEach(([k])=>document.getElementById('s_'+k).onchange=e=>save({sig:Object.assign({},F.sig,{[k]:e.target.checked})}));
 ['seg','orig','first'].forEach(k=>document.getElementById(k).onchange=e=>save({[k]:e.target.checked}));
 $('#ex3').onclick=()=>save(JSON.parse(JSON.stringify(EX)));
 $('#rs3').onclick=()=>{const s=store.get('m3')||{};s.f={};store.set('m3',s);keep(m3)}}
