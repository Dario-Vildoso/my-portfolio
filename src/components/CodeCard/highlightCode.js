
import syntaxRules from "./syntaxColors";

export function highlightLine(line) {
  const matches = [];

  syntaxRules.forEach((rule, ruleIndex) => {
    const regex = new RegExp(rule.regex.source, rule.regex.flags);

    for (const match of line.matchAll(regex)) {
      matches.push({
        text: match[0],
        start: match.index,
        end: match.index + match[0].length,
        color: rule.color,
        priority: ruleIndex,
      });
    }
  });

  // Ordenar por posición y prioridad
  matches.sort((a, b) =>
    a.start - b.start || a.priority - b.priority
  );

  const result = [];
  let position = 0;

  matches.forEach((match) => {
    // Ignorar coincidencias que se superponen
    if (match.start < position) return;

    if (match.start > position) {
      result.push({
        text: line.slice(position, match.start),
        color: null,
      });
    }

    result.push({
      text: match.text,
      color: match.color,
    });

    position = match.end;
  });

  if (position < line.length) {
    result.push({
      text: line.slice(position),
      color: null,
    });
  }

  return result;
}
