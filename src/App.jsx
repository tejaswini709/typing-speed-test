import { useState, useEffect } from "react";

function App() {
  const paragraphs = [
    "Practice makes perfect when learning typing skills and improving speed over time.",
    "Technology is changing the world every day through innovation and creativity.",
    "React makes building user interfaces easier and more efficient for developers.",
    "Success comes from consistent effort and continuous learning every single day.",
    "Artificial intelligence is transforming how software applications are built."
  ];

  const [paragraph, setParagraph] = useState(
    paragraphs[Math.floor(Math.random() * paragraphs.length)]
  );

  const [text, setText] = useState("");
  const [timeLimit, setTimeLimit] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    let timer;

    if (started && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [started, timeLeft]);

  const handleTimeSelect = (seconds) => {
    setTimeLimit(seconds);
    setTimeLeft(seconds);
    setText("");
    setStarted(false);
  };

  const handleTyping = (e) => {
  const value = e.target.value;

  if (!started) setStarted(true);

  setText(value);

  // Stop when paragraph is completed
  if (value === paragraph) {
    setStarted(false);
  }
};
  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const characters = text.length;

  const correctCharacters = text
    .split("")
    .filter((char, index) => char === paragraph[index]).length;

  const incorrectCharacters = characters - correctCharacters;

  const accuracy =
    characters > 0
      ? ((correctCharacters / characters) * 100).toFixed(1)
      : 100;

  const minutesUsed =
    (timeLimit - timeLeft) / 60 || 1 / 60;

  const wpm = Math.round(words / minutesUsed);

  const restartTest = () => {
    setText("");
    setStarted(false);
    setTimeLeft(timeLimit);
    setParagraph(
      paragraphs[Math.floor(Math.random() * paragraphs.length)]
    );
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
        padding: "20px",
        fontFamily: "Arial"
      }}
    >
      <h1>Typing Speed Test & Text Analyzer</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => handleTimeSelect(30)}>
          30s
        </button>

        <button
          onClick={() => handleTimeSelect(60)}
          style={{ marginLeft: "10px" }}
        >
          60s
        </button>

        <button
          onClick={() => handleTimeSelect(120)}
          style={{ marginLeft: "10px" }}
        >
          120s
        </button>
      </div>

      <h3>Time Left: {timeLeft}s</h3>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "20px"
        }}
      >
        {paragraph}
      </div>

      <textarea
        rows="8"
        value={text}
        onChange={handleTyping}
        placeholder="Start typing here..."
        disabled={timeLeft === 0}
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px"
        }}
      />

      <h2>Statistics</h2>

      <p>Words Typed: {words}</p>

      <p>Characters Typed: {characters}</p>

      <p>Correct Characters: {correctCharacters}</p>

      <p>Incorrect Characters: {incorrectCharacters}</p>

      <p>Accuracy: {accuracy}%</p>

      <p>WPM: {isFinite(wpm) ? wpm : 0}</p>

      <button
        onClick={restartTest}
        style={{
          padding: "10px 20px",
          marginTop: "15px"
        }}
      >
        Restart Test
      </button>

      <hr style={{ marginTop: "30px" }} />

      <h3>Tejaswini N S</h3>

     <p>tejaswinins.career@gmail.com</p>

      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noreferrer"
      >
        <button
          style={{
            padding: "10px 20px",
            marginTop: "10px"
          }}
        >
          Built for Digital Heroes
        </button>
      </a>
    </div>
  );
}

export default App;