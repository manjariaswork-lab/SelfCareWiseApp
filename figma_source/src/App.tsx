import { useEffect, useRef, useState } from "react";

type IconName =
  | "home"
  | "compass"
  | "book"
  | "users"
  | "chart"
  | "settings"
  | "bell"
  | "search"
  | "heart"
  | "leaf"
  | "spark"
  | "chat"
  | "arrow"
  | "check"
  | "clock"
  | "flame"
  | "play";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-7h6v7" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H11v17H7.5A3.5 3.5 0 0 0 4 22V5.5ZM20 5.5A3.5 3.5 0 0 0 16.5 2H13v17h3.5A3.5 3.5 0 0 1 20 22V5.5Z" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-2.83 2.83-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21h-4v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06-2.83-2.83.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3v-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06L7.04 4.3l.06.06A1.65 1.65 0 0 0 8.92 4a1.65 1.65 0 0 0 1-1.51V2h4v.49a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06 2.83 2.83-.06.06A1.65 1.65 0 0 0 19.4 9c.13.61.66 1.05 1.29 1.05H21v4h-.31c-.63 0-1.16.44-1.29 1Z" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    leaf: (
      <>
        <path d="M20 4c-9 0-15 4.5-15 11a5 5 0 0 0 5 5c6.5 0 10-7 10-16Z" />
        <path d="M4 21c3-6 7-9 13-12" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z" />
        <path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" />
      </>
    ),
    chat: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />,
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    flame: (
      <path d="M12 22c4.4 0 8-3.4 8-8.3 0-3.2-1.7-6.4-5.1-9.7.2 3-1.3 5-2.5 5.7.1-2.7-1.5-5.1-3.6-6.7.2 3.2-4.8 5.6-4.8 10.7C4 18.6 7.6 22 12 22Z" />
    ),
    play: <path d="m9 7 8 5-8 5V7Z" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="logo" aria-label="CAREWISE">
      <svg
        className="logo-mark"
        viewBox="0 0 100 100"
        role="img"
        aria-label="CAREWISE emblem: a woman embracing herself, surrounded by the pressures of laptop work, reports, negative feedback, being watched, class preparation, and rushing to college"
      >
        <circle cx="50" cy="50" r="47" fill="#fffaf3" stroke="#25483d" strokeWidth="3" />
        <circle cx="50" cy="51" r="28" fill="#f1eee4" stroke="#d8dfd8" strokeWidth="1.5" />

        <g
          fill="none"
          stroke="#5e746b"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M44 5.5h12v14H44zM47 10h6M47 14h6" />
          <path d="M69 10h16a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-5l-5 4v-4h-6a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4ZM72 17h10" />
          <path d="M82 44c5-6 11-6 16 0-5 6-11 6-16 0Z" />
          <circle cx="90" cy="44" r="2.5" fill="#5e746b" stroke="none" />
          <path d="M72 75c5-2 10-1 15 3v14c-5-4-10-5-15-3V75ZM72 75c-5-2-10-1-15 3v14c5-4 10-5 15-3M72 77v13" />
          <path d="m85 74 7-7M89 66l3 3" />
          <circle cx="25" cy="74" r="3" />
          <path d="m25 77 5 6 7 1M29 82l-4 10M28 81l-8 5M23 79l-7-3" />
          <path d="M4 45h19v13H4zM1 61h25M8 61l2-3h7l2 3" />
        </g>

        <path
          d="M38 48c0-11 4.6-17 12-17s12 6 12 17v8.5c-4.2-1.7-7-5.1-7.8-10.2h-8.4c-.8 5.1-3.6 8.5-7.8 10.2V48Z"
          fill="#25483d"
        />
        <circle cx="50" cy="42" r="8" fill="#d99a7d" />
        <path d="M50 51c-11 0-18 7.7-18 19.5V77h36v-6.5C68 58.7 61 51 50 51Z" fill="#dce8dc" />
        <path d="m44.5 52 5.5 6 5.5-6" fill="#fffaf3" />
        <path
          d="M34 63c3.3 7.2 9.4 10.8 18 10.8 6 0 10.6-3.3 13.8-10"
          fill="none"
          stroke="#25483d"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M66 63c-3.3 7.2-9.4 10.8-18 10.8-6 0-10.6-3.3-13.8-10"
          fill="none"
          stroke="#d4775a"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="34" cy="64" r="3.7" fill="#d4775a" />
        <circle cx="66" cy="64" r="3.7" fill="#25483d" />
      </svg>
      {!compact && <span className="logo-word">CAREWISE</span>}
    </div>
  );
}

const pathways = [
  {
    icon: "heart" as IconName,
    title: "Self-Compassion",
    subtitle: "Meet yourself with kindness",
    color: "#d4775a",
    bg: "#f7e4db",
    progress: 68,
    lessons: "4 quests",
  },
  {
    icon: "leaf" as IconName,
    title: "Nature",
    subtitle: "Restore attention outdoors",
    color: "#4f7765",
    bg: "#e3eee7",
    progress: 42,
    lessons: "3 challenges",
  },
  {
    icon: "book" as IconName,
    title: "Bibliotherapy",
    subtitle: "Read, reflect, grow",
    color: "#916d9c",
    bg: "#eee5f0",
    progress: 51,
    lessons: "6 readings",
  },
  {
    icon: "spark" as IconName,
    title: "Positive Psychology",
    subtitle: "Notice what helps you flourish",
    color: "#bd8a35",
    bg: "#f6ecd4",
    progress: 35,
    lessons: "5 missions",
  },
  {
    icon: "users" as IconName,
    title: "Culture Circles",
    subtitle: "Connect through your stories",
    color: "#4c7591",
    bg: "#e2edf2",
    progress: 26,
    lessons: "2 circles",
  },
];

const navItems = [
  { icon: "home" as IconName, label: "Today" },
  { icon: "compass" as IconName, label: "Explore" },
  { icon: "book" as IconName, label: "My journey" },
  { icon: "users" as IconName, label: "Circles" },
  { icon: "chart" as IconName, label: "Insights" },
];

type WeeklyEntry = {
  stress: number;
  energy: number;
  mood: string;
  care: string[];
  word: string;
  savedAt: string;
  challenges?: string[];
  timeAvailable?: number;
  reflection?: string;
};

const weeklyStorageKey = "carewise-weekly-checkins";
const weeklyMoods = ["Drained", "Tender", "Steady", "Good", "Bright"];
const careOptions = ["Rest", "Time outdoors", "Reading", "Movement", "Connection", "Not this week"];
const challengeOptions = ["Workload", "Time for myself", "Emotional fatigue", "Work–life balance", "Feeling isolated"];
const choiceStyle = "min-h-11 rounded-xl border px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d] focus-visible:ring-offset-2";

function readWeeklyEntries(): WeeklyEntry[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(weeklyStorageKey) || "[]");
    if (!Array.isArray(data)) return [];
    return data.filter((entry): entry is WeeklyEntry =>
      entry && Number.isInteger(entry.stress) && entry.stress >= 1 && entry.stress <= 5 &&
      Number.isInteger(entry.energy) && entry.energy >= 1 && entry.energy <= 5 &&
      weeklyMoods.includes(entry.mood) && Array.isArray(entry.care) &&
      entry.care.every((value: unknown) => typeof value === "string" && careOptions.includes(value)) &&
      (entry.challenges === undefined || (Array.isArray(entry.challenges) &&
        entry.challenges.every((value: unknown) => typeof value === "string" && challengeOptions.includes(value)))) &&
      (entry.timeAvailable === undefined || [3, 5, 10].includes(entry.timeAvailable)) &&
      (entry.reflection === undefined || typeof entry.reflection === "string") &&
      typeof entry.word === "string" && typeof entry.savedAt === "string" &&
      !Number.isNaN(Date.parse(entry.savedAt))
    );
  } catch {
    return [];
  }
}

function WeeklyCheckIn({ onSaved, onBack, onExplore }: {
  onSaved: () => void;
  onBack: () => void;
  onExplore: (minutes: number) => void;
}) {
  const [entries, setEntries] = useState(readWeeklyEntries);
  const savedEntryId = useRef<string | null>(null);
  const [stress, setStress] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [moodScore, setMoodScore] = useState(3);
  const [timeAvailable, setTimeAvailable] = useState<number | null>(null);
  const [care, setCare] = useState<string[]>([]);
  const [word, setWord] = useState("");
  const [reflection, setReflection] = useState("");
  const [challenges, setChallenges] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const errorMessage = useRef<HTMLParagraphElement>(null);
  useEffect(() => { heading.current?.focus(); window.scrollTo({ top: 0, behavior: "instant" }); }, [complete]);
  useEffect(() => { if (error) errorMessage.current?.focus(); }, [error]);
  const latest = entries[0];
  const selected = "border-[#25483d] bg-[#e5eee5] text-[#213b34]";
  const unselected = "border-[#dedfd5] bg-[#fffdf9] text-[#53665c] hover:border-[#25483d]";
  if (complete && latest) return (
    <section aria-labelledby="weekly-thanks" className="mx-auto max-w-3xl overflow-hidden rounded-[24px] border border-[#dce1d2] bg-[#fffdf9] text-[#213b34]">
      <div className="bg-[#e6eddc] p-7 text-center md:p-9">
        <div className="mx-auto max-w-[220px]"><FacultyPauseIllustration /></div>
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-[#52664d]">Your weekly moment of care</p>
        <h1 ref={heading} tabIndex={-1} id="weekly-thanks" className="mt-3 text-4xl leading-tight outline-none [font-family:var(--serif)]">Thank you for showing up for yourself.</h1>
        <p role="status" className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#53665c]">Your check-in is saved. However this week has felt, you don’t have to make it into a success story. Noticing is enough.</p>
      </div>
      <div className="p-6 md:p-8">
        <dl className="grid grid-cols-2 gap-5 rounded-2xl bg-[#f7f5ef] p-5 md:grid-cols-3">
          {[["Stress", `${latest.stress} / 5`], ["Energy", `${latest.energy} / 5`], ["Mood", latest.mood], ["Time for you", `${latest.timeAvailable} minutes`], ["Your word", latest.word]].map(([label, value]) =>
            <div key={label} className="min-w-0"><dt className="text-sm text-[#53665c]">{label}</dt><dd className="mt-1 break-words text-lg font-medium">{value}</dd></div>
          )}
        </dl>
        <p className="mt-5 text-sm leading-relaxed"><strong>Self-care you noticed:</strong> {latest.care.join(", ")}</p>
        {latest.reflection && <details className="mt-4 rounded-xl border border-[#e1e2d8] px-4"><summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium focus-visible:ring-2 focus-visible:ring-[#25483d]">Your private reflection</summary><p className="whitespace-pre-wrap break-words pb-4 text-sm leading-relaxed text-[#53665c]">{latest.reflection}</p></details>}
        <p className="mt-5 text-sm leading-relaxed text-[#53665c]">This day counts towards your Days of care, even if you do nothing else here today. There’s no catching up to do.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={onBack} className={`${choiceStyle} border-[#25483d] bg-[#25483d] text-white`}>Return to Today</button>
          <button onClick={() => onExplore(latest.timeAvailable || 3)} className={`${choiceStyle} ${unselected}`}>Explore a gentle quest <Icon name="arrow" size={16} /></button>
          <button onClick={() => setComplete(false)} className={`${choiceStyle} border-transparent text-[#365343] underline`}>Edit this check-in</button>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-[#53665c]">Saved {new Date(latest.savedAt).toLocaleString("en-IN")} · Only in this browser. Not shared with your institution or synced across devices.</p>
      </div>
    </section>
  );
  return (
    <section id="weekly-check-in" aria-labelledby="weekly-heading" className="mx-auto max-w-3xl text-[#213b34]">
      <button onClick={onBack} className={`${choiceStyle} mb-5 inline-flex items-center border-[#dedfd5] bg-[#fffdf9]`}>← Back to Today</button>
      <div className="overflow-hidden rounded-[24px] border border-[#dedfd5] bg-[#fffdf9]">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#dce1d2] bg-[#e9eee1] p-6 md:p-8">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#596b5e]">Weekly check-in</p>
            <h1 ref={heading} tabIndex={-1} id="weekly-heading" className="mt-3 text-4xl leading-tight outline-none [font-family:var(--serif)]">Your week, without judgement.</h1>
            <p className="mt-3 text-sm leading-relaxed text-[#53665c]">A little space to notice how you are, not how you think you should be.</p>
          </div>
          <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#cbd6bf] px-3 text-sm"><Icon name="clock" size={16} />About 2 minutes</span>
        </header>
        <form noValidate className="space-y-7 p-6 md:p-8" onSubmit={(event) => {
          event.preventDefault();
          if (!timeAvailable || !care.length || !word.trim()) {
            setError("Please choose your available time, select a self-care option (including “Not this week”), and add one word for your week.");
            return;
          }
          if (/\s/.test(word.trim())) {
            setError("Choose just one word for your week, such as hopeful or stretched.");
            return;
          }
          const entry: WeeklyEntry = { stress, energy, mood: weeklyMoods[moodScore - 1], care, word: word.trim(), reflection: reflection.trim(), timeAvailable, challenges, savedAt: new Date().toISOString() };
          const next = [entry, ...entries];
          // Editing replaces the reflection created during this visit.
          if (latest && latest.savedAt === savedEntryId.current) next.splice(0, 2, entry);
          try {
            localStorage.setItem(weeklyStorageKey, JSON.stringify(next));
            setEntries(next);
            savedEntryId.current = entry.savedAt;
            setError("");
            setComplete(true);
            onSaved();
          } catch {
            setError("This browser couldn’t save your reflection. Your answers are still here; please allow browser storage and try again.");
          }
        }}>
          <div className="space-y-6">
            <p className="text-sm text-[#53665c]">Sliders start at the middle. Keep or adjust each to reflect your week.</p>
            {[
              { id: "stress", title: "Stress", value: stress, change: setStress, low: "Very little", high: "A lot", valueText: ["Very little", "A little", "Moderate", "High", "A lot"][stress - 1] },
              { id: "energy", title: "Energy", value: energy, change: setEnergy, low: "Running low", high: "Full of energy", valueText: ["Running low", "Low", "Some energy", "Energised", "Full of energy"][energy - 1] },
              { id: "mood", title: "Mood", value: moodScore, change: setMoodScore, low: "Drained", high: "Bright", valueText: weeklyMoods[moodScore - 1] },
            ].map((prompt) => (
              <div key={prompt.id} className="rounded-2xl border border-[#e1e2d8] bg-[#fafaf3] px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2"><label htmlFor={`weekly-${prompt.id}`} className="text-base font-semibold">{prompt.title}</label><output htmlFor={`weekly-${prompt.id}`} className="text-sm font-medium text-[#365343]">{prompt.value} / 5 · {prompt.valueText}</output></div>
                <input id={`weekly-${prompt.id}`} type="range" min={1} max={5} step={1} value={prompt.value} aria-valuetext={`${prompt.value} of 5, ${prompt.valueText}`} onChange={(event) => prompt.change(Number(event.target.value))} className="mt-2 min-h-11 w-full cursor-pointer accent-[#3f6347] focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d]" />
                <div className="flex justify-between gap-3 text-xs text-[#53665c]"><span>1 · {prompt.low}</span><span>5 · {prompt.high}</span></div>
              </div>
            ))}
          </div>
          <fieldset>
            <legend className="text-lg font-semibold">How much time is available for you?</legend>
            <p className="mt-2 text-sm text-[#53665c]">Choose what feels realistic. We’ll use this to filter quests if you explore next.</p>
            <div className="mt-3 grid grid-cols-3 gap-3">{[3, 5, 10].map((minutes) => <label key={minutes} className={`flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border px-2 text-sm font-medium ${timeAvailable === minutes ? selected : unselected}`}><input type="radio" name="weekly-time" value={minutes} checked={timeAvailable === minutes} onChange={() => setTimeAvailable(minutes)} className="h-4 w-4 accent-[#25483d] focus-visible:ring-2 focus-visible:ring-[#25483d]" />{minutes} min</label>)}</div>
          </fieldset>
          <fieldset>
            <legend className="text-lg font-semibold">Self-care done this week</legend>
            <p className="mt-2 text-sm text-[#53665c]">Choose all that fit. “Not this week” is an equally welcome answer.</p>
            <div className="mt-3 grid gap-3 md:grid-cols-2">{careOptions.map((value) => <label key={value} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm ${care.includes(value) ? selected : unselected}`}><input type="checkbox" checked={care.includes(value)} onChange={() => setCare((previous) => previous.includes(value) ? previous.filter((item) => item !== value) : value === "Not this week" ? [value] : [...previous.filter((item) => item !== "Not this week"), value])} className="h-5 w-5 shrink-0 accent-[#25483d] focus-visible:ring-2 focus-visible:ring-[#25483d]" />{value}</label>)}</div>
          </fieldset>
          <div>
            <label htmlFor="weekly-word" className="mb-3 block text-lg font-semibold">One word for your week</label>
            <input id="weekly-word" value={word} onChange={(event) => setWord(event.target.value)} maxLength={40} placeholder="Perhaps: hopeful, stretched, grateful…" aria-describedby="weekly-privacy" className="min-h-12 w-full rounded-xl border border-[#dedfd5] bg-[#faf9f5] px-4 text-base outline-none placeholder:text-[#647268] focus-visible:ring-2 focus-visible:ring-[#25483d]" />
          </div>
          <div>
            <label htmlFor="weekly-reflection" className="mb-2 block text-lg font-semibold">A short reflection <span className="text-sm font-normal text-[#53665c]">(optional)</span></label>
            <p id="weekly-privacy" className="mb-3 rounded-xl bg-[#f5eade] px-4 py-3 text-sm leading-relaxed text-[#704b38]">Please don't include names or identifying details.</p>
            <textarea id="weekly-reflection" value={reflection} onChange={(event) => setReflection(event.target.value)} rows={4} maxLength={500} aria-describedby="weekly-privacy weekly-reflection-count" placeholder="What would you like to acknowledge about this week?" className="w-full resize-y rounded-xl border border-[#dedfd5] bg-[#faf9f5] p-4 text-base outline-none placeholder:text-[#647268] focus-visible:ring-2 focus-visible:ring-[#25483d]" />
            <p id="weekly-reflection-count" className="mt-2 text-right text-xs text-[#53665c]">{reflection.length} / 500 characters</p>
          </div>
          <fieldset>
            <legend className="text-base font-medium">Anything making the week harder? <span className="text-sm font-normal text-[#53665c]">(Optional)</span></legend>
            <p className="mb-3 mt-2 text-sm text-[#53665c]">Choose any that fit. These help you notice patterns in your wellness dashboard.</p>
            <div className="flex flex-wrap gap-2">
              {challengeOptions.map((value) => <button key={value} type="button" aria-pressed={challenges.includes(value)} onClick={() => setChallenges((previous) => previous.includes(value) ? previous.filter((item) => item !== value) : [...previous, value])} className={`${choiceStyle} ${challenges.includes(value) ? selected : unselected}`}>{value}</button>)}
            </div>
          </fieldset>
          {error && <p ref={errorMessage} tabIndex={-1} role="alert" className="rounded-xl border border-[#d6a48f] bg-[#fbefe9] p-4 text-sm leading-relaxed text-[#983c2b] focus-visible:ring-2 focus-visible:ring-[#983c2b]">{error}</p>}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e4dc] pt-6">
            <p className="max-w-md text-sm leading-relaxed text-[#53665c]">Just for you. Saved in this browser on this device, not shared or synced.</p>
            <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-4 rounded-xl bg-[#25483d] px-6 text-sm font-bold text-white hover:bg-[#18372e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d] focus-visible:ring-offset-2 md:w-auto">Submit <Icon name="arrow" size={18} /></button>
          </div>
          {latest && <p className="mt-4 text-xs text-[#53665c]">Last saved reflection: {new Date(latest.savedAt).toLocaleDateString()} · {latest.word}</p>}
        </form>
      </div>
    </section>
  );
}

function weekStart(date: Date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (start.getDay() + 6) % 7);
  return start;
}

function WellnessDashboard({ onCheckIn }: { onCheckIn: () => void }) {
  const [range, setRange] = useState(8);
  const [sample, setSample] = useState(false);
  const [entries] = useState(readWeeklyEntries);
  const thisWeek = weekStart(new Date());
  const weeks = Array.from({ length: range }, (_, index) => {
    const start = new Date(thisWeek);
    start.setDate(start.getDate() - (range - index - 1) * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);
    return { start, end, label: start.toLocaleDateString(undefined, { month: "short", day: "numeric" }) };
  });
  const demo: WeeklyEntry[] = [4, 4, 3, 4, 3, 2, 3, 2].map((stress, index) => {
    const date = new Date(thisWeek);
    date.setDate(date.getDate() - (7 - index) * 7);
    return {
      stress, energy: index < 3 ? 2 : 4,
      mood: weeklyMoods[[1, 2, 2, 1, 3, 3, 2, 4][index]],
      care: index === 1 ? ["Not this week"] : index % 2 ? ["Rest", "Reading"] : ["Time outdoors", "Connection"],
      challenges: index < 4 ? ["Workload", "Emotional fatigue", "Time for myself"] : index < 6 ? ["Workload", "Work–life balance"] : ["Time for myself"],
      word: ["Tired", "Steady", "Growing", "Stretched", "Hopeful", "Rested", "Grounded", "Grateful"][index],
      savedAt: date.toISOString(),
    };
  });
  const records = (sample ? demo : entries).filter((entry) =>
    new Date(entry.savedAt) >= weeks[0].start && new Date(entry.savedAt) <= new Date()
  );
  const average = (items: WeeklyEntry[], key: "stress" | "energy" | "mood") =>
    items.length ? items.reduce((sum, item) => sum + (key === "mood" ? weeklyMoods.indexOf(item.mood) + 1 : item[key]), 0) / items.length : null;
  const points = weeks.map((week) => {
    const items = records.filter((entry) => new Date(entry.savedAt) >= week.start && new Date(entry.savedAt) < week.end);
    return { ...week, items, stress: average(items, "stress"), energy: average(items, "energy"), mood: average(items, "mood") };
  });
  const activeWeeks = points.filter((point) => point.items.length).length;
  const participation = Math.round(activeWeeks / range * 100);
  const careCount = records.filter((entry) => entry.care.some((value) => value !== "Not this week")).length;
  const careRate = records.length ? Math.round(careCount / records.length * 100) : 0;
  const challengeResponses = records.filter((entry) => Array.isArray(entry.challenges) && entry.challenges.length > 0);
  const challenges = challengeOptions.map((label) => ({
    label, count: challengeResponses.filter((entry) => entry.challenges?.includes(label)).length,
  })).sort((a, b) => b.count - a.count);
  const panel = "min-w-0 rounded-[20px] border border-[#e1e2d8] bg-[#fffdf9] p-6";
  const heading = "text-2xl [font-family:var(--serif)]";
  const metric = (value: number | null) => value === null ? "—" : value.toFixed(1);

  return (
    <section aria-labelledby="dashboard-title" className="space-y-7 text-[#213b34]">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#596b5e]">Your wellbeing, in perspective</p>
          <h1 id="dashboard-title" className="mt-3 text-4xl md:text-5xl [font-family:var(--serif)]">Small steps. A fuller picture.</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#53665c]">Notice what’s shifting, what’s helping, and where a little more care might be welcome.</p>
        </div>
        <button onClick={onCheckIn} className={`${choiceStyle} flex items-center gap-3 border-[#25483d] bg-[#25483d] text-white`}>Weekly check-in <Icon name="arrow" size={18} /></button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Dashboard data source">
          {[false, true].map((value) => <button key={String(value)} aria-pressed={sample === value} onClick={() => setSample(value)} className={`${choiceStyle} ${sample === value ? "border-[#25483d] bg-[#e5eee5]" : "border-[#dedfd5] bg-[#fffdf9]"}`}>{value ? "Explore sample data" : "My check-ins"}</button>)}
        </div>
        <label className="flex items-center gap-3 text-sm text-[#53665c]">Period
          <select value={range} onChange={(event) => setRange(Number(event.target.value))} className="min-h-11 rounded-xl border border-[#dedfd5] bg-[#fffdf9] px-3 text-sm text-[#213b34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d]"><option value={4}>Last 4 weeks</option><option value={8}>Last 8 weeks</option></select>
        </label>
      </div>
      <div role="status" className="flex items-start gap-3 rounded-xl bg-[#e9eee5] p-4 text-sm leading-relaxed text-[#365343]">
        <span className="shrink-0 pt-0.5"><Icon name={sample ? "spark" : "heart"} size={18} /></span>
        {sample ? "Illustrative sample data only — not real educator responses and never mixed with your personal check-ins." : "Your private, device-local view. These are your own check-ins, not college-wide or community statistics. No data is shared or synced."}
      </div>
      <aside className="rounded-2xl border border-[#d9dfce] bg-[#fffdf9] p-5 text-sm leading-relaxed text-[#53665c]"><strong className="text-[#25483d]">Private by design.</strong> Institutional reporting is limited to anonymised group data for groups of five or more. Smaller groups must be suppressed, never reported individually. This prototype has no institutional reporting connection and sends no data to your institution. Your personal reflections are never part of group reports.</aside>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Average stress", value: metric(average(records, "stress")), detail: "out of 5 · lower means less stress", icon: "leaf" as IconName },
          { label: "Average mood", value: metric(average(records, "mood")), detail: "out of 5 · Drained to Bright", icon: "heart" as IconName },
          { label: "Weekly participation", value: `${participation}%`, detail: `${activeWeeks} of ${range} weeks with a check-in`, icon: "chart" as IconName },
          { label: "Self-care reported", value: records.length ? `${careRate}%` : "—", detail: `${careCount} of ${records.length} check-ins included self-care`, icon: "spark" as IconName },
        ].map((item) => <article key={item.label} className={panel}>
          <div className="flex items-center justify-between gap-2 text-sm font-medium"><h2>{item.label}</h2><span className="text-[#587261]"><Icon name={item.icon} size={19} /></span></div>
          <p className="mt-4 text-4xl [font-family:var(--serif)]">{item.value}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#53665c]">{item.detail}</p>
        </article>)}
      </div>
      <div className="grid gap-5 xl:grid-cols-3">
        {(["stress", "energy", "mood"] as const).map((key) => <WeeklyTrend key={key} name={key} points={points.map((point) => ({ label: point.label, value: point[key] }))} />)}
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <article className={panel}>
          <h2 className={heading}>Making room for you</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#53665c]">Participation is a check-in in any given week. More entries in one week don’t increase your rate.</p>
          <div className="mt-6 grid grid-cols-4 gap-2">
            {points.map((point) => <div key={point.label} className={`rounded-xl border p-3 text-center ${point.items.length ? "border-[#c6d6c5] bg-[#e5eee5]" : "border-[#e1e2d8] bg-[#f7f5ef]"}`}>
              <span className="block text-xs">{point.label}</span><span className="mt-2 block text-sm font-medium">{point.items.length ? "Checked in" : "No entry"}</span>
            </div>)}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4 text-sm"><span>Weeks with a check-in</span><strong>{participation}%</strong></div>
          <div role="progressbar" aria-label="Weekly participation" aria-valuenow={participation} aria-valuemin={0} aria-valuemax={100} className="mt-2 h-2 overflow-hidden rounded-full bg-[#e8e9df]"><div style={{ width: `${participation}%` }} className="h-full rounded-full bg-[#4f7765]" /></div>
          <p className="mt-4 text-sm text-[#53665c]">A missed week is just a missed week. You’re always welcome back.</p>
        </article>
        <article className={panel}>
          <h2 className={heading}>What’s been weighing on you</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#53665c]">Common challenges explicitly selected in {challengeResponses.length} check-ins. Multiple choices allowed; percentages may exceed 100% in total.</p>
          {challengeResponses.length ? <div className="mt-6 space-y-4">{challenges.map((item) => {
            const percent = Math.round(item.count / challengeResponses.length * 100);
            return <div key={item.label}><div className="mb-2 flex justify-between gap-3 text-sm"><span>{item.label}</span><span className="shrink-0 text-[#53665c]">{item.count} · {percent}%</span></div><div className="h-2 overflow-hidden rounded-full bg-[#f0e9df]"><div style={{ width: `${percent}%` }} className="h-full rounded-full bg-[#b3674c]" /></div></div>;
          })}</div> : <div className="mt-6 rounded-xl bg-[#f7f5ef] p-5 text-sm leading-relaxed text-[#53665c]">No challenges reported in this period. You can optionally select challenges in your next weekly check-in; we never infer them from your mood or stress.</div>}
        </article>
      </div>
      <aside className="rounded-[20px] bg-[#294b40] p-6 text-white">
        <div className="flex items-center gap-3"><Icon name="leaf" /><h2 className="text-2xl [font-family:var(--serif)]">Patterns are invitations, not judgements.</h2></div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#e1e9e0]">Let these reflections guide one gentle next step: a park pause, a page of a book, or a conversation with someone you trust. Your wellbeing is more than a number.</p>
      </aside>
    </section>
  );
}

type QuestCategory = "Nature" | "Compassion" | "Bibliotherapy" | "Gratitude" | "Culture";
type Quest = { id: string; category: QuestCategory; title: string; minutes: number; action: string };
const questReward = 20;
const questFeelings = ["Calmer", "Refreshed", "Inspired", "No noticeable change"];
type QuestProgress = Record<string, { startedAt: string; completedAt?: string; reflection: string; practiceDates?: string[]; feeling?: string }>;
type SaveQuest = (id: string, reflection: string, complete: boolean, repeat?: boolean, feeling?: string) => boolean;
const gardenStages = [
  { name: "Seed", target: 5, message: "A small beginning, full of possibility." },
  { name: "Sprout", target: 15, message: "Your moments of care are taking root." },
  { name: "Plant", target: 25, message: "Little by little, you’re making room to grow." },
  { name: "Tree", target: 40, message: "Rooted in care, growing in your own way." },
  { name: "Flourishing Garden", target: 60, message: "A flourishing collection of moments for yourself." },
];
function practiceDates(record?: QuestProgress[string]): string[] {
  if (!record?.completedAt) return [];
  return Array.from(new Set([record.completedAt, ...(record.practiceDates || [])].map((value) => new Date(value).toLocaleDateString("en-CA"))));
}
function GardenIllustration({ stage, compact = false }: { stage: number; compact?: boolean }) {
  return (
    <svg viewBox="0 0 280 190" className={compact ? "h-20 w-full shrink-0" : "mx-auto h-auto w-full max-w-[360px] shrink-0"} role="img" aria-label={stage ? `${gardenStages[stage - 1].name} growth illustration` : "Soil ready for your first seed"}>
      <circle cx="140" cy="90" r="81" fill="#e4ebda" />
      <circle cx="209" cy="43" r="18" fill="#eac582" />
      <path d="M17 157Q80 137 140 151T264 155" fill="none" stroke="#a4b798" strokeWidth="2" />
      <ellipse cx="140" cy="165" rx="101" ry="13" fill="#c8d4b9" />
      <path d="M42 164Q140 141 238 164" fill="#8a6951" />
      {stage <= 1 && <><ellipse cx="140" cy="155" rx="9" ry="6" transform="rotate(-24 140 155)" fill={stage ? "#a76a42" : "#d2b399"} /><path d="M137 154l5-2" stroke="#654b35" strokeWidth="1.5" /></>}
      {stage >= 2 && <g fill="none" strokeLinecap="round"><path d={stage >= 4 ? "M140 157V64" : stage === 3 ? "M140 157V89" : "M140 157v-40"} stroke={stage >= 4 ? "#806044" : "#456c48"} strokeWidth={stage >= 4 ? 10 : 4} /><path d="M140 136l-21-17M140 119l21-16" stroke="#456c48" strokeWidth="3" /></g>}
      {stage >= 2 && <g fill="#557d50"><path d="M140 133c-27 5-37-10-34-24 18-1 31 6 34 24Z" /><path d="M140 117c0-22 13-32 28-30 0 20-10 31-28 30Z" /></g>}
      {stage >= 3 && <g fill="#75945f"><path d="M140 103c-27 3-40-13-37-28 21 0 34 10 37 28Z" /><path d="M141 93c0-23 12-35 29-35 1 20-10 34-29 35Z" /></g>}
      {stage >= 4 && <><path d="M140 110l-25-26M141 96l28-24" stroke="#806044" strokeWidth="6" strokeLinecap="round" /><g fill="#50764d"><circle cx="110" cy="73" r="30" /><circle cx="169" cy="70" r="33" /><circle cx="139" cy="47" r="34" /></g><g fill="#789663"><circle cx="111" cy="55" r="16" /><circle cx="151" cy="37" r="18" /></g></>}
      {stage >= 5 && <><g stroke="#52734b" strokeWidth="3" fill="#82a06b"><path d="M64 159v-33m0 22c-17 0-22-9-19-17 13 0 19 5 19 17Zm0-8c0-15 8-22 18-20 0 12-6 19-18 20ZM215 159v-34m0 22c-16 0-23-10-20-17 14 0 20 5 20 17Z" /></g>{[[64, 120], [215, 119], [188, 150], [88, 153]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="9" fill="#c4775d" /><circle cx={x} cy={y} r="3" fill="#f4d58f" /></g>)}<g fill="#e4ba6a"><circle cx="114" cy="83" r="4" /><circle cx="166" cy="54" r="4" /><circle cx="145" cy="33" r="4" /></g></>}
      <path d="M36 119l4-6 4 6-4 6ZM239 87l3-5 3 5-3 5Z" fill="#b2864e" />
    </svg>
  );
}

function WellnessGarden({ progress, onExplore }: { progress: QuestProgress; onExplore?: () => void }) {
  const sessions = Object.values(progress).reduce((total, entry) => total + practiceDates(entry).length, 0);
  const earned = gardenStages.filter((stage) => sessions >= stage.target);
  const current = earned[earned.length - 1];
  const next = gardenStages[earned.length];
  const ceiling = next?.target || 60;
  const percent = Math.min(100, Math.round(sessions / ceiling * 100));
  return (
    <section aria-label="Your Wellness Garden" className="overflow-hidden rounded-[22px] border border-[#d8dfcd] bg-[#eef0e4] text-[#213b34]">
      <div className="grid items-center gap-3 p-6 lg:grid-cols-[1fr_260px] lg:px-8">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#52664d]">Your Wellness Garden</p>
          <h2 className="mt-3 text-3xl leading-tight [font-family:var(--serif)]">{current ? current.name === "Flourishing Garden" ? "Your garden is flourishing." : `Your garden has grown to ${current.name}.` : "Every moment of care plants a possibility."}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#53634f]">{current?.message || "Complete 5 quests to plant your Seed. There’s no deadline, and no lost progress when life gets busy."}</p>
          <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm"><strong>{sessions} completed {sessions === 1 ? "quest" : "quests"}</strong><span>{next ? `${next.target - sessions} to ${next.name}` : "All five stages reached"}</span></div>
          <div role="progressbar" aria-label={next ? `Progress towards ${next.name}` : "Flourishing Garden reached"} aria-valuemin={0} aria-valuemax={ceiling} aria-valuenow={Math.min(sessions, ceiling)} aria-valuetext={`${sessions} completed quests; ${next ? `${next.target} needed for ${next.name}` : "Flourishing Garden reached"}`} className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#d5ddc9]"><div style={{ width: `${percent}%` }} className="h-full rounded-full bg-[#486b43]" /></div>
          {onExplore && <button onClick={onExplore} className={`${choiceStyle} mt-5 inline-flex items-center gap-3 border-[#25483d] bg-[#25483d] text-white`}>{sessions ? "Keep nurturing your garden" : "Find your first quest"}<Icon name="arrow" size={18} /></button>}
        </div>
        <GardenIllustration stage={earned.length} />
      </div>
      <ol className="grid grid-cols-2 gap-3 border-t border-[#d8dfcd] bg-[#f8f8f0] p-5 md:grid-cols-3 xl:grid-cols-5">
        {gardenStages.map((stage, index) => {
          const unlocked = sessions >= stage.target;
          return <li key={stage.name} aria-current={current?.name === stage.name ? "step" : undefined} className={`min-w-0 rounded-2xl border p-3 text-center ${unlocked ? "border-[#aabc99] bg-[#e5ecdb]" : "border-[#e1e3d5] bg-[#fffdf9]"}`}>
            <GardenIllustration stage={index + 1} compact />
            <h3 className="mt-1 text-base font-semibold">{stage.name}</h3>
            <p className="mt-1 text-sm text-[#53634f]">{stage.target} quests</p>
            <p className="mt-2 text-xs font-medium text-[#435c3f]">{unlocked ? current?.name === stage.name ? "Your current stage" : "Grown with care" : index === earned.length ? "Your next milestone" : "Still to grow"}</p>
          </li>;
        })}
      </ol>
      <p className="border-t border-[#d8dfcd] px-6 py-4 text-sm leading-relaxed text-[#53634f]">Every activity can be practised again. Your garden counts one completed practice per activity per day, including repeat visits on later days—so 60 is within reach. Care points remain one-time rewards. Progress stays in this browser.</p>
    </section>
  );
}
const questThemes: { name: QuestCategory; icon: IconName; color: string; prompt: string }[] = [
  { name: "Nature", icon: "leaf", color: "#e1eadc", prompt: "What did you notice when you allowed yourself to slow down?" },
  { name: "Compassion", icon: "heart", color: "#f3e0d5", prompt: "What would kindness towards yourself look like next?" },
  { name: "Bibliotherapy", icon: "book", color: "#ebe2ee", prompt: "Which words felt useful for your own story?" },
  { name: "Gratitude", icon: "spark", color: "#f3e8c9", prompt: "What made this moment meaningful to you?" },
  { name: "Culture", icon: "users", color: "#dfe9e9", prompt: "What helped you feel connected, understood, or a little more at home?" },
];
const questActivities: Record<QuestCategory, [string, number, string][]> = {
  Nature: [
    ["The Five-Minute Green Escape", 5, "Step away from your desk. Find a green space, a tree or even a potted plant. Spend five minutes observing it without rushing. If stepping outside isn’t accessible, a window view or nature image is welcome too."],
    ["Follow a cloud", 3, "Sit comfortably by a window or outdoors. Pick a cloud and watch its shape change. Each time your mind returns to work, gently bring your attention back to the sky."],
    ["Meet a tree", 5, "Choose a nearby tree. Look closely at its bark, branches, and leaves without disturbing it. Notice one thing you have never noticed before."],
    ["A listening walk", 10, "Take a familiar, accessible route at your own pace. Pause at three spots and listen for near and distant sounds. A seated listening pause is equally welcome."],
    ["Tend something green", 5, "Water a plant if it needs it, remove a fallen leaf, or simply observe its growth. Notice how care can be small and still matter."],
    ["Find three shades of green", 3, "Look outside or use a nature photograph. Find three different greens and describe each in your own words. Let your eyes rest on a favourite shade."],
    ["Sunlight and shadow", 3, "From a comfortable shaded spot, watch light move across a surface. Notice its edges, colour, and warmth without looking directly at the sun."],
    ["A pocket of birdsong", 5, "Listen for a bird outside, or choose a birdsong recording if outdoors is not accessible. Follow one sound without needing to identify the bird."],
    ["The changing season", 5, "Look for one sign of the season: a bud, rain, fallen leaves, or the afternoon light. Consider what this season invites you to make room for."],
    ["A slow nature sketch", 10, "Choose a leaf, stone, or nature image. Draw its outline slowly. This is an exercise in looking, not artistic skill; there is nothing to get right."],
    ["Leave the desk gently", 5, "Take an accessible break at a doorway, window, or outdoor space. Rest your gaze on something natural and allow your shoulders to settle."],
    ["A nature noticing journal", 10, "Spend a few minutes observing one outdoor scene or nature image. Write three concrete details and one feeling it brought up."],
  ],
  Compassion: [
    ["Speak like someone you love", 3, "Name one difficult thought about your teaching day. Imagine a friend saying it about herself. Write the caring response you would offer her, then read it back to yourself."],
    ["A kind hand on your heart", 3, "If comfortable, place a hand on your heart or rest your hands in your lap. Breathe naturally and say: this is a hard moment, and I can meet it gently."],
    ["Permission to pause", 3, "Choose one non-urgent task that can wait for three minutes. Sit or stand comfortably without planning your next task. Remind yourself that rest does not need to be earned."],
    ["A letter to the tired educator", 10, "Write a short letter to yourself after a demanding day. Acknowledge what was difficult before offering encouragement. Avoid turning the letter into another to-do list."],
    ["From should to could", 5, "Write down three sentences that start with I should. Rewrite each using I could, then choose whether it deserves your time today."],
    ["Enough for today", 5, "List what you managed today, including invisible care and effort. Choose one realistic stopping point and a phrase that gives you permission to finish."],
    ["You are not the only one", 3, "Recall a common educator struggle without naming students or colleagues. Remind yourself that difficulty is part of being human, not proof of personal failure."],
    ["Unclench the school day", 5, "Notice your jaw, shoulders, and hands. Gently soften any area that feels safe to relax. Skip any movement that causes discomfort."],
    ["Reframe one mistake", 5, "Describe a small mistake in neutral language. Separate what happened from what it says about your worth. Identify one kind, practical next step."],
    ["A boundary with kindness", 10, "Draft a brief response to a non-urgent request: thank you for thinking of me; I cannot take this on right now. Adapt it to your situation without needing to send it."],
    ["Meet your inner critic", 5, "Write one critical thought, then ask what concern it might be trying to protect you from. Respond to the concern without accepting the insult."],
    ["Celebrate quiet effort", 3, "Name one effort no one else may have seen today. Acknowledge it with the words: I noticed, and it mattered."],
  ],
  Bibliotherapy: [
    ["A paragraph to come home to", 5, "Choose a familiar book or freely available text. Read one paragraph slowly twice. Pick a phrase that makes you feel a little more grounded."],
    ["Read a poem twice", 5, "Select a poem you own or can freely access. Read once for meaning and once for rhythm. Notice whether a different line stands out the second time."],
    ["Borrow a character’s courage", 10, "Recall a character facing uncertainty. Revisit a short passage if available. Name the strength they used and one small way you could practise it."],
    ["A page before the screen", 5, "Choose one page of an enjoyable book and read it before checking a non-urgent screen. Notice how your attention feels afterwards."],
    ["A sentence worth keeping", 3, "Find a sentence in your own reading that feels supportive. Note its source and write, in your own words, why you want to remember it."],
    ["Rewrite the difficult chapter", 10, "Think of a fictional character having a hard day. Write a short alternative scene in which someone offers them support. Notice the kind of care you chose."],
    ["Read for delight", 10, "Choose a few pages for pleasure rather than professional development. Let yourself stop, skip, or change the text if it is not what you need."],
    ["A story of belonging", 10, "Read or recall a story that reflects part of your culture or experience. Name a detail that made you feel recognised, without needing to explain it to anyone."],
    ["A dialogue with a page", 5, "Read a short passage and write one question you would ask its narrator. Imagine a compassionate answer, keeping it separate from the author’s actual words."],
    ["Notice a turning point", 10, "Revisit a story in which something changes for the better. What made the change possible: support, time, a boundary, or a choice? Reflect without comparing your pace."],
    ["Create a comfort reading shelf", 5, "List three texts you might return to on a difficult day. These can be poems, stories, essays, or a treasured letter. Choose one to keep within reach."],
    ["Read a little aloud", 3, "If comfortable and private, read a short passage aloud or silently mouth the words. Notice the pace and sound, rather than aiming for a performance."],
  ],
  Gratitude: [
    ["Three small good things", 5, "Name three specific things that went gently or well today, however ordinary. For each, note what helped it happen. There is no need to ignore what was hard."],
    ["An unsent thank-you", 5, "Write a few lines to someone whose care has mattered. Describe one specific action and its impact. Sending the note is entirely optional."],
    ["Savour your first sip", 3, "Take a sip of a drink that is comfortable for you. Notice its temperature, taste, and the pause it offers. Appreciate one ordinary part of the moment."],
    ["Notice a colleague’s care", 3, "Recall a small act of care from a colleague. Describe it privately without names or identifying details, or thank them if that feels right."],
    ["A small classroom bright spot", 5, "Recall a moment of curiosity, humour, or connection in your teaching. Write what it meant to you without recording any student’s identifying details."],
    ["Thank your past self", 3, "Notice one thing your past self did that helped today: preparing a meal, asking for help, or simply continuing. Offer yourself a sentence of thanks."],
    ["Appreciate an everyday object", 3, "Choose a familiar object that supports your day. Notice its details and consider the people or materials that made its usefulness possible."],
    ["A gratitude walk", 10, "Move along a safe, accessible route or look around from your seat. Notice three things that support your daily life and quietly acknowledge each."],
    ["A cultural gift", 5, "Recall a tradition, saying, food, song, or practice that has supported you. Write what you value about it in your own words."],
    ["The support around you", 5, "Map three sources of support: a person, a place, a practice, or a service. Notice which one you might gently reconnect with."],
    ["Savour a good memory", 5, "Choose a memory that feels comfortable to revisit. Recall a colour, a sound, and a feeling. Stop or choose a different memory if it becomes uncomfortable."],
    ["A week of small wonders", 10, "Look back over your week and collect five small things you appreciated. Circle one you would like to make room for again, without making it an obligation."],
  ],
  Culture: [
    ["A greeting from home", 3, "Recall a greeting in a language or community that feels like home. Say or write it privately and notice the warmth or memories it carries. Sharing with a trusted person is optional."],
    ["A tradition that restores", 5, "Choose a personal, family, or community tradition that helps you pause. Write what it offers you, and one gentle way to adapt it to your current life."],
    ["The story behind a comforting meal", 5, "Think of a meal that brings comfort. Recall its sounds, scents, and the care around it. Describe what it means without naming people or sharing identifying details."],
    ["A song that carries you", 3, "Recall or listen to a few minutes of a song that matters to you. Notice one feeling or memory it brings. You can enjoy it privately; no performance is needed."],
    ["An object with a story", 5, "Choose an everyday object connected to your history or community. Write a few lines about its meaning. Keep private any detail that belongs to someone else."],
    ["Listening without fixing", 10, "If someone you trust is available and willing, invite them to share one small part of their day. Listen without offering solutions, then thank them. If alone, reflect on a time you felt genuinely heard."],
    ["A saying worth keeping", 3, "Recall a saying in any language that has offered comfort. Write your own interpretation and how it might support you during an academic week."],
    ["Many ways to belong", 5, "Name three communities or identities you choose for yourself, within or beyond academia. Notice one place where you feel you can be more fully yourself."],
    ["An invitation, without obligation", 5, "Draft a gentle invitation to tea, a walk, or a short conversation with a trusted colleague. Include room for them to decline. Sending it is optional."],
    ["A small story circle", 10, "Privately write a short story about a practice that has supported you. If you choose to share with a willing friend or colleague, agree to listen without comparison. Do not include names or identifying details."],
  ],
};
const questLibrary: Quest[] = questThemes.flatMap(({ name }) =>
  questActivities[name].map(([title, minutes, action], index) => ({ id: `${name.toLowerCase()}-${index + 1}`, category: name, title, minutes, action }))
).sort((a, b) => Number(a.id.split("-")[1]) - Number(b.id.split("-")[1]));
const explorePathways: { category: QuestCategory; title: string; theme: string }[] = [
  { category: "Compassion", title: "Self-Compassion Quests", theme: "Meet yourself with the kindness you offer others." },
  { category: "Nature", title: "Nature-Reconnection Challenges", theme: "Find a little breathing room in the natural world." },
  { category: "Bibliotherapy", title: "Bibliotherapy Hub", theme: "Let stories and poems make space for reflection." },
  { category: "Gratitude", title: "Positive Psychology Missions", theme: "Notice small joys, strengths, and everyday gratitude." },
  { category: "Culture", title: "Culture Sharing Circles", theme: "Find belonging in the stories and traditions you carry." },
];
const curatedQuests = explorePathways.flatMap(({ category }) => questLibrary.filter((quest) => quest.category === category).slice(0, 10));
const questStorageKey = "carewise-quest-progress";
function readQuestProgress(): QuestProgress {
  try {
    const value = JSON.parse(localStorage.getItem(questStorageKey) || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([id, record]) => {
      const entry = record as QuestProgress[string] | null;
      return questLibrary.some((quest) => quest.id === id) && entry &&
        typeof entry.startedAt === "string" && !Number.isNaN(Date.parse(entry.startedAt)) &&
        typeof entry.reflection === "string" &&
        (entry.feeling === undefined || (typeof entry.feeling === "string" && questFeelings.includes(entry.feeling))) &&
        (entry.completedAt === undefined || (typeof entry.completedAt === "string" && !Number.isNaN(Date.parse(entry.completedAt)))) &&
        (entry.practiceDates === undefined || (Array.isArray(entry.practiceDates) && entry.practiceDates.every((date) => typeof date === "string" && !Number.isNaN(Date.parse(date)))));
    })) as QuestProgress;
  } catch { return {}; }
}

function getAchievements(progress: QuestProgress) {
  const completed = questLibrary.filter((quest) => progress[quest.id]?.completedAt);
  const categoryCount = questThemes.filter((theme) => completed.some((quest) => quest.category === theme.name)).length;
  const count = (category: QuestCategory) => completed.filter((quest) => quest.category === category).length;
  return [
    { name: "Self-Care Starter", icon: "spark" as IconName, color: "#f1e4bc", value: Math.min(completed.length, 1), target: 1, rule: "Complete your first quest in any pathway.", detail: `${Math.min(completed.length, 1)} / 1 quest`, category: "All", message: "You made a little room for yourself." },
    { name: "Nature Explorer", icon: "leaf" as IconName, color: "#dfe9d6", value: Math.min(count("Nature"), 5), target: 5, rule: "Complete 5 distinct nature quests.", detail: `${Math.min(count("Nature"), 5)} / 5 nature quests`, category: "Nature", message: "You’re finding moments of connection with the natural world." },
    { name: "Compassion Champion", icon: "heart" as IconName, color: "#f2ddd3", value: Math.min(count("Compassion"), 5), target: 5, rule: "Complete 5 distinct compassion quests.", detail: `${Math.min(count("Compassion"), 5)} / 5 compassion quests`, category: "Compassion", message: "Kindness towards yourself is a practice worth celebrating." },
    { name: "Reflective Scholar", icon: "book" as IconName, color: "#e8dfee", value: Math.min(count("Bibliotherapy"), 5), target: 5, rule: "Complete 5 distinct bibliotherapy quests.", detail: `${Math.min(count("Bibliotherapy"), 5)} / 5 reading quests`, category: "Bibliotherapy", message: "You’re making space for stories, meaning, and reflection." },
    { name: "Flourishing Faculty", icon: "users" as IconName, color: "#dce8e7", value: Math.min(completed.length, 25) + Math.min(categoryCount, 4), target: 29, rule: "Complete 25 distinct quests across at least 4 pathways.", detail: `${Math.min(completed.length, 25)} / 25 quests · ${Math.min(categoryCount, 4)} / 4 pathways`, category: "All", message: "A personal celebration of the many ways you care for yourself." },
    { name: "Story Keeper", icon: "chat" as IconName, color: "#efdccc", value: Math.min(count("Culture"), 1), target: 1, rule: "Complete your first Culture Sharing quest. Public sharing is never required.", detail: `${Math.min(count("Culture"), 1)} / 1 culture quest`, category: "Culture", message: "Your story has a place, even when you keep it just for yourself." },
    { name: "Heritage Champion", icon: "users" as IconName, color: "#e6e5c7", value: Math.min(count("Culture"), 5), target: 5, rule: "Complete 5 distinct Culture Sharing quests.", detail: `${Math.min(count("Culture"), 5)} / 5 culture quests`, category: "Culture", message: "A celebration of connection and the traditions you choose to carry." },
  ].map((badge) => ({ ...badge, earned: badge.value >= badge.target }));
}

function BadgeMedallion({ icon, color, earned }: { icon: IconName; color: string; earned: boolean }) {
  return (
    <div className="relative grid h-24 w-24 shrink-0 place-items-center text-[#36573f]">
      <svg viewBox="0 0 100 110" className="absolute inset-0 h-full w-full shrink-0" aria-hidden="true">
        <path d="m28 69-7 35 23-12 10 13 5-35M50 70l8 35 11-14 20 8-14-35" fill={earned ? "#ad694f" : "#d9d8cc"} />
        <path d="m50 4 12 6 14 1 6 12 10 10-2 14 2 14-10 10-6 12-14 1-12 6-12-6-14-1-6-12L8 61l2-14-2-14 10-10 6-12 14-1Z" fill={earned ? color : "#eeede4"} stroke={earned ? "#8a784e" : "#c4c8b9"} strokeWidth="1.5" />
        <circle cx="50" cy="47" r="29" fill="#fffdf9" stroke={earned ? "#9e8a59" : "#c4c8b9"} strokeWidth="1.5" />
        <path d="m28 53 3 6M72 53l-3 6M33 26l4-3M67 26l-4-3" stroke="#8a996f" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="relative -translate-y-2"><Icon name={icon} size={27} /></span>
    </div>
  );
}

function PointsAndBadges({ progress, onExplore }: { progress: QuestProgress; onExplore: (category: string) => void }) {
  const [filter, setFilter] = useState("All badges");
  const badges = getAchievements(progress);
  const earned = badges.filter((badge) => badge.earned);
  const completed = questLibrary.filter((quest) => progress[quest.id]?.completedAt);
  const visible = badges.filter((badge) => filter === "All badges" || (filter === "Earned" ? badge.earned : !badge.earned));
  const recent = [...completed].sort((a, b) => Date.parse(progress[b.id].completedAt!) - Date.parse(progress[a.id].completedAt!)).slice(0, 5);
  return (
    <section aria-label="Care points and achievement badges" className="space-y-5 text-[#213b34]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#596b5e]">Little milestones, lasting kindness</p><h2 className="mt-2 text-3xl [font-family:var(--serif)]">Your care deserves a little celebration.</h2><p className="mt-2 text-sm leading-relaxed text-[#53665c]">Collect encouragement, not expectations. No rankings, missed-day penalties, or deadlines.</p></div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="flex items-center gap-5 rounded-[20px] bg-[#294b40] p-6 text-white">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#adc1ab] text-[#f0dca4]"><Icon name="spark" size={28} /></span>
          <div><p className="text-sm text-[#e1e9e0]">Your care points</p><p className="mt-1 text-4xl [font-family:var(--serif)]">{completed.length * questReward} <span className="text-base">points</span></p><p className="mt-2 text-sm text-[#e1e9e0]">{completed.length} distinct quests × {questReward} points</p></div>
        </article>
        <article className="rounded-[20px] border border-[#e1e2d8] bg-[#fffdf9] p-6">
          <p className="text-sm font-medium">Your badge collection</p><p className="mt-2 text-3xl [font-family:var(--serif)]">{earned.length} of {badges.length} earned</p>
          <div role="progressbar" aria-label="Badges earned" aria-valuemin={0} aria-valuemax={badges.length} aria-valuenow={earned.length} className="mt-4 h-2 overflow-hidden rounded-full bg-[#e5e8dc]"><div style={{ width: `${earned.length / badges.length * 100}%` }} className="h-full rounded-full bg-[#54734b]" /></div>
          <p className="mt-3 text-sm text-[#53665c]">Existing saved completions count automatically.</p>
        </article>
      </div>
      <div role="group" aria-label="Filter achievement badges" className="flex flex-wrap gap-2">
        {["All badges", "Earned", "Locked"].map((value) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)} className={`${choiceStyle} ${filter === value ? "border-[#25483d] bg-[#25483d] text-white" : "border-[#d9ddd2] bg-[#fffdf9]"}`}>{value} ({value === "All badges" ? badges.length : value === "Earned" ? earned.length : badges.length - earned.length})</button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((badge) => <article key={badge.name} className={`flex min-w-0 flex-col rounded-[20px] border p-6 ${badge.earned ? "border-[#bdcfae] bg-[#f0f3e7]" : "border-[#e1e2d8] bg-[#fffdf9]"}`}>
          <div className="flex items-start justify-between gap-3"><BadgeMedallion icon={badge.icon} color={badge.color} earned={badge.earned} /><span className={`rounded-full px-3 py-2 text-xs font-semibold ${badge.earned ? "bg-[#dce8d3] text-[#355332]" : "bg-[#eeede5] text-[#53665c]"}`}>{badge.earned ? "Earned" : "Locked · still growing"}</span></div>
          <h3 className="mt-4 text-2xl [font-family:var(--serif)]">{badge.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#53665c]">{badge.rule}</p>
          <p className="mt-4 text-sm font-medium">{badge.detail}</p>
          <div role="progressbar" aria-label={`${badge.name} progress`} aria-valuemin={0} aria-valuemax={badge.target} aria-valuenow={badge.value} aria-valuetext={badge.detail} className="mb-4 mt-2 h-1.5 overflow-hidden rounded-full bg-[#e5e8dc]"><div style={{ width: `${badge.value / badge.target * 100}%` }} className="h-full rounded-full bg-[#54734b]" /></div>
          <p className="mb-4 text-sm leading-relaxed text-[#53665c]">{badge.earned ? badge.message : "One gentle step at a time. Your progress is already part of the story."}</p>
          <button onClick={() => onExplore(badge.category)} className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-[#d9dfce] pt-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d]">{badge.earned ? "Keep exploring" : "Find a quest"}<Icon name="arrow" size={18} /></button>
        </article>)}
      </div>
      {!visible.length && <div role="status" className="rounded-2xl border border-dashed border-[#c6d2bc] p-6 text-center"><h3 className="text-2xl [font-family:var(--serif)]">{filter === "Earned" ? "Your first badge begins with a little care." : "Your collection is complete."}</h3><p className="mt-2 text-sm text-[#53665c]">{filter === "Earned" ? `Complete any quest to earn Self-Care Starter and your first ${questReward} points.` : `All ${badges.length} badges earned. Keep practising for yourself, at your own pace.`}</p><button onClick={() => onExplore("All")} className={`${choiceStyle} mt-4 border-[#d9ddd2] bg-[#fffdf9]`}>Explore quests</button></div>}
      <details className="rounded-2xl border border-[#e1e2d8] bg-[#fffdf9] p-5">
        <summary className="min-h-11 cursor-pointer text-sm font-semibold focus-visible:ring-2 focus-visible:ring-[#25483d]">How points work & recent rewards</summary>
        <p className="mt-3 text-sm leading-relaxed text-[#53665c]">Each distinct quest earns {questReward} points once. Explore includes {curatedQuests.length} curated quests; {questLibrary.length - curatedQuests.length} earlier activities remain available and keep their saved progress and rewards. Existing completions use the current reward rate too. Badges unlock automatically and add no bonus points. Saving a reflection or repeating a quest does not add points; later-day repeats still grow your Wellness Garden. These are personal celebrations, not professional credentials or a faculty ranking.</p>
        {recent.length ? <ul className="mt-5 divide-y divide-[#e1e2d8]">{recent.map((quest) => <li key={quest.id} className="flex flex-wrap justify-between gap-3 py-3 text-sm"><div><p className="font-medium">{quest.title}</p><p className="mt-1 text-xs text-[#53665c]">{new Date(progress[quest.id].completedAt!).toLocaleString()} · First completion</p></div><strong className="text-[#36573f]">+{questReward} points</strong></li>)}</ul> : <p className="mt-4 text-sm text-[#53665c]">No rewards yet. Your first completed quest will appear here.</p>}
      </details>
      <p className="text-sm leading-relaxed text-[#53665c]">Points and badges are calculated from quest progress saved only in this browser. They are not shared or synced across devices.</p>
    </section>
  );
}

function QuestScene({ category }: { category: QuestCategory }) {
  return (
    <svg viewBox="0 0 260 170" className="mx-auto h-auto w-full max-w-[270px] shrink-0" role="img" aria-label={category === "Nature" ? "A quiet green space with a leafy tree and potted plant" : category === "Bibliotherapy" ? "An open book waiting for a quiet moment" : category === "Compassion" ? "A heart held gently by two hands" : "A sun and flowers celebrating small good things"}>
      <circle cx="133" cy="83" r="74" fill="#fffdf9" />
      <circle cx="199" cy="36" r="17" fill="#edc77f" />
      <ellipse cx="130" cy="150" rx="104" ry="10" fill="#c8d3ba" />
      {category === "Nature" ? <>
        <path d="M105 149V62m0 46L80 87m25 7 25-22" fill="none" stroke="#806149" strokeWidth="7" strokeLinecap="round" />
        <g fill="#6d8b59"><circle cx="81" cy="62" r="30" /><circle cx="127" cy="57" r="32" /><circle cx="103" cy="36" r="26" /></g>
        <path d="m168 124 5 26h28l5-26Z" fill="#bd755a" /><path d="M187 126V91" stroke="#42694a" strokeWidth="3" />
        <path d="M187 112c-23 0-29-15-22-25 15 1 23 10 22 25Zm0-11c-2-19 6-31 21-31 3 16-5 28-21 31Z" fill="#557b4e" />
      </> : category === "Bibliotherapy" ? <>
        <path d="M55 67q39-11 75 13 36-24 75-13l-5 69q-35-10-70 12-35-22-70-12Z" fill="#eee5f0" stroke="#84678c" strokeWidth="3" />
        <path d="M130 81v64M70 84q25-4 47 9M70 99q25-3 47 9M145 94q22-14 45-10M145 109q22-13 45-10" fill="none" stroke="#84678c" strokeWidth="2" strokeLinecap="round" />
      </> : category === "Compassion" ? <>
        <path d="M130 114 92 78c-25-29 17-57 38-27 22-30 64-2 38 27Z" fill="#bd755a" />
        <path d="M72 119q13 29 49 20m67-20q-13 29-49 20" fill="none" stroke="#8a674b" strokeWidth="13" strokeLinecap="round" />
        <path d="m87 115 29 11m57-11-29 11" stroke="#8a674b" strokeWidth="10" strokeLinecap="round" />
      </> : <>
        {[85, 130, 175].map((x, index) => <g key={x}><path d={`M${x} 147v-${48 + index * 10}`} stroke="#557b4e" strokeWidth="4" /><path d={`M${x} 130q-24-1-23-18 22-1 23 18Z`} fill="#789560" /><circle cx={x} cy={94 - index * 10} r="19" fill={index === 1 ? "#d2ac56" : "#c28165"} /><circle cx={x} cy={94 - index * 10} r="7" fill="#fff0c2" /></g>)}
      </>}
    </svg>
  );
}

function QuestExperience({ quest, record, save, onBack }: { quest: Quest; record?: QuestProgress[string]; save: SaveQuest; onBack: () => void }) {
  const theme = questThemes.find((item) => item.name === quest.category)!;
  const [reflection, setReflection] = useState(record?.reflection || "");
  const [feeling, setFeeling] = useState(record?.feeling || "");
  const [feedback, setFeedback] = useState("");
  const [remaining, setRemaining] = useState(quest.minutes * 60);
  const [running, setRunning] = useState(false);
  const deadline = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setRemaining(seconds);
      if (!seconds) setRunning(false);
    };
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [running]);
  const saveResponse = (complete: boolean, repeat = false) => {
    if (!save(quest.id, reflection, complete, repeat, feeling)) {
      setFeedback("Your response couldn’t be saved. Your answers are still here; allow browser storage and try again.");
      return;
    }
    setFeedback(repeat ? "Another moment of care recorded. Your garden grew by one practice; care points are unchanged." : complete && !record?.completedAt ? `Quest complete. +${questReward} care points, and one more moment of care in your garden. Your response is saved on this device.` : "Your feeling and reflection are saved on this device. Previously earned points are unchanged.");
    if (complete) setRunning(false);
  };
  const practisedToday = practiceDates(record).includes(new Date().toLocaleDateString("en-CA"));
  return (
    <article className="overflow-hidden rounded-[24px] border border-[#dce1d2] bg-[#fffdf9]">
      <div className="px-6 pt-6 lg:px-9"><button onClick={onBack} className={`${choiceStyle} border-[#d9ddd2] text-[#365343]`}>← Back to quest library</button></div>
      <header className="mt-6 grid items-center gap-4 px-6 py-7 lg:grid-cols-[1fr_260px] lg:px-9" style={{ background: theme.color }}>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4e634e]">CAREWISE quest</p>
          <h2 ref={heading} tabIndex={-1} className="mt-3 text-4xl leading-tight outline-none [font-family:var(--serif)]">{quest.title}</h2>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fffdf9] px-3 py-2"><Icon name="clock" size={16} />{quest.minutes} minutes</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fffdf9] px-3 py-2"><Icon name={theme.icon} size={16} />{quest.category}</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fffdf9] px-3 py-2"><Icon name="spark" size={16} />{questReward} points {record?.completedAt ? "· earned" : ""}</span>
          </div>
        </div>
        <QuestScene category={quest.category} />
      </header>
      <div className="space-y-7 p-6 lg:p-9">
        <section aria-label="Your mission"><h3 className="text-2xl [font-family:var(--serif)]">Your mission</h3><p className="mt-3 max-w-3xl text-base leading-relaxed text-[#53665c]">{quest.action}</p><p className="mt-3 text-sm text-[#53665c]">Adapt or skip anything that doesn’t feel comfortable. This moment is yours.</p></section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e0e3d7] bg-[#f7f7ef] p-5">
          <div><p className="text-sm font-medium">A little time, just for you <span className="font-normal">(optional)</span></p><span role="timer" aria-label={`${Math.floor(remaining / 60)} minutes ${remaining % 60} seconds remaining`} className="mt-2 block text-3xl tabular-nums [font-family:var(--serif)]">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}</span></div>
          <div className="flex flex-wrap gap-2">
            <button disabled={remaining === 0} onClick={() => { if (running) { setRemaining(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))); setRunning(false); } else { deadline.current = Date.now() + remaining * 1000; setRunning(true); } }} className={`${choiceStyle} border-[#25483d] bg-[#25483d] text-white disabled:cursor-not-allowed disabled:bg-[#53665c]`}>{running ? "Pause timer" : remaining === quest.minutes * 60 ? "Start timer" : remaining ? "Resume timer" : "Time for reflection"}</button>
            <button onClick={() => { setRunning(false); setRemaining(quest.minutes * 60); }} className={`${choiceStyle} border-[#cfd6c4]`}>Reset</button>
          </div>
          <p role="status" className="w-full text-sm text-[#53665c]">{remaining === 0 ? "Your pause is complete. Take another moment if you need it." : "No need to finish the timer to complete your quest. It resets when you leave this activity."}</p>
        </div>
        <section aria-label="Reflection prompt" className="rounded-2xl border-l-4 border-[#9eaf8a] bg-[#f1f3e9] p-5"><h3 className="text-sm font-bold uppercase tracking-wider text-[#52664d]">Reflection prompt</h3><p className="mt-3 text-2xl leading-snug [font-family:var(--serif)]">{theme.prompt}</p></section>
        <fieldset>
          <legend className="text-2xl [font-family:var(--serif)]">How are you feeling after this quest?</legend>
          <p className="mt-2 text-sm text-[#53665c]">Optional. There’s no expected outcome, and no noticeable change is completely valid.</p>
          <div className="mt-4 flex flex-wrap gap-2">{questFeelings.map((value) => <button type="button" key={value} aria-pressed={feeling === value} onClick={() => { setFeeling(feeling === value ? "" : value); setFeedback(""); }} className={`${choiceStyle} ${feeling === value ? "border-[#25483d] bg-[#e5eee0] text-[#25483d]" : "border-[#d9ddd2] bg-[#fffdf9] text-[#53665c]"}`}>{value}</button>)}</div>
        </fieldset>
        <div><label htmlFor="quest-reflection" className="mb-2 block text-2xl [font-family:var(--serif)]">Your reflection</label><p id="reflection-privacy" className="mb-3 text-sm text-[#53665c]">Optional, and only saved in this browser. A sentence, a few words, or a quiet pause is enough.</p><textarea id="quest-reflection" aria-describedby="reflection-privacy" value={reflection} maxLength={1500} onChange={(event) => { setReflection(event.target.value); setFeedback(""); }} rows={5} placeholder="When I slowed down, I noticed…" className="w-full resize-y rounded-xl border border-[#d9ddd2] bg-[#faf9f5] p-4 text-base outline-none placeholder:text-[#647268] focus-visible:ring-2 focus-visible:ring-[#25483d]" /><p className="mt-2 text-right text-xs text-[#53665c]">{reflection.length} / 1500 characters</p></div>
        <div className="flex flex-wrap gap-3 border-t border-[#e1e2d8] pt-6">
          <button onClick={() => saveResponse(false)} className={`${choiceStyle} border-[#d9ddd2]`}>{record?.completedAt ? "Save reflection & feeling" : "Save & continue later"}</button>
          {!record?.completedAt && <button onClick={() => saveResponse(true)} className={`${choiceStyle} inline-flex items-center gap-3 border-[#25483d] bg-[#25483d] text-white`}>Complete quest · +{questReward} points<Icon name="check" size={18} /></button>}
          {record?.completedAt && <button disabled={practisedToday} onClick={() => saveResponse(true, true)} className={`${choiceStyle} border-[#9eb28e] bg-[#e5ecdb] disabled:cursor-not-allowed disabled:bg-[#eeede5] disabled:text-[#53665c]`}>{practisedToday ? "Garden practice counted today" : "I practised again · grow my garden"}</button>}
        </div>
        {feedback && <p role="status" className="rounded-xl bg-[#eef2e6] p-4 text-sm leading-relaxed text-[#365343]">{feedback}</p>}
        {record?.completedAt && <p className="text-sm text-[#53665c]">First completed {new Date(record.completedAt).toLocaleString()}. Later-day repeats grow your garden without duplicate points. Saving updates your latest response.</p>}
      </div>
    </article>
  );
}

function QuestLibrary({ progress, save, initialCategory, initialQuest, peakWeek = false, initialDuration = 10 }: {
  progress: QuestProgress;
  save: SaveQuest;
  initialCategory: string;
  initialQuest: string | null;
  peakWeek?: boolean;
  initialDuration?: number;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [duration, setDuration] = useState(initialDuration);
  const [showEarlier, setShowEarlier] = useState(false);
  const [selected, setSelected] = useState<string | null>(initialQuest);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!selected) { heading.current?.focus(); window.scrollTo({ top: 0, behavior: "instant" }); }
  }, [category, selected, showEarlier]);
  const pathway = explorePathways.find((item) => item.category === category);
  const earlier = questLibrary.filter((quest) => quest.category === category && !curatedQuests.some((item) => item.id === quest.id));
  const source = showEarlier ? earlier : curatedQuests.filter((quest) => quest.category === category);
  const filtered = source.filter((quest) => {
    const record = progress[quest.id];
    return `${quest.title} ${quest.action}`.toLowerCase().includes(query.toLowerCase()) &&
      quest.minutes <= Math.min(duration, peakWeek ? 3 : 10) && (status === "All" ||
        (status === "Completed" ? !!record?.completedAt : status === "In progress" ? !!record && !record.completedAt : !record));
  });
  const activeQuest = questLibrary.find((quest) => quest.id === selected);
  const openPathway = (value: string) => {
    setCategory(value);
    setQuery("");
    setStatus("All");
    setShowEarlier(false);
  };
  if (activeQuest) return <QuestExperience key={activeQuest.id} quest={activeQuest} record={progress[activeQuest.id]} save={save} onBack={() => setSelected(null)} />;
  return (
    <section className="space-y-7 text-[#213b34]" aria-labelledby="quests-title">
      {pathway && <button onClick={() => { setCategory("All"); setShowEarlier(false); }} className={`${choiceStyle} border-[#dedfd5] bg-[#fffdf9]`}>← All five pathways</button>}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#596b5e]">{pathway ? "Explore · Your gentle quest library" : "Explore · Five ways to care for you"}</p>
        <h1 ref={heading} tabIndex={-1} id="quests-title" className="mt-3 text-4xl leading-tight outline-none md:text-5xl [font-family:var(--serif)]">{pathway ? `${pathway.title}${showEarlier ? " · Earlier activities" : ""}` : "What kind of care feels right today?"}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#53665c]">{pathway ? pathway.theme : `${curatedQuests.length} gentle quests across five pathways. Follow your curiosity, not a deadline. There’s no right place to start.`}</p>
        {peakWeek && <p role="status" className="mt-4 rounded-xl bg-[#f3e6d9] p-4 text-sm text-[#704631]">Peak Week is on. Only quests of 3 minutes or less are shown. Your points and garden stay exactly as they are.</p>}
      </div>
      {!pathway ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {explorePathways.map((item) => {
          const theme = questThemes.find((entry) => entry.name === item.category)!;
          const activities = curatedQuests.filter((quest) => quest.category === item.category);
          const completed = activities.filter((quest) => progress[quest.id]?.completedAt).length;
          const available = activities.filter((quest) => !peakWeek || quest.minutes <= 3).length;
          return <button key={item.category} onClick={() => openPathway(item.category)} aria-label={`${item.title}, ${activities.length} quests. ${item.theme}`} className="group flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#dedfd5] bg-[#fffdf9] text-left transition-colors hover:border-[#9eb28e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d] focus-visible:ring-offset-2">
            <div className="relative flex w-full items-center justify-between gap-3 overflow-hidden px-6 py-5" style={{ background: theme.color }}>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#fffdf9]"><Icon name={theme.icon} size={28} /></span>
              <div className="min-w-0 text-right"><span className="inline-flex rounded-full bg-[#fffdf9] px-3 py-2 text-sm font-semibold">{activities.length} quests</span><p className="mt-2 text-xs font-medium">3, 5 or 10 minutes</p></div>
            </div>
            <div className="flex h-full w-full flex-col p-6">
              <h2 className="text-3xl leading-tight [font-family:var(--serif)]">{item.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#53665c]">{item.theme}</p>
              <p className="mb-4 mt-4 text-sm text-[#53665c]">{peakWeek ? `${available} short quests for Peak Week · ` : ""}{completed} of {activities.length} explored</p>
              <span className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-[#e1e2d8] pt-3 text-sm font-bold">Explore this pathway<Icon name="arrow" size={18} /></span>
            </div>
          </button>;
        })}
        <aside className="flex flex-col justify-center rounded-[24px] border border-dashed border-[#bccbb0] bg-[#eaf0e2] p-6">
          <div className="max-w-[200px]"><FacultyPauseIllustration /></div>
          <h2 className="mt-3 text-2xl [font-family:var(--serif)]">You don’t need to do it all.</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#53665c]">One quest, one pause, or simply looking around is enough. Your points stay, your garden keeps growing, and every pathway will be here when you return.</p>
        </aside>
      </div> : <>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4" style={{ background: questThemes.find((item) => item.name === pathway.category)!.color }}>
          <span className="text-sm font-semibold">{showEarlier ? `${earlier.length} earlier activities` : `${source.length} quests in this pathway`}</span><span className="text-sm">3, 5 or 10 min · {questReward} care points per first completion</span>
        </div>
        {category === "Culture" && <p className="rounded-xl border border-[#dedfd5] bg-[#fffdf9] p-4 text-sm leading-relaxed text-[#53665c]">These are private reflection and connection quests. Sharing is optional. Live circles and reservations aren’t connected in this prototype; please don’t include names or identifying details.</p>}
        <div className="flex flex-wrap items-end gap-4">
          <label className="min-w-0 flex-1 text-sm font-medium">Find a quest<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this pathway…" className="mt-2 min-h-11 w-full min-w-[180px] rounded-xl border border-[#d9ddd2] bg-[#fffdf9] px-4 text-base outline-none placeholder:text-[#647268] focus-visible:ring-2 focus-visible:ring-[#25483d]" /></label>
          <label className="text-sm font-medium">Progress<select value={status} onChange={(event) => setStatus(event.target.value)} className="mt-2 block min-h-11 rounded-xl border border-[#d9ddd2] bg-[#fffdf9] px-3 text-sm focus-visible:ring-2 focus-visible:ring-[#25483d]">{["All", "Not started", "In progress", "Completed"].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm font-medium">Time available<select value={peakWeek ? 3 : duration} disabled={peakWeek} onChange={(event) => setDuration(Number(event.target.value))} className="mt-2 block min-h-11 rounded-xl border border-[#d9ddd2] bg-[#fffdf9] px-3 text-sm focus-visible:ring-2 focus-visible:ring-[#25483d]">{[3, 5, 10].map((value) => <option key={value} value={value}>Up to {value} min</option>)}</select></label>
        </div>
        <p role="status" className="text-sm text-[#53665c]">{filtered.length} of {source.length} quests shown{duration < 10 || peakWeek ? " · filtered to your available time" : ""}</p>
        <ul className="space-y-3">
          {filtered.map((quest) => {
            const record = progress[quest.id];
            return <li key={quest.id}><button onClick={() => setSelected(quest.id)} className="flex min-h-24 w-full min-w-0 items-center gap-4 rounded-2xl border border-[#dedfd5] bg-[#fffdf9] p-5 text-left hover:border-[#a7ba9b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d]">
              <div className="min-w-0 flex-1"><h2 className="text-2xl leading-tight [font-family:var(--serif)]">{quest.title}</h2><p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#53665c]">{quest.action}</p><span className="mt-3 block text-xs font-semibold text-[#365343]">{record?.completedAt ? "Completed · revisit anytime" : record ? "In progress · continue gently" : `Ready when you are · ${questReward} points`}</span></div>
              <div className="flex shrink-0 flex-col items-end gap-4"><span className="inline-flex items-center gap-1 rounded-full bg-[#eef1e6] px-3 py-2 text-sm font-medium"><Icon name="clock" size={15} />{quest.minutes} min</span><Icon name={record?.completedAt ? "check" : "arrow"} size={20} /></div>
            </button></li>;
          })}
        </ul>
        {!filtered.length && <div className="rounded-2xl border border-dashed border-[#bccbb0] p-6 text-center"><h2 className="text-2xl [font-family:var(--serif)]">A different kind of care might fit.</h2><p className="mt-2 text-sm text-[#53665c]">No quests match these filters.</p><button onClick={() => { setStatus("All"); setQuery(""); setDuration(10); }} className={`${choiceStyle} mt-4 border-[#d9ddd2] bg-[#fffdf9]`}>Reset filters</button></div>}
        {earlier.length > 0 && <button onClick={() => { setShowEarlier(!showEarlier); setQuery(""); setStatus("All"); }} className={`${choiceStyle} border-[#d9ddd2] bg-[#fffdf9]`}>{showEarlier ? "Return to the 10 curated quests" : `View ${earlier.length} earlier activities · progress preserved`}</button>}
      </>}
      <p className="text-sm leading-relaxed text-[#53665c]">Your progress and notes stay in this browser on this device, not shared or synced. Every activity is optional; care points are encouragement, never a measure of your worth. Reading quests use texts you choose—no paid reading access is included.</p>
    </section>
  );
}

const careDaysKey = "carewise-days-of-care";
function readDaysOfCare(): string[] {
  let saved: string[] = [];
  try {
    const data: unknown = JSON.parse(localStorage.getItem(careDaysKey) || "[]");
    if (Array.isArray(data)) saved = data.filter((value): value is string => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value));
  } catch { /* Historical quest and check-in dates remain available below. */ }
  const questDates = Object.values(readQuestProgress()).flatMap((entry) => practiceDates(entry));
  const checkInDates = readWeeklyEntries().map((entry) => new Date(entry.savedAt).toLocaleDateString("en-CA"));
  return Array.from(new Set([...saved, ...questDates, ...checkInDates]));
}

function FacultyPauseIllustration() {
  return (
    <svg viewBox="0 0 260 170" className="h-auto w-full shrink-0" role="img" aria-label="A woman faculty member taking a quiet reading pause beside a leafy plant">
      <ellipse cx="132" cy="153" rx="109" ry="11" fill="#c1d0b3" />
      <circle cx="132" cy="79" r="68" fill="#eef2e5" />
      <circle cx="199" cy="32" r="16" fill="#e4c187" />
      <path d="M81 65c-1-31 12-47 35-46 25 2 35 22 28 51l-9 19H85Z" fill="#34463a" />
      <circle cx="112" cy="57" r="20" fill="#b57d59" />
      <path d="M91 50c8-2 17-9 22-20 5 12 13 19 27 23-2-21-11-32-28-31-15 1-22 11-21 28Z" fill="#34463a" />
      <path d="M79 98c6-17 17-25 34-24 20 1 32 14 36 38l8 39H64l9-35Z" fill="#ba765d" />
      <path d="m104 77 10 18 10-18M115 95v45" fill="none" stroke="#e9c9ad" strokeWidth="3" />
      <path d="M79 148c19-13 40-16 62-7l22 14H62Z" fill="#566d5b" />
      <path d="M76 102c-6 13-5 25 6 33m62-30c4 14 1 24-11 30" fill="none" stroke="#b57d59" strokeWidth="10" strokeLinecap="round" />
      <path d="M81 108q19-6 35 6 18-12 37-6l-4 30q-18-4-33 7-16-11-33-7Z" fill="#fff9ec" stroke="#b5b79f" strokeWidth="1.5" />
      <path d="M116 115v28M90 119l17 6M126 125l17-6" stroke="#b5b79f" strokeWidth="1.5" />
      <path d="m188 122 6 31h31l6-31Z" fill="#9b634d" />
      <path d="M210 124V78" stroke="#4e7049" strokeWidth="3" />
      <path d="M210 107c-25 1-34-14-28-27 17 0 28 10 28 27Zm0-11c-2-24 9-36 24-35 2 18-6 31-24 35Z" fill="#6c8b59" />
    </svg>
  );
}

const surface = "rounded-[22px] border border-[#dedfd5] bg-[#fffdf9] p-6";
const fieldStyle = "mt-2 min-h-11 w-full min-w-0 rounded-xl border border-[#d9ddd2] bg-[#faf9f5] px-3 py-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-[#25483d]";
const solidButton = `${choiceStyle} border-[#25483d] bg-[#25483d] text-white`;
const lightButton = `${choiceStyle} border-[#d9ddd2] bg-[#fffdf9]`;
function ScreenIntro({ title, label, children }: { title: string; label: string; children: React.ReactNode }) {
  return <header><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#596b5e]">{label}</p><h1 tabIndex={-1} className="mt-3 text-4xl leading-tight outline-none md:text-5xl [font-family:var(--serif)]">{title}</h1><div className="mt-3 max-w-2xl text-sm leading-relaxed text-[#53665c]">{children}</div></header>;
}

function WeeklyTrend({ name, points }: { name: "stress" | "energy" | "mood"; points: { label: string; value: number | null }[] }) {
  const color = name === "stress" ? "#a6533c" : name === "energy" ? "#86652b" : "#315e4b";
  const x = (index: number) => 35 + index * (350 / (points.length - 1));
  const y = (value: number) => 200 - value * 32;
  return <article className={`${surface} min-w-0`}>
    <h2 className="text-2xl capitalize [font-family:var(--serif)]">{name} across your weeks</h2>
    <p className="mt-2 text-sm text-[#53665c]">Weekly average · 1–5 scale · gaps mean no check-in.</p>
    <div className="mt-4 overflow-x-auto"><svg viewBox="0 0 420 235" className="h-auto w-full min-w-[340px]" role="img" aria-label={`${name}: ${points.map((point) => `${point.label} ${point.value === null ? "no entry" : point.value.toFixed(1)}`).join("; ")}`}>
      {[1, 2, 3, 4, 5].map((value) => <g key={value}><line x1="30" x2="395" y1={y(value)} y2={y(value)} stroke="#e2e4d9" /><text x="9" y={y(value) + 4} fontSize="12" fill="#53665c">{value}</text></g>)}
      {points.map((point, index) => {
        if (point.value === null) return null;
        const previous = points[index - 1]?.value;
        return <g key={point.label}>{previous != null && <line x1={x(index - 1)} y1={y(previous)} x2={x(index)} y2={y(point.value)} stroke={color} strokeWidth="2.5" />}<circle cx={x(index)} cy={y(point.value)} r="4.5" fill={color}><title>{point.label}: {point.value.toFixed(1)}</title></circle></g>;
      })}
      {points.map((point, index) => (index % 2 === 0 || index === points.length - 1) && <text key={point.label} x={x(index)} y="224" textAnchor="middle" fontSize="12" fill="#53665c">{point.label}</text>)}
    </svg></div>
    {!points.some((point) => point.value !== null) && <p className="mt-2 text-sm text-[#53665c]">Your first weekly check-in will begin this picture.</p>}
    <p className="mt-3 text-xs leading-relaxed text-[#53665c]">{name === "stress" ? "1 very little stress · 5 a lot of stress" : name === "energy" ? "1 running low · 5 full of energy" : "1 Drained · 2 Tender · 3 Steady · 4 Good · 5 Bright"}. Not a clinical assessment.</p>
    <details className="mt-3 text-sm text-[#53665c]"><summary className="min-h-11 cursor-pointer py-3 focus-visible:ring-2 focus-visible:ring-[#25483d]">Read weekly values</summary><ul>{points.map((point) => <li key={point.label} className="flex justify-between border-t border-[#e1e2d8] py-2"><span>{point.label}</span><span>{point.value === null ? "No entry" : point.value.toFixed(1)}</span></li>)}</ul></details>
  </article>;
}

type TimetableData = {
  slots: { id: string; day: string; start: string; end: string; kind: string }[];
  periods: { id: string; type: string; start: string; end: string }[];
};
const emptyTimetable: TimetableData = { slots: [], periods: [] };
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const peakTypes = ["Invigilation", "Valuation", "Accreditation"];
const timetableKey = "carewise-timetable";
function localDate() { return new Date().toLocaleDateString("en-CA"); }
function readTimetable(): TimetableData {
  try {
    const data = JSON.parse(localStorage.getItem(timetableKey) || "null");
    if (!data || !Array.isArray(data.slots) || !Array.isArray(data.periods)) return emptyTimetable;
    return {
      slots: data.slots.filter((item: TimetableData["slots"][number]) => item && typeof item.id === "string" && weekdays.includes(item.day) && /^\d{2}:\d{2}$/.test(item.start) && /^\d{2}:\d{2}$/.test(item.end) && item.start < item.end && typeof item.kind === "string"),
      periods: data.periods.filter((item: TimetableData["periods"][number]) => item && typeof item.id === "string" && peakTypes.includes(item.type) && /^\d{4}-\d{2}-\d{2}$/.test(item.start) && /^\d{4}-\d{2}-\d{2}$/.test(item.end) && item.start <= item.end),
    };
  } catch { return emptyTimetable; }
}
function TimetableSetup({ initial, save, onToday }: { initial: TimetableData; save: (data: TimetableData) => boolean; onToday: () => void }) {
  const [draft, setDraft] = useState(initial);
  const [day, setDay] = useState("Monday");
  const [kind, setKind] = useState("Teaching");
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("10:00");
  const [type, setType] = useState("Invigilation");
  const [from, setFrom] = useState(localDate);
  const [until, setUntil] = useState(localDate);
  const [message, setMessage] = useState("");
  const id = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const active = draft.periods.filter((period) => period.start <= localDate() && period.end >= localDate());
  return <section className="space-y-6 text-[#213b34]">
    <ScreenIntro label="Timetable set-up" title="Make care fit your real week.">Add recurring blocks and academic peak periods. We’ll lighten quest choices during busy periods, never reduce points or reset your garden. Please don’t add names or identifying details.</ScreenIntro>
    <article className={surface}><h2 className="text-2xl [font-family:var(--serif)]">Your weekly schedule</h2>
      <form className="mt-5 grid items-end gap-4 md:grid-cols-2 xl:grid-cols-5" onSubmit={(event) => {
        event.preventDefault();
        if (start >= end) { setMessage("Please choose an end time after the start time."); return; }
        setDraft((previous) => ({ ...previous, slots: [...previous.slots, { id: id(), day, kind, start, end }] }));
        setMessage("Weekly block added to your draft. Save your timetable to keep it.");
      }}>
        <label className="text-sm font-medium">Day<select value={day} onChange={(event) => setDay(event.target.value)} className={fieldStyle}>{weekdays.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="text-sm font-medium">Activity<select value={kind} onChange={(event) => setKind(event.target.value)} className={fieldStyle}>{["Teaching", "Research", "Office hours", "Personal care", "Other commitments"].map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="text-sm font-medium">From<input type="time" required value={start} onChange={(event) => setStart(event.target.value)} className={fieldStyle} /></label>
        <label className="text-sm font-medium">Until<input type="time" required value={end} onChange={(event) => setEnd(event.target.value)} className={fieldStyle} /></label>
        <button className={lightButton}>Add weekly block</button>
      </form>
      <ul className="mt-5 divide-y divide-[#e1e2d8]">{[...draft.slots].sort((a, b) => weekdays.indexOf(a.day) - weekdays.indexOf(b.day) || a.start.localeCompare(b.start)).map((slot) => <li key={slot.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"><div><strong>{slot.day} · {slot.kind}</strong><p className="mt-1 text-[#53665c]">{slot.start}–{slot.end} · repeats weekly</p></div><button aria-label={`Remove ${slot.day} ${slot.kind} at ${slot.start}`} onClick={() => { setDraft((previous) => ({ ...previous, slots: previous.slots.filter((item) => item.id !== slot.id) })); setMessage("Block removed from draft. Save to apply this change."); }} className={lightButton}>Remove</button></li>)}</ul>
      {!draft.slots.length && <p className="mt-5 text-sm text-[#53665c]">Your week can start as a blank page. Add only what feels useful.</p>}
    </article>
    <article className={surface}><h2 className="text-2xl [font-family:var(--serif)]">Academic peak periods</h2><p className="mt-2 text-sm leading-relaxed text-[#53665c]">Peak Week turns on automatically from the start date through the end date, offering only quests of 3 minutes or less. It ends automatically after your saved peak periods finish.</p>
      <form className="mt-5 grid items-end gap-4 md:grid-cols-2 xl:grid-cols-4" onSubmit={(event) => {
        event.preventDefault();
        if (from > until) { setMessage("Please choose an end date on or after the start date."); return; }
        setDraft((previous) => ({ ...previous, periods: [...previous.periods, { id: id(), type, start: from, end: until }] }));
        setMessage("Peak period added to your draft. Save to activate automatic Peak Week.");
      }}>
        <label className="text-sm font-medium">Peak period<select value={type} onChange={(event) => setType(event.target.value)} className={fieldStyle}>{peakTypes.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="text-sm font-medium">Start date<input type="date" required value={from} onChange={(event) => setFrom(event.target.value)} className={fieldStyle} /></label>
        <label className="text-sm font-medium">End date<input type="date" required min={from} value={until} onChange={(event) => setUntil(event.target.value)} className={fieldStyle} /></label>
        <button className={lightButton}>Add peak period</button>
      </form>
      <ul className="mt-5 divide-y divide-[#e1e2d8]">{draft.periods.map((period) => <li key={period.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"><div><strong>{period.type}</strong><p className="mt-1 text-[#53665c]">{period.start} to {period.end}{period.start <= localDate() && period.end >= localDate() ? " · includes today" : ""}</p></div><button aria-label={`Remove ${period.type} starting ${period.start}`} onClick={() => { setDraft((previous) => ({ ...previous, periods: previous.periods.filter((item) => item.id !== period.id) })); setMessage("Peak period removed from draft. Save to update Peak Week."); }} className={lightButton}>Remove</button></li>)}</ul>
      <p className="mt-4 rounded-xl bg-[#edf1e3] p-4 text-sm text-[#365343]">{active.length ? `Saving this timetable activates Peak Week today for ${active.map((period) => period.type.toLowerCase()).join(", ")}.` : "No draft peak period covers today. Manual Peak Week remains available on Today."}</p>
    </article>
    {message && <p role="status" className="rounded-xl bg-[#f3e8dc] p-4 text-sm text-[#704b38]">{message}</p>}
    <div className="flex flex-wrap gap-3"><button onClick={() => setMessage(save(draft) ? "Timetable saved on this device. Peak Week has been updated." : "This browser couldn’t save your timetable. Your draft is still here.")} className={solidButton}>Save timetable</button><button onClick={onToday} className={lightButton}>Back to Today</button></div>
    <p className="text-sm text-[#53665c]">Changes apply when saved. Stored only in this browser; not connected to your institution’s timetable.</p>
  </section>;
}

const peerGroups = [
  { name: "Early Career", description: "A gentle space for first appointments, new classrooms, and finding your feet." },
  { name: "Research and Wellness", description: "Make room for yourself alongside papers, proposals, and research uncertainty." },
  { name: "Work-Life Balance", description: "Talk about boundaries, caring responsibilities, and a life beyond the campus." },
  { name: "Contract and Guest Faculty", description: "Belonging and support through temporary roles, changing workloads, and uncertainty." },
];
type CircleState = { joined: string[]; themes: string[]; draft: string };
function readCircles(): CircleState {
  try {
    const data = JSON.parse(localStorage.getItem("carewise-circles") || "null");
    if (data && Array.isArray(data.joined) && Array.isArray(data.themes) && typeof data.draft === "string") return { joined: data.joined.filter((name: unknown) => peerGroups.some((group) => group.name === name)), themes: data.themes.filter((name: unknown) => typeof name === "string"), draft: data.draft };
  } catch { /* Start with an empty local preview. */ }
  return { joined: [], themes: [], draft: "" };
}
function CirclesScreen({ onQuest }: { onQuest: () => void }) {
  const [data, setData] = useState(readCircles);
  const [selected, setSelected] = useState(peerGroups[0].name);
  const [agreed, setAgreed] = useState(false);
  const [draft, setDraft] = useState(data.draft);
  const [message, setMessage] = useState("");
  const save = (next: CircleState, text: string) => {
    try { localStorage.setItem("carewise-circles", JSON.stringify(next)); setData(next); setMessage(text); }
    catch { setMessage("This browser couldn’t save the change. Please allow browser storage and try again."); }
  };
  return <section className="space-y-6 text-[#213b34]">
    <ScreenIntro label="Circles · Belonging without pressure" title="There’s room for your story.">Choose a peer group, discover a monthly theme, or simply listen. This is a local prototype: no live group, messaging, bookings, or other members are connected.</ScreenIntro>
    <div className="grid gap-4 md:grid-cols-2">{peerGroups.map((group) => <button key={group.name} aria-pressed={selected === group.name} onClick={() => setSelected(group.name)} className={`${surface} min-w-0 text-left focus-visible:ring-2 focus-visible:ring-[#25483d] ${selected === group.name ? "outline-2 outline-[#648052]" : ""}`}><div className="flex items-center justify-between gap-3"><Icon name="users" size={25} /><span className="rounded-full bg-[#edf1e3] px-3 py-2 text-xs font-semibold">{data.joined.includes(group.name) ? "Joined locally" : "Peer group"}</span></div><h2 className="mt-4 text-2xl [font-family:var(--serif)]">{group.name}</h2><p className="mt-2 text-sm leading-relaxed text-[#53665c]">{group.description}</p></button>)}</div>
    <article className={surface}><h2 className="text-2xl [font-family:var(--serif)]">Ground rules for every circle</h2><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-[#53665c]"><li>Sharing is voluntary. You may pass, listen, pause, or leave without explanation.</li><li>Ask for explicit consent before taking or sharing photos. No screenshots, recordings, or reposting another person’s story without permission.</li><li>Respect across religion, caste, region, language, and identity is non-negotiable. No discrimination, comparisons, or assumptions.</li><li>Protect privacy: no names or identifying details. Listen without fixing, judging, or giving unsolicited advice. Peer support is not counselling.</li></ul>
      <label className="mt-4 flex min-h-12 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} className="h-5 w-5 shrink-0 accent-[#25483d] focus-visible:ring-2 focus-visible:ring-[#25483d]" />I agree to these ground rules for the circle preview.</label>
      <button disabled={!agreed && !data.joined.includes(selected)} onClick={() => {
        const joined = data.joined.includes(selected);
        save({ ...data, joined: joined ? data.joined.filter((name) => name !== selected) : [...data.joined, selected] }, joined ? `Left ${selected} in this local preview. Your care points are unchanged.` : `Joined ${selected} in this local preview only. No live membership or notification was created.`);
      }} className={`${solidButton} mt-3 disabled:cursor-not-allowed disabled:bg-[#667362]`}>{data.joined.includes(selected) ? "Leave" : "Join preview of"} {selected}</button>
    </article>
    <article className={surface}><h2 className="text-2xl [font-family:var(--serif)]">Monthly Culture Sharing themes</h2><div className="mt-5 grid gap-4 lg:grid-cols-3">{[
      { title: "Festivals", prompt: "The celebrations, quiet observances, or seasonal rituals that nourish you." },
      { title: "Family rituals", prompt: "Small practices of care from chosen family, home, or your own daily life." },
      { title: "Women’s wisdom", prompt: "A lesson, saying, or story from women whose wisdom has stayed with you." },
    ].map((theme, index) => {
      const month = new Date(new Date().getFullYear(), new Date().getMonth() + index, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
      const key = `${month}-${theme.title}`;
      return <div key={theme.title} className="rounded-2xl bg-[#f4efe3] p-5"><p className="text-xs font-bold text-[#71523d]">{month}</p><h3 className="mt-3 text-2xl [font-family:var(--serif)]">{theme.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#53665c]">{theme.prompt}</p><button aria-pressed={data.themes.includes(key)} onClick={() => save({ ...data, themes: data.themes.includes(key) ? data.themes.filter((item) => item !== key) : [...data.themes, key] }, "Theme preference updated on this device. This is not a reservation.")} className={`${lightButton} mt-4`}>{data.themes.includes(key) ? "Theme saved" : "Save theme"}</button></div>;
    })}</div></article>
    <article className={surface}><label htmlFor="circle-draft" className="block text-2xl [font-family:var(--serif)]">A story just for you</label><p id="circle-privacy" className="mt-2 text-sm text-[#53665c]">Optional private draft. Please don’t include names or identifying details. Nothing you write here is posted or shared.</p><textarea id="circle-draft" value={draft} onChange={(event) => setDraft(event.target.value)} rows={4} maxLength={1000} aria-describedby="circle-privacy" className={fieldStyle} placeholder="A tradition, memory, or small moment of belonging…" /><div className="mt-4 flex flex-wrap gap-3"><button onClick={() => save({ ...data, draft }, "Private story draft saved in this browser. It has not been shared.")} className={solidButton}>Save private draft</button><button onClick={onQuest} className={lightButton}>Explore Culture Sharing quests</button></div></article>
    {message && <p role="status" className="rounded-xl bg-[#eaf0e2] p-4 text-sm leading-relaxed text-[#365343]">{message}</p>}
  </section>;
}

function SafetyNetScreen({ paused, onPause, onLeave, onDelete }: { paused: boolean; onPause: () => void; onLeave: () => void; onDelete: () => boolean }) {
  const [panel, setPanel] = useState("");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState("");
  return <section className="mx-auto max-w-3xl space-y-6 text-[#213b34]">
    <ScreenIntro label="Your Safety Net" title="You don’t have to carry it alone.">You can ask for support, take a pause, or step away. There is no penalty for choosing what you need.</ScreenIntro>
    <article className="rounded-[24px] border border-[#d4b9a3] bg-[#f4e5d8] p-6"><h2 className="text-2xl [font-family:var(--serif)]">CAREWISE is not a crisis service.</h2><p className="mt-3 text-base leading-relaxed text-[#704b38]">If you’re in immediate danger, call <a href="tel:112" className="inline-flex min-h-11 items-center font-bold underline focus-visible:ring-2 focus-visible:ring-[#25483d]">112</a> or go to your nearest emergency department. If possible, reach out to someone you trust nearby.</p></article>
    <article className={surface}><h2 className="text-3xl [font-family:var(--serif)]">Tele-MANAS · 14416</h2><p className="mt-3 text-base text-[#53665c]">Free mental health support in India, 24 hours a day.</p><a href="tel:14416" className={`${solidButton} mt-5 inline-flex items-center justify-center`}>Call Tele-MANAS 14416</a><p className="mt-3 text-sm text-[#53665c]">The call button opens your device’s dialler. CAREWISE does not record or place the call automatically.</p></article>
    <article className={surface}><h2 className="text-2xl [font-family:var(--serif)]">A human conversation</h2><p className="mt-3 text-sm leading-relaxed text-[#53665c]">Looking for a counsellor? See the contact options before choosing what feels right.</p><button onClick={() => setPanel(panel === "contact" ? "" : "contact")} aria-expanded={panel === "contact"} className={`${lightButton} mt-4`}>Contact Counsellor on Call</button>
      {panel === "contact" && <div className="mt-4 rounded-xl bg-[#edf1e3] p-5"><h3 className="text-lg font-semibold">Choose a real support route</h3><p className="mt-2 text-sm leading-relaxed text-[#53665c]">An institutional counsellor-on-call service is not connected to this prototype, so no request has been sent. Contact your institution’s counselling service directly, or call Tele-MANAS for support now.</p><a href="tel:14416" className={`${solidButton} mt-4 inline-flex`}>Call 14416</a><button onClick={() => setPanel("")} className={`${lightButton} ml-3 mt-4`}>Close options</button></div>}
    </article>
    <article className={surface}><h2 className="text-2xl [font-family:var(--serif)]">Your pace. Your choice.</h2><p className="mt-3 text-sm leading-relaxed text-[#53665c]">Pausing or leaving never removes points, resets Days of care, or changes your garden.</p><div className="mt-4 flex flex-wrap gap-3"><button onClick={onPause} className={lightButton}>{paused ? "Resume CAREWISE" : "Pause CAREWISE"}</button><button onClick={onLeave} className={lightButton}>Leave for now</button><button onClick={() => { setPanel("delete"); setMessage(""); }} aria-expanded={panel === "delete"} className={lightButton}>Request data deletion</button></div>
      {panel === "delete" && <div className="mt-5 rounded-xl border border-[#d4b9a3] bg-[#fbf2e9] p-5"><h3 className="text-lg font-semibold">Your data, your decision</h3><p className="mt-2 text-sm leading-relaxed text-[#704b38]">This prototype stores CAREWISE data only in this browser. There is no server or institutional deletion service to notify. You can record a local request, or permanently delete this device’s check-ins, reflections, points, badges, schedule, and preferences below.</p><button onClick={() => {
        try { localStorage.setItem("carewise-deletion-request", JSON.stringify({ requestedAt: new Date().toISOString(), sent: false })); setMessage("Deletion request recorded on this device only—not sent to an institution or server. You can delete this device’s CAREWISE data below."); }
        catch { setMessage("This browser couldn’t store the local request. You can still try deleting device data below."); }
      }} className={`${lightButton} mt-4`}>Record local deletion request</button><label className="mt-4 flex min-h-12 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="h-5 w-5 shrink-0 accent-[#25483d] focus-visible:ring-2 focus-visible:ring-[#25483d]" />I understand deletion is permanent on this device.</label><div className="mt-3 flex flex-wrap gap-3"><button disabled={!consent} onClick={() => { if (onDelete()) { setMessage("All CAREWISE data in this browser has been deleted. No external or institutional records were connected."); setPanel(""); setConsent(false); } else setMessage("Deletion could not be completed. Please clear CAREWISE site data in your browser settings."); }} className={`${choiceStyle} border-[#923f2f] bg-[#923f2f] text-white disabled:cursor-not-allowed disabled:bg-[#735f56]`}>Delete my device data</button><button onClick={() => { setPanel(""); setConsent(false); }} className={lightButton}>Keep my data</button></div></div>}
    </article>
    {message && <p role="status" className="rounded-xl bg-[#edf1e3] p-4 text-sm leading-relaxed text-[#365343]">{message}</p>}
  </section>;
}

function SafetyNet({ onOpen }: { onOpen: () => void }) {
  return (
    <button onClick={onOpen} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#d9ddd2] bg-[#fffdf9] px-3 text-sm font-semibold text-[#25483d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d]"><Icon name="heart" size={17} /><span>Safety Net<span className="hidden lg:inline"> · 14416</span></span></button>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Today");
  const [mood, setMood] = useState<number | null>(null);
  const [questProgress, setQuestProgress] = useState<QuestProgress>(readQuestProgress);
  const [questCategory, setQuestCategory] = useState("All");
  const [initialQuest, setInitialQuest] = useState<string | null>(null);
  const [libraryVisit, setLibraryVisit] = useState(0);
  const [questAvailableTime, setQuestAvailableTime] = useState(10);
  const [careDays, setCareDays] = useState(readDaysOfCare);
  const [manualPeak, setManualPeak] = useState(() => {
    try { return localStorage.getItem("carewise-peak-week") === "true"; } catch { return false; }
  });
  const [timetable, setTimetable] = useState(readTimetable);
  const [today, setToday] = useState(localDate);
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem("carewise-paused") === "true"; } catch { return false; }
  });
  const [left, setLeftState] = useState(false);
  const setLeft = (value: boolean) => {
    setLeftState(value);
    if (value) setActiveNav("Today");
  };
  const activePeakPeriods = timetable.periods.filter((period) => period.start <= today && period.end >= today);
  const peakWeek = manualPeak || activePeakPeriods.length > 0;
  const navCurrent = ["Weekly check-in", "Timetable"].includes(activeNav) ? "Today" : activeNav;
  useEffect(() => {
    const refresh = () => setToday(localDate());
    const interval = window.setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(interval); window.removeEventListener("focus", refresh); };
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const frame = window.requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>("main h1");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeNav, paused, left]);
  const dailyQuest = questLibrary.find((quest) => quest.id === (peakWeek ? "nature-2" : "compassion-1"))!;
  const questDone = !!questProgress[dailyQuest.id]?.completedAt;
  const pathwayProgress = pathways.map((path) => {
    const category = path.icon === "heart" ? "Compassion" : path.icon === "leaf" ? "Nature" : path.icon === "book" ? "Bibliotherapy" : path.icon === "spark" ? "Gratitude" : null;
    if (!category) return { ...path, progress: 0, lessons: "A space for connection" };
    const activities = questLibrary.filter((quest) => quest.category === category && (!peakWeek || quest.minutes <= 3));
    const done = activities.filter((quest) => questProgress[quest.id]?.completedAt).length;
    return { ...path, progress: Math.round(done / activities.length * 100), lessons: `${done}/${activities.length} quests` };
  });
  const [message, setMessage] = useState("");

  const notify = (text: string) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 2600);
  };
  const markCareDay = () => {
    const next = Array.from(new Set([...careDays, ...readDaysOfCare(), new Date().toLocaleDateString("en-CA")]));
    try {
      localStorage.setItem(careDaysKey, JSON.stringify(next));
      setCareDays(next);
    } catch { notify("Your moment counts. Browser storage is unavailable, so this day couldn’t be saved."); }
  };
  const togglePeakWeek = () => {
    if (activePeakPeriods.length) { notify("Peak Week is active from your timetable. Edit the peak period to change it; your progress stays safe."); return; }
    const next = !manualPeak;
    setManualPeak(next);
    try { localStorage.setItem("carewise-peak-week", String(next)); }
    catch { notify("Peak Week changed for this visit; this browser couldn’t save the preference."); }
  };
  const saveTimetable = (data: TimetableData) => {
    try { localStorage.setItem(timetableKey, JSON.stringify(data)); setTimetable(data); setToday(localDate()); return true; }
    catch { return false; }
  };
  const pauseApp = () => {
    const next = !paused;
    try { localStorage.setItem("carewise-paused", String(next)); }
    catch { notify("Pause changed for this visit; this browser couldn’t save the preference."); }
    setPaused(next);
    setActiveNav("Today");
  };
  const deleteDeviceData = () => {
    try {
      Object.keys(localStorage).filter((key) => key.startsWith("carewise-")).forEach((key) => localStorage.removeItem(key));
      setQuestProgress({}); setCareDays([]); setMood(null); setTimetable(emptyTimetable);
      setManualPeak(false); setPaused(false); setLeft(false); setInitialQuest(null); setQuestCategory("All"); setQuestAvailableTime(10);
      return true;
    } catch { return false; }
  };
  const openWeeklyCheckIn = () => {
    setActiveNav("Weekly check-in");
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const openQuests = (category = "All", id: string | null = null, availableTime = 10) => {
    setLibraryVisit((value) => value + 1);
    setQuestAvailableTime(availableTime);
    setQuestCategory(category);
    setInitialQuest(id);
    setActiveNav("Explore");
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const saveQuest: SaveQuest = (id, reflection, complete, repeat = false, feeling = "") => {
    const previous = questProgress[id];
    const now = new Date().toISOString();
    const alreadyPractisedToday = practiceDates(previous).includes(new Date().toLocaleDateString("en-CA"));
    const next = { ...questProgress, [id]: {
      startedAt: previous?.startedAt || now,
      reflection,
      ...(feeling ? { feeling } : {}),
      ...(previous?.completedAt || complete ? { completedAt: previous?.completedAt || now } : {}),
      practiceDates: repeat && complete && previous?.completedAt && !alreadyPractisedToday ? [...(previous.practiceDates || []), now] : previous?.practiceDates || [],
    } };
    try {
      localStorage.setItem(questStorageKey, JSON.stringify(next));
      setQuestProgress(next);
      if (complete) markCareDay();
      const earnedBefore = getAchievements(questProgress).filter((badge) => badge.earned).map((badge) => badge.name);
      const newBadges = getAchievements(next).filter((badge) => badge.earned && !earnedBefore.includes(badge.name));
      if (newBadges.length) notify(`Badge earned: ${newBadges.map((badge) => badge.name).join(" · ")}. A little care worth celebrating.`);
      return true;
    } catch {
      notify("Couldn’t save quest progress. Please allow browser storage and try again.");
      return false;
    }
  };

  return (
    <div className="app-shell overflow-x-hidden">
      <aside className="sidebar">
        <Logo />
        <nav className="side-nav" aria-label="Main navigation">
          <p className="nav-label">Your space</p>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={navCurrent === item.label ? "nav-item active" : "nav-item"}
              aria-current={navCurrent === item.label ? "page" : undefined}
              aria-label={item.label === "Insights" ? "Insights: wellness dashboard" : item.label}
              onClick={() => {
                if (item.label === "Explore") openQuests();
                else setActiveNav(item.label);
              }}
            >
              <Icon name={item.icon} />
              <span>{item.label === "My journey" ? "My Journey" : item.label}</span>
            </button>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-[#f5e9df] p-4 text-[#25483d]">
          <p className="flex items-center gap-2 text-sm font-bold"><Icon name="leaf" />{careDays.length} {careDays.length === 1 ? "day" : "days"} of care</p>
          <p className="mt-2 text-sm leading-relaxed text-[#695447]">Not a streak. Every day stays with you.</p>
        </div>
        <button className="nav-item settings" onClick={() => setActiveNav("Timetable")}>
          <Icon name="settings" />
          <span>Timetable set-up</span>
        </button>
        <div className="profile">
          <div className="avatar">AR</div>
          <div>
            <strong>Ananya Rao</strong>
            <span>Faculty · India</span>
          </div>
          <button aria-label="View My Journey" onClick={() => setActiveNav("My journey")} style={{ minHeight: 44, minWidth: 44 }}>•••</button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-logo">
            <Logo />
          </div>
          <p className="hidden text-sm font-medium text-[#53665c] lg:block">A little space for the woman behind the faculty role.</p>
          <div className="header-actions">
            <SafetyNet onOpen={() => { setLeft(false); setActiveNav("Safety Net"); }} />
          </div>
        </header>

        <div className="content">
          {activeNav === "Safety Net" ? <SafetyNetScreen paused={paused} onPause={pauseApp} onLeave={() => setLeft(true)} onDelete={deleteDeviceData} /> : left || paused ? <section className={`${surface} mx-auto max-w-2xl text-center`}><div className="mx-auto max-w-[230px]"><FacultyPauseIllustration /></div><h1 tabIndex={-1} className="mt-5 text-4xl [font-family:var(--serif)]">{left ? "Take the space you need." : "A pause is part of care."}</h1><p className="mt-4 text-base leading-relaxed text-[#53665c]">{left ? "You’ve stepped out of this prototype session. There is no account to sign out of. You can close this tab; your device-local progress will be here if you return." : "CAREWISE is paused on this device. Your points, badges, Days of care, and garden are unchanged. Safety Net stays available."}</p><button onClick={() => { setLeft(false); if (paused) pauseApp(); else setActiveNav("Today"); }} className={`${solidButton} mt-6`}>Return when you’re ready</button></section> : activeNav === "Timetable" ? <TimetableSetup initial={timetable} save={saveTimetable} onToday={() => setActiveNav("Today")} /> : activeNav === "Weekly check-in" ? <WeeklyCheckIn onSaved={markCareDay} onBack={() => { setActiveNav("Today"); window.scrollTo({ top: 0, behavior: "instant" }); }} onExplore={(minutes) => openQuests("All", null, peakWeek ? Math.min(minutes, 3) : minutes)} /> : <>
          {activeNav === "Circles" ? <CirclesScreen onQuest={() => openQuests("Culture")} /> : activeNav === "My journey" ? <div className="space-y-7"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#596b5e]">My Journey</p><h1 className="mt-3 text-4xl [font-family:var(--serif)]">Rooted in small moments of care.</h1><p className="mt-3 text-sm text-[#53665c]">Your garden grows at your pace. Every completed practice is a little nourishment.</p></div><PointsAndBadges progress={questProgress} onExplore={(category) => openQuests(category)} /><button onClick={() => setActiveNav("Timetable")} className={lightButton}>Set up my weekly timetable</button><WellnessGarden progress={questProgress} onExplore={() => openQuests()} /></div> : activeNav === "Explore" ? <QuestLibrary key={libraryVisit} progress={questProgress} save={saveQuest} initialCategory={questCategory} initialQuest={initialQuest} peakWeek={peakWeek} initialDuration={questAvailableTime} /> : activeNav === "Insights" ? <WellnessDashboard onCheckIn={() => {
            openWeeklyCheckIn();
          }} /> : <>
          <section className="mb-6 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#596b5e]">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} · A little space for you</p>
              <h1 className="mt-3 text-4xl leading-tight md:text-5xl [font-family:var(--serif)]">{new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 17 ? "Good afternoon" : "Good evening"}, Ananya.</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#53665c]">
                Between lectures, deadlines, and everything else—you deserve care too.
              </p>
            </div>
            <button
              className={`${choiceStyle} inline-flex items-center gap-2 border-[#d9ddd2] bg-[#fffdf9]`}
              onClick={openWeeklyCheckIn}
            >
              <span className="checkin-icon">
                <Icon name="heart" size={18} />
              </span>
              Weekly check-in
            </button>
          </section>

          <div className="mb-6 grid gap-4 lg:grid-cols-2">
            <div className="flex items-start gap-4 rounded-2xl border border-[#e2dacb] bg-[#f4e9dc] p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#fff8ef] text-[#8c4d36]"><Icon name="leaf" size={24} /></span>
              <div><h2 className="text-lg font-semibold">{careDays.length} {careDays.length === 1 ? "day" : "days"} of care</h2><p className="mt-1 text-sm leading-relaxed text-[#695447]">A growing collection, never a streak. Missing a day changes nothing.</p><p className="mt-2 text-xs leading-relaxed text-[#695447]">One day counts when you complete a quest or check in. Saved in this browser; clearing its data removes local progress.</p></div>
            </div>
            <div className={`rounded-2xl border p-5 ${peakWeek ? "border-[#b7c7a7] bg-[#e6eddc]" : "border-[#dedfd5] bg-[#fffdf9]"}`}>
              <div className="flex items-center justify-between gap-4"><div><h2 id="peak-week-label" className="text-lg font-semibold">Peak Week</h2><p id="peak-week-description" className="mt-1 text-sm text-[#53665c]">For exam weeks, marking piles, and full plates.</p></div><button role="switch" aria-checked={peakWeek} aria-labelledby="peak-week-label" aria-describedby="peak-week-description" onClick={togglePeakWeek} className="flex min-h-11 min-w-16 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d] focus-visible:ring-offset-2"><span className={`flex h-8 w-14 items-center rounded-full px-1 ${peakWeek ? "justify-end bg-[#25483d]" : "justify-start bg-[#8a9784]"}`}><span className="h-6 w-6 rounded-full bg-white" /></span></button></div>
              <p role="status" className="mt-3 text-sm font-medium text-[#365343]">{peakWeek ? "On · Only quests of 3 minutes or less. Small is enough." : "Off · Switch on for quests of 3 minutes or less."}</p>
              {activePeakPeriods.length > 0 && <p className="mt-2 text-sm text-[#53665c]">Automatically active for {activePeakPeriods.map((period) => period.type.toLowerCase()).join(", ")}. Edit your timetable to change these dates.</p>}
              <button onClick={() => setActiveNav("Timetable")} className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#25483d] underline focus-visible:ring-2 focus-visible:ring-[#25483d]">Set up or edit my timetable</button>
            </div>
          </div>

          <section className="grid overflow-hidden rounded-[24px] border border-[#d4dfcd] bg-[#dfe9d9] lg:grid-cols-[1.2fr_1fr]">
            <div className="min-w-0 p-6 md:p-8 lg:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#f6f8ee] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#365343]">
                <Icon name="spark" size={15} /> Today’s Gentle Quest
              </div>
              <h2 className="mt-5 text-4xl leading-tight lg:text-5xl [font-family:var(--serif)]">
                {dailyQuest.title}
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4c6352]">
                {peakWeek ? "Pause by a window and let your attention follow the clouds. Nothing to prepare, nothing to get right." : "Reframe one difficult thought with the same warmth you would offer a friend. You don’t have to earn your kindness."}
              </p>
              <div className="my-5 flex flex-wrap items-center gap-3 text-sm font-medium text-[#365343]">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#bccdb3] px-3 py-2">
                  <Icon name="clock" size={16} /> {dailyQuest.minutes} minutes
                </span>
                <span className="rounded-full border border-[#bccdb3] px-3 py-2">{peakWeek ? "Nature" : "Self-Compassion"}</span>
              </div>
              <button
                className={`${choiceStyle} inline-flex items-center gap-5 border-[#25483d] bg-[#25483d] text-white`}
                onClick={() => openQuests(dailyQuest.category, dailyQuest.id)}
              >
                <span>{questDone ? "Revisit quest" : "Begin quest"}</span>
                <Icon name={questDone ? "check" : "arrow"} size={18} />
              </button>
              <p className="mt-4 text-sm text-[#4c6352]">No catching up. No lost points. Just a moment for you.</p>
              <div className="mx-auto mt-2 max-w-[230px] lg:hidden"><FacultyPauseIllustration /></div>
            </div>
            <div className="hidden grid-cols-2 content-center gap-3 p-6 lg:grid">
              <figure className="scene-card nature-scene">
                <svg
                  viewBox="0 0 160 116"
                  role="img"
                  aria-label="A woman sitting peacefully in a park"
                >
                  <circle cx="132" cy="23" r="13" fill="#f3c66f" />
                  <path d="M0 93c25-28 55-37 89-26 23-22 47-26 71-12v61H0V93Z" fill="#8daa91" />
                  <path
                    d="M127 92c0-34 7-57 22-71M137 49c10-2 17-7 22-15M136 57c-9-3-16-9-20-17"
                    fill="none"
                    stroke="#315646"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="70" cy="54" r="12" fill="#a96f50" />
                  <path
                    d="M55 53c-1-17 7-27 20-27 14 1 20 12 17 29-7-5-11-12-13-21-4 10-12 17-24 19Z"
                    fill="#3d3430"
                  />
                  <path
                    d="M51 76c5-12 14-18 26-17 14 1 22 11 25 30H45c1-6 3-10 6-13Z"
                    fill="#d4775a"
                  />
                  <path
                    d="M73 88c-18 1-32 7-43 18 19 4 35 1 48-8 15 9 31 12 49 7-12-11-27-17-45-17h-9Z"
                    fill="#455f70"
                  />
                </svg>
                <figcaption>
                  <strong>Park pause</strong>
                  <span>Reconnect with nature</span>
                </figcaption>
              </figure>

              <figure className="scene-card reading-scene">
                <svg viewBox="0 0 160 116" role="img" aria-label="A woman reading an open book">
                  <path d="M0 0h160v116H0z" fill="#eee5f0" />
                  <circle cx="80" cy="44" r="14" fill="#d29a75" />
                  <path
                    d="M61 44c-1-20 8-31 25-31 16 2 23 14 19 33-8-5-14-14-17-24-5 12-14 19-27 22Z"
                    fill="#5b4138"
                  />
                  <path
                    d="M58 69c6-13 16-20 29-18 14 2 23 12 27 31l2 24H48l3-23c1-6 3-11 7-14Z"
                    fill="#916d9c"
                  />
                  <path
                    d="M35 76c17-5 32-2 45 8 13-10 28-13 45-8l-5 30c-15-4-29-1-40 7-12-8-26-11-41-7l-4-30Z"
                    fill="#fffdf9"
                  />
                  <path
                    d="M80 84v29M45 84c10-1 20 1 29 6M86 90c9-5 19-7 29-6"
                    fill="none"
                    stroke="#c8bfd0"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <figcaption>
                  <strong>Read & reflect</strong>
                  <span>Find strength in stories</span>
                </figcaption>
              </figure>

              <figure className="scene-card compassion-scene">
                <svg
                  viewBox="0 0 160 116"
                  role="img"
                  aria-label="A woman giving herself a caring pat on the shoulder"
                >
                  <path d="M0 0h160v116H0z" fill="#f7e4db" />
                  <path
                    d="M60 47c-1-21 8-33 25-33 17 1 24 14 20 35-8-6-14-15-17-27-5 14-14 22-28 25Z"
                    fill="#315646"
                  />
                  <circle cx="82" cy="44" r="15" fill="#a96f50" />
                  <path
                    d="M50 80c7-18 19-27 36-25 18 2 29 15 33 39l2 22H42l2-21c1-6 3-11 6-15Z"
                    fill="#e7b19c"
                  />
                  <path
                    d="M48 84c10-14 24-22 42-24 11-1 20 2 27 8"
                    fill="none"
                    stroke="#a96f50"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <circle cx="115" cy="68" r="7" fill="#a96f50" />
                  <path
                    d="M118 52l5-7M125 57l8-3M111 49l-1-8"
                    fill="none"
                    stroke="#d4775a"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M68 72c8 6 16 6 24 0"
                    fill="none"
                    stroke="#7e4f3c"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
                <figcaption>
                  <strong>Self-kindness</strong>
                  <span>Encourage yourself</span>
                </figcaption>
              </figure>

              <figure className="scene-card sharing-scene">
                <svg
                  viewBox="0 0 160 116"
                  role="img"
                  aria-label="Women speaking together in a culture sharing circle"
                >
                  <path d="M0 0h160v116H0z" fill="#e2edf2" />
                  <path
                    d="M14 25c0-9 7-16 16-16h18c9 0 16 7 16 16s-7 16-16 16h-7l-8 7 1-7h-4c-9 0-16-7-16-16Z"
                    fill="#fffdf9"
                  />
                  <path
                    d="M100 16c0-7 6-13 13-13h16c7 0 13 6 13 13s-6 13-13 13h-4l-7 6v-6h-5c-7 0-13-6-13-13Z"
                    fill="#fffdf9"
                  />
                  <path
                    d="M27 23h24M27 30h16M112 14h18M112 21h12"
                    fill="none"
                    stroke="#8aa0aa"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="80" cy="50" r="11" fill="#9b6347" />
                  <circle cx="39" cy="66" r="10" fill="#d29a75" />
                  <circle cx="122" cy="66" r="10" fill="#744b39" />
                  <path
                    d="M57 78c5-17 14-25 28-24 14 1 22 12 24 32v24H53l2-23 2-9Z"
                    fill="#d4775a"
                  />
                  <path d="M12 94c3-17 12-26 27-26 14 1 22 11 23 31l-2 15H12V94Z" fill="#789b88" />
                  <path
                    d="M99 98c2-19 11-29 27-29 14 2 21 12 21 31l-2 14H98l1-16Z"
                    fill="#6f819f"
                  />
                  <path
                    d="M39 88c10 7 21 10 32 10M123 89c-11 6-21 9-31 9"
                    fill="none"
                    stroke="#d29a75"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
                <figcaption>
                  <strong>Sharing circle</strong>
                  <span>Connect through stories</span>
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="mt-8">
            <div className="section-heading">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#596b5e]">Five ways to make room for you</p>
                <h2>Grow in the way you need today</h2>
              </div>
              <button
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#25483d] focus-visible:ring-2 focus-visible:ring-[#25483d]"
                onClick={() => openQuests()}
              >
                Explore all <Icon name="arrow" size={17} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
              {pathwayProgress.map((path) => (
                <button
                  className="min-h-44 min-w-0 rounded-2xl border border-[#dedfd5] bg-[#fffdf9] p-4 text-left text-[#213b34] transition-colors hover:border-[#a7ba9b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25483d]"
                  key={path.title}
                  onClick={() => {
                    const category = path.icon === "heart" ? "Compassion" : path.icon === "leaf" ? "Nature" : path.icon === "book" ? "Bibliotherapy" : path.icon === "spark" ? "Gratitude" : null;
                    if (category) openQuests(category);
                    else { setActiveNav("Circles"); notify("Culture Sharing selected"); }
                  }}
                >
                  <div className="pathway-top">
                    <span
                      className="pathway-icon"
                      style={{ background: path.bg, color: path.color }}
                    >
                      <Icon name={path.icon} />
                    </span>
                    <span className="path-arrow">
                      <Icon name="arrow" size={17} />
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl leading-tight [font-family:var(--serif)]">{path.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#53665c]">{path.subtitle}</p>
                  <div className="mt-4 flex flex-wrap justify-between gap-1 text-xs text-[#53665c]">
                    <span>{path.lessons}</span>
                    <strong>{path.icon === "users" ? "" : `${path.progress}%`}</strong>
                  </div>
                  <div className="progress-track">
                    <span style={{ width: `${path.progress}%`, background: path.color }} />
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-[22px] border border-[#dce1d2] bg-[#edf0e3] p-6">
            <div><p className="text-xs font-bold uppercase tracking-wider text-[#596b5e]">Your weekly pause</p><h2 className="mt-2 text-3xl [font-family:var(--serif)]">How has this week held you?</h2><p className="mt-2 text-sm text-[#53665c]">Notice your stress, energy, and mood. No perfect answers needed.</p></div>
            <button onClick={openWeeklyCheckIn} className={`${choiceStyle} inline-flex items-center gap-3 border-[#25483d] bg-[#25483d] text-white`}>Begin weekly check-in <Icon name="arrow" size={18} /></button>
          </section>
          <div className="mt-8"><WellnessGarden progress={questProgress} onExplore={() => openQuests()} /></div>

          <div className="bottom-grid">
            <section className="mood-card" id="check-in">
              <p className="eyebrow">A moment to notice</p>
              <h2>How is your heart today?</h2>
              <p>There is no right answer. Simply check in.</p>
              <div className="mood-options" role="group" aria-label="Select your mood">
                {[
                  ["Drained", "◡"],
                  ["Tender", "⌣"],
                  ["Steady", "—"],
                  ["Good", "⌒"],
                  ["Bright", "◠"],
                ].map(([label, face], index) => (
                  <button
                    className={mood === index ? "mood selected" : "mood"}
                    key={label}
                    aria-pressed={mood === index}
                    onClick={() => {
                      setMood(index);
                      markCareDay();
                      notify(`${label} noticed. Thank you for making room for yourself.`);
                    }}
                  >
                    <span>{face}</span>
                    <small>{label}</small>
                  </button>
                ))}
              </div>
              {mood !== null && (
                <div className="mood-confirm">
                  <Icon name="check" size={16} /> Mood noticed for this visit. Your day of care counts.
                </div>
              )}
            </section>

            <section className="circle-card">
              <div className="circle-avatars">
                <svg
                  viewBox="0 0 210 280"
                  role="img"
                  aria-label="A diverse group of women speaking together in a culture sharing circle"
                >
                  <ellipse cx="104" cy="238" rx="90" ry="23" fill="#aebacf" />
                  <path
                    d="M80 79c2-22 14-34 32-34s29 13 29 35c-11-6-19-15-22-28-6 15-19 24-39 27Z"
                    fill="#3d3430"
                  />
                  <circle cx="109" cy="77" r="20" fill="#9b6347" />
                  <path
                    d="M76 121c9-24 26-35 48-32 20 3 32 20 37 52l4 49H65l3-42c1-11 3-20 8-27Z"
                    fill="#d4775a"
                  />
                  <path
                    d="M66 142c-15 15-24 34-27 57M154 140c15 14 23 33 25 55"
                    fill="none"
                    stroke="#9b6347"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 179c3-28 17-43 40-45 23 1 37 18 40 51l-2 51H18l-2-57Z"
                    fill="#789b88"
                  />
                  <circle cx="55" cy="119" r="17" fill="#d29a75" />
                  <path
                    d="M39 120c-2-22 6-34 23-35 16 3 22 16 17 37-7-7-12-16-14-27-5 14-14 22-26 25Z"
                    fill="#6a4334"
                  />
                  <path
                    d="M123 184c5-29 20-44 44-44 22 2 34 20 35 54l-5 45h-77l3-55Z"
                    fill="#6f819f"
                  />
                  <circle cx="165" cy="124" r="17" fill="#744b39" />
                  <path
                    d="M146 122c-2-22 7-34 25-35 17 3 23 16 17 38-8-6-14-15-17-27-4 13-13 21-25 24Z"
                    fill="#242d2a"
                  />
                  <path
                    d="M52 176c17 11 33 16 49 16M165 181c-17 9-33 13-48 12"
                    fill="none"
                    stroke="#d29a75"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <circle cx="105" cy="196" r="8" fill="#f3c66f" />
                  <path
                    d="M25 58c0-15 12-27 27-27h18c15 0 27 12 27 27S85 85 70 85H59L45 96l3-12c-13-2-23-12-23-26Z"
                    fill="#fffdf9"
                  />
                  <path
                    d="M43 58h35M43 67h24"
                    fill="none"
                    stroke="#80908a"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M135 36c0-11 9-20 20-20h15c11 0 20 9 20 20s-9 20-20 20h-4l-10 9v-9h-1c-11 0-20-9-20-20Z"
                    fill="#fffdf9"
                  />
                  <path
                    d="M151 34h23M151 43h16"
                    fill="none"
                    stroke="#80908a"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="circle-copy">
                <div className="pill blue">
                  <Icon name="users" size={14} /> Next sharing circle
                </div>
                <h2>The stories that carried us</h2>
                <p>Monthly themes · local circle preview</p>
                <button
                  className="secondary-button"
                  onClick={() => setActiveNav("Circles")}
                >
                  Explore Culture Circles <Icon name="arrow" size={17} />
                </button>
              </div>
            </section>
          </div>

          <section className="framework">
            <div>
              <p className="eyebrow">The CAREWISE framework</p>
              <h2>Eight gentle practices. One whole you.</h2>
            </div>
            <div className="framework-letters">
              {[
                ["C", "Compassion"],
                ["A", "Appreciation"],
                ["R", "Resilience"],
                ["E", "Engagement"],
                ["W", "Wellness"],
                ["I", "Intentional care"],
                ["S", "Social support"],
                ["E", "Empowerment"],
              ].map(([letter, word]) => (
                <span key={word}>
                  <strong>{letter}</strong>
                  <small>{word}</small>
                </span>
              ))}
            </div>
          </section>
          </>}
          </>}
          <footer style={{ flexWrap: "wrap", fontSize: 14, color: "#53665c" }}>
            <Logo compact />
            <p>Made with care for women faculty in India.</p>
            <button onClick={() => { setLeft(false); setActiveNav("Safety Net"); }} className="inline-flex min-h-11 items-center font-medium underline focus-visible:ring-2 focus-visible:ring-[#25483d]">Privacy & Safety Net</button>
          </footer>
        </div>
      </main>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={navCurrent === item.label ? "active" : ""}
            aria-current={navCurrent === item.label ? "page" : undefined}
            aria-label={item.label === "Insights" ? "Insights: wellness dashboard" : item.label}
            style={{ minHeight: 44, minWidth: 0, flex: 1, fontSize: 12, color: navCurrent === item.label ? "#25483d" : "#53665c" }}
            onClick={() => item.label === "Explore" ? openQuests() : setActiveNav(item.label)}
          >
            <Icon name={item.icon} size={20} />
            <span>{item.label === "My journey" ? "My Journey" : item.label}</span>
          </button>
        ))}
      </nav>
      {message && (
        <div className="toast w-max max-w-[calc(100vw-2rem)]" role="status">
          <Icon name="check" size={17} />
          {message}
        </div>
      )}
    </div>
  );
}
