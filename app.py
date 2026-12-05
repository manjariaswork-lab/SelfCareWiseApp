import streamlit as st
import sqlite3
import json
from pathlib import Path
from datetime import date, datetime
import pandas as pd

APP_DIR = Path(__file__).parent
DB_PATH = APP_DIR / "carewise_local.db"

QUESTS = {
  "Nature": [
    {
      "title": "The Five-Minute Green Escape",
      "minutes": 5,
      "action": "Step away from your desk. Find a green space, a tree or even a potted plant. Spend five minutes observing it without rushing. If stepping outside isnât accessible, a window view or nature image is welcome too."
    },
    {
      "title": "Follow a cloud",
      "minutes": 3,
      "action": "Sit comfortably by a window or outdoors. Pick a cloud and watch its shape change. Each time your mind returns to work, gently bring your attention back to the sky."
    },
    {
      "title": "Meet a tree",
      "minutes": 5,
      "action": "Choose a nearby tree. Look closely at its bark, branches, and leaves without disturbing it. Notice one thing you have never noticed before."
    },
    {
      "title": "A listening walk",
      "minutes": 10,
      "action": "Take a familiar, accessible route at your own pace. Pause at three spots and listen for near and distant sounds. A seated listening pause is equally welcome."
    },
    {
      "title": "Tend something green",
      "minutes": 5,
      "action": "Water a plant if it needs it, remove a fallen leaf, or simply observe its growth. Notice how care can be small and still matter."
    },
    {
      "title": "Find three shades of green",
      "minutes": 3,
      "action": "Look outside or use a nature photograph. Find three different greens and describe each in your own words. Let your eyes rest on a favourite shade."
    },
    {
      "title": "Sunlight and shadow",
      "minutes": 3,
      "action": "From a comfortable shaded spot, watch light move across a surface. Notice its edges, colour, and warmth without looking directly at the sun."
    },
    {
      "title": "A pocket of birdsong",
      "minutes": 5,
      "action": "Listen for a bird outside, or choose a birdsong recording if outdoors is not accessible. Follow one sound without needing to identify the bird."
    },
    {
      "title": "The changing season",
      "minutes": 5,
      "action": "Look for one sign of the season: a bud, rain, fallen leaves, or the afternoon light. Consider what this season invites you to make room for."
    },
    {
      "title": "A slow nature sketch",
      "minutes": 10,
      "action": "Choose a leaf, stone, or nature image. Draw its outline slowly. This is an exercise in looking, not artistic skill; there is nothing to get right."
    },
    {
      "title": "Leave the desk gently",
      "minutes": 5,
      "action": "Take an accessible break at a doorway, window, or outdoor space. Rest your gaze on something natural and allow your shoulders to settle."
    },
    {
      "title": "A nature noticing journal",
      "minutes": 10,
      "action": "Spend a few minutes observing one outdoor scene or nature image. Write three concrete details and one feeling it brought up."
    }
  ],
  "Compassion": [
    {
      "title": "Speak like someone you love",
      "minutes": 3,
      "action": "Name one difficult thought about your teaching day. Imagine a friend saying it about herself. Write the caring response you would offer her, then read it back to yourself."
    },
    {
      "title": "A kind hand on your heart",
      "minutes": 3,
      "action": "If comfortable, place a hand on your heart or rest your hands in your lap. Breathe naturally and say: this is a hard moment, and I can meet it gently."
    },
    {
      "title": "Permission to pause",
      "minutes": 3,
      "action": "Choose one non-urgent task that can wait for three minutes. Sit or stand comfortably without planning your next task. Remind yourself that rest does not need to be earned."
    },
    {
      "title": "A letter to the tired educator",
      "minutes": 10,
      "action": "Write a short letter to yourself after a demanding day. Acknowledge what was difficult before offering encouragement. Avoid turning the letter into another to-do list."
    },
    {
      "title": "From should to could",
      "minutes": 5,
      "action": "Write down three sentences that start with I should. Rewrite each using I could, then choose whether it deserves your time today."
    },
    {
      "title": "Enough for today",
      "minutes": 5,
      "action": "List what you managed today, including invisible care and effort. Choose one realistic stopping point and a phrase that gives you permission to finish."
    },
    {
      "title": "You are not the only one",
      "minutes": 3,
      "action": "Recall a common educator struggle without naming students or colleagues. Remind yourself that difficulty is part of being human, not proof of personal failure."
    },
    {
      "title": "Unclench the school day",
      "minutes": 5,
      "action": "Notice your jaw, shoulders, and hands. Gently soften any area that feels safe to relax. Skip any movement that causes discomfort."
    },
    {
      "title": "Reframe one mistake",
      "minutes": 5,
      "action": "Describe a small mistake in neutral language. Separate what happened from what it says about your worth. Identify one kind, practical next step."
    },
    {
      "title": "A boundary with kindness",
      "minutes": 10,
      "action": "Draft a brief response to a non-urgent request: thank you for thinking of me; I cannot take this on right now. Adapt it to your situation without needing to send it."
    },
    {
      "title": "Meet your inner critic",
      "minutes": 5,
      "action": "Write one critical thought, then ask what concern it might be trying to protect you from. Respond to the concern without accepting the insult."
    },
    {
      "title": "Celebrate quiet effort",
      "minutes": 3,
      "action": "Name one effort no one else may have seen today. Acknowledge it with the words: I noticed, and it mattered."
    }
  ],
  "Bibliotherapy": [
    {
      "title": "A paragraph to come home to",
      "minutes": 5,
      "action": "Choose a familiar book or freely available text. Read one paragraph slowly twice. Pick a phrase that makes you feel a little more grounded."
    },
    {
      "title": "Read a poem twice",
      "minutes": 5,
      "action": "Select a poem you own or can freely access. Read once for meaning and once for rhythm. Notice whether a different line stands out the second time."
    },
    {
      "title": "Borrow a characterâs courage",
      "minutes": 10,
      "action": "Recall a character facing uncertainty. Revisit a short passage if available. Name the strength they used and one small way you could practise it."
    },
    {
      "title": "A page before the screen",
      "minutes": 5,
      "action": "Choose one page of an enjoyable book and read it before checking a non-urgent screen. Notice how your attention feels afterwards."
    },
    {
      "title": "A sentence worth keeping",
      "minutes": 3,
      "action": "Find a sentence in your own reading that feels supportive. Note its source and write, in your own words, why you want to remember it."
    },
    {
      "title": "Rewrite the difficult chapter",
      "minutes": 10,
      "action": "Think of a fictional character having a hard day. Write a short alternative scene in which someone offers them support. Notice the kind of care you chose."
    },
    {
      "title": "Read for delight",
      "minutes": 10,
      "action": "Choose a few pages for pleasure rather than professional development. Let yourself stop, skip, or change the text if it is not what you need."
    },
    {
      "title": "A story of belonging",
      "minutes": 10,
      "action": "Read or recall a story that reflects part of your culture or experience. Name a detail that made you feel recognised, without needing to explain it to anyone."
    },
    {
      "title": "A dialogue with a page",
      "minutes": 5,
      "action": "Read a short passage and write one question you would ask its narrator. Imagine a compassionate answer, keeping it separate from the authorâs actual words."
    },
    {
      "title": "Notice a turning point",
      "minutes": 10,
      "action": "Revisit a story in which something changes for the better. What made the change possible: support, time, a boundary, or a choice? Reflect without comparing your pace."
    },
    {
      "title": "Create a comfort reading shelf",
      "minutes": 5,
      "action": "List three texts you might return to on a difficult day. These can be poems, stories, essays, or a treasured letter. Choose one to keep within reach."
    },
    {
      "title": "Read a little aloud",
      "minutes": 3,
      "action": "If comfortable and private, read a short passage aloud or silently mouth the words. Notice the pace and sound, rather than aiming for a performance."
    }
  ],
  "Gratitude": [
    {
      "title": "Three small good things",
      "minutes": 5,
      "action": "Name three specific things that went gently or well today, however ordinary. For each, note what helped it happen. There is no need to ignore what was hard."
    },
    {
      "title": "An unsent thank-you",
      "minutes": 5,
      "action": "Write a few lines to someone whose care has mattered. Describe one specific action and its impact. Sending the note is entirely optional."
    },
    {
      "title": "Savour your first sip",
      "minutes": 3,
      "action": "Take a sip of a drink that is comfortable for you. Notice its temperature, taste, and the pause it offers. Appreciate one ordinary part of the moment."
    },
    {
      "title": "Notice a colleagueâs care",
      "minutes": 3,
      "action": "Recall a small act of care from a colleague. Describe it privately without names or identifying details, or thank them if that feels right."
    },
    {
      "title": "A small classroom bright spot",
      "minutes": 5,
      "action": "Recall a moment of curiosity, humour, or connection in your teaching. Write what it meant to you without recording any studentâs identifying details."
    },
    {
      "title": "Thank your past self",
      "minutes": 3,
      "action": "Notice one thing your past self did that helped today: preparing a meal, asking for help, or simply continuing. Offer yourself a sentence of thanks."
    },
    {
      "title": "Appreciate an everyday object",
      "minutes": 3,
      "action": "Choose a familiar object that supports your day. Notice its details and consider the people or materials that made its usefulness possible."
    },
    {
      "title": "A gratitude walk",
      "minutes": 10,
      "action": "Move along a safe, accessible route or look around from your seat. Notice three things that support your daily life and quietly acknowledge each."
    },
    {
      "title": "A cultural gift",
      "minutes": 5,
      "action": "Recall a tradition, saying, food, song, or practice that has supported you. Write what you value about it in your own words."
    },
    {
      "title": "The support around you",
      "minutes": 5,
      "action": "Map three sources of support: a person, a place, a practice, or a service. Notice which one you might gently reconnect with."
    },
    {
      "title": "Savour a good memory",
      "minutes": 5,
      "action": "Choose a memory that feels comfortable to revisit. Recall a colour, a sound, and a feeling. Stop or choose a different memory if it becomes uncomfortable."
    },
    {
      "title": "A week of small wonders",
      "minutes": 10,
      "action": "Look back over your week and collect five small things you appreciated. Circle one you would like to make room for again, without making it an obligation."
    }
  ],
  "Culture": [
    {
      "title": "A greeting from home",
      "minutes": 3,
      "action": "Recall a greeting in a language or community that feels like home. Say or write it privately and notice the warmth or memories it carries. Sharing with a trusted person is optional."
    },
    {
      "title": "A tradition that restores",
      "minutes": 5,
      "action": "Choose a personal, family, or community tradition that helps you pause. Write what it offers you, and one gentle way to adapt it to your current life."
    },
    {
      "title": "The story behind a comforting meal",
      "minutes": 5,
      "action": "Think of a meal that brings comfort. Recall its sounds, scents, and the care around it. Describe what it means without naming people or sharing identifying details."
    },
    {
      "title": "A song that carries you",
      "minutes": 3,
      "action": "Recall or listen to a few minutes of a song that matters to you. Notice one feeling or memory it brings. You can enjoy it privately; no performance is needed."
    },
    {
      "title": "An object with a story",
      "minutes": 5,
      "action": "Choose an everyday object connected to your history or community. Write a few lines about its meaning. Keep private any detail that belongs to someone else."
    },
    {
      "title": "Listening without fixing",
      "minutes": 10,
      "action": "If someone you trust is available and willing, invite them to share one small part of their day. Listen without offering solutions, then thank them. If alone, reflect on a time you felt genuinely heard."
    },
    {
      "title": "A saying worth keeping",
      "minutes": 3,
      "action": "Recall a saying in any language that has offered comfort. Write your own interpretation and how it might support you during an academic week."
    },
    {
      "title": "Many ways to belong",
      "minutes": 5,
      "action": "Name three communities or identities you choose for yourself, within or beyond academia. Notice one place where you feel you can be more fully yourself."
    },
    {
      "title": "An invitation, without obligation",
      "minutes": 5,
      "action": "Draft a gentle invitation to tea, a walk, or a short conversation with a trusted colleague. Include room for them to decline. Sending it is optional."
    },
    {
      "title": "A small story circle",
      "minutes": 10,
      "action": "Privately write a short story about a practice that has supported you. If you choose to share with a willing friend or colleague, agree to listen without comparison. Do not include names or identifying details."
    }
  ]
}
CATEGORIES = ["Nature", "Compassion", "Bibliotherapy", "Gratitude", "Culture"]
BADGES = [
    ("Self-Care Starter", "Complete your first quest in any pathway."),
    ("Nature Explorer", "Explore nature-based quests."),
    ("Compassion Champion", "Practise self-compassion quests."),
    ("Reflective Scholar", "Explore bibliotherapy quests."),
    ("Flourishing Faculty", "Complete gratitude and wellbeing quests."),
    ("Story Keeper", "Engage with stories and reading."),
    ("Heritage Champion", "Explore culture-based quests."),
]
CIRCLES = [
    ("Early Career", "A supportive space for educators navigating the early stages of their academic careers."),
    ("Research and Wellness", "Share ways to make room for wellbeing alongside research responsibilities."),
    ("Work-Life Balance", "Reflect on boundaries, care responsibilities and sustainable routines."),
    ("Contract and Guest Faculty", "A peer space for the experiences and contributions of contract and guest faculty."),
]

st.set_page_config(page_title="CARE-WISE", page_icon="🌿", layout="wide")

def db():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.execute("""CREATE TABLE IF NOT EXISTS checkins (
        id INTEGER PRIMARY KEY AUTOINCREMENT, participant_id TEXT, saved_at TEXT,
        stress INTEGER, energy INTEGER, mood TEXT, reflection TEXT)""")
    conn.execute("""CREATE TABLE IF NOT EXISTS quest_progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT, participant_id TEXT, quest_key TEXT,
        category TEXT, title TEXT, completed_at TEXT, reflection TEXT, feeling TEXT,
        UNIQUE(participant_id, quest_key))""")
    conn.execute("""CREATE TABLE IF NOT EXISTS settings (
        participant_id TEXT PRIMARY KEY, peak_week INTEGER DEFAULT 0)""")
    conn.commit()
    return conn

conn = db()
st.markdown("""
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');
:root { --green:#25483d; --sage:#53665c; --cream:#fffaf3; --paper:#f7f5ef; --peach:#f3e6d9; --line:#e1e2d8; }
html, body, [class*="css"] { font-family:'DM Sans',sans-serif; }
.stApp { background:#f8f7f2; color:#25483d; }
h1,h2,h3 { font-family:'Playfair Display',serif !important; color:#25483d !important; }
[data-testid="stSidebar"] { background:#f1f0e8; }
[data-testid="stMetric"] { background:#fffdf9; border:1px solid var(--line); padding:16px; border-radius:16px; }
div.stButton > button { border-radius:12px; border:1px solid #cbd4c8; color:#25483d; background:#fffdf9; }
div.stButton > button:hover { border-color:#25483d; color:#25483d; }
.cw-card { background:#fffdf9; border:1px solid #e1e2d8; border-radius:18px; padding:20px; margin:8px 0 14px 0; }
.cw-peach { background:#f3e6d9; border:1px solid #e5d8ca; border-radius:18px; padding:22px; }
.small-muted { color:#65766c; font-size:0.92rem; }
</style>
""", unsafe_allow_html=True)

def participant():
    if "participant_id" not in st.session_state:
        st.session_state.participant_id = "DEMO-001"
    return st.session_state.participant_id

def completed_rows():
    return pd.read_sql_query("SELECT * FROM quest_progress WHERE participant_id=? ORDER BY completed_at DESC",
                             conn, params=(participant(),))

def completed_count(category=None):
    df = completed_rows()
    if category:
        return int((df["category"] == category).sum()) if not df.empty else 0
    return len(df)

def save_quest(category, quest, reflection, feeling):
    key = f"{category}::{quest['title']}"
    conn.execute("""INSERT OR IGNORE INTO quest_progress
        (participant_id, quest_key, category, title, completed_at, reflection, feeling)
        VALUES (?,?,?,?,?,?,?)""",
        (participant(), key, category, quest["title"], datetime.now().isoformat(timespec="seconds"), reflection, feeling))
    conn.commit()

def header():
    st.markdown("<div style='display:flex;align-items:center;gap:12px'><div style='font-size:32px'>🌿</div><div><div style='font-size:12px;letter-spacing:2px;color:#65766c'>WELLBEING FOR WOMEN IN HIGHER EDUCATION</div><h1 style='margin:0'>CARE-WISE</h1></div></div>", unsafe_allow_html=True)
    st.caption("A little space for the women behind the work.")

header()
with st.sidebar:
    st.markdown("## 🌿 CARE-WISE")
    st.caption("A little space for you")
    page = st.radio("Navigate", ["Today", "Explore", "My Journey", "Circles", "Insights", "Settings"], label_visibility="collapsed")
    st.divider()
    st.caption("Participant workspace")
    pid = st.text_input("Participant ID", value=participant(), help="Use a pseudonymous ID for this local demonstration.")
    if pid.strip():
        st.session_state.participant_id = pid.strip()

pid = participant()
done = completed_count()
if page == "Today":
    st.markdown(f"## Good day, Ananya.")
    st.caption(f"{date.today().strftime('%A, %d %B %Y')} · A little space for you")
    st.markdown(f"""<div class='cw-peach'><h2 style='margin-top:0'>🌱 {done} days of care</h2>
    <p style='font-size:1.1rem'>A growing collection, never a streak. Missing a day changes nothing.</p>
    <p class='small-muted'>One day counts when you complete a quest or check in. This Streamlit version stores demonstration data in a local SQLite database on this computer.</p></div>""", unsafe_allow_html=True)
    st.write("")
    a,b = st.columns(2)
    with a:
        st.markdown("<div class='cw-card'><h3>Today's gentle invitation</h3><h2>Speak like someone you love</h2><p>Make room for a kinder response to a difficult teaching day.</p></div>", unsafe_allow_html=True)
        if st.button("Explore today's quest", use_container_width=True):
            st.session_state["page_override"] = "Explore"
            st.rerun()
    with b:
        st.markdown("<div class='cw-card'><h3>Peak Week</h3><p>During demanding academic periods, make space for shorter quests.</p></div>", unsafe_allow_html=True)
        st.toggle("Peak Week", key="peak_toggle", value=False, help="In this starter version, use Settings to record a local preference.")
    st.subheader("Weekly check-in")
    with st.form("weekly_checkin"):
        c1,c2 = st.columns(2)
        stress = c1.slider("Stress today", 1, 5, 3, help="1 = low, 5 = high")
        energy = c2.slider("Energy today", 1, 5, 3, help="1 = low, 5 = high")
        mood = st.selectbox("How are you feeling?", ["Calm","Hopeful","Tired","Overwhelmed","Content","Anxious","Mixed","Other"])
        reflection = st.text_area("Anything you'd like to note? (Optional)")
        submitted = st.form_submit_button("Save weekly check-in")
        if submitted:
            conn.execute("INSERT INTO checkins(participant_id,saved_at,stress,energy,mood,reflection) VALUES(?,?,?,?,?,?)",
                         (pid, datetime.now().isoformat(timespec="seconds"), stress, energy, mood, reflection))
            conn.commit()
            st.success("Your check-in has been saved on this computer.")
    st.caption("CARE-WISE is a wellbeing and reflection tool, not a clinical service.")

elif page == "Explore":
    st.title("Explore")
    st.write("Choose a pathway that feels right today. You can pause, skip or return whenever you wish.")
    peak = st.session_state.get("peak_toggle", False)
    selected_cat = st.selectbox("Choose a pathway", ["All pathways"] + CATEGORIES)
    cats = CATEGORIES if selected_cat == "All pathways" else [selected_cat]
    for cat in cats:
        items = QUESTS.get(cat, [])
        if peak:
            items = [q for q in items if q["minutes"] <= 3]
        st.markdown(f"### {cat}")
        for q in items:
            with st.expander(f"{q['title']} · {q['minutes']} min"):
                st.write(q["action"])
                with st.form(f"quest_{cat}_{q['title']}"):
                    reflection = st.text_area("Your reflection (optional)", key=f"ref_{cat}_{q['title']}")
                    feeling = st.selectbox("How did this feel?", ["Calmer","Refreshed","Inspired","No noticeable change"], key=f"feel_{cat}_{q['title']}")
                    if st.form_submit_button("Mark quest complete · +20 care points"):
                        save_quest(cat, q, reflection, feeling)
                        st.success("Quest saved. Thank you for making a little room for yourself.")
                        st.rerun()

elif page == "My Journey":
    st.title("My Journey")
    st.write("Your progress is a collection, never a streak.")
    st.metric("Quests completed", done)
    st.metric("Care points", done * 20)
    df = completed_rows()
    st.subheader("Your badges")
    cols = st.columns(2)
    for i,(name,rule) in enumerate(BADGES):
        earned = (done >= 1 if i == 0 else completed_count(CATEGORIES[(i-1)%len(CATEGORIES)]) >= 1)
        with cols[i%2]:
            st.markdown(f"<div class='cw-card'><h3>{'🏅' if earned else '🔒'} {name}</h3><p>{rule}</p><small>{'Earned' if earned else 'Not yet earned'}</small></div>", unsafe_allow_html=True)
    st.subheader("Recent activity")
    if df.empty:
        st.info("Your completed quests will appear here.")
    else:
        st.dataframe(df[["completed_at","category","title","feeling"]], use_container_width=True, hide_index=True)

elif page == "Circles":
    st.title("Circles")
    st.write("Peer connection is voluntary. Share only what feels comfortable.")
    st.info("Ground rules: voluntary sharing · consent for photos · respect across religion, caste and region · no identifying student or colleague details.")
    for name,desc in CIRCLES:
        with st.expander(name):
            st.write(desc)
            if st.button(f"Express interest: {name}", key=f"join_{name}"):
                st.success(f"Interest noted locally for {name}. No message is sent to other participants.")
    st.subheader("Culture Sharing Circle")
    st.write("A voluntary space for festivals, family rituals, women's wisdom and everyday cultural practices.")
    theme = st.selectbox("Choose a reflection theme", ["A tradition I value","A family ritual","A saying or story","A practice of care","A celebration or festival"])
    note = st.text_area("Your private reflection (do not include identifying details)")
    if st.button("Save private reflection"):
        st.session_state["culture_note"] = {"theme":theme,"note":note}
        st.success("Saved in this session only.")

elif page == "Insights":
    st.title("Insights")
    st.write("A private view of your own check-ins and activity.")
    checks = pd.read_sql_query("SELECT saved_at,stress,energy,mood FROM checkins WHERE participant_id=? ORDER BY saved_at",
                               conn, params=(pid,))
    if checks.empty:
        st.info("Your check-in trends will appear after you save a weekly check-in.")
    else:
        st.line_chart(checks.set_index("saved_at")[["stress","energy"]])
        st.dataframe(checks, use_container_width=True, hide_index=True)
    st.metric("Quests completed", done)
    st.metric("Care points", done*20)
    st.caption("This is an individual view. Institutional reporting and privacy-preserving aggregation are not yet connected in this local starter.")

elif page == "Settings":
    st.title("Settings")
    st.subheader("Academic peak periods")
    st.write("The Figma version includes date-based peak periods. This first Streamlit build provides a simple manual toggle; date scheduling will be added in the next iteration.")
    peak = st.toggle("Enable Peak Week", key="settings_peak")
    st.caption("When enabled, Explore filters quests to 3 minutes or less.")
    st.subheader("Data and privacy")
    st.warning("This starter stores information in a local SQLite file on this computer. It is not yet a secure multi-user cloud deployment. Do not enter sensitive or identifiable health information.")
    if st.button("Delete this participant's local records"):
        conn.execute("DELETE FROM checkins WHERE participant_id=?", (pid,))
        conn.execute("DELETE FROM quest_progress WHERE participant_id=?", (pid,))
        conn.commit()
        st.success("Local records for this participant ID deleted.")
