import { useMemo, useState } from "react";

const FIXED_S = 70;
const FIXED_L = 55;

// 감정 100개 리스트
const emotionNames = [
  "충격",
  "놀라움",
  "당혹",
  "분노",
  "짜증",
  "경계",
  "긴장",
  "흥분",
  "설렘",
  "고독",
  "두려움",
  "번아웃",
  "피로",
  "실망",
  "후회",
  "무력",
  "갈증",
  "공허",
  "활력",
  "만족",
  "느긋",
  "평온",
  "편안",
  "심심함",
  "흥미",
  "감격",
  "기쁨",
  "진지함",
  "안정감",
  "수줍음",
  "애틋함",
  "향수",
  "체념",
  "서늘함",
  "아득함",
  "시원함",
  "몰입",
  "집중",
  "충만함",
  "회복",
  "위안",
  "자각",
  "고요함",
  "침착함",
  "균형감",
  "흐릿함",
  "도취",
  "영감",
  "호기심",
  "상쾌함",
  "온화함",
  "차분함",
  "무심함",
  "감상",
  "진정",
  "음울",
  "갈망",
  "회피",
  "포용",
  "충족감",
  "여유",
  "기대감",
  "꿈결",
  "몽환",
  "무기력",
  "흐트러짐",
  "시큰둥함",
  "산뜻함",
  "뿌듯함",
  "편애",
  "감미로움",
  "기력회복",
  "포근함",
  "희미함",
  "가라앉음",
  "소진",
  "억눌림",
  "허무",
  "무색",
  "미온",
  "관조",
  "평정심",
  "해소",
  "청량",
  "편유",
  "조용함",
  "온기",
  "담담",
  "완화",
  "설원감",
  "은은함",
  "명료",
  "맑음",
  "회한",
  "실소",
  "경쾌",
  "발돋움",
  "잔잔함",
  "포커스",
  "자기확신",
];

export default function Home() {
  const [hues, setHues] = useState(() =>
    emotionNames.map((_, index) => Math.round((index / Math.max(emotionNames.length, 1)) * 360))
  );

  const gradients = useMemo(
    () =>
      emotionNames.map((name, index) => {
        const hue = hues[index] ?? 0;
        const light = Math.min(FIXED_L + 15, 100);
        const dark = Math.max(FIXED_L - 15, 0);
        const start = `hsl(${hue}, ${FIXED_S}%, ${light}%)`;
        const end = `hsl(${hue}, ${FIXED_S}%, ${dark}%)`;

        return {
          id: `${index}-${name}`,
          name,
          hue,
          css: `linear-gradient(135deg, ${start} 0%, ${end} 100%)`,
        };
      }),
    [hues]
  );

  const handleHueChange = (index, value) => {
    setHues((prev) => {
      const next = [...prev];
      next[index] = Number(value) || 0;
      return next;
    });
  };

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>CSS Gradient Gallery</h1>
          <p className="page-subtitle">
            CSS로 작성한 컬러 그라데이션을 한눈에 확인하는 미리보기 페이지입니다.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="section-header">
          <h2>Gradients</h2>
          <p className="section-description">
            각 감정마다 HSL 색상 중 H(색상각)만 직접 조절해서, 고정된 S / L 값으로
            만들어지는 그라데이션을 한눈에 확인할 수 있습니다.
          </p>
        </div>

        <div className="gradient-grid">
          {gradients.length === 0 && (
            <p className="gradient-empty">
              아직 감정 리스트가 설정되지 않았습니다. 상단 코드의 `emotionNames` 배열에
              감정 100개를 넣으면, 여기에서 바로 H 값만 조절해서 그라데이션을 만들 수
              있습니다.
            </p>
          )}

          {gradients.map((gradient, index) => (
            <article key={gradient.id} className="gradient-card">
              <div
                className="gradient-preview"
                style={{ backgroundImage: gradient.css }}
              />
              <div className="gradient-meta">
                <div className="gradient-header-row">
                  <h3 className="gradient-name">{gradient.name}</h3>
                  <span className="gradient-hsl-label">
                    HSL({Math.round(gradient.hue)}, {FIXED_S}%, {FIXED_L}%)
                  </span>
                </div>

                <div className="hsl-controls">
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={gradient.hue}
                    onChange={(event) => handleHueChange(index, event.target.value)}
                    className="hsl-slider"
                  />
                </div>

                <code className="gradient-css">{gradient.css}</code>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
