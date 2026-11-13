import TextType from './TextType';

// Título del hero: la primera línea queda fija y la segunda se escribe sola.
// Las copias invisibles (una por línea) comparten la celda de la grilla con el h1:
// el bloque toma el alto de la línea más larga y no salta nada al rotar.
// Cada cambio de línea emite 'hero:line' con el índice nuevo (lo usa scripts/hero.ts).
export default function HeroTitle({ prefix, lines, id }) {
  const announce = (_text, index) => {
    window.dispatchEvent(new CustomEvent('hero:line', { detail: (index + 1) % lines.length }));
  };
  return (
    <div className="hero-title-wrap">
      <TextType
        as="h1"
        id={id}
        className="hero-title"
        prefix={prefix}
        text={lines}
        typingSpeed={70}
        deletingSpeed={35}
        pauseDuration={2600}
        deleteMode="select"
        typeEffect="fade"
        cursorStyle="bar"
        cursorColor="#039e8a"
        cursorGlide
        showCursor
        onSentenceComplete={announce}
      />
      {lines.map((line) => (
        <span key={line} className="hero-title hero-title-ghost" aria-hidden="true">
          <span className="text-type__prefix">{prefix}</span>
          {line}
        </span>
      ))}
    </div>
  );
}
