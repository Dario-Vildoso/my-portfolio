
import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import { highlightLine } from "./highlightCode";

export default function CodeTerminal({
  variants,
  typingSpeed = 35,
  deletingSpeed = 18,
  holdDuration = 5000,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [phase, setPhase] = useState("typing");

  const current = variants[activeIndex];
  const code = current.code;

  useEffect(() => {
    let timer;

    if (phase === "typing") {
      if (visibleChars < code.length) {
        timer = setTimeout(() => {
          setVisibleChars((prev) => prev + 1);
        }, typingSpeed);
      } else {
        // Esperar antes de comenzar el borrado
        timer = setTimeout(() => {
          setPhase("deleting");
        }, holdDuration);
      }
    }

    if (phase === "deleting") {
      if (visibleChars > 0) {
        timer = setTimeout(() => {
          setVisibleChars((prev) => prev - 1);
        }, deletingSpeed);
      } else {
        // Cambiar al siguiente lenguaje
        setActiveIndex((prev) => (prev + 1) % variants.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timer);

  }, [
    phase,
    visibleChars,
    code.length,
    typingSpeed,
    deletingSpeed,
    holdDuration,
    variants.length,
  ]);

  const displayedCode = code.slice(0, visibleChars);
  const lines = displayedCode.split("\n");

  return (
    <div className="code-terminal">
      <div className="terminal-window">

        {/* Header */}
        <div className="terminal-bar">
          <span className="terminal-dots">
            <i /><i /><i />
          </span>

          <span className="terminal-title">
            <TerminalRoundedIcon />
            {current.title}
          </span>

          <span>•••</span>
        </div>

        {/* Code */}
        <div className="terminal-code">
          {lines.map((line, index) => (
            <div className="terminal-line" key={index}>
              <span className="code-line">
                {String(index + 1).padStart(2, "0")}
              </span>

                <span className="code-content">
                {highlightLine(line).map((part, i) => (
                    <span
                    key={i}
                    style={{ color: part.color || "var(--ink)" }}
                    >
                    {part.text}
                    </span>
                ))}

                {index === lines.length - 1 && (
                    <span className="terminal-cursor" />
                )}
                </span>
            </div>
          ))}
        </div>

        {/* Status */}
        <div className="terminal-status">
          <span>●</span>
          {current.status}
          <span>UTF-8</span>
        </div>

      </div>

      {/* Caption */}
      <div className="terminal-caption">
        <span>{current.caption}</span>
        <span>main*</span>
      </div>
    </div>
  );
}
