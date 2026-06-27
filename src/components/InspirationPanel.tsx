import { useState } from "react";

const quotes = [
  "First things first; one thing at a time.",
  "Respect yourself enough to treat your own time as immensely valuable.",
  "You are your attention. Direct it wisely.",
  "If unsure, take a breath, then take a step. If still unsure, take another breath, then take another step.",
  "Do or do not. There is no try.",
  "May the Force be with you.",  

];

function InspirationPanel() {
  const [index, setIndex] = useState(0);

  function previous() {
    setIndex((current) =>
      current === 0
        ? quotes.length - 1
        : current - 1
    );
  }

  function next() {
    setIndex((current) =>
      current === quotes.length - 1
        ? 0
        : current + 1
    );
  }

  function random() {
    if (quotes.length <= 1) return;

    let newIndex = index;

    while (newIndex === index) {
      newIndex = Math.floor(
        Math.random() * quotes.length
      );
    }

    setIndex(newIndex);
  }

  return (
    <div className="inspiration-panel">
      <p className="quote">
        {quotes[index]}
      </p>

      <div className="quote-controls">
        <button onClick={previous}>
          ◀
        </button>

        <button onClick={random}>
          🎲
        </button>

        <button onClick={next}>
          ▶
        </button>
      </div>
    </div>
  );
}

export default InspirationPanel;