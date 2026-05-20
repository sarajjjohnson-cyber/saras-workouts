import { useState, useEffect } from "react";

const EXERCISE_TYPE = {
  "fw1": "bodyweight", "fw2": "bodyweight", "fw3": "bodyweight",
  "fs1": "weights", "fs2": "bodyweight", "fs3": "weights",
  "fs4": "weights", "fs5": "bodyweight", "fs6": "bodyweight",
  "fs7": "bodyweight", "fs8": "weights", "fs9": "weights",
  "fc1": "machine", "fc2": "machine", "fc3": "bodyweight",
  "fc4": "bodyweight", "fc5": "bodyweight",
  "lw1": "bodyweight", "lw2": "bodyweight", "lw3": "bodyweight",
  "ls1": "weights", "ls2": "bodyweight", "ls3": "bodyweight",
  "ls4": "bodyweight", "ls5": "machine", "ls6": "bodyweight",
  "ls7": "weights", "ls8": "machine", "ls9": "bodyweight",
  "lc1": "machine", "lc2": "machine", "lc3": "bodyweight",
  "lc4": "bodyweight", "lc5": "bodyweight",
  "uw1": "bodyweight", "uw2": "bodyweight", "uw3": "bodyweight", "uw4": "bodyweight",
  "us1": "weights", "us2": "weights", "us3": "weights",
  "us4": "bodyweight", "us5": "bodyweight", "us6": "weights",
  "us7": "weights", "us8": "weights", "us9": "weights",
  "us10": "weights", "us11": "weights",
  "uc1": "machine", "uc2": "machine", "uc3": "bodyweight",
  "uc4": "bodyweight", "uc5": "bodyweight",
};

const TYPE_ICON = { bodyweight: "🤸", weights: "🏋️", machine: "⚙️" };

const VIDEO_LINKS = {
  "fw1": "https://www.youtube.com/results?search_query=inchworm+exercise+how+to",
  "fw2": "https://www.youtube.com/results?search_query=arm+circles+warm+up+exercise",
  "fw3": "https://www.youtube.com/results?search_query=leg+swings+warm+up+exercise",
  "fs1": "https://www.youtube.com/results?search_query=squat+to+shoulder+press+dumbbell",
  "fs2": "https://www.youtube.com/results?search_query=walking+lunges+exercise+how+to",
  "fs3": "https://www.youtube.com/results?search_query=renegade+row+exercise+how+to",
  "fs4": "https://www.youtube.com/results?search_query=kettlebell+swing+exercise+how+to",
  "fs5": "https://www.youtube.com/results?search_query=push+ups+proper+form",
  "fs6": "https://www.youtube.com/results?search_query=step+up+with+knee+drive+exercise",
  "fs7": "https://www.youtube.com/results?search_query=inchworm+exercise+how+to",
  "fs8": "https://www.youtube.com/results?search_query=farmers+carry+kettlebell+exercise",
  "fs9": "https://www.youtube.com/results?search_query=romanian+deadlift+RDL+how+to",
  "fc1": "https://www.youtube.com/results?search_query=incline+treadmill+walk+workout",
  "fc2": "https://www.youtube.com/results?search_query=rowing+machine+proper+form+how+to",
  "fc3": "https://www.youtube.com/results?search_query=dead+bug+exercise+core+how+to",
  "fc4": "https://www.youtube.com/results?search_query=bird+dog+exercise+how+to",
  "fc5": "https://www.youtube.com/results?search_query=plank+exercise+proper+form",
  "lw1": "https://www.youtube.com/results?search_query=leg+swings+warm+up+exercise",
  "lw2": "https://www.youtube.com/results?search_query=glute+bridge+exercise+how+to",
  "lw3": "https://www.youtube.com/results?search_query=walking+lunges+exercise+how+to",
  "ls1": "https://www.youtube.com/results?search_query=goblet+squat+exercise+how+to",
  "ls2": "https://www.youtube.com/results?search_query=TRX+reverse+lunge+exercise",
  "ls3": "https://www.youtube.com/results?search_query=lateral+step+up+exercise+how+to",
  "ls4": "https://www.youtube.com/results?search_query=calf+raises+exercise+how+to",
  "ls5": "https://www.youtube.com/results?search_query=leg+extension+machine+how+to",
  "ls6": "https://www.youtube.com/results?search_query=box+step+down+exercise+eccentric",
  "ls7": "https://www.youtube.com/results?search_query=romanian+deadlift+RDL+dumbbell",
  "ls8": "https://www.youtube.com/results?search_query=ankle+flexion+dorsiflexion+exercise+machine",
  "ls9": "https://www.youtube.com/results?search_query=single+leg+toe+touch+balance+exercise",
  "lc1": "https://www.youtube.com/results?search_query=incline+treadmill+walk+workout",
  "lc2": "https://www.youtube.com/results?search_query=stair+master+how+to+use",
  "lc3": "https://www.youtube.com/results?search_query=dead+bug+exercise+core+how+to",
  "lc4": "https://www.youtube.com/results?search_query=bird+dog+exercise+how+to",
  "lc5": "https://www.youtube.com/results?search_query=plank+exercise+proper+form",
  "uw1": "https://www.youtube.com/results?search_query=band+pull+apart+exercise+how+to",
  "uw2": "https://www.youtube.com/results?search_query=scapular+push+up+exercise+how+to",
  "uw3": "https://www.youtube.com/results?search_query=inchworm+exercise+how+to",
  "uw4": "https://www.youtube.com/results?search_query=arm+circles+warm+up+exercise",
  "us1": "https://www.youtube.com/results?search_query=dumbbell+bench+press+how+to",
  "us2": "https://www.youtube.com/results?search_query=single+arm+dumbbell+row+how+to",
  "us3": "https://www.youtube.com/results?search_query=dumbbell+shoulder+press+how+to",
  "us4": "https://www.youtube.com/results?search_query=TRX+row+exercise+how+to",
  "us5": "https://www.youtube.com/results?search_query=push+ups+proper+form+incline",
  "us6": "https://www.youtube.com/results?search_query=lateral+raises+dumbbell+how+to",
  "us7": "https://www.youtube.com/results?search_query=bicep+curl+dumbbell+how+to",
  "us8": "https://www.youtube.com/results?search_query=chest+fly+dumbbell+how+to",
  "us9": "https://www.youtube.com/results?search_query=bent+over+tricep+extension+dumbbell",
  "us10": "https://www.youtube.com/results?search_query=front+raises+dumbbell+how+to",
  "us11": "https://www.youtube.com/results?search_query=hammer+curl+dumbbell+how+to",
  "uc1": "https://www.youtube.com/results?search_query=rowing+machine+proper+form+how+to",
  "uc2": "https://www.youtube.com/results?search_query=assault+bike+how+to+use",
  "uc3": "https://www.youtube.com/results?search_query=dead+bug+exercise+core+how+to",
  "uc4": "https://www.youtube.com/results?search_query=bird+dog+exercise+how+to",
  "uc5": "https://www.youtube.com/results?search_query=plank+exercise+proper+form",
};

const WORKOUTS = {
  fullBody: {
    label: "Full Body", emoji: "💪",
    goal: "Improve total body movement, increase weight, engage core in everything",
    warmUp: [
      { id: "fw1", name: "Inchworm", detail: "1×8" },
      { id: "fw2", name: "Arm Circles", detail: "1×10 fwd/bwd" },
      { id: "fw3", name: "Leg Swings", detail: "1×10 fwd/bwd" },
    ],
    strength: [
      { id: "fs1", name: "Squat Shoulder Press", detail: "3×16", note: "Use DB" },
      { id: "fs2", name: "Walking Lunges", detail: "3×10" },
      { id: "fs3", name: "Renegade Row", detail: "3×10" },
      { id: "fs4", name: "Kettlebell Swings", detail: "3×12" },
      { id: "fs5", name: "Push Ups", detail: "3×10", note: "Go on knees if needed" },
      { id: "fs6", name: "Step Ups w/ Knee Drive", detail: "3×20" },
      { id: "fs7", name: "Inchworm", detail: "3×10" },
      { id: "fs8", name: "Farmer's Carry", detail: "3×10 steps", note: "Use Kettlebell" },
      { id: "fs9", name: "RDLs", detail: "3×16" },
    ],
    cardio: [
      { id: "fc1", name: "Incline Walk", detail: "Medium", note: "However long" },
      { id: "fc2", name: "Row Machine", detail: "Medium", note: "900+ meters" },
      { id: "fc3", name: "Dead Bug", detail: "×1" },
      { id: "fc4", name: "Bird Dog", detail: "×1" },
      { id: "fc5", name: "Plank", detail: "×1" },
    ],
  },
  legs: {
    label: "Legs", emoji: "🦵",
    goal: "Increase weight when you can. Focus on slow and controlled.",
    warmUp: [
      { id: "lw1", name: "Leg Swings", detail: "1×10 front/back" },
      { id: "lw2", name: "Glute Bridges", detail: "1×20" },
      { id: "lw3", name: "Walking Lunges", detail: "1×10" },
    ],
    strength: [
      { id: "ls1", name: "Goblet Squats", detail: "3×10-12", note: "No weight to start" },
      { id: "ls2", name: "TRX Reverse Lunge", detail: "3×20", note: "10 each side" },
      { id: "ls3", name: "Lateral Step Ups", detail: "3×16", note: "8 each leg" },
      { id: "ls4", name: "Calf Raises", detail: "3×20" },
      { id: "ls5", name: "Leg Extension", detail: "3×10", note: "Machine" },
      { id: "ls6", name: "Box Step Downs", detail: "3×12", note: "Or step ups weighted" },
      { id: "ls7", name: "RDLs", detail: "3×12", note: "Use a set of DB" },
      { id: "ls8", name: "Ankle Flexion", detail: "3×15", note: "Machine, each ankle" },
      { id: "ls9", name: "Single Leg Toe Touch", detail: "3×10" },
    ],
    cardio: [
      { id: "lc1", name: "Incline Walk", detail: "Medium", note: "Target HR 140" },
      { id: "lc2", name: "Stair Master", detail: "Light" },
      { id: "lc3", name: "Dead Bugs", detail: "2×20", note: "10 each side" },
      { id: "lc4", name: "Bird Dog", detail: "2×20", note: "10 each side" },
      { id: "lc5", name: "Plank", detail: "2×1 min" },
    ],
  },
  upper: {
    label: "Upper Body", emoji: "🏋️",
    goal: "Improve upper body strength, posture, stability while staying controlled.",
    warmUp: [
      { id: "uw1", name: "Band Pull Apart", detail: "1×10" },
      { id: "uw2", name: "Scap Push Up", detail: "1×16" },
      { id: "uw3", name: "Inchworm", detail: "1×6" },
      { id: "uw4", name: "Arm Circles", detail: "" },
    ],
    strength: [
      { id: "us1", name: "DB Bench Press", detail: "3×8-10" },
      { id: "us2", name: "Single Arm DB Row", detail: "3×10", note: "Each arm" },
      { id: "us3", name: "Shoulder Press", detail: "3×?", note: "DB" },
      { id: "us4", name: "TRX Rows", detail: "3×?" },
      { id: "us5", name: "Push Ups", detail: "3×?", note: "Incline or knees" },
      { id: "us6", name: "Lateral Raises", detail: "3×?", note: "Use DB" },
      { id: "us7", name: "Bicep Curl", detail: "3×?", note: "Use DB" },
      { id: "us8", name: "Chest Fly", detail: "3×?" },
      { id: "us9", name: "Bent Tri Ext.", detail: "3×?" },
      { id: "us10", name: "Front Raises", detail: "3×?" },
      { id: "us11", name: "Hammer Curl", detail: "3×?" },
    ],
    cardio: [
      { id: "uc1", name: "Row Machine", detail: "Medium" },
      { id: "uc2", name: "Assault Bike", detail: "Medium" },
      { id: "uc3", name: "Dead Bug", detail: "" },
      { id: "uc4", name: "Bird Dog", detail: "" },
      { id: "uc5", name: "Plank", detail: "" },
    ],
  },
};

const SECTION_COLORS = {
  warmUp: { accent: "#F97316", label: "Warm Up" },
  strength: { accent: "#16A34A", label: "Strength" },
  cardio: { accent: "#2563EB", label: "Cardio" },
};

// All strength exercises across all workouts for progress screen
const ALL_STRENGTH = Object.entries(WORKOUTS).flatMap(([workoutKey, w]) =>
  (w.strength || []).map(ex => ({ ...ex, workoutKey, workoutLabel: w.label }))
);

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" });
}

function loadStorage(key) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : {}; } catch { return {}; }
}
function saveStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// Get PR (max weight) for an exercise from history
function getPR(exerciseId, history) {
  const entries = history[exerciseId] || [];
  if (!entries.length) return null;
  const nums = entries.map(e => parseFloat(e.weight)).filter(n => !isNaN(n));
  return nums.length ? Math.max(...nums) : null;
}

// Get last logged weight for an exercise
function getLastWeight(exerciseId, history) {
  const entries = history[exerciseId] || [];
  if (!entries.length) return "";
  return entries[entries.length - 1].weight;
}

// Simple sparkline using SVG
function Sparkline({ data, isPR }) {
  if (!data || data.length < 2) return null;
  const nums = data.map(d => parseFloat(d.weight)).filter(n => !isNaN(n));
  if (nums.length < 2) return null;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const range = max - min || 1;
  const w = 80, h = 30, pad = 3;
  const points = nums.map((n, i) => {
    const x = pad + (i / (nums.length - 1)) * (w - pad * 2);
    const y = pad + ((max - n) / range) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <polyline points={points} fill="none" stroke="#16A34A" strokeWidth="1.5" strokeLinejoin="round" />
      {nums.map((n, i) => {
        const x = pad + (i / (nums.length - 1)) * (w - pad * 2);
        const y = pad + ((max - n) / range) * (h - pad * 2);
        const isLast = i === nums.length - 1;
        return (
          <circle key={i} cx={x} cy={y} r={isLast ? 3.5 : 2}
            fill={isLast && isPR ? "#F97316" : "#16A34A"} />
        );
      })}
    </svg>
  );
}

export default function App() {
  const [tab, setTab] = useState("fullBody");
  const [history, setHistory] = useState(() => loadStorage("sw_history"));
  const [todayLogs, setTodayLogs] = useState(() => loadStorage("sw_logs"));
  const [editing, setEditing] = useState(null);
  const [view, setView] = useState("workout"); // "workout" | "progress" | "exerciseHistory"
  const [historyExercise, setHistoryExercise] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [progressTab, setProgressTab] = useState("fullBody");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };

  const [emailModal, setEmailModal] = useState(false);
  const [emailAddress, setEmailAddress] = useState("");

  const buildEmailBody = () => {
    const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    let body = `Sara's Workout Progress Report\nExported: ${date}\n\n`;
    Object.entries(WORKOUTS).forEach(([, workout]) => {
      body += `${"=".repeat(30)}\n${workout.label.toUpperCase()}\n${"=".repeat(30)}\n\n`;
      (workout.strength || []).forEach(ex => {
        const entries = history[ex.id] || [];
        if (!entries.length) return;
        const pr = getPR(ex.id, history);
        const typeIcon = TYPE_ICON[EXERCISE_TYPE[ex.id]] || "";
        body += `${ex.name} ${typeIcon}\n`;
        body += `Best: ${pr} lbs\n`;
        body += `History:\n`;
        [...entries].reverse().forEach(e => {
          const isPR = parseFloat(e.weight) === pr;
          body += `  ${formatDate(e.date)} - ${e.weight} lbs${isPR ? " (PR)" : ""}\n`;
        });
        body += "\n";
      });
    });
    return body;
  };

  const handleSendEmail = () => {
    if (!emailAddress.trim()) return;
    const subject = encodeURIComponent("Sara's Workout Progress Report");
    const body = encodeURIComponent(buildEmailBody());
    window.location.href = `mailto:${emailAddress.trim()}?subject=${subject}&body=${body}`;
    setEmailModal(false);
    setEmailAddress("");
  };

  const getDisplayWeight = (exerciseId) => {
    // Show today's log if exists, else pre-fill from last workout
    if (todayLogs[exerciseId]) return todayLogs[exerciseId];
    return getLastWeight(exerciseId, history);
  };

  const handleWeightSave = () => {
    if (!editing) return;
    const { exerciseId, value } = editing;
    const newTodayLogs = { ...todayLogs, [exerciseId]: value };
    setTodayLogs(newTodayLogs);
    saveStorage("sw_logs", newTodayLogs);
    setEditing(null);

    const today = new Date().toISOString().split("T")[0];
    const newHistory = { ...history };
    if (!newHistory[exerciseId]) newHistory[exerciseId] = [];
    const filtered = newHistory[exerciseId].filter(e => e.date !== today);
    newHistory[exerciseId] = [...filtered, { date: today, weight: value }].slice(-30);
    setHistory(newHistory);
    saveStorage("sw_history", newHistory);
    showToast("Saved ✓");
  };

  const handleDeleteCurrentLog = (exerciseId) => {
    const newLogs = { ...todayLogs };
    delete newLogs[exerciseId];
    setTodayLogs(newLogs);
    saveStorage("sw_logs", newLogs);
    setConfirmDelete(null);
    showToast("Removed ✓");
  };

  const handleDeleteHistoryEntry = (exerciseId, entryIndex) => {
    const newHistory = { ...history };
    const entries = [...(newHistory[exerciseId] || [])];
    entries.splice(entries.length - 1 - entryIndex, 1);
    newHistory[exerciseId] = entries;
    setHistory(newHistory);
    saveStorage("sw_history", newHistory);
    const newLogs = { ...todayLogs };
    if (entries.length === 0) { delete newLogs[exerciseId]; }
    else { newLogs[exerciseId] = entries[entries.length - 1].weight; }
    setTodayLogs(newLogs);
    saveStorage("sw_logs", newLogs);
    setConfirmDelete(null);
    showToast("Entry removed ✓");
  };

  const workout = WORKOUTS[tab];

  const renderExercise = (ex, section) => {
    const { accent } = SECTION_COLORS[section];
    const displayWeight = getDisplayWeight(ex.id);
    const todayWeight = todayLogs[ex.id] || "";
    const isEditing = editing?.exerciseId === ex.id;
    const hasHistory = history[ex.id]?.length > 0;
    const lastEntry = hasHistory ? history[ex.id][history[ex.id].length - 1] : null;
    const videoUrl = VIDEO_LINKS[ex.id];
    const typeIcon = TYPE_ICON[EXERCISE_TYPE[ex.id]] || "";
    const isPreFilled = !todayWeight && displayWeight;

    return (
      <div key={ex.id} style={{
        background: "white", borderRadius: 12, padding: "12px 14px",
        marginBottom: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
        borderLeft: `3px solid ${accent}`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ flex: 1, paddingRight: 8 }}>
            <div style={{ fontWeight: 600, fontSize: 15, color: "#111", lineHeight: 1.3 }}>
              {ex.name} <span style={{ fontSize: 13 }}>{typeIcon}</span>
            </div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>
              {ex.detail}{ex.note ? ` · ${ex.note}` : ""}
            </div>
            {videoUrl && (
              <a href={videoUrl} target="_blank" rel="noopener noreferrer" style={{
                display: "inline-flex", alignItems: "center", gap: 3,
                marginTop: 5, fontSize: 11, color: "#EF4444",
                textDecoration: "none", fontWeight: 600,
              }}>▶ Watch video</a>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
            {isEditing ? (
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <input autoFocus type="text" inputMode="decimal" placeholder="lbs/kg"
                  value={editing.value}
                  onChange={e => setEditing({ ...editing, value: e.target.value })}
                  onKeyDown={e => e.key === "Enter" && handleWeightSave()}
                  style={{ width: 72, padding: "6px 8px", borderRadius: 8, border: `2px solid ${accent}`, fontSize: 14, outline: "none", textAlign: "center" }}
                />
                <button onClick={handleWeightSave} style={{ background: accent, color: "white", border: "none", borderRadius: 8, padding: "6px 10px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>✓</button>
                <button onClick={() => setEditing(null)} style={{ background: "#F3F4F6", color: "#666", border: "none", borderRadius: 8, padding: "6px 8px", fontSize: 13, cursor: "pointer" }}>✕</button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                <button onClick={() => setEditing({ exerciseId: ex.id, value: displayWeight })} style={{
                  background: todayWeight ? accent : isPreFilled ? "#E8F5E9" : "#F3F4F6",
                  color: todayWeight ? "white" : isPreFilled ? "#16A34A" : "#9CA3AF",
                  border: isPreFilled && !todayWeight ? "1.5px dashed #16A34A" : "none",
                  borderRadius: 8, padding: "6px 12px", fontSize: 13,
                  fontWeight: 600, cursor: "pointer", minWidth: 64, textAlign: "center",
                }}>
                  {displayWeight || "+ weight"}
                </button>
                {todayWeight && (
                  <button onClick={() => setConfirmDelete({ type: "current", exerciseId: ex.id })} style={{
                    background: "#FEE2E2", color: "#EF4444", border: "none",
                    borderRadius: 8, padding: "6px 8px", fontSize: 12, cursor: "pointer", fontWeight: 700,
                  }}>✕</button>
                )}
              </div>
            )}
            {hasHistory && !isEditing && (
              <button onClick={() => { setHistoryExercise(ex); setView("exerciseHistory"); }} style={{
                background: "none", border: "none", color: accent,
                fontSize: 11, cursor: "pointer", padding: 0, textDecoration: "underline",
              }}>last: {lastEntry.weight} ({formatDate(lastEntry.date)})</button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderSection = (sectionKey) => {
    const section = SECTION_COLORS[sectionKey];
    const exercises = workout[sectionKey];
    if (!exercises?.length) return null;
    return (
      <div key={sectionKey} style={{ marginBottom: 20 }}>
        <div style={{ marginBottom: 10 }}>
          <div style={{ background: section.accent, color: "white", borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "inline-block" }}>
            {section.label}
          </div>
        </div>
        {exercises.map(ex => renderExercise(ex, sectionKey))}
      </div>
    );
  };

  const DeleteModal = ({ onConfirm }) => (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300, padding: 20 }}>
      <div style={{ background: "white", borderRadius: 16, padding: 24, maxWidth: 300, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🗑️</div>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Remove this entry?</div>
        <div style={{ color: "#666", fontSize: 13, marginBottom: 20 }}>This can't be undone.</div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setConfirmDelete(null)} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "1px solid #E5E7EB", background: "white", fontSize: 14, cursor: "pointer", fontWeight: 600 }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "none", background: "#EF4444", color: "white", fontSize: 14, cursor: "pointer", fontWeight: 600 }}>Remove</button>
        </div>
      </div>
    </div>
  );

  const Toast = () => toast ? (
    <div style={{ position: "fixed", bottom: 90, left: "50%", transform: "translateX(-50%)", background: "#111", color: "white", padding: "10px 20px", borderRadius: 20, fontSize: 14, fontWeight: 600, zIndex: 100, boxShadow: "0 4px 12px rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}>{toast}</div>
  ) : null;

  // Exercise history view
  if (view === "exerciseHistory" && historyExercise) {
    const entries = history[historyExercise.id] || [];
    const videoUrl = VIDEO_LINKS[historyExercise.id];
    const typeIcon = TYPE_ICON[EXERCISE_TYPE[historyExercise.id]] || "";
    const pr = getPR(historyExercise.id, history);
    return (
      <div style={{ minHeight: "100vh", background: "#F9FAFB", fontFamily: "Georgia, serif" }}>
        <div style={{ background: "#111", padding: "16px 20px 14px", position: "sticky", top: 0, zIndex: 10 }}>
          <button onClick={() => setView("workout")} style={{ background: "none", border: "none", color: "#F97316", fontSize: 14, cursor: "pointer", padding: 0, marginBottom: 6 }}>← Back</button>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ color: "white", fontWeight: 700, fontSize: 18 }}>{historyExercise.name} {typeIcon}</div>
              <div style={{ color: "#888", fontSize: 12 }}>Weight history · newest first</div>
            </div>
            {videoUrl && (
              <a href={videoUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#EF4444", color: "white", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>▶ Video</a>
            )}
          </div>
        </div>
        <div style={{ padding: 20 }}>
          {entries.length === 0 ? (
            <div style={{ color: "#aaa", textAlign: "center", marginTop: 40 }}>No history yet</div>
          ) : (
            [...entries].reverse().map((e, i) => {
              const isEntryPR = parseFloat(e.weight) === pr;
              return (
                <div key={i} style={{ background: "white", borderRadius: 10, padding: "12px 16px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                  <span style={{ color: "#555", fontSize: 14 }}>{formatDate(e.date)}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontWeight: 700, fontSize: 18, color: "#111" }}>{e.weight}{isEntryPR ? " 🏆" : ""}</span>
                    <button onClick={() => setConfirmDelete({ type: "history", exerciseId: historyExercise.id, entryIndex: i })} style={{ background: "#FEE2E2", color: "#EF4444", border: "none", borderRadius: 6, padding: "4px 8px", fontSize: 12, cursor: "pointer", fontWeight: 700 }}>✕</button>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <Toast />
        {confirmDelete?.type === "history" && <DeleteModal onConfirm={() => handleDeleteHistoryEntry(confirmDelete.exerciseId, confirmDelete.entryIndex)} />}
      </div>
    );
  }

  // Progress view
  if (view === "progress") {
    const progressWorkouts = Object.entries(WORKOUTS);
    const currentStrength = WORKOUTS[progressTab]?.strength || [];

    // Find latest PR across all exercises for banner
    let latestPR = null;
    ALL_STRENGTH.forEach(ex => {
      const entries = history[ex.id] || [];
      if (!entries.length) return;
      const pr = getPR(ex.id, history);
      const prEntry = entries.filter(e => parseFloat(e.weight) === pr).slice(-1)[0];
      if (prEntry && (!latestPR || prEntry.date > latestPR.date)) {
        latestPR = { name: ex.name, weight: pr, date: prEntry.date };
      }
    });

    return (
      <div style={{ minHeight: "100vh", background: "#F9FAFB", fontFamily: "Georgia, serif" }}>
        <div style={{ background: "#111", padding: "18px 20px 0", position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
            <div style={{ color: "white", fontWeight: 700, fontSize: 22 }}>Progress</div>
            <button onClick={() => setView("workout")} style={{ background: "none", border: "none", color: "#F97316", fontSize: 14, cursor: "pointer", padding: 0 }}>← Back</button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ color: "#888", fontSize: 12 }}>Your strength over time</div>
            <button onClick={() => setEmailModal(true)} style={{ background: "#F97316", color: "white", border: "none", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>✉️ Email Progress</button>
          </div>
          <div style={{ display: "flex" }}>
            {progressWorkouts.map(([key, w]) => (
              <button key={key} onClick={() => setProgressTab(key)} style={{
                flex: 1, background: "none", border: "none",
                borderBottom: progressTab === key ? "3px solid #F97316" : "3px solid transparent",
                color: progressTab === key ? "white" : "#666",
                fontWeight: progressTab === key ? 700 : 400,
                fontSize: 12, padding: "8px 4px", cursor: "pointer",
              }}>{w.emoji} {w.label}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px 16px 100px" }}>
          {latestPR && (
            <div style={{ background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: 10, padding: "12px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 24 }}>🏆</div>
              <div>
                <div style={{ fontSize: 13, color: "#92400E", fontWeight: 700 }}>Personal record!</div>
                <div style={{ fontSize: 12, color: "#B45309" }}>{latestPR.name} — {latestPR.weight} lbs on {formatDate(latestPR.date)}</div>
              </div>
            </div>
          )}

          {currentStrength.map(ex => {
            const entries = history[ex.id] || [];
            const pr = getPR(ex.id, history);
            const lastWeight = getLastWeight(ex.id, history);
            const typeIcon = TYPE_ICON[EXERCISE_TYPE[ex.id]] || "";
            const isCurrentPR = lastWeight && parseFloat(lastWeight) === pr;

            return (
              <div key={ex.id} style={{ background: "white", borderRadius: 12, padding: "12px 14px", marginBottom: 8, borderLeft: "3px solid #16A34A", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>
                      {ex.name} {typeIcon}
                    </div>
                    <div style={{ fontSize: 11, color: "#888", marginTop: 1 }}>{ex.detail}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {entries.length >= 2 && <Sparkline data={entries.slice(-6)} isPR={isCurrentPR} />}
                    <div style={{ textAlign: "right", minWidth: 56 }}>
                      {pr ? (
                        <>
                          <div style={{ fontWeight: 700, fontSize: 16, color: "#111" }}>
                            {pr} lbs{isCurrentPR ? " 🏆" : ""}
                          </div>
                          <div style={{ fontSize: 10, color: "#888" }}>best</div>
                        </>
                      ) : (
                        <div style={{ fontSize: 12, color: "#ccc" }}>no data</div>
                      )}
                    </div>
                  </div>
                </div>
                {entries.length >= 2 && (
                  <button onClick={() => { setHistoryExercise(ex); setView("exerciseHistory"); }} style={{
                    background: "none", border: "none", color: "#16A34A",
                    fontSize: 11, cursor: "pointer", padding: "6px 0 0", textDecoration: "underline",
                  }}>View full history</button>
                )}
              </div>
            );
          })}

          {currentStrength.every(ex => !history[ex.id]?.length) && (
            <div style={{ textAlign: "center", color: "#aaa", marginTop: 40, fontSize: 14 }}>
              No data yet for {WORKOUTS[progressTab].label}.<br />Log some workouts to see progress here.
            </div>
          )}
        </div>

        <Toast />

        {emailModal && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300, padding: 20 }}>
            <div style={{ background: "white", borderRadius: 16, padding: 24, maxWidth: 320, width: "100%", textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>✉️</div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Email Progress Report</div>
              <div style={{ color: "#666", fontSize: 13, marginBottom: 16 }}>Your full workout history will be sent as a formatted email. Enter the address to send it to.</div>
              <input
                type="email"
                inputMode="email"
                autoFocus
                placeholder="email@example.com"
                value={emailAddress}
                onChange={e => setEmailAddress(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSendEmail()}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #E5E7EB", fontSize: 14, outline: "none", marginBottom: 16, textAlign: "center", boxSizing: "border-box" }}
              />
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => { setEmailModal(false); setEmailAddress(""); }} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "1px solid #E5E7EB", background: "white", fontSize: 14, cursor: "pointer", fontWeight: 600 }}>Cancel</button>
                <button onClick={handleSendEmail} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "none", background: "#F97316", color: "white", fontSize: 14, cursor: "pointer", fontWeight: 700 }}>Open Mail</button>
              </div>
              <div style={{ fontSize: 11, color: "#aaa", marginTop: 12 }}>This will open your phone's mail app with the report pre-filled.</div>
            </div>
          </div>
        )}

      </div>
    );
  }

  // Main workout view
  return (
    <div style={{ minHeight: "100vh", background: "#F9FAFB", fontFamily: "Georgia, serif" }}>
      <div style={{ background: "#111", padding: "18px 20px 0", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ color: "white", fontWeight: 700, fontSize: 22, marginBottom: 2 }}>Sara's Workouts</div>
        <div style={{ color: "#F97316", fontSize: 12, marginBottom: 14 }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </div>
        <div style={{ display: "flex" }}>
          {Object.entries(WORKOUTS).map(([key, w]) => (
            <button key={key} onClick={() => setTab(key)} style={{
              flex: 1, background: "none", border: "none",
              borderBottom: tab === key ? "3px solid #F97316" : "3px solid transparent",
              color: tab === key ? "white" : "#666",
              fontWeight: tab === key ? 700 : 400,
              fontSize: 13, padding: "8px 4px", cursor: "pointer", transition: "all 0.15s",
            }}>{w.emoji} {w.label}</button>
          ))}
        </div>
      </div>

      <div style={{ background: "#FFF7ED", borderBottom: "1px solid #FED7AA", padding: "10px 20px", fontSize: 13, color: "#92400E", fontStyle: "italic" }}>
        🎯 {workout.goal}
      </div>

      <div style={{ background: "white", borderBottom: "1px solid #F3F4F6", padding: "8px 16px", display: "flex", gap: 16 }}>
        {Object.entries(TYPE_ICON).map(([type, icon]) => (
          <span key={type} style={{ fontSize: 12, color: "#666" }}>
            {icon} {type === "bodyweight" ? "Bodyweight" : type === "weights" ? "Free Weights" : "Machine"}
          </span>
        ))}
      </div>

      <div style={{ padding: "16px 16px 100px" }}>
        {renderSection("warmUp")}
        {renderSection("strength")}
        {renderSection("cardio")}
      </div>

      {/* Floating progress button - bottom center */}
      <button onClick={() => setView("progress")} style={{
        position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
        background: "#111", color: "white", border: "none",
        borderRadius: 50, padding: "12px 24px",
        fontSize: 14, fontWeight: 700, cursor: "pointer",
        display: "flex", alignItems: "center", gap: 7,
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        zIndex: 50, fontFamily: "Georgia, serif",
        whiteSpace: "nowrap",
      }}>
        📈 View Progress
      </button>

      <Toast />
      {confirmDelete?.type === "current" && <DeleteModal onConfirm={() => handleDeleteCurrentLog(confirmDelete.exerciseId)} />}
    </div>
  );
}
