import { useState } from "react";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <main className={`page ${started ? "started" : ""}`}>
      <PetalRain active={started} />

      <section className="hero">
        <p className="sub-title">2026 어버이날</p>

        <h1 className="title">
          엄마, 아빠께
          <br />
          작은 카네이션을 전합니다
        </h1>

        <Carnation blooming={started} />

        {!started ? (
          <button className="start-button" onClick={() => setStarted(true)}>
            카네이션 피우기
          </button>
        ) : (
          <MessageCard />
        )}
      </section>
    </main>
  );
}

function Carnation({ blooming }) {
  return (
    <div className={`carnation ${blooming ? "blooming" : ""}`}>
      <div className="flower">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="petal"
            style={{
              transform: `rotate(${index * 20}deg) translateY(-32px)`,
              animationDelay: `${index * 0.035}s`,
            }}
          />
        ))}
        <span className="flower-core" />
      </div>

      <div className="stem" />
      <div className="leaf leaf-left" />
      <div className="leaf leaf-right" />
    </div>
  );
}

function PetalRain({ active }) {
  const petals = Array.from({ length: 16 });

  return (
    <div className={`petal-rain ${active ? "active" : ""}`}>
      {petals.map((_, index) => (
        <span
          key={index}
          className="falling-petal"
          style={{
            left: `${5 + index * 6}%`,
            animationDelay: `${index * 0.25}s`,
            animationDuration: `${5 + (index % 5)}s`,
          }}
        />
      ))}
    </div>
  );
}

function MessageCard() {
  return (
    <div className="message-card">
      <p>늘 곁에서 지켜주셔서 감사합니다.</p>
      <p>오늘은 제가 만든 작은 꽃으로 마음을 전합니다.</p>
      <strong>항상 건강하세요. 사랑합니다.</strong>
      <span>인규 드림</span>
    </div>
  );
}

export default App;
