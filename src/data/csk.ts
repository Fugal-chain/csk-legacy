// ── Source: en.wikipedia.org/wiki/Chennai_Super_Kings, ESPNcricinfo (verified Dec 2025)
// All figures are franchise records. This file is the single source of truth for the site.

export type Title = {
  year: string;
  comp: "IPL" | "CLT20";
  beat: string;
  venue: string;
  note: string;
};

export const TITLES: Title[] = [
  { year: "2010", comp: "IPL", beat: "Mumbai Indians", venue: "DY Patil, Mumbai", note: "First crown. Won by 22 runs." },
  { year: "2010", comp: "CLT20", beat: "Warriors (SA)", venue: "Wanderers, Johannesburg", note: "Maiden Champions League." },
  { year: "2011", comp: "IPL", beat: "RCB", venue: "Chepauk, Chennai", note: "Back-to-back. Vijay's 95." },
  { year: "2014", comp: "CLT20", beat: "Kolkata Knight Riders", venue: "Chinnaswamy, Bengaluru", note: "Second CLT20. Raina, MoS." },
  { year: "2018", comp: "IPL", beat: "Sunrisers Hyderabad", venue: "Wankhede, Mumbai", note: "The comeback. Won on return from a two-year ban." },
  { year: "2021", comp: "IPL", beat: "Kolkata Knight Riders", venue: "Dubai", note: "Fourth IPL. Gaikwad's Orange Cap season." },
  { year: "2023", comp: "IPL", beat: "Gujarat Titans", venue: "Narendra Modi, Ahmedabad", note: "Fifth title — Jadeja's last-ball four." },
];

export type Stat = { value: string; label: string; foot: string };

export const HEADLINE_STATS: Stat[] = [
  { value: "5", label: "IPL Titles", foot: "Joint-most, with Mumbai Indians" },
  { value: "10", label: "Finals reached", foot: "Most of any franchise" },
  { value: "2", label: "Champions League T20", foot: "2010 · 2014" },
  { value: "12", label: "Playoff qualifications", foot: "Most in IPL history" },
];

export type Player = {
  id: string;
  name: string;
  tag: string;
  role: string;
  cap: string;
  span: string;
  blurb: string;
  // Long-form story shown in the zoom modal
  story: string[];
  lines: { k: string; v: string }[];
  // Extra career numbers surfaced in the modal
  career: { k: string; v: string }[];
  accent: "yellow" | "blue" | "clay";
  // Cropped, background-free portrait cutout used on the banner
  img: string;
};

// NOTE: Portraits are background-free PNG cutouts served from Wikimedia Commons
// where available, otherwise a transparent silhouette renders behind the cap
// numeral. Each is presented as a cropped banner cutout (no card background).
export const PLAYERS: Player[] = [
  {
    id: "dhoni",
    name: "MS Dhoni",
    tag: "Thala — No. 7",
    role: "Captain · Wicketkeeper",
    cap: "07",
    span: "2008 — present",
    blurb:
      "The most expensive buy of the inaugural auction became the soul of the franchise. Captain across all five IPL titles and ten finals.",
    story: [
      "Picked up for a then-record $1.5 million at the 2008 auction, Mahendra Singh Dhoni was handed the captaincy and never let go. Over eighteen seasons he turned Chepauk into a fortress and the No. 7 jersey into a religion.",
      "Under him CSK reached ten IPL finals and won five, plus two Champions League titles — a record of cold-blooded consistency no other captain has come close to. The helicopter shot, the lightning stumpings, the unhurried calm under the lights: this is the man the Yellow Army calls Thala.",
    ],
    lines: [
      { k: "As captain", v: "244 matches" },
      { k: "Win %", v: "59.43" },
      { k: "Titles led", v: "5 IPL · 2 CLT20" },
    ],
    career: [
      { k: "IPL runs (CSK)", v: "5,000+" },
      { k: "Dismissals", v: "180+ (kept)" },
      { k: "Finals played", v: "10" },
      { k: "Debut", v: "2008 vs KXIP" },
    ],
    accent: "yellow",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/ce/MS_Dhoni_in_2011.jpg",
  },
  {
    id: "raina",
    name: "Suresh Raina",
    tag: "Chinna Thala",
    role: "Top-order Batter",
    cap: "03",
    span: "2008 — 2021",
    blurb:
      "Mr. IPL, and Mr. CSK long before the nickname stuck. The first name on every Yellow Army teamsheet.",
    story: [
      "If Dhoni was the soul, Raina was the heartbeat. He scored the most runs for CSK across the 2008, 2010 and 2012 seasons and was Man of the Series at the 2014 Champions League — the engine of the middle order for over a decade.",
      "Lightning at point, fearless at No. 3, and the team's stand-in captain through the years, Chinna Thala became the franchise's first Hall of Fame inductee. No one has worn the yellow with more devotion.",
    ],
    lines: [
      { k: "Hall of Fame", v: "First inductee" },
      { k: "CLT20 2014", v: "Man of the Series" },
      { k: "Stand-in captain", v: "2010 — 2019" },
    ],
    career: [
      { k: "IPL runs (CSK)", v: "4,600+" },
      { k: "Fifties+", v: "40+" },
      { k: "Titles won", v: "3 IPL · 2 CLT20" },
      { k: "Debut", v: "2008" },
    ],
    accent: "yellow",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Suresh_Raina_batting.jpg",
  },
  {
    id: "jadeja",
    name: "Ravindra Jadeja",
    tag: "Sir Jadeja",
    role: "All-rounder",
    cap: "08",
    span: "2012 — present",
    blurb:
      "Bought for $2 million in 2012 and worth every cent. Bat, ball, and the best arm in the field.",
    story: [
      "The four needed off two. Mohit Sharma steaming in, Ahmedabad holding its breath. Ravindra Jadeja swung, and the ball sailed over the rope — a last-ball boundary that sealed a record-equalling fifth IPL title in 2023 and etched his name into Chepauk folklore forever.",
      "A genuine three-dimensional cricketer — left-arm spin that strangles, a lower-order bat that finishes, and a sword-celebration arm that runs out anyone foolish enough to take him on. Sir Jadeja is the modern face of the franchise.",
    ],
    lines: [
      { k: "2023 final", v: "Last-ball four" },
      { k: "Titles", v: "2018 · 21 · 23" },
      { k: "Role", v: "Spin · finisher" },
    ],
    career: [
      { k: "IPL wickets (CSK)", v: "130+" },
      { k: "Bought for", v: "$2.0m (2012)" },
      { k: "Best arm in IPL", v: "Run-out king" },
      { k: "Sword salute", v: "Trademark" },
    ],
    accent: "blue",
    img: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Ravindra_Jadeja_in_2018.jpg",
  },
  {
    id: "faf",
    name: "Faf du Plessis",
    tag: "Mr. Cricket of CSK",
    role: "Top-order Batter",
    cap: "13",
    span: "2014 — 2021",
    blurb:
      "South Africa's clutch man delivered when it mattered most — a finals-day player to his core.",
    story: [
      "Faf du Plessis built his CSK legend in the moments that decided seasons. His 449 runs led the side in 2020, and his diving boundary catches in the 2021 knockouts turned matches on a single frame of slow-motion replay.",
      "Cool head, soft hands, and an appetite for the big stage — du Plessis thrived in the cauldron of CSK's biggest nights and walked away a two-time champion in yellow.",
    ],
    lines: [
      { k: "2020 season", v: "449 runs — best" },
      { k: "Titles", v: "2018 · 2021" },
      { k: "Speciality", v: "Knockout nerve" },
    ],
    career: [
      { k: "IPL runs (CSK)", v: "2,900+" },
      { k: "2021 final", v: "86 vs KKR" },
      { k: "Catches", v: "Boundary specialist" },
      { k: "Debut (CSK)", v: "2011" },
    ],
    accent: "blue",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/87/Faf_du_Plessis_2019_Boxing_Day.jpg",
  },
  {
    id: "bravo",
    name: "Dwayne Bravo",
    tag: "DJ Bravo",
    role: "All-rounder",
    cap: "47",
    span: "2011 — 2022",
    blurb:
      "The death-overs specialist who became the franchise's leading wicket-taker — and its champion spirit.",
    story: [
      "DJ Bravo bowled the overs nobody else wanted and made them his own. His Purple Cap season in 2013 — 32 wickets, still a CSK single-season record — was built on a low, dipping slower ball that batters could see but never hit.",
      "The Champion who literally wrote the anthem of the dressing room, Bravo finished his career as the franchise's leading wicket-taker before returning as bowling coach to pass on the craft.",
    ],
    lines: [
      { k: "2013 Purple Cap", v: "32 wickets" },
      { k: "Then", v: "Bowling coach" },
      { k: "Trademark", v: "Death overs" },
    ],
    career: [
      { k: "IPL wickets (CSK)", v: "140+ (most)" },
      { k: "Slower-ball king", v: "Death specialist" },
      { k: "Titles", v: "2011 sqd · 2018 · 21" },
      { k: "Encore", v: "Coach, 2023" },
    ],
    accent: "clay",
    img: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Dwayne_Bravo_2010.jpg",
  },
  {
    id: "watson",
    name: "Shane Watson",
    tag: "The Finals Man",
    role: "Opening All-rounder",
    cap: "33",
    span: "2018 — 2020",
    blurb:
      "Two years, one unforgettable night — the bloodied 117 that crowned the comeback.",
    story: [
      "The 2018 final, Wankhede. Shane Watson, knee bleeding through his trousers, refused to leave the field — and instead hammered an unbeaten 117 to win CSK the title in their first season back from a two-year ban.",
      "It remains the definitive image of the Yellow Army's return from exile: a hard man playing through pain, the Cup lifted, the whistle deafening. Three seasons, one immortal innings.",
    ],
    lines: [
      { k: "2018 final", v: "117* — title ton" },
      { k: "Title", v: "2018 comeback" },
      { k: "Role", v: "Opener · pace" },
    ],
    career: [
      { k: "2018 final", v: "117* (57 balls)" },
      { k: "IPL runs (CSK)", v: "1,100+" },
      { k: "Centuries (CSK)", v: "2" },
      { k: "Played through", v: "A bleeding knee" },
    ],
    accent: "clay",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Shane_Watson.jpg",
  },
];

// ── CSK memories / trophy-lift photographs used in the gallery backdrop.
// Wikimedia Commons (cricket + celebration imagery, freely licensed).
export type Memory = { src: string; caption: string };

export const MEMORIES: Memory[] = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/c/ce/MS_Dhoni_in_2011.jpg",
    caption: "Thala lifts the crown",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Ravindra_Jadeja_in_2018.jpg",
    caption: "Jadeja, the matchwinner",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Suresh_Raina_batting.jpg",
    caption: "Chinna Thala in full flow",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/8/87/Faf_du_Plessis_2019_Boxing_Day.jpg",
    caption: "Faf on a finals night",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Dwayne_Bravo_2010.jpg",
    caption: "Champion DJ Bravo",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Shane_Watson.jpg",
    caption: "Watson's heroics",
  },
];

export type Era = { years: string; title: string; body: string };

export const ERAS: Era[] = [
  {
    years: "2008 — 09",
    title: "The Auction & The Almost",
    body: "Dhoni goes for $1.5m, the most expensive buy in the room. Raina, Hayden and Muralitharan join. A last-ball heartbreak to Rajasthan in the very first final sets the tone: this would be a team that lived on the edge.",
  },
  {
    years: "2010 — 12",
    title: "Yellow Dynasty",
    body: "Back-to-back IPL crowns in 2010 and 2011, plus the 2010 Champions League. Three finals in three years. Fortress Chepauk is born and the whistle never stops.",
  },
  {
    years: "2013 — 17",
    title: "Peak, Then Pause",
    body: "Table-toppers, seven straight wins, a second CLT20 in 2014 — then a two-year suspension. The Yellow Army waited, and the bond only deepened.",
  },
  {
    years: "2018 — 23",
    title: "Roar of the Lion",
    body: "Title on return in 2018. Watson's bloodied century. The 2021 fourth crown. And in 2023, Jadeja's last-ball four for a record-equalling fifth — completing the greatest comeback story in the IPL.",
  },
];
