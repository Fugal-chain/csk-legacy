// ── Extended CSK content — seasons, rivalries, great matches, fan culture, Roar 2026.
// Sources: en.wikipedia.org/wiki/Chennai_Super_Kings, ESPNcricinfo, iplt20.com (verified Dec 2025).
// This is the single source of truth for the multi-page legacy site.

/* ─────────────────────────── SEASON-BY-SEASON ─────────────────────────── */

export type Season = {
  year: string;
  finish: string; // e.g. "Champions", "Runners-up", "Banned"
  tag: "champions" | "runner" | "playoff" | "league" | "banned";
  captain: string;
  story: string;
  topRun?: string;
  topWkt?: string;
};

export const SEASONS: Season[] = [
  { year: "2008", finish: "Runners-up", tag: "runner", captain: "MS Dhoni", story: "Lost the inaugural final to Rajasthan Royals off the last ball. The heartbreak that started a dynasty.", topRun: "Hayden", topWkt: "Gony" },
  { year: "2009", finish: "Semi-final", tag: "playoff", captain: "MS Dhoni", story: "Tournament moved to South Africa; CSK reached the semis but fell to the Royal Challengers.", topRun: "Raina", topWkt: "Balaji" },
  { year: "2010", finish: "Champions", tag: "champions", captain: "MS Dhoni", story: "Maiden IPL title — beat Mumbai Indians by 22 runs at DY Patil. Then conquered the world: 2010 Champions League T20.", topRun: "Murali Vijay", topWkt: "Morkel" },
  { year: "2011", finish: "Champions", tag: "champions", captain: "MS Dhoni", story: "Back-to-back. Demolished RCB by 58 runs at Chepauk. Vijay's blistering 95 lit up the final.", topRun: "Murali Vijay", topWkt: "Bollinger" },
  { year: "2012", finish: "Runners-up", tag: "runner", captain: "MS Dhoni", story: "Third straight final, but KKR chased it down. Still the most consistent side in the league.", topRun: "Raina", topWkt: "Bravo" },
  { year: "2013", finish: "Runners-up", tag: "runner", captain: "MS Dhoni", story: "Topped the table; Bravo's 32 wickets won the Purple Cap (still a CSK record). Fell to MI in the final.", topRun: "Raina", topWkt: "Bravo (32 — Purple Cap)" },
  { year: "2014", finish: "Qualifier 2", tag: "playoff", captain: "MS Dhoni", story: "Knocked out in the playoffs at home — but lifted a second Champions League T20 with Raina as Man of the Series.", topRun: "Raina", topWkt: "Ashwin" },
  { year: "2015", finish: "Runners-up", tag: "runner", captain: "MS Dhoni", story: "Reached a sixth final in eight years. Lost to MI — then came the two-year storm.", topRun: "Smith", topWkt: "Ashwin" },
  { year: "2016", finish: "Suspended", tag: "banned", captain: "—", story: "Suspended for two seasons. The Yellow Army waited. The bond only deepened in the silence.", },
  { year: "2017", finish: "Suspended", tag: "banned", captain: "—", story: "Year two of exile. Dhoni & Co. scattered to other teams. Chepauk stayed yellow in spirit.", },
  { year: "2018", finish: "Champions", tag: "champions", captain: "MS Dhoni", story: "The greatest comeback. Title on return — Watson's bloodied, unbeaten 117 in the final vs SRH at Wankhede.", topRun: "Watson", topWkt: "Bravo" },
  { year: "2019", finish: "Runners-up", tag: "runner", captain: "MS Dhoni", story: "Within one run of a sixth title — lost the final thriller to Mumbai by a single run.", topRun: "Faf", topWkt: "Tahir (Purple Cap)" },
  { year: "2020", finish: "7th — missed playoffs", tag: "league", captain: "MS Dhoni", story: "The only season CSK ever missed the playoffs. A rare off-year in the UAE bubble.", topRun: "Faf (449)", topWkt: "Chahar" },
  { year: "2021", finish: "Champions", tag: "champions", captain: "MS Dhoni", story: "Fourth IPL crown — beat KKR by 27 runs in Dubai. Gaikwad's Orange Cap announced a new star.", topRun: "Gaikwad (Orange Cap)", topWkt: "Hazlewood" },
  { year: "2022", finish: "9th", tag: "league", captain: "Jadeja → Dhoni", story: "A transitional year; Jadeja handed back the captaincy to Dhoni mid-season. Rebuilding.", topRun: "Gaikwad", topWkt: "Theekshana" },
  { year: "2023", finish: "Champions", tag: "champions", captain: "MS Dhoni", story: "Record-equalling FIFTH title — Jadeja's last-ball four off Mohit Sharma vs Gujarat Titans in Ahmedabad.", topRun: "Gaikwad", topWkt: "Pathirana" },
  { year: "2024", finish: "Playoffs", tag: "playoff", captain: "Gaikwad", story: "Dhoni hands the armband to Ruturaj Gaikwad. A new generation takes the wheel; narrowly missed the top four.", topRun: "Gaikwad", topWkt: "Pathirana" },
  { year: "2025", finish: "Rebuild", tag: "league", captain: "Gaikwad / Dhoni", story: "A reset season. Young core blooded around the evergreen Thala as CSK reload for another charge.", topRun: "Gaikwad", topWkt: "Pathirana" },
];

/* ─────────────────────────── RIVALRIES / HEAD-TO-HEAD ─────────────────────────── */

export type Rivalry = {
  opp: string;
  short: string;
  tagline: string;
  body: string;
  accent: "yellow" | "blue" | "clay";
  stat: string;
};

export const RIVALRIES: Rivalry[] = [
  {
    opp: "Mumbai Indians",
    short: "MI",
    tagline: "El Clásico of the IPL",
    body: "The two most successful franchises, five titles each. Three finals between them (2010, 2013, 2015, 2019) — Mumbai edged the 2019 final by a single run, CSK won the first in 2010. No rivalry in the league carries more weight.",
    accent: "blue",
    stat: "5 vs 5 titles",
  },
  {
    opp: "Royal Challengers",
    short: "RCB",
    tagline: "The Cauldron Derby",
    body: "Chepauk vs Chinnaswamy, two of the loudest grounds in the game. CSK beat RCB in the 2011 final and have held a strong head-to-head edge across the years — a fixture the Yellow Army circles every season.",
    accent: "clay",
    stat: "2011 final won",
  },
  {
    opp: "Kolkata Knight Riders",
    short: "KKR",
    tagline: "The Finals Foes",
    body: "Two finals, split honours: KKR won 2012, CSK answered in 2021 in Dubai. High-stakes knockouts have defined this matchup more than any league fixture.",
    accent: "yellow",
    stat: "1–1 in finals",
  },
];

/* ─────────────────────────── GREATEST MATCHES ─────────────────────────── */

export type GreatMatch = {
  year: string;
  title: string;
  result: string;
  story: string;
  hero: string;
};

export const GREAT_MATCHES: GreatMatch[] = [
  {
    year: "2018",
    title: "Watson's Bloodied Hundred",
    result: "CSK beat SRH — IPL Final, Wankhede",
    story: "First season back from a two-year ban. Shane Watson, knee gashed and bleeding through his whites, refused to retire hurt and instead smashed an unbeaten 117 to win the title. The defining image of CSK's return from exile.",
    hero: "Shane Watson 117*",
  },
  {
    year: "2023",
    title: "Jadeja's Last-Ball Four",
    result: "CSK beat Gujarat Titans — IPL Final, Ahmedabad",
    story: "Rain-hit, reduced to 15 overs, four needed off two balls. Ravindra Jadeja launched Mohit Sharma over the rope and then ran the winning single — a record-equalling fifth title sealed off the final delivery.",
    hero: "Jadeja — 4 & a single",
  },
  {
    year: "2008",
    title: "The Last-Ball Heartbreak",
    result: "Rajasthan Royals beat CSK — Inaugural Final",
    story: "The very first IPL final went to the last ball, and CSK fell agonisingly short to Shane Warne's Rajasthan. The defeat that forged the steel of a dynasty.",
    hero: "The origin scar",
  },
  {
    year: "2019",
    title: "One Run From Glory",
    result: "MI beat CSK — IPL Final, Hyderabad",
    story: "The closest final in IPL history. CSK needed two off the last ball; Malinga trapped Shardul lbw with the final delivery and Mumbai won by a single run. Heartbreak by the narrowest margin imaginable.",
    hero: "Lost by 1 run",
  },
  {
    year: "2011",
    title: "Vijay's Final Masterclass",
    result: "CSK beat RCB — IPL Final, Chepauk",
    story: "Back-to-back champions on home soil. Murali Vijay's explosive 95 set up a 58-run demolition of RCB in front of a delirious Chepauk crowd — the high noon of the early Yellow Dynasty.",
    hero: "Murali Vijay 95",
  },
];

/* ─────────────────────────── FAN CULTURE ─────────────────────────── */

export type FanFact = { value: string; label: string; foot: string };

export const FAN_FACTS: FanFact[] = [
  { value: "Whistle Podu", label: "The war cry", foot: "Tamil for 'blow the whistle' — the sound of Chepauk" },
  { value: "Yellow Army", label: "The fanbase", foot: "Among the most loyal & largest in world franchise sport" },
  { value: "Fortress", label: "Chepauk, Chennai", foot: "M. A. Chidambaram Stadium — a genuine home advantage" },
  { value: "#1", label: "Most-followed IPL team", foot: "Tens of millions across social platforms" },
];

export type FanMoment = { title: string; body: string };

export const FAN_MOMENTS: FanMoment[] = [
  {
    title: "Whistle Podu",
    body: "Not a slogan — an instruction. When Chepauk blows its whistles in unison the noise becomes a wall, a home advantage you can hear from the car park. It is the single most recognisable fan ritual in Indian cricket.",
  },
  {
    title: "Yellove",
    body: "The Yellow Army travels. From Chepauk to Dubai to Ahmedabad, away grounds turn yellow when CSK arrive. Neutral cities adopt them; their fanbase is genuinely pan-Indian, built on loyalty through the two-year exile.",
  },
  {
    title: "Thala for a reason",
    body: "Dhoni's connection with the crowd transcends results. The roar that greets him walking out — even in opposition cities — is unmatched in the league. The man and the fans are one institution.",
  },
  {
    title: "The Loyalty Test",
    body: "When CSK were suspended for two years, the fanbase didn't fade — it grew. The comeback title in 2018 felt like a collective reward for a faith that never wavered. That is the bond that defines the Yellow Army.",
  },
];

/* ─────────────────────────── ROAR 2026 ─────────────────────────── */

export type RoarPoint = { k: string; v: string };

export const ROAR_2026 = {
  kicker: "The Next Chapter",
  title: "ROAR 2026",
  lede: "Eighteen years in, the Lion isn't done. Roar 2026 is the rallying call for the next era of the Yellow Army — a new generation around the eternal core, chasing an unprecedented sixth crown.",
  pillars: [
    { k: "New Guard", v: "Ruturaj Gaikwad leads a young core — Pathirana's slingshot pace, the next wave of CSK academy talent." },
    { k: "Eternal Thala", v: "MS Dhoni, the soul of the franchise, mentoring the transition and still igniting Chepauk on demand." },
    { k: "The Sixth Star", v: "Five and counting. The whole machine is now pointed at a record-breaking sixth IPL title." },
    { k: "Fortress Reloaded", v: "Chepauk back to full roar — the Yellow Army louder than ever for the 2026 charge." },
  ] as RoarPoint[],
  countdownLabel: "Road to the 2026 season",
};

/* ─────────────────────────── WHY THE BEST ─────────────────────────── */

export const WHY_BEST: { n: string; head: string; body: string }[] = [
  { n: "01", head: "Unmatched consistency", body: "12 playoff qualifications and 10 finals — more than any franchise in IPL history. CSK don't just win titles; they are always there." },
  { n: "02", head: "The captaincy", body: "MS Dhoni's 59%+ win rate as captain is the gold standard. Calm, ruthless, and tactically peerless under the lights." },
  { n: "03", head: "Loyalty over churn", body: "While others rebuild every auction, CSK retain a core for years. Trust breeds the chemistry that wins knockouts." },
  { n: "04", head: "The comeback gene", body: "Banned for two years and returned to win the very next title. No franchise has a stronger story of resilience." },
  { n: "05", head: "The twelfth man", body: "The Yellow Army and Fortress Chepauk are a competitive weapon — a home advantage measured in decibels." },
];
