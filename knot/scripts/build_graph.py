#!/usr/bin/env python3
"""다모아(knot) 위키 링크 그래프 생성기.

wiki/*.md 를 읽어 [[링크]] 관계·생성일·핵심 요약을 뽑고,
자기완결형 옵시디언급 인터랙티브 HTML(graph-knot.html)을 만든다.
정본은 .md 이고 이 HTML 은 사본이다 — 언제든 다시 만들면 된다.

사용:
    python3 scripts/build_graph.py            # 생성 + 통계
    python3 scripts/build_graph.py --check    # 통계만(파일 안 씀)
"""
from __future__ import annotations

import json
import os
import re
import sys
from datetime import datetime, timezone, timedelta

KNOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIKI = os.path.join(KNOT, "wiki")
OUT = os.path.join(KNOT, "graph-knot.html")

LINK_RE = re.compile(r"\[\[([^\]\|#]+)(?:#[^\]\|]*)?(?:\|([^\]]*))?\]\]")
DATE_RE = re.compile(r"\b(\d{4}-\d{2}-\d{2})\b")


def clean_summary(body: str, limit: int = 180) -> str:
    """마크다운 본문에서 첫 의미 문단을 뽑아 깔끔한 평문 요약으로 만든다."""
    lines = []
    in_code = False
    for raw in body.splitlines():
        s = raw.strip()
        if s.startswith("```"):
            in_code = not in_code
            continue
        if in_code or not s:
            if lines and not s:
                break
            continue
        if s.startswith(("#", "|", "---", "<!--", "> [!")):
            continue
        if s.startswith(">"):
            s = s.lstrip("> ").strip()
        if s.startswith(("- ", "* ")):
            # 첫 항목이 링크 목록 뿐이면 건너뜀
            if re.fullmatch(r"[-*]\s*\[\[[^\]]+\]\]\s*", s):
                continue
            s = s[2:].strip()
        # 인라인 마크다운 제거
        s = LINK_RE.sub(lambda m: m.group(2) or m.group(1), s)
        s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
        s = re.sub(r"[*_`~]+", "", s)
        s = re.sub(r"\s+", " ", s).strip()
        if len(s) >= 8:
            lines.append(s)
            if sum(len(x) for x in lines) >= limit:
                break
    out = " ".join(lines)
    if len(out) > limit:
        out = out[:limit].rstrip() + "…"
    return out


def parse(path: str) -> dict:
    txt = open(path, encoding="utf-8", errors="replace").read()
    slug = os.path.splitext(os.path.basename(path))[0]
    mtime_date = datetime.fromtimestamp(os.path.getmtime(path)).strftime("%Y-%m-%d")

    typ = "note"
    created = ""
    updated = ""
    m = re.match(r"^---\n(.*?)\n---\n", txt, re.S)
    body = txt
    if m:
        for line in m.group(1).splitlines():
            if line.startswith("type:"):
                typ = line.split(":", 1)[1].strip() or "note"
            elif line.startswith("created:"):
                dm = DATE_RE.search(line)
                if dm:
                    created = dm.group(1)
            elif line.startswith("updated:"):
                dm = DATE_RE.search(line)
                if dm:
                    updated = dm.group(1)
        body = txt[m.end():]

    if not created:
        dm = DATE_RE.search(slug)
        created = dm.group(1) if dm else mtime_date
    if not updated:
        updated = created

    title = slug
    for line in body.splitlines():
        if line.startswith("# "):
            title = line[2:].strip()
            break

    summary = clean_summary(body)

    # schema: 아직 없는 페이지를 의도적으로 가리킬 때만 그 줄에 <!-- stub --> 를 붙인다.
    # 그런 링크는 '끊긴 링크'가 아니라 '예정 페이지'다 — 따로 센다.
    links, stubs = [], []
    for line in body.splitlines():
        # 인라인 코드(`...`) 안의 예시는 링크가 아니다.
        line = re.sub(r"`[^`]*`", "", line)
        if "[[" not in line:
            continue
        is_stub = "<!-- stub -->" in line
        for tgt, _label in LINK_RE.findall(line):
            tgt = tgt.strip()
            if not tgt or tgt == slug:
                continue
            bucket = stubs if is_stub else links
            if tgt not in links and tgt not in stubs:
                bucket.append(tgt)
    return {
        "slug": slug,
        "title": title,
        "type": typ,
        "created": created,
        "updated": updated,
        "summary": summary,
        "links": links,
        "stubs": stubs,
    }


def main() -> int:
    check_only = "--check" in sys.argv
    if not os.path.isdir(WIKI):
        print("wiki 폴더가 없습니다:", WIKI)
        return 1

    pages = [parse(os.path.join(WIKI, f)) for f in sorted(os.listdir(WIKI)) if f.endswith(".md")]
    known = {p["slug"] for p in pages}
    title_of = {p["slug"]: p["title"] for p in pages}

    # 링크는 방향이 아니라 관계다 — A→B 와 B→A 를 두 줄로 세면 연결 수가 부풀고 선이 겹친다.
    edges, seen, dangling, stubs = [], set(), {}, {}
    for p in pages:
        for tgt in p["links"]:
            if tgt in known:
                key = tuple(sorted((p["slug"], tgt)))
                if key in seen:
                    continue
                seen.add(key)
                edges.append({"source": p["slug"], "target": tgt})
            else:
                dangling.setdefault(tgt, []).append(p["slug"])
        for tgt in p.get("stubs", []):
            if tgt not in known:
                stubs.setdefault(tgt, []).append(p["slug"])

    deg = {p["slug"]: 0 for p in pages}
    for e in edges:
        deg[e["source"]] = deg.get(e["source"], 0) + 1
        deg[e["target"]] = deg.get(e["target"], 0) + 1

    nodes = [{
        "id": p["slug"],
        "label": title_of[p["slug"]],
        "type": p["type"],
        "deg": deg.get(p["slug"], 0),
        "created": p["created"],
        "updated": p["updated"],
        "summary": p["summary"],
    } for p in pages]

    types: dict[str, int] = {}
    for p in pages:
        types[p["type"]] = types.get(p["type"], 0) + 1

    print(f"페이지 {len(pages)} · 연결 {len(edges)} · 끊긴 링크 {len(dangling)} · 예정(stub) {len(stubs)}")
    print("타입:", ", ".join(f"{k} {v}" for k, v in sorted(types.items(), key=lambda x: -x[1])))
    if dangling:
        for tgt, srcs in list(dangling.items())[:10]:
            print(f"  끊김: [[{tgt}]] ← {', '.join(srcs[:3])}")
    if stubs and "--check" in sys.argv:
        for tgt, srcs in list(stubs.items())[:20]:
            print(f"  예정: [[{tgt}]] ← {', '.join(srcs[:3])}")

    if check_only:
        return 0

    kst = timezone(timedelta(hours=9))
    payload = {
        "generated": datetime.now(kst).strftime("%Y-%m-%d %H:%M"),
        "nodes": nodes,
        "links": edges,
        "stubs": len(stubs),
    }
    html = TEMPLATE.replace("/*__DATA__*/", json.dumps(payload, ensure_ascii=False))
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)
    print("생성:", OUT, f"({os.path.getsize(OUT):,}B)")
    return 0


TEMPLATE = r"""<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>다모아 — 지식 그래프</title>
<style>
  :root{
    --bg:#070908; --bg2:#0e1311; --panel:#101412; --line:#212924; --line2:#2f3a33;
    --text:#f0f4f1; --muted:#aeb7b1; --faint:#6e7872; --gold:#d9ab5b; --gold-hi:#f4d38d;
    --c-source:#5fa8f0; --c-entity:#d9ab5b; --c-concept:#66d6a9;
    --c-note:#b592f5; --c-domain:#ef7d60; --c-plan:#4fd1d9; --c-playbook:#f28bb2; --c-reference:#9fb3c8;
  }
  *{box-sizing:border-box}
  html,body{margin:0;height:100%;background:radial-gradient(circle at 38% 46%, #101714 0%, #070908 68%);
    color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif;
    -webkit-font-smoothing:antialiased;overflow:hidden}
  #wrap{display:grid;grid-template-columns:minmax(0,1fr) 340px;height:100%}
  @media (max-width:720px){#wrap{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) 260px}}
  #stage{position:relative;overflow:hidden}
  canvas{display:block;width:100%;height:100%;cursor:grab;touch-action:none}
  canvas.dragging{cursor:grabbing}

  .hud{position:absolute;left:18px;top:16px;pointer-events:none;z-index:3}
  .hud h1{margin:0;font-size:13px;letter-spacing:.16em;color:var(--gold-hi);font-weight:700;
    text-shadow:0 0 18px rgba(217,171,91,.35)}
  .hud p{margin:5px 0 0;font-size:11.5px;color:var(--muted)}
  .hud .date-badge{display:inline-block;margin-top:8px;padding:3px 9px;border-radius:999px;
    background:rgba(217,171,91,.12);border:1px solid rgba(217,171,91,.38);
    color:var(--gold-hi);font-size:11px;font-variant-numeric:tabular-nums;opacity:0;transition:opacity .2s}
  .hud .date-badge.on{opacity:1}

  .ctrl-bar{position:absolute;left:18px;bottom:16px;right:18px;display:flex;align-items:center;
    gap:10px;flex-wrap:wrap;z-index:4;pointer-events:none}
  .ctrl-group{display:flex;align-items:center;gap:6px;background:rgba(16,20,18,.84);
    backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
    border:1px solid var(--line2);border-radius:999px;padding:5px 10px;pointer-events:auto}
  .cbtn{background:transparent;border:1px solid transparent;color:var(--text);font-size:11.5px;
    padding:4px 10px;border-radius:999px;cursor:pointer;white-space:nowrap;transition:all .15s}
  .cbtn:hover{background:rgba(255,255,255,.07);border-color:var(--line2)}
  .cbtn.play{background:rgba(217,171,91,.16);border-color:rgba(217,171,91,.45);color:var(--gold-hi);font-weight:600}
  .cbtn.play:hover{background:rgba(217,171,91,.28)}
  .cbtn.on{background:rgba(102,214,169,.16);border-color:rgba(102,214,169,.45);color:#8ff0c7}
  .tl-wrap{display:flex;align-items:center;gap:8px;min-width:140px}
  .tl-wrap input[type=range],.sl-wrap input[type=range]{accent-color:var(--gold);height:3px;cursor:pointer}
  .sl-wrap{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(--muted)}
  .sl-wrap input{width:64px}
  .tl-cnt{font-size:10.5px;color:var(--gold-hi);font-variant-numeric:tabular-nums;min-width:52px;text-align:right}
  .hint{margin-left:auto;font-size:10.5px;color:var(--faint);text-shadow:0 1px 4px #000}
  @media (max-width:980px){.sl-box,.hint{display:none}}

  #side{border-left:1px solid var(--line);background:var(--panel);display:flex;flex-direction:column;min-height:0;z-index:5}
  .side-top{padding:14px 16px 12px;border-bottom:1px solid var(--line)}
  .side-top h2{margin:0 0 10px;font-size:10.5px;letter-spacing:.18em;color:var(--faint);font-weight:700;
    display:flex;justify-content:space-between;align-items:center}
  .side-top h2 span{color:var(--gold);letter-spacing:.04em;font-weight:600}
  #search{width:100%;padding:8px 11px;background:#0a0d0b;border:1px solid var(--line2);
    border-radius:6px;color:var(--text);font-size:12.5px;outline:none;transition:border-color .15s}
  #search:focus{border-color:var(--gold);box-shadow:0 0 0 2px rgba(217,171,91,.16)}
  #searchRes{margin-top:6px;max-height:140px;overflow:auto;display:none}
  #searchRes.on{display:block}
  .sitem{padding:5px 8px;border-radius:4px;font-size:11.5px;color:var(--muted);cursor:pointer;
    display:flex;align-items:center;gap:6px}
  .sitem:hover,.sitem.hi{background:#18201b;color:var(--text)}
  .sitem i{width:7px;height:7px;border-radius:50%;flex:none}
  .chips{display:flex;gap:5px;flex-wrap:wrap;margin-top:10px}
  .chip{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;
    font-size:10.5px;border:1px solid var(--line2);background:#0c100e;color:var(--muted);
    cursor:pointer;user-select:none;transition:all .15s}
  .chip i{width:7px;height:7px;border-radius:50%;display:inline-block}
  .chip.off{opacity:.32;filter:grayscale(.6)}
  .chip:hover{border-color:var(--gold)}

  #info{padding:16px;font-size:12.5px;line-height:1.68;color:var(--muted);overflow:auto;flex:1}
  #info .tag{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;letter-spacing:.08em;
    padding:3px 8px;border-radius:999px;background:#19211d;color:var(--text);margin-bottom:10px;border:1px solid var(--line2)}
  #info .tag i{width:7px;height:7px;border-radius:50%}
  #info b.title{display:block;color:var(--text);font-weight:700;font-size:15px;line-height:1.4}
  #info .meta{margin-top:6px;font-size:11px;color:var(--faint);font-variant-numeric:tabular-nums}
  #info .summary{margin-top:12px;padding:10px 12px;border-radius:6px;background:#0b0f0d;
    border:1px solid var(--line);border-left:2px solid var(--gold);color:#d7ded9;font-size:12px;line-height:1.65}
  #info .sec-h{margin:16px 0 8px;font-size:11px;color:var(--faint);letter-spacing:.08em;font-weight:600}
  #info ul{margin:0;padding:0;list-style:none}
  #info li{padding:7px 10px;border:1px solid var(--line);border-radius:6px;margin-bottom:6px;
    font-size:12px;cursor:pointer;color:var(--muted);display:flex;align-items:center;gap:7px;transition:all .14s}
  #info li:hover{border-color:var(--gold);color:var(--gold-hi);background:rgba(217,171,91,.06);transform:translateX(2px)}
  #info li i{width:7px;height:7px;border-radius:50%;flex:none}
  #info li span.dg{margin-left:auto;font-size:10px;color:var(--faint)}
  #info .none{color:var(--faint);font-size:12px;line-height:1.6}
  #foot{padding:9px 16px;border-top:1px solid var(--line);font-size:10px;color:var(--faint)}
  #tip{position:fixed;pointer-events:none;padding:6px 10px;background:rgba(16,22,19,.95);
    border:1px solid var(--gold);border-radius:6px;font-size:11.5px;color:var(--text);
    box-shadow:0 8px 24px rgba(0,0,0,.45);opacity:0;transition:opacity .1s;max-width:290px;z-index:20}
  #tip small{display:block;color:var(--muted);font-size:10px;margin-top:2px}
</style>
</head>
<body>
<div id="wrap">
  <div id="stage">
    <canvas id="c"></canvas>
    <div class="hud">
      <h1>다모아 — 지식 그래프</h1>
      <p id="sub"></p>
      <div class="date-badge" id="dateBadge"></div>
    </div>
    <div class="ctrl-bar">
      <div class="ctrl-group">
        <button type="button" class="cbtn play" id="playBtn">▶ 성장 보기</button>
        <div class="tl-wrap">
          <input type="range" id="tlRange" min="1" max="100" value="100" title="날짜별 성장 슬라이더">
          <span class="tl-cnt" id="tlCnt"></span>
        </div>
      </div>
      <div class="ctrl-group">
        <button type="button" class="cbtn" id="shakeBtn">↻ 흔들기</button>
        <button type="button" class="cbtn" id="fitBtn">⌖ 전체 보기</button>
        <button type="button" class="cbtn" id="orphanBtn">외톨이 표시</button>
      </div>
      <div class="ctrl-group sl-box">
        <label class="sl-wrap">밀어내기<input type="range" id="repRange" min="1000" max="6500" step="200" value="3200"></label>
        <label class="sl-wrap">거리<input type="range" id="distRange" min="80" max="260" step="10" value="145"></label>
      </div>
      <div class="hint">휠 확대 · 노드 끌기 · 더블클릭 줌인</div>
    </div>
  </div>
  <aside id="side">
    <div class="side-top">
      <h2>서재 탐색 <span id="statTop"></span></h2>
      <input id="search" placeholder="제목·슬러그·요약 검색 (Enter 이동)" autocomplete="off">
      <div id="searchRes"></div>
      <div class="chips" id="chips"></div>
    </div>
    <div id="info"></div>
    <div id="foot">knot/wiki 정본 자동 생성 · scripts/build_graph.py</div>
  </aside>
</div>
<div id="tip"></div>
<script>
const D = /*__DATA__*/;
const COLORS = {
  source:'#5fa8f0', entity:'#d9ab5b', concept:'#66d6a9', note:'#b592f5',
  domain:'#ef7d60', plan:'#4fd1d9', playbook:'#f28bb2', reference:'#9fb3c8'
};
const NAMES = {
  source:'자료', entity:'대상', concept:'개념', note:'기록',
  domain:'영역', plan:'설계', playbook:'실전', reference:'사전'
};
const colorOf = t => COLORS[t] || '#8f9a93';

const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const tip = document.getElementById('tip');
let W=0, H=0, DPR=Math.min(devicePixelRatio||1, 2);
const view = {x:0, y:0, k:1};
let targetView = null;

// 생성일 기준 정렬(성장 타임랩스용)
const nodes = D.nodes.map((n,i)=>{
  const a = (i / Math.max(1,D.nodes.length)) * Math.PI * 2;
  const rad = 220 * (0.4 + 0.6*Math.random());
  return {
    ...n,
    x: Math.cos(a)*rad, y: Math.sin(a)*rad,
    vx: 0, vy: 0,
    r: 5 + Math.min(13, Math.sqrt(n.deg)*3.0),
    pop: 1
  };
});
const order = [...nodes].sort((a,b)=> (a.created||'').localeCompare(b.created||'') || b.deg-a.deg);
order.forEach((n,idx)=>{ n.birth = idx + 1; });

const byId = Object.fromEntries(nodes.map(n=>[n.id,n]));
const links = D.links.filter(l=>byId[l.source]&&byId[l.target]);
const nbr = Object.fromEntries(nodes.map(n=>[n.id,new Set()]));
links.forEach(l=>{ nbr[l.source].add(l.target); nbr[l.target].add(l.source); });

// 상태
let hover=null, picked=null, drag=null, panning=null;
let alpha = 1;
let showOrphans = true;
const activeTypes = new Set(nodes.map(n=>n.type));
let repulsion = 3200;
let linkDist = 145;
let timelineMax = nodes.length;
let timelineCur = nodes.length;
let playing = false;
let playTimer = 0;

document.getElementById('sub').textContent =
  `문서 ${D.nodes.length} · 연결 ${links.length}` + (D.stubs ? ` · 예정 ${D.stubs}` : '') + ` · ${D.generated}`;
document.getElementById('statTop').textContent = `${nodes.length}개 / ${links.length}선`;
const tlRange = document.getElementById('tlRange');
const tlCnt = document.getElementById('tlCnt');
const dateBadge = document.getElementById('dateBadge');
tlRange.max = Math.max(1, timelineMax);
tlRange.value = timelineMax;
const updateTlUI = () => {
  tlCnt.textContent = `${timelineCur}/${timelineMax}`;
  if (timelineCur < timelineMax && order[timelineCur-1]) {
    dateBadge.textContent = `성장 중 · ${order[timelineCur-1].created} (${timelineCur}번째 문서)`;
    dateBadge.classList.add('on');
  } else {
    dateBadge.classList.remove('on');
  }
};
updateTlUI();

// 타입 필터 칩
const chipsBox = document.getElementById('chips');
const typeCounts = {};
nodes.forEach(n=>typeCounts[n.type]=(typeCounts[n.type]||0)+1);
Object.keys(typeCounts).sort((a,b)=>typeCounts[b]-typeCounts[a]).forEach(t=>{
  const el = document.createElement('button');
  el.type='button'; el.className='chip';
  el.innerHTML=`<i style="background:${colorOf(t)}"></i>${NAMES[t]||t} ${typeCounts[t]}`;
  el.onclick=()=>{
    if(activeTypes.has(t)) activeTypes.delete(t); else activeTypes.add(t);
    el.classList.toggle('off', !activeTypes.has(t));
    alpha = Math.max(alpha, 0.25);
  };
  chipsBox.appendChild(el);
});

const isVisible = n => activeTypes.has(n.type) && n.birth <= timelineCur && (showOrphans || n.deg > 0);

function resize(){
  const r = cv.parentElement.getBoundingClientRect();
  W = r.width; H = r.height;
  cv.width = W*DPR; cv.height = H*DPR;
  ctx.setTransform(DPR,0,0,DPR,0,0);
}
addEventListener('resize', resize); resize();

// 별빛 배경 입자(초경량 고정 배열)
const stars = Array.from({length:70},()=>({
  x: (Math.random()-0.5)*2200, y: (Math.random()-0.5)*1600,
  s: 0.7 + Math.random()*1.3, a: 0.08 + Math.random()*0.18
}));

function tick(dt){
  // 성장 타임랩스 재생
  if (playing) {
    playTimer += dt;
    const step = Math.max(30, 5200 / Math.max(10, timelineMax));
    while (playTimer >= step && timelineCur < timelineMax) {
      playTimer -= step;
      timelineCur++;
      const newest = order[timelineCur-1];
      if (newest) {
        newest.pop = 0.05;
        // 이웃이 있으면 그 근처에서 피어나게
        const visN = [...nbr[newest.id]].map(id=>byId[id]).filter(x=>x && x.birth<timelineCur);
        if (visN.length) {
          const ref = visN[0];
          newest.x = ref.x + (Math.random()-0.5)*70;
          newest.y = ref.y + (Math.random()-0.5)*70;
        }
      }
      tlRange.value = timelineCur;
      alpha = Math.max(alpha, 0.45);
      updateTlUI();
    }
    if (timelineCur >= timelineMax) {
      playing = false;
      document.getElementById('playBtn').textContent = '▶ 성장 보기';
      updateTlUI();
    }
  }

  // 팝업 스케일 보간
  nodes.forEach(n=>{
    if (n.pop < 1) n.pop = Math.min(1, n.pop + 0.09);
  });

  // 부드러운 카메라 이동
  if (targetView) {
    view.x += (targetView.x - view.x)*0.12;
    view.y += (targetView.y - view.y)*0.12;
    view.k += (targetView.k - view.k)*0.12;
    if (Math.hypot(targetView.x-view.x, targetView.y-view.y) < 0.8 && Math.abs(targetView.k-view.k) < 0.005) {
      targetView = null;
    }
  }

  const vis = nodes.filter(isVisible);
  // 노드 간 반발력
  for(let i=0;i<vis.length;i++){
    const a=vis[i];
    for(let j=i+1;j<vis.length;j++){
      const b=vis[j];
      const dx=b.x-a.x, dy=b.y-a.y;
      const d2=dx*dx+dy*dy+0.5;
      if(d2>360000) continue;
      const d=Math.sqrt(d2);
      const minDist = a.r + b.r + 12;
      let f = (repulsion*alpha)/d2;
      if (d < minDist) f += (minDist - d) * 0.08 * alpha;
      const fx=dx/d*f, fy=dy/d*f;
      a.vx-=fx; a.vy-=fy; b.vx+=fx; b.vy+=fy;
    }
  }
  // 링크 스프링 인력(드래그 시 이웃이 우르르 탄성 있게 딸려옴!)
  links.forEach(l=>{
    const a=byId[l.source], b=byId[l.target];
    if(!isVisible(a) || !isVisible(b)) return;
    const dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy)||0.01;
    const k = (a===drag || b===drag) ? 0.032 : 0.011;
    const target = linkDist * (1 - 0.12 * Math.min(2, Math.log1p(Math.min(a.deg, b.deg))/2));
    const f=(d-target)*k*alpha;
    const fx=dx/d*f, fy=dy/d*f;
    a.vx+=fx; a.vy+=fy; b.vx-=fx; b.vy-=fy;
  });
  // 중심 중력 + 감쇠
  vis.forEach(n=>{
    const pull = n.deg === 0 ? 0.0022 : 0.0014;
    n.vx -= n.x*pull*alpha; n.vy -= n.y*pull*alpha;
    n.vx *= 0.84; n.vy *= 0.84;
    if(n!==drag){ n.x += n.vx; n.y += n.vy; }
  });
  alpha = Math.max(0.035, alpha*0.994);
}

ctx.font = '11.5px -apple-system, "Apple SD Gothic Neo", sans-serif';
function labelOf(n){
  return n.label.length>18 ? n.label.slice(0,17)+'…' : n.label;
}
function overlaps(a,b){
  return !(a.x+a.w < b.x || b.x+b.w < a.x || a.y+a.h < b.y || b.y+b.h < a.y);
}

function draw(){
  ctx.clearRect(0,0,W,H);
  ctx.save();
  ctx.translate(W/2 + view.x, H/2 + view.y);
  ctx.scale(view.k, view.k);

  // 배경 미세 성운 점
  stars.forEach(st=>{
    ctx.fillStyle = `rgba(215,228,220,${st.a})`;
    ctx.fillRect(st.x, st.y, st.s, st.s);
  });

  const focus = picked || hover;
  const focusNode = focus && byId[focus] && isVisible(byId[focus]) ? focus : null;
  const dim = focusNode ? new Set([focusNode, ...nbr[focusNode]]) : null;

  // 링크
  links.forEach(l=>{
    const a=byId[l.source], b=byId[l.target];
    if(!isVisible(a) || !isVisible(b)) return;
    const isHot = focusNode && (l.source===focusNode || l.target===focusNode);
    const lit = !dim || isHot;
    if (isHot) {
      ctx.save();
      ctx.strokeStyle = 'rgba(244,211,141,0.72)';
      ctx.lineWidth = 1.9 / view.k;
      ctx.shadowColor = colorOf(byId[focusNode].type);
      ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      ctx.restore();
    } else {
      ctx.strokeStyle = lit ? 'rgba(180,198,186,0.22)' : 'rgba(140,152,145,0.045)';
      ctx.lineWidth = (lit ? 1.0 : 0.6) / view.k;
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
    }
  });

  // 노드 (외곽 글로우 + 본체)
  const vis = nodes.filter(isVisible);
  vis.forEach(n=>{
    const lit = !dim || dim.has(n.id);
    const isPick = n.id===picked, isHov = n.id===hover;
    const isNew = playing && n.birth >= timelineCur - 2;
    const popEase = 1 + Math.sin(Math.min(1, n.pop)*Math.PI)*0.38*(1-n.pop);
    const r = n.r * Math.min(1.25, n.pop * popEase) * (isPick?1.45:isHov?1.28:1);
    const col = colorOf(n.type);

    ctx.save();
    ctx.globalAlpha = lit ? 1 : 0.14;
    if (isPick || isHov || isNew || (lit && focusNode)) {
      ctx.shadowColor = col;
      ctx.shadowBlur = isPick ? 22 : (isHov || isNew ? 16 : 9);
    } else if (n.deg >= 5) {
      ctx.shadowColor = col;
      ctx.shadowBlur = 8;
    }
    ctx.beginPath();
    ctx.arc(n.x, n.y, Math.max(2, r), 0, Math.PI*2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.restore();

    if (isPick) {
      ctx.beginPath(); ctx.arc(n.x, n.y, r+2.6/view.k, 0, Math.PI*2);
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 1.6/view.k; ctx.stroke();
    } else if (n.deg === 0 && lit) {
      ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI*2);
      ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1/view.k; ctx.stroke();
    }
  });

  // 라벨 — 상위 허브 + 선택/호버/이웃 + 줌인 시 전체 확대
  const topN = view.k > 1.35 ? vis.length : (view.k > 0.9 ? 24 : 14);
  const topSet = new Set([...vis].sort((a,b)=>b.deg-a.deg).slice(0,topN).map(n=>n.id));
  const want = vis
    .filter(n=> topSet.has(n.id) || n.id===picked || n.id===hover || (dim && dim.has(n.id)) || (playing && n.birth>=timelineCur-1))
    .sort((a,b)=>(b.id===picked)-(a.id===picked) || (b.id===hover)-(a.id===hover) || b.deg-a.deg);
  const placed = [];
  ctx.font = `${Math.max(10, Math.min(12.5, 11.5 / Math.sqrt(Math.max(0.6,view.k))))}px -apple-system, "Apple SD Gothic Neo", sans-serif`;
  ctx.textAlign='center'; ctx.textBaseline='top';
  want.forEach(n=>{
    const t = labelOf(n);
    const w = ctx.measureText(t).width;
    const h = 15;
    const rc = {t, x:n.x-w/2-3, y:n.y+n.r+4, w:w+6, h};
    if (n.id!==picked && n.id!==hover && placed.some(p=>overlaps(p,rc))) return;
    placed.push(rc);
    const lit = !dim || dim.has(n.id);
    ctx.lineWidth = 3.2/view.k; ctx.strokeStyle = 'rgba(7,9,8,0.92)';
    ctx.strokeText(t, n.x, rc.y);
    ctx.fillStyle = lit ? (n.id===picked?'#ffffff':'rgba(240,244,241,0.94)') : 'rgba(170,180,175,0.22)';
    ctx.fillText(t, n.x, rc.y);
  });
  ctx.restore();
}

function fitView(smooth=true){
  const vis = nodes.filter(isVisible);
  if(!vis.length) return;
  let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
  vis.forEach(n=>{
    minX=Math.min(minX,n.x); maxX=Math.max(maxX,n.x);
    minY=Math.min(minY,n.y); maxY=Math.max(maxY,n.y);
  });
  const pad = 80;
  const k = Math.min((W-pad*2)/Math.max(1,maxX-minX), (H-pad*2)/Math.max(1,maxY-minY), 1.8);
  const next = {
    k: Math.max(0.32, Math.min(3.5, k)),
    x: -((minX+maxX)/2) * Math.max(0.32, Math.min(3.5, k)),
    y: -((minY+maxY)/2) * Math.max(0.32, Math.min(3.5, k)),
  };
  if (smooth) targetView = next;
  else { view.x=next.x; view.y=next.y; view.k=next.k; targetView=null; }
}

function focusOn(id, zoom=1.45){
  const n = byId[id];
  if(!n) return;
  if (n.birth > timelineCur) {
    timelineCur = n.birth;
    tlRange.value = timelineCur;
    updateTlUI();
  }
  picked = id;
  renderInfo();
  const k = Math.max(view.k, zoom);
  targetView = { x: -n.x * k, y: -n.y * k, k };
}

let frames = 0, fitted = false, lastT = performance.now();
function loop(now){
  const dt = Math.min(80, now - lastT); lastT = now;
  tick(dt); draw();
  frames++;
  if(!fitted && frames>110){ fitView(true); fitted=true; }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ---- 좌표·상호작용 ----
function toWorld(ev){
  const r = cv.getBoundingClientRect();
  const sx = ev.clientX - r.left, sy = ev.clientY - r.top;
  return { x:(sx - W/2 - view.x)/view.k, y:(sy - H/2 - view.y)/view.k };
}
function hit(p){
  let best=null, bd=1e9;
  nodes.forEach(n=>{
    if(!isVisible(n)) return;
    const d = Math.hypot(n.x-p.x, n.y-p.y);
    if(d < Math.max(14/view.k, n.r+6/view.k) && d < bd){ bd=d; best=n; }
  });
  return best;
}
function esc(s){ return String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function renderInfo(){
  const box=document.getElementById('info');
  if(!picked || !byId[picked]){
    box.innerHTML='<div class="none">그래프에서 점을 누르면 핵심 요약과 연결된 지식 목록이 나타납니다.<br><br>왼쪽 아래 <b>▶ 성장 보기</b>를 누르면 날짜별로 서재가 자라나는 모습을 볼 수 있습니다.</div>';
    return;
  }
  const n=byId[picked];
  const nb=[...nbr[picked]].map(id=>byId[id]).filter(Boolean).sort((a,b)=>b.deg-a.deg);
  const col = colorOf(n.type);
  box.innerHTML =
    `<span class="tag"><i style="background:${col}"></i>${esc(NAMES[n.type]||n.type)} · ${esc(n.type)}</span>`
    + `<b class="title">${esc(n.label)}</b>`
    + `<div class="meta">${esc(n.id)}<br>생성 ${esc(n.created||'-')} · 갱신 ${esc(n.updated||'-')} · 연결 ${nb.length}개</div>`
    + (n.summary ? `<div class="summary">${esc(n.summary)}</div>` : '')
    + `<div class="sec-h">이어진 문서 ${nb.length}개</div>`
    + (nb.length
        ? '<ul>'+nb.map(x=>`<li data-id="${esc(x.id)}"><i style="background:${colorOf(x.type)}"></i><span>${esc(x.label)}</span><span class="dg">${x.deg}</span></li>`).join('')+'</ul>'
        : '<div class="none">아직 이어진 페이지가 없습니다(외톨이 문서).</div>');
  box.querySelectorAll('li').forEach(li=>{
    li.onclick = ()=> focusOn(li.dataset.id, Math.max(view.k, 1.25));
  });
}

// 검색
const searchInp = document.getElementById('search');
const searchRes = document.getElementById('searchRes');
let lastMatches = [];
searchInp.oninput = ()=>{
  const q = searchInp.value.trim().toLowerCase();
  if(!q){ searchRes.classList.remove('on'); searchRes.innerHTML=''; lastMatches=[]; return; }
  lastMatches = nodes.filter(n=>
    n.label.toLowerCase().includes(q) || n.id.toLowerCase().includes(q) || (n.summary||'').toLowerCase().includes(q)
  ).slice(0,12);
  if(!lastMatches.length){ searchRes.classList.remove('on'); return; }
  searchRes.innerHTML = lastMatches.map((n,i)=>
    `<div class="sitem${i===0?' hi':''}" data-id="${esc(n.id)}"><i style="background:${colorOf(n.type)}"></i><span>${esc(n.label)}</span></div>`
  ).join('');
  searchRes.classList.add('on');
  searchRes.querySelectorAll('.sitem').forEach(el=>{
    el.onclick = ()=>{
      focusOn(el.dataset.id, 1.55);
      searchRes.classList.remove('on');
    };
  });
};
searchInp.onkeydown = ev=>{
  if(ev.key==='Enter' && lastMatches.length){
    focusOn(lastMatches[0].id, 1.55);
    searchRes.classList.remove('on');
  } else if(ev.key==='Escape'){
    searchRes.classList.remove('on');
    searchInp.blur();
  }
};

// 컨트롤 버튼
document.getElementById('playBtn').onclick = ()=>{
  if (playing) {
    playing = false;
    document.getElementById('playBtn').textContent = '▶ 성장 보기';
    return;
  }
  if (timelineCur >= timelineMax) timelineCur = 1;
  order.forEach(n=>{ if(n.birth>timelineCur) n.pop=0.05; });
  playing = true;
  playTimer = 0;
  document.getElementById('playBtn').textContent = '❚❚ 일시정지';
  alpha = 0.7;
  updateTlUI();
};
tlRange.oninput = ()=>{
  playing = false;
  document.getElementById('playBtn').textContent = '▶ 성장 보기';
  timelineCur = Number(tlRange.value);
  alpha = Math.max(alpha, 0.35);
  updateTlUI();
};
document.getElementById('shakeBtn').onclick = ()=>{
  nodes.forEach(n=>{ n.vx+=(Math.random()-0.5)*16; n.vy+=(Math.random()-0.5)*16; });
  alpha = 0.9;
};
document.getElementById('fitBtn').onclick = ()=> fitView(true);
const orphanBtn = document.getElementById('orphanBtn');
orphanBtn.classList.toggle('on', showOrphans);
orphanBtn.onclick = ()=>{
  showOrphans = !showOrphans;
  orphanBtn.classList.toggle('on', showOrphans);
  alpha = Math.max(alpha, 0.35);
  fitView(true);
};
document.getElementById('repRange').oninput = e=>{ repulsion = Number(e.target.value); alpha = Math.max(alpha, 0.45); };
document.getElementById('distRange').oninput = e=>{ linkDist = Number(e.target.value); alpha = Math.max(alpha, 0.45); };

// 마우스/휠 인터랙션
let downPos = null;
cv.addEventListener('wheel', ev=>{
  ev.preventDefault();
  targetView = null;
  const r = cv.getBoundingClientRect();
  const sx = ev.clientX - r.left - W/2, sy = ev.clientY - r.top - H/2;
  const k2 = Math.min(4.0, Math.max(0.28, view.k * (ev.deltaY<0?1.12:0.89)));
  view.x = sx - (sx - view.x) * (k2/view.k);
  view.y = sy - (sy - view.y) * (k2/view.k);
  view.k = k2;
}, {passive:false});

cv.addEventListener('mousemove', ev=>{
  if(panning){ targetView=null; view.x += ev.movementX; view.y += ev.movementY; return; }
  const p=toWorld(ev);
  if(drag){
    drag.x=p.x; drag.y=p.y; drag.vx=0; drag.vy=0;
    alpha=Math.max(alpha, 0.45); // 이웃들이 탄성 있게 우르르 딸려오도록!
    return;
  }
  const h=hit(p);
  hover = h?h.id:null;
  cv.style.cursor = h?'pointer':'grab';
  if(h){
    tip.innerHTML = `${esc(h.label)}<small>${esc(NAMES[h.type]||h.type)} · 연결 ${nbr[h.id].size}개 · ${esc(h.created||'')}</small>`;
    tip.style.opacity=1;
    tip.style.left=(ev.clientX+14)+'px'; tip.style.top=(ev.clientY+14)+'px';
  } else tip.style.opacity=0;
});
cv.addEventListener('mousedown', ev=>{
  if(ev.button!==0) return;
  downPos = {x:ev.clientX, y:ev.clientY};
  const h=hit(toWorld(ev));
  if(h){ drag=h; alpha=Math.max(alpha, 0.35); }
  else { panning={x:ev.clientX,y:ev.clientY}; }
  cv.classList.add('dragging');
});
addEventListener('mouseup', ()=>{ drag=null; panning=null; cv.classList.remove('dragging'); });
cv.addEventListener('mouseleave', ()=>{ tip.style.opacity=0; });
cv.addEventListener('click', ev=>{
  if(downPos && Math.hypot(ev.clientX-downPos.x, ev.clientY-downPos.y) > 5) return;
  const h=hit(toWorld(ev));
  picked = h ? (h.id===picked ? null : h.id) : null;
  renderInfo();
});
cv.addEventListener('dblclick', ev=>{
  const h=hit(toWorld(ev));
  if(h) focusOn(h.id, 1.85);
  else fitView(true);
});

// 시작 시 연결이 가장 많은 허브 문서를 열어 둔다
const top0 = [...nodes].sort((a,b)=>b.deg-a.deg)[0];
if(top0) picked = top0.id;
renderInfo();
</script>
</body>
</html>
"""

if __name__ == "__main__":
    raise SystemExit(main())
