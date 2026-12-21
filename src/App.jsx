import { useState } from "react";
import { GAMES, CLOVERS, createTapCounter, drawSets, pad } from "./lotto.js";

export default function App() {
  const [game, setGame] = useState(GAMES[0]);
  const [count, setCount] = useState(5);
  const [sets, setSets] = useState(() => drawSets(GAMES[0], 5));
  const [copyLabel, setCopyLabel] = useState("Copy");
  const [golden, setGolden] = useState(false);
  const [tapClover] = useState(() => createTapCounter());

  function generate(nextGame = game, nextCount = count) {
    setGame(nextGame);
    setCount(nextCount);
    setSets(drawSets(nextGame, nextCount));
    setCopyLabel("Copy");
  }

  async function copy() {
    const text = [game.name, ...sets.map((s) => s.map(pad).join("-"))].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Copy failed");
    }
  }

  return (
    <main className={golden ? "golden" : undefined}>
      {golden && (
        <div className="clover-rain" aria-hidden="true">
          {CLOVERS.map((c, i) => (
            <span
              key={i}
              style={{ left: c.left, animationDelay: c.delay, animationDuration: c.duration }}
            >
              🍀
            </span>
          ))}
        </div>
      )}

      <header>
        <div className="clover">
          <button type="button" className="clover-button" aria-label="Lucky clover" onClick={() => tapClover() && setGolden((on) => !on)}>
            🍀
          </button>
        </div>
        <h1>Lucky Pick</h1>
        <p>Choose your game and let luck do the picking.</p>
        <p className="egg-message" role="status">
          {golden ? "You found the lucky clover! (Odds still the same 😉)" : ""}
        </p>
      </header>

      <div className="games">
        {GAMES.map((g) => (
          <button key={g.name} aria-pressed={g === game} onClick={() => generate(g)}>
            {g.name}
          </button>
        ))}
      </div>

      <div className="actions">
        <label htmlFor="count">Sets</label>
        <select id="count" value={count} onChange={(e) => generate(game, Number(e.target.value))}>
          {[1, 2, 3, 4, 5, 10].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        <button id="generate" onClick={() => generate()}>✨ Pick my lucky numbers</button>
        <button onClick={copy}>{copyLabel}</button>
      </div>

      <div aria-live="polite">
        {sets.map((set, row) => (
          <div className="row" key={`${row}-${set.join("-")}`}>
            {set.map((n, i) => (
              <span className="ball" key={n} style={{ animationDelay: `${i * 60}ms` }}>
                {pad(n)}
              </span>
            ))}
          </div>
        ))}
      </div>

      <p>Numbers are random and for fun only. They don’t improve your odds of winning. Play responsibly.</p>
    </main>
  );
}