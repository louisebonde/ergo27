"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import "./ProgramList.css";
import TrackSlider from "../TrackSlider/trackSlider";
import SpotContainer from "../SpotContainer/spotcontainer";
import { createClient } from "@/lib/supabase/client";
import CTA from "../CTA/cta";
import ChangeTrackPopup from "../ChangeTrackPopup/changeTrackPopup";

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
function Room({ room, onRoomClick }) {
  if (!room) return null;

  if (onRoomClick) {
    return (
      <button type="button" onClick={() => onRoomClick(room)}>
        {room}
      </button>
    );
  }

  return (
    <Link href="/kort" className="card_room">
      {room}
    </Link>
  );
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
function PersonalSlot({ round, chosenId, onRoomClick }) {
  const picked = round.options.find((o) => o.id === chosenId);
  const first = round.options[0];

  if (picked) {
    return (
      <div id={`session-${picked.id}`} className="card card--track card--selected">
        <h4 className="card_title">{picked.title}</h4>
        <div className="card_meta">
          <span className="card_time">
            {time(picked.starts_at)}-{time(picked.ends_at)}
          </span>
          <Room room={picked.room} onRoomClick={onRoomClick} />
        </div>
        {picked.description && <Description text={picked.description} />}
        <div className="card_action">
          <CTA text="Omvalg" variant="primary" href="/program" />
        </div>
      </div>
    );
  }

  // Brugeren har ikke valgt noget endnu
  return (
    <div className="card card--empty">
      <h4 className="card_title">Du har endnu ikke valgt et spor</h4>
      <div className="card_meta">
        <span className="card_time">
          {time(first.starts_at)}-{time(first.ends_at)}
        </span>
      </div>
      <Description text="Gå tilbage til det fulde program, og tilføj de spor, du ønsker at deltage i, for at opbygge dit personlige program." />
      <div className="card_action">
        <CTA text="Fuldt program" variant="primary" href="/program" />
      </div>
    </div>
  );
}

export default function ProgramList({ sessions, selections = {}, isLoggedIn = false, personal = false, onRoomClick }) {
  const [day, setDay] = useState(1);
  const [chosen, setChosen] = useState(selections);
  const [savingId, setSavingId] = useState(null);
  const [saveError, setSaveError] = useState("");
  const [pendingTrack, setPendingTrack] = useState(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace("#session-", "");
      const session = sessions.find((s) => s.id === id);

      if (session) {
        setDay(session.day);
        setChosen((prev) => ({ ...prev, [session.round]: session.id }));
      }
    }
  }, [sessions]);

  useEffect(() => {
    if (!personal) return;

    const hash = window.location.hash;
    if (!hash.startsWith("#session-")) return;

    const sessionId = hash.replace("#session-", "");
    const session = sessions.find((item) => item.id === sessionId);

    if (!session) return;

    setDay(session.day);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(`session-${sessionId}`)?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      });
    });
  }, [personal, sessions]);

  function handleChoose(track) {
    const currentId = chosen[track.round];

    if (currentId && currentId !== track.id) {
      console.log("her skal popuppen vises for", track.title);
      setPendingTrack(track);
      return;
    }

    chooseTrack(track);
  }

  async function chooseTrack(track) {
    setSavingId(track.id);
    setSaveError("");

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setSaveError("Du er ikke logget ind. Log ind igen.");
      setSavingId(null);
      return;
    }

    const { error } = await supabase.from("user_selections").upsert({ user_id: user.id, round: track.round, session_id: track.id }, { onConflict: "user_id,round" });

    if (error) {
      console.error(error);
      setSaveError("Kunne ikke gemme dit valg. Prøv igen.");
    } else {
      setChosen((prev) => ({ ...prev, [track.round]: track.id }));
    }

    setSavingId(null);
  }

  const items = group(sessions.filter((s) => s.day === day));

  async function confirmChange() {
    await chooseTrack(pendingTrack);
    setPendingTrack(null);
  }

  return (
    <div className="container">
      <div className="grid_1-1-1-1">
        <section className="program">
          <div className="day-selector">
            <button className={day === 1 ? "day-button day-button--active" : "day-button"} onClick={() => setDay(1)}>
              <h4>Dag 1</h4>
            </button>

            <button className={day === 2 ? "day-button day-button--active" : "day-button"} onClick={() => setDay(2)}>
              <h4>Dag 2</h4>
            </button>
          </div>

          {saveError && <p className="input-error">{saveError}</p>}

          {items.map((item) =>
            item.kind === "fixed" ? (
              <div key={item.session.id} className={`card card--${item.session.type}`}>
                <h4 className="card_title">{item.session.title}</h4>
                <div className="card_meta">
                  <span className="card_time">
                    {time(item.session.starts_at)}-{time(item.session.ends_at)}
                  </span>
                  <Room room={item.session.room} onRoomClick={onRoomClick} />{" "}
                </div>
                {item.session.description && <Description text={item.session.description} />}
              </div>
            ) : personal ? (
              <PersonalSlot key={`round-${item.options[0].id}`} round={item} chosenId={selections[item.round]} onRoomClick={onRoomClick} />
            ) : (
              <TrackSlider key={`round-${item.options[0].id}`} heading="Tilmeld dig et spor:">
                {item.options.map((o) => {
                  const isSelected = chosen[o.round] === o.id;

                  return (
                    <article key={o.id} className={isSelected ? "card card--track card--selected" : "card card--track"}>
                      <h4 className="card_title">{o.title}</h4>
                      <div className="card_meta">
                        <span className="card_time">
                          {time(o.starts_at)}-{time(o.ends_at)}
                        </span>
                        <Room room={o.room} onRoomClick={onRoomClick} />{" "}
                      </div>
                      {o.description && <Description text={o.description} />}

                      <div className="card_action">{!isLoggedIn ? <CTA text="Tilføj til dit program" variant="primary" href="/login" /> : isSelected ? <CTA text="Tilføjet til dit program" variant="primary" href={`/mit-program#session-${o.id}`} /> : <CTA text={savingId === o.id ? "Gemmer..." : "Tilføj til dit program"} variant="primary" onClick={() => handleChoose(o)} disabled={savingId === o.id} />}</div>
                    </article>
                  );
                })}
              </TrackSlider>
            ),
          )}
        </section>
      </div>
      {pendingTrack && <ChangeTrackPopup saving={savingId === pendingTrack.id} onConfirm={confirmChange} onCancel={() => setPendingTrack(null)} />}
    </div>
  );
}
