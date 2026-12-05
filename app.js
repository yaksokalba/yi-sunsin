(function () {
  var D = window.HISTORY_DATA, R = window.React, RD = window.ReactDOM;
  var e = R.createElement, useState = R.useState, useEffect = R.useEffect, useMemo = R.useMemo, useRef = R.useRef;
  function idx(arr) { var o = {}; arr.forEach(function (x) { o[x.id] = x; }); return o; }
  var PL = idx(D.places), PE = idx(D.people), EV = idx(D.events), SRC = idx(D.sources), CH = idx(D.chapters);
  var EVENTS = D.events.slice().sort(function (a, b) { return a.sortKey < b.sortKey ? -1 : 1; });
  var TAGSYM = { verified: "✔", debated: "◐", legend: "※", need: "?", pending: "…" };
  var STATUS = { reviewed: "검토 완료", excerpt: "발췌 확인", need: "추가 확인 필요", missing: "아직 확보하지 못함" };

  /* ---------- 작은 부품 ---------- */
  function Tag(p) { return null; }
  function ok(it) { return it && it.tag === "verified"; }
  function onlyOk(arr) { return (arr || []).filter(ok); }
  function SideIcon(p) {
    var s = D.sides[p.side], z = p.size || 14, c = z / 2, col = s.color, shape;
    if (s.shape === "circle") shape = e("circle", { cx: c, cy: c, r: c - 1.5, fill: col, stroke: "#fff", strokeWidth: 1.5 });
    else if (s.shape === "triangle") shape = e("path", { d: "M" + c + ",1.5 L" + (z - 1.5) + "," + (z - 1.5) + " L1.5," + (z - 1.5) + " Z", fill: col, stroke: "#fff", strokeWidth: 1.5, strokeLinejoin: "round" });
    else shape = e("path", { d: "M" + c + ",1 L" + (z - 1) + "," + c + " L" + c + "," + (z - 1) + " L1," + c + " Z", fill: col, stroke: "#fff", strokeWidth: 1.5, strokeLinejoin: "round" });
    return e("svg", { width: z, height: z, viewBox: "0 0 " + z + " " + z, "aria-hidden": "true", className: "sideicon" }, shape);
  }
  function SideChip(p) { return e("span", { className: "sidechip", style: { borderColor: D.sides[p.side].color } }, e(SideIcon, { side: p.side }), D.sides[p.side].name.replace(" 수군", "")); }
  function Para(p) { return ok(p.item) ? e("p", { className: "para" }, p.item.t) : null; }
  function Btn(p) { return e("button", { className: "btn " + (p.kind || ""), onClick: p.onClick, disabled: p.disabled, "aria-pressed": p.pressed }, p.children); }

  /* ---------- 지도 ---------- */
  function curve(a, b) {
    var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var cx = mx - dy / len * 14, cy = my + dx / len * 14;
    return { d: "M" + a.x + "," + a.y + " Q" + cx + "," + cy + " " + b.x + "," + b.y, lx: (a.x + 2 * cx + b.x) / 4, ly: (a.y + 2 * cy + b.y) / 4 };
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function MapView(p) {
    var detail = p.mode === "detail", ev = p.event, ph = detail && ev ? ev.phases[p.phase] : null;
    var vb = detail && ev && ev.view ? ev.view : (p.viewBox || [0, 0, 360, 240]), k = vb[2] / 360, sc = Math.max(k * 1.6, 0.8), mk = Math.max(k, 0.5);
    function cx(x) { return clamp(x, vb[0] + 30 * k, vb[0] + vb[2] - 30 * k); }
    var kids = [];
    kids.push(e("defs", { key: "defs" }, Object.keys(D.sides).map(function (sd) {
      return e("marker", { key: sd, id: "arr-" + sd, viewBox: "0 0 10 10", markerWidth: 14 * k * 1.3, markerHeight: 14 * k * 1.3, refX: 8, refY: 5, orient: "auto", markerUnits: "userSpaceOnUse" }, e("path", { d: "M0,0 L10,5 L0,10 Z", fill: D.sides[sd].color, stroke: "#fff", strokeWidth: 0.8 }));
    })));
    kids.push(e("rect", { key: "sea", x: 0, y: 0, width: 360, height: 240, fill: "#10284a" }));
    kids.push(e("path", { key: "main", className: "land", d: "M0,0 H360 V55 L340,62 L315,68 L300,78 L275,80 L262,92 L240,92 L215,86 L205,82 L190,88 L185,95 L178,118 L186,128 L168,125 L150,110 L120,118 L95,125 L70,140 L50,150 L30,160 L0,160 Z" }));
    kids.push(e("ellipse", { key: "jindo", className: "land", cx: 58, cy: 198, rx: 24, ry: 18 }));
    kids.push(e("ellipse", { key: "namhae", className: "land", cx: 222, cy: 112, rx: 24, ry: 14 }));
    kids.push(e("ellipse", { key: "geoje", className: "land", cx: 298, cy: 128, rx: 30, ry: 22 }));
    kids.push(e("circle", { key: "hansando", className: "land", cx: 262, cy: 134, r: 7 }));
    [["해남", 6, 150], ["진도", 44, 202], ["하동", 150, 100], ["통영", 232, 86], ["남해도", 205, 115], ["거제도", 283, 133], ["부산", 312, 50]].forEach(function (l) {
      kids.push(e("text", { key: "l" + l[0], x: l[1], y: l[2], className: "lbl-land" }, l[0]));
    });
    kids.push(e("text", { key: "lys", x: 176, y: 150, className: "halo lbl-sea" }, "여수"));
    kids.push(e("text", { key: "lhs", x: 270, y: 150, className: "halo lbl-sea" }, "한산도"));

    var sel = p.selectedId && EV[p.selectedId];
    var area = (detail ? ev : sel) && (detail ? ev : sel).area;
    if (area) kids.push(e("ellipse", { key: "area", cx: area.cx, cy: area.cy, rx: area.rx, ry: area.ry, className: "area", style: { strokeWidth: 2 * k, strokeDasharray: (5 * k) + " " + (4 * k) } }));
    var aev = detail ? ev : sel;
    if (area && aev && aev.areaEst) kids.push(e("text", { key: "estl", x: area.cx, y: area.cy + area.ry + 13 * mk, className: "halo estlabel", textAnchor: "middle", style: { fontSize: 11 * mk } }, "추정 해역"));

    if (!detail) {
      p.events.slice().sort(function (x, y) { return (x.id === p.selectedId) - (y.id === p.selectedId); }).forEach(function (ev2) {
        var on = ev2.id === p.selectedId, m = ev2.marker, lo = ev2.labelOff;
        kids.push(e("g", { key: "m" + ev2.id, className: "marker" + (on ? " on" : ""), role: "button", tabIndex: 0, "aria-label": ev2.name + " 선택", "aria-pressed": on,
          onClick: function () { p.onPick(ev2.id); }, onKeyDown: function (kk) { if (kk.key === "Enter" || kk.key === " ") { kk.preventDefault(); p.onPick(ev2.id); } } },
          e("circle", { cx: m.x, cy: m.y, r: 11 * mk, fill: "transparent" }),
          on ? e("circle", { cx: m.x, cy: m.y, r: 15 * mk, className: "glow" }) : null,
          e("circle", { cx: m.x, cy: m.y, r: (on ? 10 : 6) * mk, className: on ? "pin-on" : "pin" }),
          on ? e("path", { d: "M" + (m.x - 4) + "," + m.y + " l3,3 l5,-6", className: "chk" }) : null,
          on ? e("text", { x: clamp(m.x + lo.dx, 40, 320), y: m.y + lo.dy, className: "halo mlabel on", textAnchor: "middle", style: { pointerEvents: "none", fontSize: 12 * mk } }, ev2.name) : null));
      });
    }
    if (ph) {
      (ph.focus || []).forEach(function (id) {
        var pl = PL[id];
        kids.push(e("circle", { key: "f" + id, cx: pl.x, cy: pl.y, r: 11 * k * 1.5, className: "ring", style: { strokeWidth: 3 * k } }));
        kids.push(e("text", { key: "ft" + id, x: cx(pl.x), y: pl.y - 17 * k * 1.3, className: "halo plabel", textAnchor: "middle" }, pl.name));
      });
      (ph.moves || []).filter(function (m) { return m.kind !== "est"; }).forEach(function (m, i) {
        var c = curve(PL[m.from], PL[m.to]);
        kids.push(e("path", { key: "mv" + i, d: c.d, fill: "none", stroke: D.sides[m.side].color, strokeWidth: 3 * k * 1.2, strokeDasharray: m.kind === "est" ? (6 * k) + " " + (5 * k) : null, markerEnd: "url(#arr-" + m.side + ")", opacity: 0.95 }));
        if (m.label) kids.push(e("text", { key: "mt" + i, x: cx(c.lx), y: c.ly - 5 * k, className: "halo plabel", textAnchor: "middle" }, m.label));
      });
      (ph.forces || []).forEach(function (f, i) {
        var pl = PL[f.at], x = pl.x + f.dx, y = pl.y + f.dy, s = D.sides[f.side], shape;
        if (s.shape === "circle") shape = e("circle", { cx: 0, cy: 0, r: 7, fill: s.color, stroke: "#fff", strokeWidth: 2 });
        else if (s.shape === "triangle") shape = e("path", { d: "M0,-8 L8,6 L-8,6 Z", fill: s.color, stroke: "#fff", strokeWidth: 2, strokeLinejoin: "round" });
        else shape = e("path", { d: "M0,-8 L8,0 L0,8 L-8,0 Z", fill: s.color, stroke: "#fff", strokeWidth: 2, strokeLinejoin: "round" });
        kids.push(e("g", { key: "fo" + i }, e("g", { transform: "translate(" + x + " " + y + ") scale(" + sc + ")" }, shape), e("text", { x: cx(x), y: y - 13 * sc, className: "halo flabel", textAnchor: "middle" }, f.label)));
      });
      (ph.marks || []).forEach(function (mk, i) {
        var pl = PL[mk.at], x = pl.x + mk.dx, y = pl.y + mk.dy;
        kids.push(e("g", { key: "mk" + i }, e("g", { transform: "translate(" + x + " " + y + ") scale(" + sc + ")" }, e("path", { d: "M0,-8 l2.4,5.2 l5.6,0.6 l-4.2,3.8 l1.2,5.6 l-5,-2.9 l-5,2.9 l1.2,-5.6 l-4.2,-3.8 l5.6,-0.6 Z", fill: "#f2b705", stroke: "#fff", strokeWidth: 1.2 })), e("text", { x: cx(x), y: y + 21 * sc, className: "halo flabel", textAnchor: "middle" }, mk.label)));
      });
    }
    if (p.focusPlace && PL[p.focusPlace]) {
      var fp = PL[p.focusPlace];
      kids.push(e("circle", { key: "fp", cx: fp.x, cy: fp.y, r: 14 * k * 1.5, className: "ring dashed", style: { strokeWidth: 3 * k } }));
      kids.push(e("text", { key: "fpt", x: cx(fp.x), y: fp.y + 30 * k * 1.3, className: "halo plabel", textAnchor: "middle" }, fp.name));
    }
    kids.push(e("text", { key: "note", x: vb[0] + 4 * k, y: vb[1] + vb[3] - 6 * k, className: "mapnote" }, "개략도 · 해안선은 실제와 달라요"));
    var label = detail && ev ? ev.name + " 위치" : "남해안 해전 개략도";
    return e("div", { className: "mapwrap" },
      e("svg", { viewBox: vb.join(" "), role: "img", "aria-label": label, className: "map", style: { "--k": k } }, kids),
      e("div", { className: "legend" },
        ["joseon", "japan", "ming"].map(function (sd) { return e("span", { key: sd, className: "lg" }, e(SideIcon, { side: sd }), D.sides[sd].name); }),
        e("span", { className: "lg" }, e("i", { className: "sw gold" }), "선택한 해전"),
        e("span", { className: "lg" }, e("i", { className: "sw dash" }), "점선 = 대략 범위")));
  }

  /* ---------- 화면: 홈 ---------- */
  function Home(p) {
    var last = p.last, lastTitle = null;
    if (last) lastTitle = last.type === "event" ? (EV[last.id] && EV[last.id].name) : (CH[last.id] && ("제" + CH[last.id].no + "장 " + CH[last.id].title));
    return e("div", { className: "screen home" },
      e("div", { className: "crumb" }, D.hierarchy.map(function (x) { return x.name; }).join(" › ")),
      e("h1", null, D.meta.title),
      e("p", { className: "hook" }, D.meta.question),
      e("div", { className: "bigbtns" },
        e("button", { className: "btn primary big", onClick: function () { p.go("life"); } }, "이순신의 삶 따라가기"),
        e("button", { className: "btn gold big", onClick: function () { p.go("map"); } }, "지도에서 해전 보기")),
      last && lastTitle ? e("button", { className: "card resume", onClick: function () { last.type === "event" ? p.go("detail", { id: last.id }) : p.go("life", { chapter: last.id }); } },
        e("span", { className: "small" }, "읽던 곳에서 이어가기"), e("strong", null, lastTitle)) : null,
      e("p", { className: "note" }, "자료로 확인한 이야기만 담았어요."),
      e("div", { className: "row2" },
        e("button", { className: "btn", onClick: function () { p.go("battles"); } }, "해전 목록"),
        e("button", { className: "btn", onClick: function () { p.go("timeline"); } }, "연표")),
      e("p", { className: "note", style: { textAlign: "center", marginTop: 18 } }, e("a", { href: "privacy.html", target: "_blank", rel: "noopener", style: { color: "inherit", textDecoration: "underline" } }, "개인정보처리방침")));
  }

  /* ---------- 일대기 ---------- */
  function Life(p) {
    var _o = useState(p.params.chapter || null), open = _o[0], setOpen = _o[1];
    useEffect(function () { if (p.params.chapter) { var el = document.getElementById("chap-" + p.params.chapter); if (el && el.scrollIntoView) el.scrollIntoView(); } }, []);
    var anchor = useRef(null);
    useEffect(function () {
      var a = anchor.current; anchor.current = null; if (!a) return;
      var el = document.getElementById("chap-" + a.id); if (!el) return;
      var d = el.getBoundingClientRect().top - a.top;
      if (Math.abs(d) > 1) window.scrollBy(0, d);
    }, [open]);
    function toggle(id) {
      var n = open === id ? null : id, el = document.getElementById("chap-" + id);
      anchor.current = el ? { id: id, top: el.getBoundingClientRect().top } : null;
      setOpen(n); if (n) p.setLast({ type: "chapter", id: n });
    }
    return e("div", { className: "screen" }, e("h2", null, "이순신의 삶"),
      e("p", { className: "note" }, "장을 눌러 펼쳐요. 확인한 자료가 있는 부분만 이야기로 썼어요."),
      D.chapters.map(function (c) {
        var on = open === c.id;
        return e("section", { key: c.id, id: "chap-" + c.id, className: "chap" + (on ? " open" : "") },
          e("button", { className: "chaphead", "aria-expanded": on, onClick: function () { toggle(c.id); } },
            e("span", { className: "no" }, c.no), e("span", { className: "ct" }, e("strong", null, c.title), e("small", null, c.years)),
            null),
          on ? e("div", { className: "chapbody" },
            c.story && onlyOk(c.story).length ? e("div", { className: "blk story" }, e("h4", null, "이야기로 읽기"), c.story.map(function (it, i) { return e(Para, { key: i, item: it }); })) : null,
            !c.story && c.blocks && [["what", "x"], ["situation", "x"], ["change", "x"]].some(function (k) { return onlyOk(c.blocks[k[0]]).length; }) ? [["what", "이때 무슨 일이 있었나"], ["situation", "이순신은 어떤 상황에 놓였나"], ["change", "그다음 무슨 일이 달라졌나"]].map(function (k) {
              return onlyOk(c.blocks[k[0]]).length ? e("div", { key: k[0], className: "blk" }, e("h4", null, k[1]), c.blocks[k[0]].map(function (it, i) { return e(Para, { key: i, item: it }); })) : null;
            }) : (c.story ? null : e("p", { className: "para" }, "이 장은 준비 중이에요.")),
            !c.story && c.extra && onlyOk(c.extra).length ? e("div", { className: "scene" }, e("h4", null, "이야기 더 보기"), c.extra.map(function (it, i) { return e(Para, { key: i, item: it }); })) : null,
            !c.story && c.scene && ok(c.scene) ? e("div", { className: "scene" }, e("h4", null, "삶의 장면 · " + c.scene.title), e(Para, { item: c.scene })) : null,
            null) : null);
      }));
  }

  /* ---------- 연표 ---------- */
  function Timeline(p) {
    var years = {};
    D.timeline.filter(function (t) { return t.tag === "verified"; }).map(function (t, i) { return { t: t, i: i }; }).sort(function (a, b) { return a.t.date < b.t.date ? -1 : a.t.date > b.t.date ? 1 : a.i - b.i; }).map(function (o) { return o.t; }).forEach(function (t) { var y = t.date.slice(0, 4); (years[y] = years[y] || []).push(t); });
    return e("div", { className: "screen" }, e("h2", null, "연표"),
      e("p", { className: "note" }, "날짜는 자료에 적힌 대로 썼어요."),
      Object.keys(years).sort().map(function (y) {
        return e("div", { key: y, className: "tlgroup" }, e("h3", null, y + "년"),
          years[y].map(function (t, i) {
            return e("button", { key: i, className: "tlitem", onClick: function () { p.go("detail", { id: t.eventId }); } }, e("span", { className: "dot" }), e("span", { className: "tltxt" }, t.label), e(Tag, { tag: t.tag }));
          }));
      }));
  }

  /* ---------- 해전 목록 ---------- */
  function Battles(p) {
    var _q = useState(""), q = _q[0], setQ = _q[1], _s = useState("date"), sm = _s[0], setSm = _s[1], _t = useState("all"), tf = _t[0], setTf = _t[1];
    var list = EVENTS.filter(function (x) {
      if (tf !== "all" && x.type !== tf) return false;
      var hay = (x.name + " " + x.aliases.join(" ") + " " + x.placeText).replace(/\s/g, ""); return !q || hay.indexOf(q.replace(/\s/g, "")) >= 0;
    });
    var groups = [];
    if (sm === "date") groups = [{ title: null, items: list }];
    else list.forEach(function (x) {
      var t = sm === "year" ? x.year + "년" : D.campaigns[x.campaign], g = groups.filter(function (g2) { return g2.title === t; })[0];
      if (!g) { g = { title: t, items: [] }; groups.push(g); } g.items.push(x);
    });
    var sel = p.sel && EV[p.sel];
    return e("div", { className: "screen" }, e("h2", null, "해전 목록"),
      e(MapView, { mode: "mini", events: list.length ? list : EVENTS, selectedId: p.sel, onPick: p.setSel }),
      sel ? e("div", { className: "card preview", "aria-live": "polite" }, e("h3", null, sel.name), e("p", { className: "small" }, sel.dateText + " · " + sel.placeText), e("p", null, sel.summary), e(Btn, { kind: "primary", onClick: function () { p.go("detail", { id: sel.id }); } }, "상세 보기")) :
        e("p", { className: "note" }, "목록에서 해전을 누르면 지도에서 표시되고 아래에 카드가 나와요."),
      e("input", { className: "search", type: "search", placeholder: "해전 이름 찾기 (예: 한산, 울돌목)", value: q, onChange: function (ev) { setQ(ev.target.value); }, "aria-label": "해전 이름 찾기" }),
      groups.map(function (g, gi) {
        return e("div", { key: gi }, g.title ? e("h3", { className: "gh" }, g.title) : null, g.items.map(function (x) {
          var on = x.id === p.sel;
          return e("button", { key: x.id, className: "row" + (on ? " on" : ""), "aria-pressed": on, onClick: function () { p.setSel(x.id); } },
            e("strong", null, x.name), e("span", { className: "small" }, x.dateText),
            null);
        }));
      }),
      !list.length ? e("p", { className: "note" }, "맞는 해전이 없어요.") : null
    );
  }

  /* ---------- 지도 화면 ---------- */
  function useViewBox(target) {
    var _s = useState(target), cur = _s[0], setCur = _s[1], key = target.join(",");
    useEffect(function () {
      var from = cur, to = target, t0 = null, raf = 0;
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !window.requestAnimationFrame) { setCur(to); return undefined; }
      function step(ts) {
        if (t0 === null) t0 = ts;
        var t = Math.min(1, (ts - t0) / 700), s = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setCur(from.map(function (v, i) { return v + (to[i] - v) * s; }));
        if (t < 1) raf = window.requestAnimationFrame(step);
      }
      raf = window.requestAnimationFrame(step);
      return function () { window.cancelAnimationFrame(raf); };
    }, [key]);
    return cur;
  }
  function StraitMap() {
    return e("div", { className: "mapwrap strait" }, e("h3", null, "울돌목 상세 지도"),
      e("svg", { viewBox: "0 0 360 240", role: "img", "aria-label": "울돌목 상세 개략도: 해남과 진도 사이의 좁은 물길", className: "map" },
        e("rect", { x: 0, y: 0, width: 360, height: 240, fill: "#10284a" }),
        e("path", { className: "land", d: "M360,0 L120,0 L135,30 L165,62 L182,92 L192,108 L200,124 L218,142 L240,170 L275,198 L305,232 L360,240 Z" }),
        e("path", { className: "land", d: "M0,40 L50,60 L100,85 L145,108 L168,124 L176,140 L170,165 L180,195 L210,225 L230,240 L0,240 Z" }),
        e("ellipse", { cx: 184, cy: 126, rx: 36, ry: 26, className: "area" }),
        e("path", { d: "M150,70 Q172,100 186,126 Q200,152 232,176", fill: "none", stroke: "#8fc3ff", strokeWidth: 2.5, strokeDasharray: "7 5" }),
        e("text", { x: 184, y: 166, className: "halo plabel", textAnchor: "middle" }, "울돌목(가장 좁은 곳)"),
        e("text", { x: 232, y: 92, className: "halo plabel", textAnchor: "middle" }, "우수영(해남)"),
        e("text", { x: 60, y: 150, className: "lbl-land" }, "진도"),
        e("text", { x: 262, y: 150, className: "lbl-land" }, "해남"),
        e("text", { x: 222, y: 214, className: "halo plabel", textAnchor: "middle" }, "벽파진"),
        e("text", { x: 6, y: 16, className: "mapnote" }, "개략도 · 실제 해안선이 아니에요. 점선은 물길 방향이에요.")),
      e("p", { className: "note" }, "울돌목은 진도와 육지 사이의 좁은 바닷길이에요. 그림은 물길이 좁아지는 모습을 알아보기 쉽게 그린 개략도예요."));
  }
  function visList(arr) { return typeof onlyOk === "function" ? onlyOk(arr) : arr; }
  /* 지도(Leaflet) — 외부에 올린 페이지에서만 동작 */
  var GEO = window.HISTORY_GEO;
  function SatMap(p) {
    var host = useRef(null), st = useRef({}), _f = useState(false), failed = _f[0], setFailed = _f[1];
    useEffect(function () {
      var L = window.L; if (!L || !host.current) { setFailed(true); return undefined; }
      var map = L.map(host.current, { zoomControl: true, attributionControl: true, minZoom: 6, maxZoom: 15 });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 15, attribution: "© OpenStreetMap" }).addTo(map);
      map.fitBounds(GEO.overview.bounds);
      var layer = L.layerGroup().addTo(map), shade = L.layerGroup().addTo(map);
      EVENTS.forEach(function (ev) {
        var g = GEO.events[ev.id]; if (!g) return;
        var m = L.circleMarker(g.ll, { radius: 9, color: "#fff", weight: 2, fillColor: g.exact ? "#e5484d" : "#f2b705", fillOpacity: 1 });
        m.bindTooltip(ev.name, { permanent: true, direction: "right", offset: [8, 0], className: "sat-tip" });
        m.on("click", function () { st.current.pick(ev.id); });
        m.addTo(layer);
      });
      st.current.map = map; st.current.shade = shade;
      setTimeout(function () { map.invalidateSize(); }, 200);
      return function () { map.remove(); };
    }, []);
    useEffect(function () {
      st.current.pick = p.onPick;
      var map = st.current.map; if (!map) return;
      st.current.shade.clearLayers();
      var g = p.selectedId && GEO.events[p.selectedId];
      if (g) {
        var opt = g.exact ? { color: "#ffd24a", weight: 2, fillColor: "#ffd24a", fillOpacity: 0.3 } : { color: "#ffd24a", weight: 2, dashArray: "6 6", fillColor: "#ffd24a", fillOpacity: 0.18 };
        var c = L.circle(g.ll, Object.assign({ radius: g.r }, opt)).addTo(st.current.shade);
        if (!g.exact) c.bindTooltip("추정 해역", { permanent: true, direction: "center", className: "sat-est" });
        map.flyTo(g.ll, g.z, { duration: 1.2 });
      } else map.flyToBounds(GEO.overview.bounds, { duration: 1.2 });
    }, [p.selectedId]);
    if (failed) return e("p", { className: "note" }, "지도 라이브러리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.");
    return e("div", { className: "satwrap" }, e("div", { ref: host, className: "satmap", role: "region", "aria-label": "남해안 지도" }),
      e("p", { className: "mapnote2" }, "지도 위에 해전 위치를 표시했어요. 빨간 점은 위치가 비교적 알려진 곳, 노란 점은 정확한 지점을 알기 어려워 ‘추정 해역’으로 표시한 곳이에요."));
  }
  function MapScreen(p) {
    var sel = p.sel && EV[p.sel];
    return e("div", { className: "screen" }, e("h2", null, "지도에서 해전 보기"),
      e("p", { className: "note" }, "해전을 누르면 지도가 그 해역으로 이동해요. 지도를 손가락으로 움직이고 확대할 수도 있어요."),
      e(SatMap, { selectedId: p.sel, onPick: p.setSel }),
      e("div", { className: "chips" }, e("button", { className: "chip" + (!sel ? " on" : ""), "aria-pressed": !sel, onClick: function () { p.setSel(null); } }, "전체 지도")),
      sel ? e("div", { className: "card preview", "aria-live": "polite" }, e("h3", null, sel.name), e("p", { className: "small" }, sel.dateText + " · " + sel.placeText + (sel.areaEst ? " (지도의 해역은 추정)" : "")), e("p", null, sel.summary),
        [["why", "왜 여기에서 싸웠을까?"], ["what", "무슨 일이 벌어졌을까?"], ["after", "그 뒤 뭐가 달라졌을까?"]].map(function (k) {
          var items = visList(sel.sections[k[0]]);
          return items.length ? e("section", { key: k[0], className: "story" }, e("h4", null, k[1]), items.map(function (it, j) { return e(Para, { key: j, item: it }); })) : null;
        }),
        SCENES[sel.id] ? e(Btn, { kind: "gold", onClick: function () { p.go("scene", { id: sel.id }); } }, "▶ 전투 장면 보기") : null,
        e(Btn, { kind: "primary", onClick: function () { p.go("detail", { id: sel.id }); } }, "상세 보기")) : e("p", { className: "note" }, "아래에서 해전을 골라 보세요."),
      e("div", { className: "chips" }, EVENTS.map(function (x) { return e("button", { key: x.id, className: "chip" + (x.id === p.sel ? " on" : ""), "aria-pressed": x.id === p.sel, onClick: function () { p.setSel(x.id); } }, x.name); })));
  }


  /* ---------- 전투 장면 재생 (위성지도 + 배 방향) ---------- */
  var SCENES = window.HISTORY_SCENES || {};
  function angDiff(a, b) { return ((b - a + 540) % 360) - 180; }
  /* 조선 배는 판옥선 위에서 본 모양(납작한 뱃머리, 2층 판옥, 노), 일본 배는 뾰족한 배 모양 */
  var PANOK = '<svg viewBox="0 0 22 30"><path class="oar" d="M3 11 L0.5 10 M3 15 L0.5 14 M3 19 L0.5 18 M3 23 L0.5 22 M19 11 L21.5 10 M19 15 L21.5 14 M19 19 L21.5 18 M19 23 L21.5 22"/><path class="h" d="M5 6 L17 6 Q19 6 19 9 L19 23 Q19 27.5 16 29 L6 29 Q3 27.5 3 23 L3 9 Q3 6 5 6 Z"/><rect class="dk" x="6" y="12" width="10" height="11" rx="1.2"/><path class="dk" d="M8 14.5 H14 M8 17.5 H14 M8 20.5 H14"/><path d="M11 0.8 L16 6 L6 6 Z" fill="#fff" fill-opacity=".95"/></svg>';
  var JPSHIP = '<svg viewBox="0 0 22 30"><path class="h" d="M11 1 L19 11 L17 28 L5 28 L3 11 Z"/><path d="M11 1 L15 8 L7 8 Z" fill="#fff" fill-opacity=".92"/></svg>';
  var TURTLE = '<svg viewBox="0 0 22 30"><path class="oar" d="M3 11 L0.5 10 M3 15 L0.5 14 M3 19 L0.5 18 M3 23 L0.5 22 M19 11 L21.5 10 M19 15 L21.5 14 M19 19 L21.5 18 M19 23 L21.5 22"/><path class="h" d="M11 5.5 Q19.5 6 19.5 15 L19 23 Q18 29 11 29 Q4 29 3 23 L2.5 15 Q2.5 6 11 5.5 Z"/><path class="dk" d="M11 8 L11 27 M6 12 L16 12 M5.5 17 L16.5 17 M6 22 L16 22"/><circle cx="11" cy="3.2" r="2.6" fill="#fff" fill-opacity=".95"/></svg>';
  function shipHtml(s) {
    return '<div class="ship ' + s.side + (s.flag ? " flag" : "") + (s.st ? " " + s.st : "") + '">' + (s.side === "joseon" || s.side === "ming" ? (s.turtle ? TURTLE : PANOK) : JPSHIP) + '</div>';
  }
  function bearingOf(a, b) { var dy = b[0] - a[0], dx = (b[1] - a[1]) * Math.cos(a[0] * Math.PI / 180); return (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360; }
  function sceneRefs(sc) {
    var ids = []; if (sc.src) ids.push(sc.src);
    (sc.refs || []).forEach(function (r) { if (ids.indexOf(r) < 0) ids.push(r); });
    sc.steps.forEach(function (st) { st.text.forEach(function (t) { if (t.src && ids.indexOf(t.src) < 0) ids.push(t.src); }); });
    return ids;
  }
  function Refs(p) {
    var list = p.ids.map(function (id) { return SRC[id]; }).filter(Boolean);
    if (!list.length) return null;
    return e("section", { className: "foot refs" }, e("h4", null, "참고문헌"),
      e("ol", { className: "reflist" }, list.map(function (s2) {
        return e("li", { key: s2.id }, e("span", null, (s2.author ? s2.author + ", " : "") + "「" + s2.title + "」 " + (s2.org ? s2.org + " " : "")), s2.url ? e("a", { href: s2.url, target: "_blank", rel: "noopener noreferrer" }, "↗ 열람") : null);
      })));
  }
  function Scene(p) {
    var sc = SCENES[p.id], ev = EV[p.id], host = useRef(null), st = useRef({ ships: {} }), _i = useState(0), idx2 = _i[0], setIdx = _i[1], _a = useState(false), auto = _a[0], setAuto = _a[1], _f = useState(false), failed = _f[0], setFailed = _f[1];
    useEffect(function () {
      var L = window.L; if (!L || !host.current) { setFailed(true); return undefined; }
      var map = L.map(host.current, { zoomControl: true, minZoom: 6, maxZoom: 16, zoomSnap: 0.5 });
      function sizeShips() { var z = map.getZoom(), w = z >= 14.5 ? 24 : z >= 13.5 ? 19 : z >= 12.5 ? 16 : z >= 11.5 ? 13 : 11; host.current.style.setProperty("--sw", w + "px"); host.current.style.setProperty("--sh", Math.round(w * 1.35) + "px"); }
      map.on("zoom", sizeShips); sizeShips();
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 16, attribution: "© OpenStreetMap" }).addTo(map);
      var first = sc.steps[0].view; map.setView(first.center, first.zoom);
      st.current.map = map; st.current.lines = L.layerGroup().addTo(map); st.current.labels = L.layerGroup().addTo(map);
      setTimeout(function () { map.invalidateSize(); }, 200);
      return function () { if (st.current.raf) window.cancelAnimationFrame(st.current.raf); map.remove(); st.current.ships = {}; st.current.map = null; };
    }, []);
    useEffect(function () {
      var S = st.current, map = S.map, L = window.L; if (!map) return undefined;
      var step = sc.steps[idx2], targets = {}, from = {}, id;
      step.ships.forEach(function (s) { targets[s.id] = s; });
      /* 새 배 만들기 / 사라질 배 */
      step.ships.forEach(function (s) {
        var m = S.ships[s.id];
        if (!m) { m = L.marker(s.ll, { icon: L.divIcon({ className: "shipwrap", html: shipHtml(s), iconSize: [0, 0], iconAnchor: [0, 0] }), interactive: false, keyboard: false }).addTo(map); m._hd = s.hd; S.ships[s.id] = m; m._born = true; }
        else if (m._icon && m._icon.firstChild) { m._icon.firstChild.className = "ship " + s.side + (s.flag ? " flag" : "") + (s.st ? " " + s.st : ""); }
      });
      Object.keys(S.ships).forEach(function (sid) { var m = S.ships[sid]; if (!targets[sid]) { if (m._icon) m._icon.style.opacity = 0; m._gone = true; } else { if (m._icon) m._icon.style.opacity = 1; m._gone = false; } from[sid] = { ll: m.getLatLng(), hd: m._hd }; });
      /* 선·글자 */
      S.lines.clearLayers(); S.labels.clearLayers();
      if (step.overlay) { try { L.imageOverlay(step.overlay.src, step.overlay.bounds, { opacity: step.overlay.opacity || 0.5, interactive: false }).addTo(S.lines); } catch (err) {} }
      (step.lines || []).forEach(function (ln) {
        var col = ln.side === "japan" ? "#ff6b6b" : ln.side === "ming" ? "#3ddc84" : "#ffd24a";
        if (ln.kind === "formation") L.polyline(ln.pts, { color: "#ffd24a", weight: 3, opacity: .9 }).addTo(S.lines);
        else {
          L.polyline(ln.pts, { color: col, weight: 3, opacity: .9, dashArray: "8 8" }).addTo(S.lines);
          var a = ln.pts[ln.pts.length - 2], b = ln.pts[ln.pts.length - 1];
          L.marker(b, { icon: L.divIcon({ className: "shipwrap", html: '<div class="arrowhd" style="transform:rotate(' + bearingOf(a, b) + 'deg);color:' + col + '">▲</div>', iconSize: [20, 20], iconAnchor: [10, 10] }), interactive: false }).addTo(S.lines);
        }
        if (ln.label) { var mid = ln.kind === "formation" ? ln.pts[0] : ln.pts[Math.floor(ln.pts.length / 2)]; L.marker(mid, { icon: L.divIcon({ className: "sclabel", html: ln.label, iconSize: [90, 16], iconAnchor: [-6, 8] }), interactive: false }).addTo(S.labels); }
      });
      (step.labels || []).forEach(function (lb) { L.marker(lb.ll, { icon: L.divIcon({ className: "sclabel big", html: lb.text, iconSize: [110, 18], iconAnchor: [55, 9] }), interactive: false }).addTo(S.labels); });
      if (step.current) {
        var c = step.current;
        L.marker(c.ll, { icon: L.divIcon({ className: "shipwrap", html: '<div class="cur" style="transform:rotate(' + (c.still ? 0 : c.hd - 90) + 'deg)">' + (c.still ? "●" : "➤") + '</div>', iconSize: [26, 26], iconAnchor: [13, 13] }), interactive: false }).addTo(S.labels);
        L.marker(c.ll, { icon: L.divIcon({ className: "sclabel cur2", html: c.text, iconSize: [120, 16], iconAnchor: [60, -10] }), interactive: false }).addTo(S.labels);
      }
      map.flyTo(step.view.center, step.view.zoom, { duration: 1.3 });
      /* 배 움직임 */
      var t0 = null, reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, dur = reduce ? 1 : 1500;
      if (S.raf) window.cancelAnimationFrame(S.raf);
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var t = Math.min(1, (ts - t0) / dur), k = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        Object.keys(targets).forEach(function (sid) {
          var m = S.ships[sid], f = from[sid], g = targets[sid]; if (!m) return;
          if (m._born) { m.setLatLng(g.ll); m._hd = g.hd; if (m._icon) { m._icon.firstChild.style.transform = "rotate(" + g.hd + "deg)"; } return; }
          var la = f.ll.lat + (g.ll[0] - f.ll.lat) * k, ln2 = f.ll.lng + (g.ll[1] - f.ll.lng) * k, hd = f.hd + angDiff(f.hd, g.hd) * k;
          m.setLatLng([la, ln2]); m._hd = hd; if (m._icon && m._icon.firstChild) m._icon.firstChild.style.transform = "rotate(" + hd + "deg)";
        });
        if (t < 1) S.raf = window.requestAnimationFrame(frame); else { Object.keys(targets).forEach(function (sid) { if (S.ships[sid]) { S.ships[sid]._born = false; S.ships[sid]._hd = targets[sid].hd; } }); }
      }
      S.raf = window.requestAnimationFrame(frame);
      return undefined;
    }, [idx2]);
    useEffect(function () {
      if (!auto) return undefined;
      var h = window.setInterval(function () { setIdx(function (i) { if (i >= sc.steps.length - 1) { setAuto(false); return i; } return i + 1; }); }, 9000);
      return function () { window.clearInterval(h); };
    }, [auto]);
    var step = sc.steps[idx2];
    return e("div", { className: "screen" }, e("h2", null, sc.title),
      e("p", { className: "note" }, "단계를 넘기면 배가 움직여요. 지도는 손가락으로 움직이고 확대할 수 있어요."),
      failed ? e("p", { className: "note" }, "지도 라이브러리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.") : e("div", { ref: host, className: "satmap tall", role: "region", "aria-label": sc.title + " 위성지도" }),
      e("div", { className: "legend2" }, e("span", null, e("i", { className: "lg-j" }), "조선 판옥선"), e("span", null, e("i", { className: "lg-f" }), "이순신 지휘선"), e("span", null, e("i", { className: "lg-j" }), "거북선(둥근 등딱지·용머리)"), e("span", null, e("i", { className: "lg-e" }), "일본 배"), (p.id === "noryang" ? e("span", null, e("i", { className: "lg-m" }), "명나라 배") : null), e("span", null, "▲ 뱃머리 방향")),
      e("div", { className: "stepbar" },
        e(Btn, { disabled: idx2 === 0, onClick: function () { setAuto(false); setIdx(idx2 - 1); } }, "‹ 이전"),
        e("span", { className: "stepno" }, (idx2 + 1) + " / " + sc.steps.length),
        e(Btn, { disabled: idx2 === sc.steps.length - 1, onClick: function () { setAuto(false); setIdx(idx2 + 1); } }, "다음 ›")),
      e("div", { className: "chips" }, sc.steps.map(function (s2, i) { return e("button", { key: i, className: "chip" + (i === idx2 ? " on" : ""), "aria-pressed": i === idx2, onClick: function () { setAuto(false); setIdx(i); } }, String(i + 1)); })),
      e("div", { className: "card preview", "aria-live": "polite" }, e("h3", null, step.title),
        step.text.map(function (t, i) { return t.kind === "doc" ? e("p", { key: i, className: "para" }, t.t) : e("p", { key: i, className: "sketchnote" }, "🖼 " + t.t); }),
        step.figure ? e("figure", { className: "figure" }, e("img", { src: step.figure.src, alt: step.figure.alt || "" }), e("figcaption", null, step.figure.caption)) : null),
      e("p", { className: "note" }, sc.note),
      e(Btn, { kind: "primary", onClick: function () { p.go("detail", { id: p.id }); } }, ev.name + " 상세 보기"),
      e(Refs, { ids: sceneRefs(sc) }));
  }

  function MapLinks(p) {
    var q = D.mapQueries && D.mapQueries[p.id]; if (!q) return null;
    var enc = encodeURIComponent(q);
    return e("div", { className: "maplinks" }, e("p", { className: "note" }, "실제 지도에서 위치를 확인해 보세요. 지도 앱에서 ‘위성’ 보기를 켤 수 있어요. 검색은 지명 기준이라 정확한 해전 지점과는 다를 수 있어요."),
      e("div", { className: "chips" },
        e("a", { className: "btn", href: "https://map.naver.com/p/search/" + enc, target: "_blank", rel: "noopener noreferrer" }, "네이버 지도 ↗"),
        e("a", { className: "btn", href: "https://www.google.com/maps/search/?api=1&query=" + enc, target: "_blank", rel: "noopener noreferrer" }, "구글 지도 ↗")));
  }

  /* ---------- 해전 상세 ---------- */
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
  function Quiz(p) {
    var q = p.q, order = useMemo(function () { return q.options.map(function (_, i) { return i; }).sort(function (a, b) { return hash(p.id + a) - hash(p.id + b); }); }, [p.id]);
    var _c = useState(null), ch = _c[0], setCh = _c[1];
    return e("div", { className: "card quiz" }, e("h3", null, "이해 확인 질문"), e("p", { className: "q" }, q.q),
      order.map(function (oi) {
        var picked = ch === oi, right = oi === q.answer;
        return e("button", { key: oi, className: "opt" + (ch !== null && right ? " right" : "") + (picked && !right ? " wrong" : ""), disabled: ch !== null, onClick: function () { setCh(oi); } }, q.options[oi], ch !== null && right ? " ✔ 정답" : "", picked && !right ? " ✖" : "");
      }),
      ch !== null ? e("div", { className: "answer", "aria-live": "polite" }, e("strong", null, ch === q.answer ? "맞아요! " : "아쉬워요. "), q.why, e("div", null, e(Btn, { onClick: function () { setCh(null); } }, "다시 풀기"))) : null);
  }
  function Detail(p) {
    var ev = EV[p.id], phase = "during", _f = useState(null), fp = _f[0], setFp = _f[1];
    var _s = useState(false), showSrc = _s[0], setShowSrc = _s[1], _d = useState(false), deep = _d[0], setDeep = _d[1];
    var i = EVENTS.indexOf(ev), prev = EVENTS[i - 1], next = EVENTS[i + 1];
    useEffect(function () { p.setSel(ev.id); p.setLast({ type: "event", id: ev.id }); }, [ev.id]);
        var srcIds = []; ev.claims.forEach(function (c) { if (srcIds.indexOf(c.src) < 0) srcIds.push(c.src); });
    return e("div", { className: "screen detail" },
      e("div", { className: "dhead" }, e("h2", { id: "dtitle" }, ev.name),
        e("p", { className: "dmeta" }, "📅 " + ev.dateText), e("p", { className: "dmeta" }, "📍 " + ev.placeText), e("p", { className: "oneline" }, ev.summary)),
      e(MapView, { mode: "detail", events: EVENTS, event: ev, phase: phase, focusPlace: fp }),
      SCENES[ev.id] ? e(Btn, { kind: "primary", onClick: function () { p.go("scene", { id: ev.id }); } }, "▶ 전투 장면 보기 (지도)") : null,
      e("div", { className: "card phase" },
        e("h4", null, "병력·선박 수"),
        e("ul", null, ev.forces.filter(ok).map(function (f, j) { return e("li", { key: j }, e(SideIcon, { side: f.side }), " " + f.label + ": " + f.count); }))),
      [["why", "왜 여기에서 싸웠을까?"], ["what", "무슨 일이 벌어졌을까?"], ["after", "그 뒤 뭐가 달라졌을까?"]].map(function (k) {
        return e("section", { key: k[0], className: "story" }, e("h3", null, k[1]), onlyOk(ev.sections[k[0]]).map(function (it, j) { return e(Para, { key: j, item: it }); }));
      }),
      ev.lifeScene && ok(ev.lifeScene) ? e("div", { className: "scene" }, e("h4", null, "삶의 장면 · " + ev.lifeScene.title), e(Para, { item: ev.lifeScene })) : null,
      e("div", { className: "navrow" },
        e(Btn, { disabled: !prev, onClick: function () { p.replace("detail", { id: prev.id }); } }, prev ? "← 이전 해전: " + prev.name : "이전 해전 없음"),
        e(Btn, { disabled: !next, onClick: function () { p.replace("detail", { id: next.id }); } }, next ? "다음 해전: " + next.name + " →" : "다음 해전 없음")),
      e(Btn, { kind: "gold", onClick: function () { p.go("life", { chapter: ev.chapter }); } }, "이때 이순신의 삶 보기"),
      e("section", { className: "foot" },
        e("button", { className: "fold", "aria-expanded": showSrc, onClick: function () { setShowSrc(!showSrc); } }, "참고문헌 " + (showSrc ? "▲" : "▼")),
        showSrc ? e("div", { className: "foldbody srcs" },
          srcIds.map(function (id) {
            var s2 = SRC[id];
            return e("div", { key: id, className: "srcbox" }, e("strong", null, s2.title), s2.url ? e("p", { className: "small" }, e("a", { href: s2.url, target: "_blank", rel: "noopener noreferrer" }, "자료 열어보기 ↗")) : null);
          })) : null,
        e("h4", null, "함께 등장한 인물"),
        e("div", { className: "chips" }, ev.participants.map(function (pp) {
          var per = PE[pp.id];
          return e("button", { key: pp.id, className: "chip person", onClick: function () { p.go("person", { id: pp.id }); } }, e(SideIcon, { side: per.side }), " " + per.name + " · " + pp.role); })),
        e("h4", null, "관련 장소"),
        e("div", { className: "chips" }, ev.placeIds.map(function (id) {
          return e("button", { key: id, className: "chip" + (fp === id ? " on" : ""), "aria-pressed": fp === id, onClick: function () { setFp(fp === id ? null : id); } }, PL[id].name); })),
        fp ? e("div", { className: "card small", "aria-live": "polite" }, e("strong", null, PL[fp].name), " — 지금의 " + PL[fp].modern + ". " + PL[fp].note) : null));
  }

  /* ---------- 인물 ---------- */
  function Person(p) {
    var per = PE[p.id], evs = EVENTS.filter(function (x) { return x.participants.some(function (pp) { return pp.id === per.id; }); });
    return e("div", { className: "screen" }, e("h2", null, per.name), e(SideChip, { side: per.side }), e("p", { className: "dmeta" }, per.title),
      e("p", { className: "para" }, per.bio), 
      e("h4", null, "관련 사건"),
      evs.length ? evs.map(function (x) {
        var role = x.participants.filter(function (pp) { return pp.id === per.id; })[0].role;
        return e("button", { key: x.id, className: "row", onClick: function () { p.go("detail", { id: x.id }); } }, e("strong", null, x.name), e("span", { className: "small" }, x.dateText + " · " + role));
      }) : e("p", { className: "note" }, "아직 연결된 사건이 없어요."),
    );
  }

  /* ---------- 앱 ---------- */
  var TITLES = { home: "이순신과 임진왜란", life: "이순신의 삶", timeline: "연표", battles: "해전 목록", map: "지도", detail: "해전 상세", scene: "전투 장면", person: "인물", sources: "자료 현황" };
  function App() {
    var _n = useState([{ s: "home", params: {} }]), stack = _n[0], setStack = _n[1];
    var _sel = useState(null), sel = _sel[0], setSel = _sel[1];
    var _l = useState(function () { try { return JSON.parse(localStorage.getItem("ysm-last")); } catch (x) { return null; } }), last = _l[0], setLastS = _l[1];
    function setLast(v) { setLastS(v); try { localStorage.setItem("ysm-last", JSON.stringify(v)); } catch (x) { } }
    var cur = stack[stack.length - 1];
    function go(s, params) { setStack(stack.concat([{ s: s, params: params || {} }])); }
    function replace(s, params) { setStack(stack.slice(0, -1).concat([{ s: s, params: params || {} }])); }
    function tab(s) { setStack([{ s: s, params: {} }]); }
    function back() { if (stack.length > 1) setStack(stack.slice(0, -1)); }
    useEffect(function () { window.scrollTo(0, 0); }, [stack.length, cur.params && cur.params.id]);
    var key = cur.s + (cur.params.id || cur.params.chapter || "") + stack.length;
    var body;
    if (cur.s === "home") body = e(Home, { go: go, last: last });
    else if (cur.s === "life") body = e(Life, { key: key, go: go, params: cur.params, setLast: setLast });
    else if (cur.s === "timeline") body = e(Timeline, { go: go });
    else if (cur.s === "battles") body = e(Battles, { go: go, sel: sel, setSel: setSel });
    else if (cur.s === "map") body = e(MapScreen, { go: go, sel: sel, setSel: setSel });
    else if (cur.s === "scene") body = e(Scene, { key: key, id: cur.params.id, go: go });
    else if (cur.s === "detail") body = e(Detail, { key: key, id: cur.params.id, go: go, replace: replace, setSel: setSel, setLast: setLast });
    else if (cur.s === "person") body = e(Person, { id: cur.params.id, go: go });
    else body = e(Home, { go: go, last: last });
    var navs = [["home", "홈"], ["life", "일대기"], ["timeline", "연표"], ["battles", "해전"], ["map", "지도"]];
    var active = cur.s === "detail" ? "battles" : cur.s === "scene" ? "map" : cur.s;
    return e("div", { className: "app" },
      e("header", { className: "top" }, stack.length > 1 ? e("button", { className: "back", onClick: back, "aria-label": "뒤로" }, "‹ 뒤로") : e("span", { className: "back ph" }), e("span", { className: "ttl" }, TITLES[cur.s])),
      e("main", null, body),
      e("nav", { className: "bottom", "aria-label": "주 메뉴" }, navs.map(function (n) { return e("button", { key: n[0], className: active === n[0] ? "on" : "", "aria-current": active === n[0] ? "page" : null, onClick: function () { tab(n[0]); } }, n[1]); })));
  }
  RD.createRoot(document.getElementById("root")).render(e(App));
})();
