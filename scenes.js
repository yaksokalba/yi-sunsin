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
        text: [d("7월 5일 이순신과 이억기는 전라좌·우도의 배 48척을 여수 앞바다에 모아 함께 훈련했어요. 6일에는 노량에서 원균의 배 7척이 합쳐져 모두 55척이 되었어요.", "S2"), k("그림의 배는 대표로 그린 거예요.")] },
      { title: "② 일본 배가 견내량에 있다는 소식 (7월 7일)", view: { center: [34.80, 128.36], zoom: 10 }, ships: hansanShips(2), labels: [{ ll: [34.752, 128.262], text: "당포 앞바다" }, { ll: [34.860, 128.490], text: "견내량" }],
        text: [d("7일 당포 앞바다에서 목동 김천손에게 일본 전선 70여 척이 견내량에 있다는 소식을 들었어요.", "S2")] },
      { title: "③ 한산섬 앞바다에서 확인 (7월 8일)", view: HS_VIEW_W, ships: hansanShips(3), labels: [{ ll: [34.856, 128.492], text: "견내량" }, { ll: [34.778, 128.466], text: "한산섬 앞바다" }],
        text: [d("8일 한산섬 앞바다에서 일본 수군을 확인했어요. 와키자카가 이끄는 큰 배 36척, 중간 배 24척, 작은 배 13척, 모두 73척이었어요.", "S2"), k("일본 배는 견내량 안쪽에 머물러 있는 모습으로 그렸어요.")] },
      { title: "④ 판옥선 몇 척이 먼저 공격", view: HS_VIEW_W, ships: hansanShips(4), labels: [{ ll: [34.856, 128.492], text: "견내량" }],
        lines: [{ kind: "route", side: "joseon", pts: [[34.800, 128.466], [34.818, 128.466], [34.834, 128.466]], label: "먼저 공격" }],
        text: [d("견내량은 좁고 암초가 많아서 판옥선이 자유롭게 움직이기 어려웠어요. 그래서 판옥선 5~6척으로 먼저 공격했어요.", "S2"), k("먼저 나간 배는 그림에서 3척으로 줄여 그렸어요.")] },
      { title: "⑤ 물러나며 넓은 바다로 끌어내다", view: HS_VIEW_W, ships: hansanShips(5), labels: [{ ll: [34.778, 128.466], text: "한산섬 앞바다" }],
        lines: [{ kind: "route", side: "joseon", pts: [[34.834, 128.466], [34.822, 128.465], [34.808, 128.464]], label: "물러나는 척" }, { kind: "route", side: "japan", pts: [[34.846, 128.478], [34.832, 128.472], [34.818, 128.460]], label: "쫓아옴" }],
        text: [d("먼저 공격한 배들은 한산섬 쪽으로 물러나며 일본 배를 유인했어요.", "S2")] },
      { title: "⑥ 학익진으로 둘러싸다", view: HS_VIEW_W, ships: hansanShips(6), lines: [{ kind: "formation", side: "joseon", pts: ARC.slice(0, 11), label: "학익진" }],
        text: [d("일본 배가 쫓아오자 모든 전선이 학익진을 펼쳐 공격했어요. 학익진은 학이 날개를 펼친 모양으로 적을 둘러싸는 진형이에요. 지자총통·현자총통 같은 대포를 쏘며 돌진했어요.", "S2"), k("날개 끝은 일본 배 쪽을 향하고, 가운데는 뒤로 물러난 모양으로 그렸어요. 뱃머리는 모두 적을 향해요.")] },
      { title: "⑦ 결과", view: HS_VIEW_W, ships: hansanShips(7), lines: [{ kind: "formation", side: "joseon", pts: ARC.slice(0, 11), label: "학익진" }],
        text: [d("일본 배 47척을 부수고 12척을 빼앗았어요. 일본군 400여 명은 배를 버리고 육지로 달아났고, 조선은 사상자는 있었지만 잃은 배는 없었다고 해요.", "S2"), d("한산도대첩은 임진왜란 3대첩으로 꼽히고, 일본 수군의 주력이 꺾이면서 바다를 통한 일본의 계획이 막혔어요. 부순 배의 수는 자료마다 달라서 이 문헌의 설명을 따랐어요.", "S2"), k("회색 배는 부서진 배, 연한 배는 달아나는 배를 뜻해요.")] }
    ]
  };

  /* ───────── 합포해전 (1592년 5월 7일, 옥포와 같은 날) ─────────
     배 위치는 위성 캡처에서 바다·육지를 읽어 모두 바다 위에 오도록 정한 값(개략). 합포를 마산만으로 본 설명을 따랐다(웅천 합포설도 있음). */
  var HP_ROUTE = [[34.866, 128.7705], [35.0655, 128.709], [35.128, 128.65], [35.128, 128.615], [35.145, 128.604]];
  function happoShips(step) {
    var js = function (a, over) { return a.map(function (o, i) { var s = { id: "j" + (i + 1), side: "joseon", ll: o.ll, hd: o.hd }; return s; }); };
    var ej = function (a, st) { return a.map(function (o, i) { var s = { id: "e" + (i + 1), side: "japan", ll: o.ll, hd: o.hd }; if (st) s.st = st; return s; }); };
    var F = function (o) { return [{ id: "jf", side: "joseon", flag: true, ll: o.ll, hd: o.hd }]; };
    if (step === 1) return S([fleet("j", [[34.86, 128.762], [34.8612, 128.7647], [34.8624, 128.7674], [34.8636, 128.7701], [34.8648, 128.7728], [34.866, 128.7755], [34.8672, 128.7782], [34.8684, 128.7809], [34.8696, 128.7836]], 200, "joseon"), [{ id: "jf", side: "joseon", flag: true, ll: [34.8645, 128.7685], hd: 200 }]]);
    if (step === 2) return S([js(HP.f2), F(HP.flag2), ej(HP.j2)]);
    if (step === 3) return S([js(HP.line3), F(HP.flag3), ej(HP.jp)]);
    if (step === 4) return S([js(HP.col), F(HP.flag4), ej(HP.jp, "sunk")]);
    return S([js(HP.col5), F(HP.flag5), ej(HP.jp, "sunk")]);
  }
  var HP = {
    f2: [{"ll": [35.04362, 128.7171], "hd": 346}, {"ll": [35.03742, 128.7163], "hd": 346}, {"ll": [35.03227, 128.7206], "hd": 346}, {"ll": [35.02606, 128.7198], "hd": 346}, {"ll": [35.02092, 128.7241], "hd": 346}, {"ll": [35.01497, 128.72458], "hd": 346}, {"ll": [35.00956, 128.7276], "hd": 346}, {"ll": [35.00335, 128.7268], "hd": 346}, {"ll": [34.99821, 128.7311], "hd": 346}], flag2: {"ll": [35.04947, 128.71394], "hd": 346}, j2: [{"ll": [35.11488, 128.66655], "hd": 322}, {"ll": [35.11457, 128.65851], "hd": 322}, {"ll": [35.12087, 128.6609], "hd": 322}, {"ll": [35.12056, 128.65286], "hd": 322}, {"ll": [35.12686, 128.65525], "hd": 322}],
    line3: [{"ll": [35.128, 128.61], "hd": 352}, {"ll": [35.128, 128.6152], "hd": 352}, {"ll": [35.128, 128.6204], "hd": 352}, {"ll": [35.128, 128.6256], "hd": 352}, {"ll": [35.128, 128.6308], "hd": 352}, {"ll": [35.128, 128.636], "hd": 352}, {"ll": [35.128, 128.6412], "hd": 352}, {"ll": [35.128, 128.6464], "hd": 352}, {"ll": [35.128, 128.6516], "hd": 352}], flag3: {"ll": [35.1425, 128.6035], "hd": 352},
    jp: [{"ll": [35.1705, 128.588], "hd": 20}, {"ll": [35.1745, 128.5837], "hd": 20}, {"ll": [35.179, 128.5815], "hd": 20}, {"ll": [35.183, 128.5827], "hd": 20}, {"ll": [35.187, 128.5805], "hd": 20}],
    col: [{"ll": [35.138, 128.60495], "hd": 345}, {"ll": [35.1422, 128.60255], "hd": 345}, {"ll": [35.1464, 128.6037], "hd": 345}, {"ll": [35.1506, 128.59955], "hd": 345}, {"ll": [35.1548, 128.6022], "hd": 345}, {"ll": [35.159, 128.5993], "hd": 345}, {"ll": [35.1632, 128.5947], "hd": 345}, {"ll": [35.1674, 128.5908], "hd": 345}, {"ll": [35.1716, 128.59095], "hd": 345}], flag4: {"ll": [35.166, 128.59425], "hd": 345},
    col5: [{"ll": [35.134, 128.60495], "hd": 345}, {"ll": [35.1382, 128.60255], "hd": 345}, {"ll": [35.1424, 128.6037], "hd": 345}, {"ll": [35.1466, 128.59955], "hd": 345}, {"ll": [35.1508, 128.6022], "hd": 345}, {"ll": [35.155, 128.5993], "hd": 345}, {"ll": [35.1592, 128.5947], "hd": 345}, {"ll": [35.1634, 128.5908], "hd": 345}, {"ll": [35.1676, 128.59095], "hd": 345}], flag5: {"ll": [35.1685, 128.5892], "hd": 345}
  };
  var happo = {
    id: "happo", title: "합포해전 — 옥포 뒤의 추격전", src: "S13",
    note: "조선 배 수는 문헌에 없어서 대표로 9척 + 지휘선만 그렸어요. 일본 배는 5척으로 문헌과 같아요. 배의 위치와 방향은 모두 개략이에요. 합포의 위치는 자료마다 달라서(마산만설·웅천설) 마산만으로 그렸어요.",
    steps: [
      { title: "① 영등포 앞바다에서 쉬다", view: { center: [34.868, 128.772], zoom: 12 }, ships: happoShips(1), labels: [{ ll: [34.846, 128.738], text: "영등포" }],
        text: [d("옥포에서 이긴 조선 수군은 같은 날 영등포 앞바다로 옮겨 쉬고 있었어요.", "S13")] },
      { title: "② 일본 배 5척 발견, 곧바로 추격", view: { center: [35.005, 128.690], zoom: 10.5 }, ships: happoShips(2),
        lines: [{ kind: "route", side: "joseon", pts: HP_ROUTE, label: "추격" }],
        text: [d("그때 일본 배 5척이 지나간다는 급한 보고가 들어와, 이순신은 곧바로 뒤쫓았어요.", "S13"), k("거제 북쪽 끝을 돌아 진해만을 지나 마산만 어귀로 들어가는 길을 바다 위로 어림해 그렸어요.")] },
      { title: "③ 합포로 달아나 배를 버리다", view: { center: [35.152, 128.607], zoom: 13 }, ships: happoShips(3), labels: [{ ll: [35.197, 128.566], text: "합포(마산만)" }, { ll: [35.178, 128.570], text: "일본군 상륙" }],
        text: [d("일본 배들은 합포로 달아나 배를 버리고 육지로 올라가 조총으로 맞섰어요.", "S13"), k("일본 배는 만 안쪽 서쪽 물가에 닿아 있고, 조선 배는 어귀에서 북쪽으로 길을 막아섰어요.")] },
      { title: "④ 총통과 화살로 5척을 불태우다", view: { center: [35.160, 128.598], zoom: 13.5 }, ships: happoShips(4), labels: [{ ll: [35.178, 128.570], text: "일본군 상륙" }],
        text: [d("김완, 어영담 같은 장수들이 총통과 화살로 공격해 5척을 모두 불태웠어요.", "S13"), k("조선 배가 만 안쪽으로 줄지어 들어가 일본 배에 다가가요. 회색 배는 불에 탄 배예요.")] },
      { title: "⑤ 밤중에 남포 앞바다로 옮겨 가다", view: { center: [35.160, 128.598], zoom: 13 }, ships: happoShips(5),
        text: [d("일본 병사들을 모두 잡지는 못했고, 밤중에 남포 앞바다로 옮겨 갔어요.", "S13"), k("남포의 위치는 확인하지 못해 지도에는 그리지 않았어요.")] }
    ]
  };

  /* ───────── 명량대첩 (1597년 9월 16일) ─────────
     좌표는 위성 캡처에서 바다·육지를 읽어 배가 바다 위에만 오도록 정한 값이다(개략). */
  var MJ = {
    line: [[34.57363, 126.29867], [34.57394, 126.29908], [34.57435, 126.29937], [34.57473, 126.29969], [34.57502, 126.30012], [34.57537, 126.30049], [34.57564, 126.30095], [34.57605, 126.30124], [34.57645, 126.30152], [34.57678, 126.30192], [34.5771, 126.30231], [34.57735, 126.30281]],
    hdJ: 132, flag: [34.57466, 126.30192],
    bp: [[34.5401, 126.3555], [34.53952, 126.35604], [34.54013, 126.35718], [34.53915, 126.35753], [34.53777, 126.35767], [34.53718, 126.35821], [34.5366, 126.35875], [34.53602, 126.35929], [34.53543, 126.35983], [34.53485, 126.36038], [34.53427, 126.36092], [34.53368, 126.36146], [34.5331, 126.362]],
    adv: [[34.5733, 126.30159], [34.57481, 126.30371]],
    J3: [{ ll: [34.55705, 126.32359], hd: 294 }, { ll: [34.55734, 126.32123], hd: 294 }, { ll: [34.55862, 126.31941], hd: 294 }, { ll: [34.55891, 126.31705], hd: 294 }, { ll: [34.56035, 126.31547], hd: 311 }, { ll: [34.56119, 126.31331], hd: 311 }, { ll: [34.56285, 126.31203], hd: 311 }, { ll: [34.56392, 126.30999], hd: 338 }, { ll: [34.56587, 126.30972], hd: 338 }, { ll: [34.56782, 126.30824], hd: 338 }],
    J4: [{ ll: [34.57465, 126.30393], hd: 330 }, { ll: [34.57441, 126.30521], hd: 330 }, { ll: [34.57281, 126.30531], hd: 330 }, { ll: [34.57195, 126.30602], hd: 338 }, { ll: [34.5705, 126.30604], hd: 338 }, { ll: [34.56987, 126.30772], hd: 338 }, { ll: [34.5682, 126.30836], hd: 338 }, { ll: [34.56632, 126.30975], hd: 338 }, { ll: [34.56452, 126.30975], hd: 338 }, { ll: [34.56272, 126.31204], hd: 311 }],
    J5: [{ ll: [34.57559, 126.3031], hd: 330 }, { ll: [34.57485, 126.3054], hd: 330 }, { ll: [34.57403, 126.30485], hd: 330 }, { ll: [34.57407, 126.30609], hd: 330 }, { ll: [34.57195, 126.30579], hd: 338 }, { ll: [34.5702, 126.30744], hd: 338 }, { ll: [34.56975, 126.30707], hd: 338 }, { ll: [34.56862, 126.30864], hd: 338 }, { ll: [34.5659, 126.30871], hd: 338 }, { ll: [34.56479, 126.31026], hd: 338 }],
    J6: [{ ll: [34.57514, 126.30304], hd: 330 }, { ll: [34.57465, 126.30501], hd: 330 }, { ll: [34.57423, 126.30484], hd: 330 }, { ll: [34.57399, 126.30588], hd: 330 }, { ll: [34.5726, 126.30536], hd: 330 }, { ll: [34.57199, 126.30598], hd: 338 }, { ll: [34.56982, 126.30636], hd: 338 }, { ll: [34.56947, 126.30827], hd: 338 }, { ll: [34.56805, 126.30846], hd: 338 }, { ll: [34.566, 126.30953], hd: 338 }],
    J7: [{ ll: [34.57271, 126.30536], hd: 150 }, { ll: [34.572, 126.30595], hd: 158 }, { ll: [34.57022, 126.30749], hd: 158 }, { ll: [34.56972, 126.30726], hd: 158 }, { ll: [34.56855, 126.30844], hd: 158 }, { ll: [34.56605, 126.30858], hd: 158 }, { ll: [34.56534, 126.30987], hd: 158 }, { ll: [34.56328, 126.31044], hd: 131 }, { ll: [34.56215, 126.31274], hd: 131 }, { ll: [34.56043, 126.31469], hd: 131 }],
    CL: [[34.5491, 126.375], [34.5521, 126.36], [34.5536, 126.35000000000001], [34.5551, 126.33800000000001], [34.5566, 126.324], [34.5596, 126.316], [34.5636, 126.3105], [34.5676, 126.30850000000001], [34.5726, 126.30600000000001], [34.576100000000004, 126.3035], [34.579100000000004, 126.29950000000001], [34.5811, 126.295]], r2: [[34.53660, 126.35875], [34.54360, 126.35300], [34.55060, 126.34700]]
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
  var MV = { center: [34.57351, 126.30529], zoom: 14.5 };
  var myeongnyang = {
    id: "myeongnyang", title: "명량대첩 — 울돌목", src: "S3",
    note: "조선 배는 실제 수(13척)대로 그렸지만, 일본 배(133척)는 대표로 10척만 그렸어요. 위치와 방향은 개략이고, 문헌에 나온 움직임(일자로 길목을 막음, 물살이 바뀜, 돌진)만 따랐어요.",
    steps: [
      { title: "① 13척으로 벽파진에 머물다", view: { center: [34.538, 126.356], zoom: 14 }, ships: myeongShips(1), labels: [{ ll: [34.53460, 126.35050], text: "벽파진" }],
        text: [d("칠천량 뒤 남은 배는 12척이고 백성이 가져온 1척을 더해 13척이 되었어요. 이순신은 이진과 어란포를 거쳐 8월 29일 벽파진으로 옮겼어요. 일본 수군이 밤에 여러 번 몰래 쳐들어왔지만 철저한 경계에 막혔어요.", "S3")] },
      { title: "② 우수영으로 옮기다 (9월 15일)", view: { center: [34.561, 126.328], zoom: 13 }, ships: myeongShips(2), labels: [{ ll: [34.53460, 126.35050], text: "벽파진" }, { ll: [34.58610, 126.29600], text: "우수영" }],
        lines: [{ kind: "route", side: "joseon", pts: MJ.r2.concat(MJ.CL.slice(3, 10)), label: "이동" }],
        text: [d("이순신은 명량을 등지고 싸우는 것이 불리하다고 판단해 9월 15일 우수영으로 옮겼어요. 날짜는 자료마다 조금 달라요.", "S3")] },
      { title: "③ 일본 배 133척이 들어오다 (9월 16일)", view: { center: [34.5625, 126.3195], zoom: 13.5 }, ships: myeongShips(3), labels: [{ ll: [34.56880, 126.30550], text: "울돌목" }],
        lines: [{ kind: "route", side: "japan", pts: MJ.CL.slice(0, 10), label: "일본 수군 진입" }],
        text: [d("9월 16일 이른 아침 일본 수군이 명량으로 들어왔어요. 당시 일본 전선은 133척으로 확인되었어요.", "S3"), k("일본 배는 대표로 10척만 그렸어요. 일본 배의 뱃머리는 울돌목 쪽(북서쪽)을 향해요.")] },
      { title: "④ 일자로 길목을 막다", view: MV, ships: myeongShips(4), lines: [{ kind: "formation", side: "joseon", pts: MJ.line, label: "일자진" }],
        current: { ll: MJ.CL[8], hd: 0, text: "물살 거의 멈춤", still: true },
        text: [d("이순신은 맨 앞에 서서 출전했고, 명량으로 들어서며 배를 일자로 늘어세워 일본 배가 지나가지 못하게 막았어요. 이때 바닷물의 흐름은 거의 멈춰 있었어요.", "S3"), k("노란 테두리 배가 이순신의 지휘선이에요. 뱃머리가 울돌목(남동쪽)을 향해요.")] },
      { title: "⑤ 물살이 바뀌어 일본 배가 무너지다", view: MV, ships: myeongShips(5), lines: [{ kind: "formation", side: "joseon", pts: MJ.line, label: "일자진" }],
        current: { ll: MJ.CL[8], hd: 135, text: "물살이 남동쪽으로" },
        text: [d("물살이 남동쪽으로 바뀌면서 좁은 물길에서 일본 배들의 줄과 진형이 무너지고, 서로 뒤엉킨 싸움이 벌어졌어요.", "S3"), k("일본 배의 뱃머리가 제각각인 건 대열이 흐트러진 모습을 나타낸 거예요.")] },
      { title: "⑥ 안위와 김응함이 돌진하다", view: MV, ships: myeongShips(6), lines: [{ kind: "route", side: "joseon", pts: [MJ.line[3], MJ.adv[0]], label: "돌진" }, { kind: "route", side: "joseon", pts: [MJ.line[8], MJ.adv[1]] }],
        current: { ll: MJ.CL[8], hd: 135, text: "남동쪽 물살" },
        text: [d("위급한 순간 안위와 김응함 등이 적진으로 돌진하면서 싸움이 절정에 달했어요.", "S3")] },
      { title: "⑦ 일본 수군이 물러나다", view: MV, ships: myeongShips(7), lines: [{ kind: "route", side: "japan", pts: [MJ.CL[7], MJ.CL[5], MJ.CL[3], MJ.CL[2]], label: "물러남" }],
        text: [d("투항한 일본 사람 준사가 일본 장수 마다시를 가리켰고, 그의 목을 베어 높이 매달자 일본 수군의 사기가 크게 떨어졌어요. 조선 수군이 현자총통과 화전으로 맹공을 퍼붓자 일본 수군은 물러났고, 적선 31척을 부쉈다고 해요.", "S3"), d("열 배가 넘는 적을 맞아 좁은 물길을 잘 이용해서 일본 수군이 서해로 올라가는 길을 막았어요.", "S3"), k("회색 배는 부서진 배예요.")] }
    ]
  };
  window.HISTORY_SCENES = { happo: happo, hansan: hansan, myeongnyang: myeongnyang };
})();
