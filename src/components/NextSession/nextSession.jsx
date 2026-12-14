"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getNextSession } from "@/lib/nextSession";
import "../ProgramList/ProgramList.css";

const time = (t) => t.slice(0, 5);

export default function NextSession({ sessions, selections }) {
  const [next, setNext] = useState(undefined);

  useEffect(() => {
    const update = () => setNext(getNextSession(sessions, selections));
    update();
    const id = setInterval(update, 60000); // opdater hvert minut
    return () => clearInterval(id);
  }, [sessions, selections]);

  if (next === undefined) return null;

  const cardClass = next?.type === "choice" ? "card card--track card--selected" : `card card--${next?.type}`;

  return (
    <section className="container">
      <div className="grid_1-1-1-1">
        <div className="next-session">
          <h3>Din næste session</h3>

          {next === null ? (
            <div className="card card--empty">
              <h4 className="card_title">Du har ikke flere sessioner</h4>
            </div>
          ) : (
            <div className={cardClass}>
              <h4 className="card_title">{next.title}</h4>
              <div className="card_meta">
                <span className="card_time">
                  {time(next.starts_at)}-{time(next.ends_at)}
                </span>
                <Link href="/kort" className="card_room">
                  {next.room}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
