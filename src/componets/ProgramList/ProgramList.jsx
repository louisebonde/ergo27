"use client";
import { useState } from "react";
import "./ProgramList.css";
import TrackSlider from "../TrackSlider/trackSlider";

const time = (t) => t.slice(0, 5);

function group(sessions) {
  const items = [];
  for (const s of sessions) {
    if (s.type === "choice") {
      const last = items[items.length - 1];
      if (last?.kind === "round" && last.round === s.round) {
        last.options.push(s);
      } else {
        items.push({ kind: "round", round: s.round, options: [s] });
      }
    } else {
      items.push({ kind: "fixed", session: s });
    }
  }
  return items;
}
function Description({ text }) {
  return (
    <div className="card_description">
      {text.split("\n").map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
}

export default function ProgramList({ sessions }) {
  const [day, setDay] = useState(1);
  const items = group(sessions.filter((s) => s.day === day));

  return (
    <div className="container">
      <section className="program">
        <div className="day-selector">
          <button className={day === 1 ? "day-button day-button--active" : "day-button"} onClick={() => setDay(1)}>
            <h4>Dag 1</h4>
          </button>

          <button className={day === 2 ? "day-button day-button--active" : "day-button"} onClick={() => setDay(2)}>
            <h4>Dag 2</h4>
          </button>
        </div>
        {items.map((item) =>
          item.kind === "fixed" ? (
            <div key={item.session.id} className={`card card--${item.session.type}`}>
              <h4 className="card_title">{item.session.title}</h4>
              <div className="card_meta">
                <span className="card_time">
                  {time(item.session.starts_at)}-{time(item.session.ends_at)}
                </span>
                {item.session.room && <span className="card_room">{item.session.room}</span>}
              </div>
              {item.session.description && <Description text={item.session.description} />}{" "}
            </div>
          ) : (
            <TrackSlider key={`round-${item.options[0].id}`} heading="Tilmeld dig et spor:">
              {item.options.map((o) => {
                const isSelected = false;

                return (
                  <article key={o.id} className={isSelected ? "card card--track card--selected" : "card card--track"}>
                    <h4 className="card_title">{o.title}</h4>
                    <div className="card_meta">
                      <span className="card_time">
                        {time(o.starts_at)}-{time(o.ends_at)}
                      </span>
                      {o.room && <span className="card_room">{o.room}</span>}
                    </div>
                    {o.description && <Description text={o.description} />}{" "}
                  </article>
                );
              })}
            </TrackSlider>
          ),
        )}
      </section>
    </div>
  );
}
