#!/usr/bin/env python3
"""สร้างหน้าแอปประจำบทที่ 15 (ฉบับผู้เรียน) จาก data/ch15.json
โครงหน้า หน้ากั้นรหัส แบบทดสอบ ประเมินตนเอง และอภิธานศัพท์ ใช้ชุดเดียวกับแอป 04 (ดึงจาก build_ch04.py)"""
import json, hashlib, pathlib, base64, re
from theme import skin, CSS as THEME_CSS
ROOT = pathlib.Path(__file__).parent
N, NN = '15', '15'
TITLE = 'แอป 15 ความเสียหาย ดอกเบี้ย และมูลค่ากิจการ'
app4 = (ROOT / 'build_ch04.py').read_text(encoding='utf-8')
src1 = (ROOT / 'build_app.py').read_text(encoding='utf-8')
GATE = src1[src1.index('<div id="gate">'):src1.index('<div class="brand">')].replace('แอป 01 จำแนกงานนิติวิทยา', TITLE)
GATE_JS = src1[src1.index('/* ---------- gate ---------- */'):src1.index('/* ---------- tabs ---------- */')]
COMMON = app4[app4.index('/* ---------- quiz ---------- */'):app4.index("show(store.get('tab')||'m1');")]
COMMON = COMMON.replace("'LO 4.1 ถึง 4.5'", "'LO 15.1 ถึง 15.6'").replace("hd('บทที่ 4'", "hd('บทที่ 15'").replace('${q.part} · ','')
assert "'LO 15.1 ถึง 15.6'" in COMMON and "hd('บทที่ 15'" in COMMON and 'q.part' not in COMMON
d = json.load(open(ROOT / f'data/ch{NN}.json')); m = {}
GATE_HASH = hashlib.sha256(b'LOCKED-BY-CHAPTER').hexdigest()  # หน้ากั้นเดิมถูกตัดออกโดย site/lock_apps.py
DATA = json.dumps({**d, **m}, ensure_ascii=False)
LOGO = 'data:image/png;base64,' + base64.b64encode(open(ROOT / 'img/logo_q.png', 'rb').read()).decode()
EXTRA_CSS = '<style>.ok{color:#2e6b3a;font-weight:600}.opt.sel{border-color:var(--navy);background:var(--b1)}.warn{color:#8a2f25;font-weight:600}input[type=range]{width:100%;max-width:520px;display:block}.keys{display:flex;gap:8px;flex-wrap:wrap}.keys label{border:1px solid var(--line);border-radius:8px;padding:6px 10px;background:#fff}.grid2 select,.fld select{font:inherit;padding:6px;border:1px solid var(--line);border-radius:6px;background:#fff}.btn[disabled]{opacity:.5;cursor:not-allowed}code{font-size:12px}#t1 td,#t3 td{font-size:14px}.wide{min-width:640px}#t0 input,#t0 select{font:inherit;font-size:14px;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:#fff}#t0 [data-f=ev]{min-width:210px}#t0 [data-f=sys]{width:76px}#t0 [data-f=t]{width:108px;font-variant-numeric:tabular-nums}#t0 [data-f=skew]{width:80px}#t0 select{min-width:120px}.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:4px 16px}</style>'

COMMON = COMMON.replace('<span style="color:var(--mut)">(${esc(g.en)})</span>','${g.en?`<span style="color:var(--mut)">(${esc(g.en)})</span>`:\'\'}')
assert 'g.en?' in COMMON
COMMON = COMMON.replace('หลักฐาน: ${esc(r.evidence)}','${esc(r.evidence)}').replace('เรียงตามอักษรไทย','เรียงตามลำดับในบท')
assert 'หลักฐาน: ${esc(r.evidence)}' not in COMMON and 'เรียงตามลำดับในบท' in COMMON
MODS = open(ROOT / 'mods15.js',encoding='utf-8').read()

page = r'''<!DOCTYPE html>
<html lang="th"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#1F3864">
<title>__TITLE__ · การบัญชีนิติวิทยา</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
__CSS____EXTRA__</head><body>
__GATE__<div class="brand"><img src="__LOGO__" alt="Dr.VIT &amp; PD"><span>แอปประจำเล่ม<br>การบัญชีนิติวิทยา</span></div>
<header><div class="k">ตำรา การบัญชีนิติวิทยา · บทที่ 15 · QR 15.2</div>
<h1>__TITLE__</h1>
<p>ใช้ราว 30 นาที · ฝึก LO 15.3 15.4 และ 15.5 · อ่านหัวข้อ 15.3 ถึง 15.6 ก่อน</p>
<nav role="tablist" id="tabs"></nav></header>
<main id="main"></main>
<footer>เนื้อหาเป็นการถอดความของคณะผู้เขียน ไม่ใช่ถ้อยคำของมาตรฐานหรือตัวบทกฎหมาย แอปไม่สรุปว่าบุคคลใดกระทำผิดและไม่ให้คำปรึกษาทางกฎหมาย · กิจการ บุคคล และตัวเลขในแอปเป็นสมมติ · ฉบับต้นแบบ v0.1 ธันวาคม 2569<br>ดร.วิทยา อรุณศิริเพ็ชร อาจารย์พงษ์ธร ดวงปัญญา อาจารย์วิไล วัชรชัยสิริกุล และ รศ.ดร.อรุษ คงรุ่งโชค · Dr.VIT &amp; PD</footer>
<script>
const D=__DATA__, GATE_HASH='__HASH__';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem('fa__NN__.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('fa__NN__.'+k,JSON.stringify(v))}catch(e){}if(k!=='tab'){const a=document.querySelector('#tabs [aria-selected=true]');if(a)tabs(a.dataset.k)}}};
__GATEJS____MODS____COMMON__show(store.get('tab')||'m1');
</script></body></html>'''
out = skin(page.replace('__CSS__', THEME_CSS).replace('__EXTRA__', EXTRA_CSS).replace('__GATE__', GATE).replace('__GATEJS__', GATE_JS)
       .replace('__MODS__', MODS).replace('__COMMON__', COMMON).replace('__TITLE__', TITLE).replace('__NN__', NN)
       .replace('__DATA__', DATA).replace('__HASH__', GATE_HASH).replace('__LOGO__', LOGO))
(ROOT.parent / f'docs/ch{NN}.html').write_text(out, encoding='utf-8')
import qrcode
qrcode.make(f'https://drvitpd.github.io/forensic-accounting-textbook/ch{NN}.html', border=1, box_size=12).save(ROOT.parent / f'docs/qr/ch{NN}.png')
print('ok', len(out))
