import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { CASE_INFO, SEATS, DEFAULT_CHARACTERS } from "./data";
import "./style.css";

function App() {
  const [selectedChar, setSelectedChar] = useState(0);
  const [placements, setPlacements] = useState({});
  const [showAnswer, setShowAnswer] = useState(false);

  const placedCount = Object.keys(placements).length;

  const solved = DEFAULT_CHARACTERS.every(
    (c) => placements[c.id] === c.correctSeatId
  );

  const selected = DEFAULT_CHARACTERS[selectedChar];

  const seatOwner = useMemo(() => {
    const result = {};

    for (const [charId, seatId] of Object.entries(placements)) {
      result[seatId] = charId;
    }

    return result;
  }, [placements]);

  function placeCharacter(seatId) {
    if (!selected) return;

    const currentSeat = placements[selected.id];
    const existing = seatOwner[seatId];

    setPlacements((prev) => {
      const next = { ...prev };

      if (currentSeat) {
        delete next[selected.id];
      }

      if (existing && existing !== selected.id) {
        delete next[existing];
      }

      next[selected.id] = seatId;

      return next;
    });
  }

  function reset() {
    setPlacements({});
    setShowAnswer(false);
    setSelectedChar(0);
  }

  return (
    <main className="app">

      {/* HERO */}
      <section className="hero">
        <div className="badge">CASE FILE • 01</div>

        <h1>{CASE_INFO.title}</h1>

        <p className="subtitle">
          {CASE_INFO.subtitle}
        </p>

        <p className="description">
          {CASE_INFO.description}
        </p>
      </section>


      {/* PROMO */}
      <section className="promo-section">
        <div className="promo-heading">
          <span className="eyebrow">PROMO AGUSTUS</span>

          <h2>Promo & Penawaran Spesial</h2>

          <p>
            Temukan promo yang tersedia sebelum mulai bermain.
          </p>
        </div>

        <div className="promo-grid">

          <a
            className="promo-card"
            href="/assets/promos/promo-bianca.png"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/assets/promos/promo-bianca.png"
              alt="Promo 17 Agustus Bianca Aesthetic Clinic"
            />

            <span>Promo 17 Agustus</span>
          </a>


          <a
            className="promo-card"
            href="/assets/promos/promo-skin-analyzer.png"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/assets/promos/promo-skin-analyzer.png"
              alt="Promo Skin Analyzer 3D"
            />

            <span>Skin Analyzer 3D</span>
          </a>


          <a
            className="promo-card"
            href="/assets/promos/promo-elaraderma.jpg"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/assets/promos/promo-elaraderma.jpg"
              alt="Promo Agustus Elaraderma"
            />

            <span>Agustus Glow Up</span>
          </a>

        </div>
      </section>


      {/* PROGRESS */}
      <section className="progress">

        <div>
          <span className="muted">PROGRESS</span>

          <strong>
            {placedCount} / {CASE_INFO.totalSeats} kursi terisi
          </strong>
        </div>

        <div className="bar">
          <span
            style={{
              width: `${placedCount * 10}%`,
            }}
          />
        </div>

      </section>


      {/* GAME */}
      <section className="game-grid">

        {/* CHARACTER LIST */}
        <aside className="panel characters">

          <div className="panel-title">

            <div>
              <span className="eyebrow">CREW</span>

              <h2>Pilih kru</h2>
            </div>

            <button
              className="ghost"
              onClick={reset}
            >
              Reset
            </button>

          </div>


          <div className="character-list">

            {DEFAULT_CHARACTERS.map((c, i) => (

              <button
                key={c.id}
                className={`character ${
                  selectedChar === i ? "active" : ""
                }`}
                onClick={() => setSelectedChar(i)}
              >

                <div className="avatar">

                  <img
                    src={c.image}
                    alt={c.name}
                    onError={(e) =>
                      (e.currentTarget.style.display = "none")
                    }
                  />

                  <span>{i + 1}</span>

                </div>


                <div className="char-text">

                  <b>{c.name}</b>

                  <small>{c.role}</small>

                </div>


                {placements[c.id] && (
                  <em>
                    {
                      SEATS.find(
                        (s) => s.id === placements[c.id]
                      )?.label
                    }
                  </em>
                )}

              </button>

            ))}

          </div>

        </aside>


        {/* DECK */}
        <section className="panel deck">

          <div className="panel-title">

            <div>
              <span className="eyebrow">MAIN DECK</span>

              <h2>Atur posisi kursi</h2>
            </div>

            <span className="hint">
              Pilih kru → klik kursi
            </span>

          </div>


          {/* SELECTED CHARACTER */}
          <div className="selected-card">

            <div className="selected-avatar">

              <img
                src={selected.image}
                alt={selected.name}
                onError={(e) =>
                  (e.currentTarget.style.display = "none")
                }
              />

            </div>


            <div>

              <span className="eyebrow">
                KRU TERPILIH
              </span>

              <h3>{selected.name}</h3>

              <p>{selected.statement}</p>

            </div>

          </div>


          {/* SEATS */}
          <div className="seats">

            {SEATS.map((seat) => {

              const ownerId = seatOwner[seat.id];

              const owner =
                DEFAULT_CHARACTERS.find(
                  (c) => c.id === ownerId
                );

              const correct =
                owner &&
                owner.correctSeatId === seat.id;


              return (

                <button
                  key={seat.id}
                  className={`seat
                    ${owner ? "filled" : ""}
                    ${
                      showAnswer && correct
                        ? "correct"
                        : ""
                    }
                    ${
                      showAnswer &&
                      owner &&
                      !correct
                        ? "wrong"
                        : ""
                    }
                  `}
                  onClick={() =>
                    placeCharacter(seat.id)
                  }
                >

                  <span className="seat-label">
                    KURSI {seat.label}
                  </span>


                  {owner ? (

                    <>
                      <div className="seat-avatar">

                        <img
                          src={owner.image}
                          alt={owner.name}
                          onError={(e) =>
                            (e.currentTarget.style.display =
                              "none")
                          }
                        />

                      </div>

                      <b>{owner.name}</b>
                    </>

                  ) : (

                    <span className="empty">
                      +
                    </span>

                  )}

                </button>

              );

            })}

          </div>


          {/* ACTIONS */}
          <div className="actions">

            <button
              className="primary"
              disabled={placedCount < 9}
              onClick={() => {

                if (placedCount >= 9) {
                  setShowAnswer(true);
                }

              }}
            >

              {placedCount < 9
                ? `Isi ${9 - placedCount} kursi lagi`
                : solved
                  ? "✓ Semua Benar"
                  : "Periksa Jawaban"}

            </button>


            {showAnswer && (

              <button
                className="secondary"
                onClick={() =>
                  setShowAnswer(false)
                }
              >
                Sembunyikan Jawaban
              </button>

            )}

          </div>

        </section>

      </section>


      {/* CLUE */}
      <section className="panel clue">

        <span className="eyebrow">
          PETUNJUK KARAKTER
        </span>

        <h2>{selected.name}</h2>

        <p>{selected.bio}</p>


        {showAnswer && (

          <div className="answer">

            <strong>
              Jawaban benar: Kursi{" "}
              {
                SEATS.find(
                  (s) =>
                    s.id === selected.correctSeatId
                )?.label
              }
            </strong>

            <span>
              {selected.statement}
            </span>

          </div>

        )}

      </section>


      {/* FOOTER */}
      <footer>
        APAKAH KURSI INI TERISI? • Interactive Puzzle
      </footer>

    </main>
  );
}


createRoot(
  document.getElementById("root")
).render(<App />);
