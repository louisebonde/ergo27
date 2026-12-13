const CONFERENCE_DATES = {
  1: "2027-11-10",
  2: "2027-11-11",
};

// Dit personlige program = alle faste punkter + det valgte spor i hver runde
function getMySessions(sessions, selections) {
  return sessions.filter((s) => s.type !== "choice" || selections[s.round] === s.id);
}

export function getNextSession(sessions, selections, now = new Date()) {
  const upcoming = getMySessions(sessions, selections)
    .map((s) => ({
      ...s,
      start: new Date(`${CONFERENCE_DATES[s.day]}T${s.starts_at.slice(0, 5)}:00`),
    }))
    .filter((s) => s.start > now)
    .sort((a, b) => a.start - b.start);

  return upcoming[0] ?? null; // null = ingen flere sessioner
}
