import { useEffect, useRef, useState } from "react";

/** Desenhos do kit, com a vogal que falta em cada palavra. */
const WORDS = [
  { word: "SOL", gap: 1, image: "sol", alt: "Desenho de um sol sorrindo" },
  { word: "LUA", gap: 1, image: "lua", alt: "Desenho de uma lua sorrindo" },
  { word: "BOLO", gap: 1, image: "bolo", alt: "Desenho de um bolo de dois andares com velas" },
];
const VOWELS = ["A", "E", "I", "O", "U"];
const START = "Comece pelo primeiro desenho.";

/**
 * "Qual vogal falta?", a atividade do vídeo. Sem JavaScript aparece como numa folha:
 * desenhos, palavras com a lacuna e as vogais. Com ele, as vogais viram botões.
 */
export default function Desafio({ labelledBy }: { labelledBy: string }) {
  const [ready, setReady] = useState(false);
  const [solved, setSolved] = useState(0);
  const [message, setMessage] = useState(START);
  const againRef = useRef<HTMLButtonElement>(null);
  const firstRef = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const done = solved === WORDS.length;

  useEffect(() => setReady(true), []);

  // Os botões trocam no fim e no recomeço: o foco vai junto, sem rolar a página.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (done ? againRef : firstRef).current?.focus({ preventScroll: true });
  }, [done]);

  function choose(vowel: string) {
    const { word, gap } = WORDS[solved];
    if (word[gap] !== vowel) {
      setMessage(`Com ${vowel} não deu. Tente outra vogal.`);
      return;
    }
    const last = solved === WORDS.length - 1;
    moveFocus.current = last;
    setSolved(solved + 1);
    setMessage(last ? "Muito bem! Você completou!" : `Isso, ${word}! Agora o próximo desenho.`);
  }

  function restart() {
    moveFocus.current = true;
    setSolved(0);
    setMessage(START);
  }

  return (
    <div className="clh-desafio" role="group" aria-labelledby={labelledBy}>
      <ol>
        {WORDS.map(({ word, gap, image, alt }, i) => {
          const filled = i < solved;
          return (
            <li key={word} aria-current={ready && i === solved ? "step" : undefined} data-filled={filled || undefined}>
              <img src={`/images/ler/${image}.webp`} alt={alt} width={240} height={240} />
              <p>
                <span className="sr-only">{filled ? word : `${word.slice(0, gap)}, falta uma vogal, ${word.slice(gap + 1)}`}</span>
                <span aria-hidden="true">
                  {word.slice(0, gap)}
                  <b>{filled ? word[gap] : "\u00a0"}</b>
                  {word.slice(gap + 1)}
                </span>
              </p>
            </li>
          );
        })}
      </ol>
      <p className="clh-desafio-status" role="status">
        {message}
      </p>
      {done ? (
        <button ref={againRef} type="button" className="clh-btn clh-btn-secondary" onClick={restart}>
          Fazer de novo
        </button>
      ) : (
        <div className="clh-desafio-vogais">
          {VOWELS.map((vowel, i) =>
            ready ? (
              <button key={vowel} ref={i === 0 ? firstRef : undefined} type="button" aria-label={`Vogal ${vowel}`} onClick={() => choose(vowel)}>
                {vowel}
              </button>
            ) : (
              <span key={vowel}>{vowel}</span>
            ),
          )}
        </div>
      )}
    </div>
  );
}
