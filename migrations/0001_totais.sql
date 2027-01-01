-- Só totais: uma linha por dia, evento, página, origem, aparelho e oferta.
-- Nada que identifique a pessoa entra aqui (sem IP, navegador, e-mail ou código).
CREATE TABLE totais (
  dia TEXT NOT NULL,
  evento TEXT NOT NULL,
  pagina TEXT NOT NULL,
  origem TEXT NOT NULL,
  aparelho TEXT NOT NULL,
  oferta TEXT NOT NULL DEFAULT '',
  total INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, evento, pagina, origem, aparelho, oferta)
) WITHOUT ROWID;
