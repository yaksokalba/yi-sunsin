/* 해전 위치 (위도, 경도) — 지도 이동용 개략 좌표.
   exact:false 는 사료로 정확한 지점을 특정하기 어려워 '추정 해역'으로 표시한다. r = 색칠 반경(m), z = 확대 단계.
   좌표는 지명 기준의 대략적 위치이므로 정밀 지점으로 쓰지 말 것. */
window.HISTORY_GEO = {
  overview: { bounds: [[34.3, 126.0], [35.45, 129.3]] },
  events: {
    okpo:        { ll: [34.893, 128.690], r: 4500, z: 11, exact: true },
    happo:       { ll: [35.190, 128.580], r: 5000, z: 11, exact: true },
    jeokjinpo:   { ll: [34.950, 128.430], r: 7000, z: 10, exact: false },
    sacheon:     { ll: [34.935, 128.080], r: 6000, z: 11, exact: false },
    dangpo:      { ll: [34.770, 128.260], r: 6000, z: 11, exact: false },
    danghangpo:  { ll: [34.960, 128.370], r: 5500, z: 11, exact: true },
    yulpo:       { ll: [34.880, 128.730], r: 7000, z: 10, exact: false },
    hansan:      { ll: [34.770, 128.470], r: 9000, z: 10, exact: true },
    angolpo:     { ll: [35.045, 128.785], r: 6000, z: 11, exact: false },
    busanpo:     { ll: [35.100, 129.040], r: 8000, z: 10, exact: false },
    danghangpo2: { ll: [34.960, 128.370], r: 5500, z: 11, exact: true },
    myeongnyang: { ll: [34.578, 126.311], r: 1800, z: 13, exact: true },
    noryang:     { ll: [34.940, 127.860], r: 5000, z: 11, exact: true }
  }
};
