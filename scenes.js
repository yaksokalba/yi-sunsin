/* 전투 장면 데이터 — 위성지도 위에서 단계별로 재생한다.
   kind "doc": 문헌에서 발췌한 내용(src = data.js 의 출처 ID), "sketch": 배 위치·방향을 보여 주려고 그린 개략.
   좌표(위도,경도)·뱃머리 방향(hd, 북=0°, 시계방향)은 문헌에 없어서 지명 기준으로 어림한 값이다. 위성지도로 보고 고쳐 쓴다. */
(function () {
  function seg(a, b, n) { var r = [], i, t; for (i = 0; i < n; i++) { t = n === 1 ? 0.5 : i / (n - 1); r.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } return r; }
  function bearing(a, b) { var dy = b[0] - a[0], dx = (b[1] - a[1]) * Math.cos(a[0] * Math.PI / 180); return (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360; }
  function arc(c, rx, ry, n) { var r = [], i, t; for (i = 0; i < n; i++) { t = Math.PI * (n === 1 ? 0.5 : i / (n - 1)); r.push([c[0] - ry * Math.sin(t), c[1] - rx * Math.cos(t)]); } return r; }
  function jit(i, k) { return Math.sin(i * 12.9898 + k * 78.233) * 43758.5453 % 1; }
  function fleet(prefix, pts, hd, side, extra) {
    return pts.map(function (p, i) {
      var h = typeof hd === "function" ? hd(p, i) : hd, o = { id: prefix + (i + 1), side: side, ll: p, hd: h };
      if (extra) Object.keys(extra).forEach(function (k) { o[k] = typeof extra[k] === "function" ? extra[k](i) : extra[k]; });
      return o;
    });
  }
  function S(arr) { return [].concat.apply([], arr); }
  function d(t, src) { return { kind: "doc", t: t, src: src }; }
  function k(t) { return { kind: "sketch", t: t }; }

  /* ───────── 한산도대첩 (1592년 7월 8일) ───────── */
  var J_ANCH = seg([34.842, 128.468], [34.868, 128.478], 12);          // 견내량 안 일본 배(대표 표시)
  var HS_MAIN = seg([34.790, 128.436], [34.790, 128.496], 11);          // 한산 앞바다 조선 본대(대표 표시)
  var HS_FLAG = [34.797, 128.466];
  var ARC = arc([34.812, 128.466], 0.028, 0.012, 11);
  var T = [34.826, 128.466];
  function hansanShips(step) {
    var main = function (pts, hd, over) { return fleet("j", pts, hd, "joseon", over); };
    if (step === 1) return S([fleet("j", seg([34.930, 127.850], [34.950, 127.885], 11), 150, "joseon"), [{ id: "jf", side: "joseon", flag: true, ll: [34.940, 127.870], hd: 150 }]]);
    if (step === 2) return S([fleet("j", seg([34.745, 128.270], [34.752, 128.305], 11), 90, "joseon"), [{ id: "jf", side: "joseon", flag: true, ll: [34.748, 128.288], hd: 90 }]]);
    if (step === 3) return S([main(HS_MAIN, 0), [{ id: "jf", side: "joseon", flag: true, ll: HS_FLAG, hd: 0 }], fleet("e", J_ANCH, 200, "japan")]);
    if (step === 4) {   // 판옥선 몇 척이 먼저 견내량으로 올라가 공격
      var m = HS_MAIN.slice(); var lure = [[34.832, 128.462], [34.834, 128.469], [34.830, 128.475]];
      return S([fleet("j", m.slice(3), 0, "joseon", {}).map(function (s, i) { s.id = "j" + (i + 4); return s; }), [{ id: "jf", side: "joseon", flag: true, ll: HS_FLAG, hd: 0 }],
        lure.map(function (p, i) { return { id: "j" + (i + 1), side: "joseon", ll: p, hd: 0 }; }), fleet("e", J_ANCH, 190, "japan")]);
    }
    if (step === 5) {   // 물러나며 유인, 일본 배가 쫓아 나옴
      var lure2 = [[34.812, 128.458], [34.814, 128.465], [34.810, 128.471]];
      var jp = seg([34.818, 128.456], [34.846, 128.478], 12);
      return S([fleet("j", HS_MAIN.slice(3), 0, "joseon").map(function (s, i) { s.id = "j" + (i + 4); return s; }), [{ id: "jf", side: "joseon", flag: true, ll: HS_FLAG, hd: 0 }],
        lure2.map(function (p, i) { return { id: "j" + (i + 1), side: "joseon", ll: p, hd: 180 }; }), fleet("e", jp, 180, "japan")]);
    }
    if (step === 6) {   // 학익진
      var pts = ARC.slice(0, 11), jp2 = seg([34.812, 128.452], [34.834, 128.478], 12);
      return S([fleet("j", pts, function (p) { return bearing(p, T); }, "joseon"), [{ id: "jf", side: "joseon", flag: true, ll: [34.806, 128.466], hd: 0 }], fleet("e", jp2, 180, "japan")]);
    }
    /* step 7: 결과 */
    var pts7 = ARC.slice(0, 11), jp3 = seg([34.810, 128.454], [34.830, 128.478], 12);
    return S([fleet("j", pts7, function (p) { return bearing(p, T); }, "joseon"), [{ id: "jf", side: "joseon", flag: true, ll: [34.807, 128.466], hd: 0 }],
      fleet("e", jp3, function (p, i) { return (150 + jit(i, 3) * 120 + 360) % 360; }, "japan", { st: function (i) { return i % 4 === 3 ? "flee" : "sunk"; } })]);
  }
  var HS_VIEW_W = { center: [34.822, 128.466], zoom: 12.5 };
  var hansan = {
    id: "hansan", title: "한산도대첩 — 학익진", src: "S2",
    note: "배의 위치·방향과 배 수(대표로 11~12척만 그림)는 이해를 돕는 개략이에요. 문헌에는 ‘판옥선 5~6척이 먼저 공격하고 물러남’, ‘학익진으로 둘러쌈’처럼 움직임만 나와요.",
    steps: [
      { title: "① 55척이 모이다 (7월 5~6일)", view: { center: [34.90, 128.10], zoom: 9 }, ships: hansanShips(1), labels: [{ ll: [34.945, 127.862], text: "노량" }],
        text: [d("문헌에서 발췌한 내용에 따르면 7월 5일 이순신과 이억기는 전라좌·우도의 배 48척을 여수 앞바다에 모아 함께 훈련했어요. 6일에는 노량에서 원균의 배 7척이 합쳐져 모두 55척이 되었어요.", "S2"), k("그림의 배는 대표로 그린 거예요.")] },
      { title: "② 일본 배가 견내량에 있다는 소식 (7월 7일)", view: { center: [34.80, 128.36], zoom: 10 }, ships: hansanShips(2), labels: [{ ll: [34.752, 128.262], text: "당포 앞바다" }, { ll: [34.860, 128.490], text: "견내량" }],
        text: [d("문헌에서 발췌한 내용에 따르면 7일 당포 앞바다에서 목동 김천손에게 일본 전선 70여 척이 견내량에 있다는 소식을 들었어요.", "S2")] },
      { title: "③ 한산섬 앞바다에서 확인 (7월 8일)", view: HS_VIEW_W, ships: hansanShips(3), labels: [{ ll: [34.856, 128.492], text: "견내량" }, { ll: [34.778, 128.466], text: "한산섬 앞바다" }],
        text: [d("문헌에서 발췌한 내용에 따르면 8일 한산섬 앞바다에서 일본 수군을 확인했어요. 와키자카가 이끄는 큰 배 36척, 중간 배 24척, 작은 배 13척, 모두 73척이었어요.", "S2"), k("일본 배는 견내량 안쪽에 머물러 있는 모습으로 그렸어요.")] },
      { title: "④ 판옥선 몇 척이 먼저 공격", view: HS_VIEW_W, ships: hansanShips(4), labels: [{ ll: [34.856, 128.492], text: "견내량" }],
        lines: [{ kind: "route", side: "joseon", pts: [[34.800, 128.466], [34.818, 128.466], [34.834, 128.466]], label: "먼저 공격" }],
        text: [d("문헌에서 발췌한 내용에 따르면 견내량은 좁고 암초가 많아서 판옥선이 자유롭게 움직이기 어려웠어요. 그래서 판옥선 5~6척으로 먼저 공격했어요.", "S2"), k("먼저 나간 배는 그림에서 3척으로 줄여 그렸어요.")] },
      { title: "⑤ 물러나며 넓은 바다로 끌어내다", view: HS_VIEW_W, ships: hansanShips(5), labels: [{ ll: [34.778, 128.466], text: "한산섬 앞바다" }],
        lines: [{ kind: "route", side: "joseon", pts: [[34.834, 128.466], [34.822, 128.465], [34.808, 128.464]], label: "물러나는 척" }, { kind: "route", side: "japan", pts: [[34.846, 128.478], [34.832, 128.472], [34.818, 128.460]], label: "쫓아옴" }],
        text: [d("문헌에서 발췌한 내용에 따르면 먼저 공격한 배들은 한산섬 쪽으로 물러나며 일본 배를 유인했어요.", "S2")] },
      { title: "⑥ 학익진으로 둘러싸다", view: HS_VIEW_W, ships: hansanShips(6), lines: [{ kind: "formation", side: "joseon", pts: ARC.slice(0, 11), label: "학익진" }],
        text: [d("문헌에서 발췌한 내용에 따르면 일본 배가 쫓아오자 모든 전선이 학익진을 펼쳐 공격했어요. 학익진은 학이 날개를 펼친 모양으로 적을 둘러싸는 진형이에요. 지자총통·현자총통 같은 대포를 쏘며 돌진했어요.", "S2"), k("날개 끝은 일본 배 쪽을 향하고, 가운데는 뒤로 물러난 모양으로 그렸어요. 뱃머리는 모두 적을 향해요.")] },
      { title: "⑦ 결과", view: HS_VIEW_W, ships: hansanShips(7), lines: [{ kind: "formation", side: "joseon", pts: ARC.slice(0, 11), label: "학익진" }],
        text: [d("문헌에서 발췌한 내용에 따르면 일본 배 47척을 부수고 12척을 빼앗았어요. 일본군 400여 명은 배를 버리고 육지로 달아났고, 조선은 사상자는 있었지만 잃은 배는 없었다고 해요.", "S2"), d("한산도대첩은 임진왜란 3대첩으로 꼽히고, 일본 수군의 주력이 꺾이면서 바다를 통한 일본의 계획이 막혔어요. 부순 배의 수는 자료마다 달라서 이 문헌의 설명을 따랐어요.", "S2"), k("회색 배는 부서진 배, 연한 배는 달아나는 배를 뜻해요.")] }
    ]
  };

  /* ───────── 명량대첩 (1597년 9월 16일) ─────────
     좌표는 위성 캡처에서 바다·육지를 읽어 배가 바다 위에만 오도록 정한 값이다(개략). */
  var MJ = {
    line: [[34.58070, 126.30493], [34.58014, 126.30431], [34.57958, 126.30369], [34.57901, 126.30306], [34.57845, 126.30244], [34.57788, 126.30181], [34.57732, 126.30119], [34.57675, 126.30056], [34.57619, 126.29994], [34.57562, 126.29931], [34.57506, 126.29869], [34.57450, 126.29807]],
    hdJ: 132, flag: [34.57652, 126.30294],
    bp: [[34.54010, 126.35550], [34.53952, 126.35604], [34.54013, 126.35718], [34.53915, 126.35753], [34.53777, 126.35767], [34.53718, 126.35821], [34.53660, 126.35875], [34.53602, 126.35929], [34.53543, 126.35983], [34.53485, 126.36038], [34.53427, 126.36092], [34.53368, 126.36146], [34.53310, 126.36200]],
    adv: [[34.57872, 126.30346], [34.57376, 126.30317]],
    J3: [{ ll: [34.54947, 126.37315], hd: 284 }, { ll: [34.55036, 126.37106], hd: 284 }, { ll: [34.54996, 126.36859], hd: 284 }, { ll: [34.55080, 126.36648], hd: 284 }, { ll: [34.55172, 126.36440], hd: 284 }, { ll: [34.55138, 126.36195], hd: 284 }, { ll: [34.55213, 126.35982], hd: 280 }, { ll: [34.55301, 126.35769], hd: 280 }, { ll: [34.55262, 126.35528], hd: 280 }, { ll: [34.55314, 126.35307], hd: 280 }, { ll: [34.55407, 126.35095], hd: 280 }, { ll: [34.55334, 126.34849], hd: 279 }, { ll: [34.55406, 126.34631], hd: 279 }, { ll: [34.55478, 126.34413], hd: 279 }, { ll: [34.55426, 126.34172], hd: 279 }, { ll: [34.55491, 126.33953], hd: 279 }], J4: [{ ll: [34.55397, 126.34706], hd: 279 }, { ll: [34.55453, 126.34524], hd: 279 }, { ll: [34.55402, 126.34322], hd: 279 }, { ll: [34.55467, 126.34141], hd: 279 }, { ll: [34.55523, 126.33958], hd: 279 }, { ll: [34.55472, 126.33757], hd: 277 }, { ll: [34.55534, 126.33575], hd: 277 }, { ll: [34.55608, 126.33395], hd: 277 }, { ll: [34.55522, 126.33189], hd: 277 }, { ll: [34.55595, 126.33008], hd: 277 }, { ll: [34.55661, 126.32827], hd: 277 }, { ll: [34.55597, 126.32625], hd: 277 }, { ll: [34.55656, 126.32442], hd: 277 }, { ll: [34.55741, 126.32282], hd: 294 }, { ll: [34.55743, 126.32073], hd: 294 }, { ll: [34.55841, 126.31918], hd: 294 }], J5: [{ ll: [34.55635, 126.32631], hd: 277 }, { ll: [34.55706, 126.32462], hd: 277 }, { ll: [34.55653, 126.32261], hd: 294 }, { ll: [34.55763, 126.32126], hd: 294 }, { ll: [34.55859, 126.31984], hd: 294 }, { ll: [34.55832, 126.31773], hd: 294 }, { ll: [34.55945, 126.31641], hd: 294 }, { ll: [34.56066, 126.31536], hd: 311 }, { ll: [34.56086, 126.31320], hd: 311 }, { ll: [34.56226, 126.31234], hd: 311 }, { ll: [34.56366, 126.31146], hd: 311 }, { ll: [34.56432, 126.30970], hd: 338 }, { ll: [34.56580, 126.30940], hd: 338 }, { ll: [34.56715, 126.30872], hd: 338 }, { ll: [34.56833, 126.30753], hd: 338 }, { ll: [34.56986, 126.30737], hd: 338 }], J6: [{ ll: [34.55776, 126.32091], hd: 294 }, { ll: [34.55895, 126.31934], hd: 294 }, { ll: [34.55874, 126.31699], hd: 294 }, { ll: [34.55998, 126.31548], hd: 311 }, { ll: [34.56131, 126.31420], hd: 311 }, { ll: [34.56182, 126.31203], hd: 311 }, { ll: [34.56330, 126.31091], hd: 311 }, { ll: [34.56493, 126.31053], hd: 338 }, { ll: [34.56612, 126.30870], hd: 338 }, { ll: [34.56783, 126.30839], hd: 338 }, { ll: [34.56952, 126.30804], hd: 338 }, { ll: [34.57092, 126.30684], hd: 338 }, { ll: [34.57247, 126.30606], hd: 338 }, { ll: [34.57414, 126.30550], hd: 330 }, { ll: [34.57513, 126.30354], hd: 330 }, { ll: [34.57665, 126.30276], hd: 312 }], J7: [{ ll: [34.55235, 126.35832], hd: 280 }, { ll: [34.55299, 126.35639], hd: 280 }, { ll: [34.55246, 126.35421], hd: 280 }, { ll: [34.55325, 126.35232], hd: 280 }, { ll: [34.55400, 126.35042], hd: 280 }, { ll: [34.55341, 126.34824], hd: 279 }, { ll: [34.55406, 126.34631], hd: 279 }, { ll: [34.55476, 126.34438], hd: 279 }, { ll: [34.55426, 126.34223], hd: 279 }, { ll: [34.55482, 126.34028], hd: 279 }, { ll: [34.55538, 126.33833], hd: 279 }, { ll: [34.55504, 126.33622], hd: 277 }, { ll: [34.55550, 126.33424], hd: 277 }, { ll: [34.55626, 126.33231], hd: 277 }, { ll: [34.55560, 126.33016], hd: 277 }, { ll: [34.55615, 126.32819], hd: 277 }],
    CL: [[34.54910, 126.37500], [34.55210, 126.36000], [34.55360, 126.35000], [34.55510, 126.33800], [34.55660, 126.32400], [34.55960, 126.31600], [34.56360, 126.31050], [34.56760, 126.30850], [34.57260, 126.30600], [34.57610, 126.30350], [34.57910, 126.29950], [34.58110, 126.29500]], r2: [[34.53660, 126.35875], [34.54360, 126.35300], [34.55060, 126.34700]]
  };
  function mjJapan(arr2, f) { return arr2.map(function (o, i) { var s = { id: "e" + (i + 1), side: "japan", ll: o.ll, hd: o.hd }; if (f) { var x = f(i); if (x) s.st = x; } return s; }); }
  function mjJoseon(ll, hd, skipFirst) { return ll.map(function (p, i) { return { id: "j" + (i + 1), side: "joseon", ll: p, hd: hd }; }); }
  function myeongShips(step) {
    var flagAt = function (p, hd) { return [{ id: "jf", side: "joseon", flag: true, ll: p, hd: hd }]; };
    var NW = (MJ.hdJ + 180) % 360;
    if (step === 1) return S([mjJoseon(MJ.bp.slice(0, 12), 330), flagAt(MJ.bp[12], 330)]);
    if (step === 2) return S([mjJoseon(MJ.line, MJ.hdJ), flagAt(MJ.flag, MJ.hdJ)]);
    if (step === 3) return S([mjJoseon(MJ.line, MJ.hdJ), flagAt(MJ.flag, MJ.hdJ), mjJapan(MJ.J3)]);
    if (step === 4) return S([mjJoseon(MJ.line, MJ.hdJ), flagAt(MJ.flag, MJ.hdJ), mjJapan(MJ.J4)]);
    if (step === 5) return S([mjJoseon(MJ.line, MJ.hdJ), flagAt(MJ.flag, MJ.hdJ), mjJapan(MJ.J5.map(function (o, i) { return { ll: o.ll, hd: (o.hd + (jit(i, 5) - 0.5) * 150 + 360) % 360 }; }))]);
    if (step === 6) {
      var j = mjJoseon(MJ.line, MJ.hdJ); j[3] = { id: "j4", side: "joseon", ll: MJ.adv[0], hd: MJ.hdJ }; j[8] = { id: "j9", side: "joseon", ll: MJ.adv[1], hd: MJ.hdJ };
      return S([j, flagAt(MJ.flag, MJ.hdJ), mjJapan(MJ.J6.map(function (o, i) { return { ll: o.ll, hd: (o.hd + (jit(i, 7) - 0.5) * 160 + 360) % 360 }; }))]);
    }
    return S([mjJoseon(MJ.line, MJ.hdJ), flagAt(MJ.flag, MJ.hdJ), mjJapan(MJ.J7.map(function (o, i) { return { ll: o.ll, hd: (MJ.hdJ + (jit(i, 9) - 0.5) * 60 + 360) % 360 }; }), function (i) { return i % 3 === 0 ? "sunk" : null; })]);
  }
  var MV = { center: [34.570, 126.318], zoom: 13.5 };
  var myeongnyang = {
    id: "myeongnyang", title: "명량대첩 — 울돌목", src: "S3",
    note: "조선 배는 실제 수(13척)대로 그렸지만, 일본 배(133척)는 대표로 16척만 그렸어요. 위치와 방향은 개략이고, 문헌에 나온 움직임(일자로 길목을 막음, 물살이 바뀜, 돌진)만 따랐어요.",
    steps: [
      { title: "① 13척으로 벽파진에 머물다", view: { center: [34.538, 126.356], zoom: 14 }, ships: myeongShips(1), labels: [{ ll: [34.53460, 126.35050], text: "벽파진" }],
        text: [d("문헌에서 발췌한 내용에 따르면 칠천량 뒤 남은 배는 12척이고 백성이 가져온 1척을 더해 13척이 되었어요. 이순신은 이진과 어란포를 거쳐 8월 29일 벽파진으로 옮겼어요. 일본 수군이 밤에 여러 번 몰래 쳐들어왔지만 철저한 경계에 막혔어요.", "S3")] },
      { title: "② 우수영으로 옮기다 (9월 15일)", view: { center: [34.561, 126.328], zoom: 13 }, ships: myeongShips(2), labels: [{ ll: [34.53460, 126.35050], text: "벽파진" }, { ll: [34.58610, 126.29600], text: "우수영" }],
        lines: [{ kind: "route", side: "joseon", pts: MJ.r2.concat(MJ.CL.slice(3, 10)), label: "이동" }],
        text: [d("문헌에서 발췌한 내용에 따르면 이순신은 명량을 등지고 싸우는 것이 불리하다고 판단해 9월 15일 우수영으로 옮겼어요. 날짜는 자료마다 조금 달라요.", "S3")] },
      { title: "③ 일본 배 133척이 들어오다 (9월 16일)", view: { center: [34.558, 126.338], zoom: 13 }, ships: myeongShips(3), labels: [{ ll: [34.56880, 126.30550], text: "울돌목" }],
        lines: [{ kind: "route", side: "japan", pts: MJ.CL.slice(0, 10), label: "일본 수군 진입" }],
        text: [d("문헌에서 발췌한 내용에 따르면 9월 16일 이른 아침 일본 수군이 명량으로 들어왔어요. 당시 일본 전선은 133척으로 확인되었어요.", "S3"), k("일본 배는 대표로 16척만 그렸어요. 일본 배의 뱃머리는 울돌목 쪽(북서쪽)을 향해요.")] },
      { title: "④ 일자로 길목을 막다", view: MV, ships: myeongShips(4), lines: [{ kind: "formation", side: "joseon", pts: MJ.line, label: "일자진" }],
        current: { ll: MJ.CL[6], hd: 0, text: "물살 거의 멈춤", still: true },
        text: [d("문헌에서 발췌한 내용에 따르면 이순신은 맨 앞에 서서 출전했고, 명량으로 들어서며 배를 일자로 늘어세워 일본 배가 지나가지 못하게 막았어요. 이때 바닷물의 흐름은 거의 멈춰 있었어요.", "S3"), k("노란 테두리 배가 이순신의 지휘선이에요. 뱃머리가 울돌목(남동쪽)을 향해요.")] },
      { title: "⑤ 물살이 바뀌어 일본 배가 무너지다", view: MV, ships: myeongShips(5), lines: [{ kind: "formation", side: "joseon", pts: MJ.line, label: "일자진" }],
        current: { ll: MJ.CL[6], hd: 135, text: "물살이 남동쪽으로" },
        text: [d("문헌에서 발췌한 내용에 따르면 물살이 남동쪽으로 바뀌면서 좁은 물길에서 일본 배들의 줄과 진형이 무너지고, 서로 뒤엉킨 싸움이 벌어졌어요.", "S3"), k("일본 배의 뱃머리가 제각각인 건 대열이 흐트러진 모습을 나타낸 거예요.")] },
      { title: "⑥ 안위와 김응함이 돌진하다", view: MV, ships: myeongShips(6), lines: [{ kind: "route", side: "joseon", pts: [MJ.line[3], MJ.adv[0]], label: "돌진" }, { kind: "route", side: "joseon", pts: [MJ.line[8], MJ.adv[1]] }],
        current: { ll: MJ.CL[6], hd: 135, text: "남동쪽 물살" },
        text: [d("문헌에서 발췌한 내용에 따르면 위급한 순간 안위와 김응함 등이 적진으로 돌진하면서 싸움이 절정에 달했어요.", "S3")] },
      { title: "⑦ 일본 수군이 물러나다", view: MV, ships: myeongShips(7), lines: [{ kind: "route", side: "japan", pts: [MJ.CL[7], MJ.CL[5], MJ.CL[3], MJ.CL[2]], label: "물러남" }],
        text: [d("문헌에서 발췌한 내용에 따르면 투항한 일본 사람 준사가 일본 장수 마다시를 가리켰고, 그의 목을 베어 높이 매달자 일본 수군의 사기가 크게 떨어졌어요. 조선 수군이 현자총통과 화전으로 맹공을 퍼붓자 일본 수군은 물러났고, 적선 31척을 부쉈다고 해요.", "S3"), d("열 배가 넘는 적을 맞아 좁은 물길을 잘 이용해서 일본 수군이 서해로 올라가는 길을 막았어요.", "S3"), k("회색 배는 부서진 배예요.")] }
    ]
  };
  window.HISTORY_SCENES = { hansan: hansan, myeongnyang: myeongnyang };
})();
