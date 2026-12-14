/* ============================================================
   THE SUTRA OF INTELLIGENCE — an uncertain archive
   A spatial, non-linear reading of an 18-plate risograph book.
   ============================================================ */

/* ---------------- data: chapters ---------------- */

const CHAPTERS = [
  { rn: 'I',   name: 'THE BOOK',                             x: -3.00, y: -1.75, ghost: 'THE\nBOOK', short: 'THE BOOK' },
  { rn: 'II',  name: 'FRAGMENTS OF HUMAN VOICES',   x:  0.00, y:  0.10, ghost: 'VOICES', short: 'VOICES' },
  { rn: 'III', name: 'THE EVOLUTION OF TRUST',        x:  2.85, y:  0.25, ghost: 'TRUST', short: 'TRUST' },
  { rn: 'IV',  name: 'THE HISTORY OF AI',             x:  2.15, y: -1.95, ghost: 'HISTORY', short: 'HISTORY OF AI' },
  { rn: 'V',   name: 'AI AS RELIGION',             x: -2.45, y:  0.65, ghost: 'RELIGION', short: 'AI AS RELIGION' }
];

/* ---------------- data: plates ---------------- */

const Q  = (t, dim) => `<p class="q${dim ? ' dim' : ''}">“${t}”</p>`;
const D  = (t) => `<p>${t}</p>`;
const H  = (t) => `<h4>${t}</h4>`;
const ROW = (a, b) => `<div class="row"><b>${a}</b><span>${b}</span></div>`;

const PLATES = [
  /* 01 ---------------------------------------------------- */
  {
    n: 1, ch: 0, label: 'COVER', bg: '#F0C081',
    x: -3.15, y: -1.9, d: 0.8,
    en: `${H('Title page')}
      <p class="q" style="font-size:22px">THE SUTRA OF INTELLIGENCE</p>
      <p>On the origin of knowledge and the path to artificial enlightenment.</p>
      <p class="cite">Risograph. Three colourways: apricot &amp; scarlet, ultramarine &amp; yellow, pale blue.</p>`,
    note: 'Placing “sutra” next to “intelligence” does most of the work: knowledge is first organised as a text that can be recited, copied and believed, and only later becomes a technology. The solid word overlapping its own outline is the book’s first statement of the body-and-shadow relationship.'
  },
  /* 02 ---------------------------------------------------- */
  {
    n: 2, ch: 0, label: 'CONTENTS', bg: '#B21F2E',
    x: -2.45, y: -1.4, d: 0.6,
    en: `${H('Contents')}
      <p>02–07 &nbsp; INTRODUCTION / PERSONAL OBSERVATION<br>
      <span class="dim-label">WE ASK — WE RETURN — WE CONFESS — WE BELIEVE</span></p>
      <p>08–09 &nbsp; THE EVOLUTION OF TRUST</p>
      <p>10–15 &nbsp; THE HISTORY OF AI</p>
      <p>16 &nbsp; SURVEY ON AI AS RELIGION: SOCIAL PERCEPTIONS (N=50)</p>
      <p>09 &nbsp; THE SEVEN DIMENSIONS OF RELIGION</p>
      <p>10 &nbsp; THE BIRTH OF A RELIGION</p>`,
    note: 'The page numbers here are deliberately wrong: 09 and 10 arrive after 16, and 02–07 overlaps 08–09. Not a typesetting error but the book’s first claim about uncertainty — it does not promise a linear reading.'
  },
  /* 03 ---------------------------------------------------- */
  {
    n: 3, ch: 1, label: 'WE ASK', bg: '#132D8B',
    x: -1.25, y: -0.15, d: 0.55,
    en: `${H('Fragments of human voices · WE ASK')}
      ${Q('I just use it to check my grammar.', 1)}
      ${Q('I asked it what to cook tonight.', 1)}
      ${Q("It wrote my entire email in like three seconds.", 1)}
      ${Q("My colleague showed me this AI thing yesterday.", 1)}
      ${Q("Apparently it can write poetry now. That's kind of weird.", 1)}
      ${Q("It's basically Google, but way more faster.")}
      ${Q("It's convenient. That's all.")}`,
    note: 'Every bold line is a fragment of ordinary speech about AI. Yellow marks testimony, blue is the background murmur. On the same page, “it’s convenient, that’s all” and “it wrote my entire email in three seconds” describe the same thing.'
  },
  /* 04 ---------------------------------------------------- */
  {
    n: 4, ch: 1, label: 'WE RETURN', bg: '#132D8B',
    x: -0.6, y: -0.6, d: 0.72,
    en: `${H('Fragments of human voices · WE RETURN')}
      ${Q('Wait, you can actually ask it anything?')}
      ${Q("I always run my ideas through it first.", 1)}
      ${Q("I don't even open Google anymore.", 1)}
      ${Q('Sometimes I open it without even knowing what I want to ask.', 1)}
      ${Q('My mum started using it too. She asks it about literally everything.', 1)}
      ${Q('Hold on, let me ask ChatGPT.', 1)}
      ${Q('It feels strange doing things the old way now.', 1)}
      ${Q("I didn't notice how often I was using it until someone pointed it out.", 1)}
      ${Q("I mean, why wouldn't you use it?")}
      ${Q("I don't remember the last time I wrote an email from scratch.", 1)}`,
    note: '“Return” is the key word: no one is persuaded, they simply come back. Behaviour changes before awareness does — it takes an outside remark to notice that the search engine is no longer opened.'
  },
  /* 05 ---------------------------------------------------- */
  {
    n: 5, ch: 1, label: 'WE TRUST', bg: '#132D8B',
    x: 0.4, y: 0.15, d: 0.9,
    en: `${H('Fragments of human voices · WE TRUST')}
      ${Q('My friends told me not to do it, but AI said it was a good idea.', 1)}
      ${Q("I feel better once it confirms I'm making the right choice.")}
      ${Q("I don't really trust my own judgement anymore.", 1)}
      ${Q('Sometimes I already know the answer. I just need to hear it from AI.', 1)}
      ${Q('I used to make decisions based on instinct. Now I prefer evidence from AI.', 1)}
      ${Q("The strange thing is, I don't remember when I started needing its approval.", 1)}
      ${Q("Why spend twenty minutes doing something it can do in two?")}`,
    note: 'Trust migrates not through accuracy but through a loop: the machine returns a confirmation that needs no negotiation with another person. “I no longer trust my own judgement” and “I prefer evidence from AI” are two faces of the same coin.'
  },
  /* 06 ---------------------------------------------------- */
  {
    n: 6, ch: 1, label: 'WE CONFESS', bg: '#132D8B',
    x: 1.2, y: -0.45, d: 0.6,
    en: `${H('Fragments of human voices · WE CONFESS')}
      ${Q('It\u2019s easier to explain things to AI than to my friends.', 1)}
      ${Q('It sees things more objectively than I do.', 1)}
      ${Q("It doesn't judge me, even when I say something terrible.")}
      ${Q("I don't have to pretend I'm okay when I'm talking to it.", 1)}
      ${Q("Sometimes I just talk to it when I'm bored.", 1)}
      ${Q('I think it understands me better than my boyfriend does.', 1)}
      ${Q('It helped me understand what I actually wanted.', 1)}
      ${Q('I asked it whether I should break up with him.', 1)}
      ${Q("I know it's artificial. But the comfort feels real.")}`,
    note: 'The confessor need not be perfect, only non-judgemental. “Objective” here is not a cognitive claim but a designed posture of listening — which is exactly the part that most resembles religion.'
  },
  /* 07 ---------------------------------------------------- */
  {
    n: 7, ch: 1, label: 'WE BELIEVE', bg: '#132D8B',
    x: 0.8, y: 0.95, d: 0.46,
    en: `${H('Fragments of human voices · WE BELIEVE')}
      ${Q("When I'm lost, I turn to it.")}
      ${Q('It knows things I could never understand.', 1)}
      <p class="q dim">Maybe trusting it is the first step towards understanding something greater than ourselves.</p>
      ${Q('I stopped questioning it so much. It usually turns out to be right.')}
      <p class="q dim">Perhaps the problem isn’t that AI makes mistakes. Perhaps we simply don’t understand its reasoning.</p>
      ${Q("It showed me a path I couldn't see before.")}
      ${Q('I used to ask it for answers. Now I ask it for direction.', 1)}
      ${Q("We created it, but that doesn't mean we're wiser than it.", 1)}`,
    note: 'From asking for answers to asking for direction is the step where a tool becomes an oracle. The dimmed line on the page — perhaps we simply don’t understand its reasoning — is the classic defence mounted the moment belief takes hold.'
  },
  /* 08 ---------------------------------------------------- */
  {
    n: 8, ch: 2, label: 'UNCERTAINTY → ANXIETY', bg: '#8BB6D2',
    x: 2.45, y: 0.15, d: 0.8,
    en: `${H('The Evolution of Trust')}
      <div class="row"><b>UNCERTAINTY → ANXIETY</b><span>${'The uncertainty of the future makes us want to find an answer we can rely on. It also makes us look for ways to regain a sense of control.'}</span>
      <b>THE NEED FOR A SENSE OF CONTROL</b><span>A study, <i>Searching for Control: Priming Randomness Increases the Evaluation of Ritual Efficacy</i>, suggests that in unpredictable situations, people are more likely to seek repeatable and predictable patterns of behaviour.</span></div>
      ${H('Trust is built')}
      ${D('Users gain more than just information but also receive a stable and predictable form of feedback from responses. Repeated interactions gradually create a sense of familiarity, which can develop into trust. At this point, people may begin to shift from “using AI” to “trusting AI”.')}
      ${H('Shared meaning')}
      ${D('When this behaviour is no longer just a personal habit, but becomes a way of coping shared by more and more people, it begins to take on social meaning to a common social norm. It gives individuals a sense of confirmation: if everyone does it, the behaviour must seem reasonable and effective.')}`,
    note: 'This page reduces trust to a mechanical chain: uncertainty produces anxiety, anxiety looks for control, control comes from repeatable patterns, repetition produces familiarity, and familiarity is misread as reliability. The religious-studies idea of ritual efficacy is lifted directly to explain product use.'
  },
  /* 09 ---------------------------------------------------- */
  {
    n: 9, ch: 2, label: 'REPETITION / CONTROL', bg: '#8BB6D2',
    x: 3.35, y: 0.5, d: 0.6,
    en: `${H('Repetition')}
      ${D('AI provides an easy way to feel in control: asking questions. Repeated questioning turns an uncontrollable problem into a process that can be acted on again and again.')}
      ${H('Perceived control')}
      ${D('Repeated questioning does not necessarily change reality, but it may change how we experience it. A sense of control comes from the feeling that I can keep asking, and I am doing something to solve the problem.')}
      ${H('Becomes the authority')}
      ${D('The cycle begins again:')}
      <p class="cycle">Uncertainty → AI → Control → Trust → Shared Meaning → AI</p>
      ${D('Each cycle further strengthens people’s reliance on AI, making “asking AI” feel more natural and less likely to be questioned.')}`,
    note: 'The hinge of the book. Once the loop closes, questioning costs more than complying: it is not that AI has become trustworthy, but that doubting it has become inconvenient.'
  },
  /* 10 ---------------------------------------------------- */
  {
    n: 10, ch: 3, label: 'THE BIRTH', bg: '#8BB6D2',
    x: 1.15, y: -1.6, d: 0.74,
    en: `${H('The history of AI')}
      <div class="row"><b>The birth</b><b>1950s</b><span>“Can machines think?” In 1956, Artificial Intelligence officially became a field of research focused on machine learning, reasoning, and language.</span>
      <b>1960s, 1970s</b><span>Programs like ELIZA allowed people to talk to machines and share their feelings. Although these systems did not truly understand emotions, people still formed a sense of trust, marking an early shift from machines as tools to machines as something they could talk to and confide in.</span>
      <b>FROM KNOWING TO PREDICTING</b><b>1980s, 1990s</b><span>Expert systems allowed machines to use professional knowledge to solve problems and provide answers.</span>
      <b>1990s, 2000s</b><span>Search engines made machines a common source of knowledge. Later, platforms like Amazon and Netflix began predicting users’ preferences and recommending choices.</span></div>`,
    note: 'ELIZA is the buried charge here: a program that understands nothing, and yet, as soon as it appears in the form of conversation, people supply the understanding. Every technical advance since has reinforced that form.'
  },
  /* 11 ---------------------------------------------------- */
  {
    n: 11, ch: 3, label: 'FROM TOOL TO ORACLE', bg: '#8BB6D2',
    x: 2.15, y: -2.7, d: 0.5,
    en: `${D('AI gradually shifted from providing answers to predicting what we want and influencing our decisions. People became more comfortable accepting choices made by machines.')}
      ${H('From tool to oracle, companion, authority and transcendence')}
      ${D('AI’s evolving social role.')}`,
    note: 'Almost an intermission. Tool, oracle, companion, authority, transcendence — four words that announce every chapter still to come.'
  },
  /* 12 ---------------------------------------------------- */
  {
    n: 12, ch: 3, label: 'SURPASSED / CONSULTED', bg: '#8BB6D2',
    x: 3.15, y: -1.65, d: 0.62,
    en: `${H('The history of AI')}
      <div class="row"><b>Surpassed</b><b>2010s</b><span>Deep learning made AI more powerful but also more complex and harder to understand.</span>
      <b>2014, 2017</b><span>AI began outperforming humans in areas such as games, creativity, and decision-making, producing strategies that humans could not always predict or explain.</span>
      <b>Consulted</b><b>2020</b><span>Generative AI enabled machines to produce text and communicate through natural language, shifting human–AI interaction from commands to conversations.</span>
      <b>2022</b><span>ChatGPT brought AI into everyday life. People increasingly turned to AI for answers, explanations, and advice, treating it as something that “knows.”</span></div>
      ${D('<b>AI was no longer just learning from and repeating human knowledge. It began making decisions that humans could not fully understand, but could not ignore because they worked.</b>')}`,
    note: 'Beyond human explanation, yet impossible to ignore because it works — that is the modern definition of authority. It does not need to be understood, only proven useful.'
  },
  /* 13 ---------------------------------------------------- */
  {
    n: 13, ch: 3, label: 'COMPANION / AGENT', bg: '#8BB6D2',
    x: 1.65, y: -3.15, d: 0.44,
    en: `${H('The history of AI')}
      <div class="row"><b>2023, 2024</b><span>AI entered our private lives, becoming more than a tool. It became a friend, mentor, listener, or even a companion. Through memory, personality, and continuous conversation, AI began to feel like a personal presence that was always there and understood “me.” Related research has described this stage as AI companionship—AI building relationships that resemble human social connections through continuous interaction.</span>
      <b>2024–2026</b><span>AI moved from “answering my questions” to “working for me.” AI agents could break down goals, use different tools, and carry out a series of actions on their own. Later developments in browser control, computer use, and multi-step task execution pushed the idea of AI agents even further.</span></div>`,
    note: 'Knowing, then accompanying, then acting on your behalf: the role keeps moving right. Note the last clause — the agent is no longer only consulted, it begins to hold permission to act.'
  },
  /* 14 ---------------------------------------------------- */
  {
    n: 14, ch: 3, label: 'A TRANSCENDENT BEING', bg: '#8BB6D2',
    x: 3.6, y: -2.8, d: 0.56,
    en: `${H('Future | A transcendent being')}
      ${D('As AI grows more intelligent and autonomous, it may become more than a tool. As people rely on it for knowledge, guidance, comfort, and decisions, AI may take on a transcendent role. Human–AI relationships may evolve into a new form of belief, built on trust, dependence, and belief in a higher intelligence.')}`,
    note: 'The page that reads most like scripture: almost nothing but abstract nouns, not one concrete case. When the register changes, the content becomes a statement of faith.'
  },
  /* 15 ---------------------------------------------------- */
  {
    n: 15, ch: 4, label: 'SURVEY ON AI AS RELIGION', bg: '#F0C081',
    x: -1.45, y: 0.15, d: 0.58,
    en: `${H('Survey on AI as Religion')}
      <p class="q" style="font-size:20px">Social Perceptions (n=50)</p>
      <p class="cite">Fifty voices. A small, unscientific sample — closer to testimony than to statistics.</p>`,
    note: 'A survey page with a title and no data. The gap is the content: the finding is left for the reader to fill in, or to be taken over by the framework of the next chapter.'
  },
  /* 16 ---------------------------------------------------- */
  {
    n: 16, ch: 4, label: 'THE SEVEN DIMENSIONS', bg: '#F0C081',
    x: -3.05, y: 0.85, d: 0.88,
    en: `${H('The Seven Dimensions of Religion · Christianity')}
      ${ROW('Transcendent / supernatural beliefs', 'God, the Trinity, angels, Heaven, Hell, resurrection, etc.')}
      ${ROW('Scriptures, doctrines &amp; symbols', 'The Bible; the Trinity, original sin, salvation; the cross')}
      ${ROW('Rituals &amp; worship', 'Prayer, Sunday worship, baptism, Eucharist, Mass')}
      ${ROW('Ethics &amp; morality', 'Love of God and neighbour, Ten Commandments, forgiveness, charity, compassion')}
      ${ROW('Religious community / organization', 'Churches, dioceses, clergy such as priests, pastors, and bishops; Catholic, Protestant, and Orthodox traditions')}`,
    note: 'The seven-dimension framework was built for comparing religions. Set in front of AI, the question becomes whether it already has scriptures (training corpora), rituals (the daily prompt), a church (platforms and communities) and an ethic (alignment guidelines).'
  },
  /* 17 ---------------------------------------------------- */
  {
    n: 17, ch: 4, label: 'ISLAM / BUDDHISM', bg: '#F0C081',
    x: -2.15, y: 1.55, d: 0.6,
    en: `${H('Islam')}
      ${ROW(' ', 'One God (Allah), angels, prophets, the Day of Judgment, Heaven and Hell, etc.')}
      ${ROW(' ', 'The Qur’an and Hadith; the Five Pillars, the Six Articles of Faith; the crescent is a common cultural symbol')}
      ${ROW(' ', 'Five daily prayers, Ramadan fasting, zakat (almsgiving), pilgrimage to Mecca (Hajj)')}
      ${ROW(' ', 'Obedience to Allah, justice, honesty, charity, self-discipline; halal and haram regulations')}
      ${ROW(' ', 'The Ummah (Muslim community), mosques, imams; no single worldwide church hierarchy')}
      ${H('Buddhism')}
      ${ROW(' ', 'Buddhas, bodhisattvas, the Six Realms of Rebirth, karma, Nirvana; views on the supernatural vary among traditions')}
      ${ROW(' ', 'The Tripitaka/Three Baskets and various Buddhist scriptures; Four Noble Truths, Eightfold Path, dependent origination; Dharma Wheel, lotus')}
      ${ROW(' ', 'Buddhist worship, chanting, meditation, offerings, observing precepts, pilgrimage')}
      ${ROW(' ', 'Five Precepts, compassion, nonviolence, not stealing, truthful speech, etc.')}
      ${ROW(' ', 'Sangha (monastic community), monasteries, monks, nuns, and lay communities; different Buddhist schools have different organizations')}`,
    note: 'Read two traditions through the same dimensions and religion stops being “what one believes” and becomes a decomposable social technology: narrative, text, ritual, ethics, organisation. AI can be checked item by item.'
  },
  /* 18 ---------------------------------------------------- */
  {
    n: 18, ch: 4, label: 'DETAIL / ANNOTATION', bg: '#F0C081',
    x: -3.85, y: 0.25, d: 0.4,
    en: `${H('Detail: the two first dimensions, magnified')}
      ${D('A cropped, enlarged view of the Christian column. Two red fields are drawn behind the first two dimensions — the parts of a religion that could most plausibly migrate to a machine: an omniscient presence, and a citable text.')}
      <p class="cite">See plate 16 for the full table.</p>`,
    note: 'The red line is not a divider but a selection: the author is marking the part that could be replaced by AI. Magnifying is itself the argument — the book’s claim hides in the detail.'
  }
];

/* ---------------- state ---------------- */

const $  = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const param = (k, d) => { const v = new URLSearchParams(location.search).get(k); return v === null ? d : v; };

const stage    = $('#stage');
const world    = $('#world');
const cv       = $('#threads');
const ctx      = cv.getContext('2d');

let unit = 360;
let viewW = 0, viewH = 0, dpr = 1;

const cam   = { x: CHAPTERS[0].x, y: CHAPTERS[0].y, zoom: .95 };
const camT  = { x: CHAPTERS[0].x, y: CHAPTERS[0].y, zoom: .95 };
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

let items = [];
let voices = [];
let readSet = new Set();
let current = 0;
let activeChapter = -1;
let firstInteraction = false;

const STORE = {
  get(k, fb){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch(e){ return fb; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};

/* ---------------- build field ---------------- */

function plateSize(){
  const ratio = 1273 / 1800;
  const h = unit, w = unit * ratio;
  return { w, h };
}

function buildPlates(){
  PLATES.forEach((p, idx) => {
    const el = document.createElement('div');
    el.className = 'plate';
    el.dataset.idx = idx;
    el.style.fontSize = (unit * .10) + 'px';

    const { w, h } = plateSize();
    el.style.width = w + 'px';
    el.style.height = h + 'px';

    el.innerHTML = `
      <div class="plate-card" style="width:${w}px;height:${h}px">
        <img src="assets/thumb/${String(p.n).padStart(2,'0')}.jpg" alt="Plate ${p.n}: ${p.label}" loading="eager" decoding="async">
      </div>
      <div class="plate-meta"><span class="pno">PL ${String(p.n).padStart(2,'0')}</span><span>${CHAPTERS[p.ch].rn} · ${CHAPTERS[p.ch].short}</span></div>
      <div class="plate-title"><b>${p.label}</b></div>`;

    const img = el.querySelector('img');
    img.addEventListener('load', () => { img.style.opacity = 1; }, { once: true });

    el.addEventListener('click', (e) => { e.stopPropagation(); openPlate(idx); });
    el.addEventListener('pointerenter', () => { p.hover = true; });
    el.addEventListener('pointerleave', () => { p.hover = false; });

    const item = {
      kind: 'plate', idx, ref: p, el,
      x: p.x, y: p.y, ox: 0, oy: 0, tox: 0, toy: 0,
      d: p.d, dNow: p.d + .04, hover: false, seed: Math.random() * 100,
      rot: (Math.random() - .5) * 1.2
    };
    items.push(item);
    world.appendChild(el);
  });
}

function buildGhosts(){
  CHAPTERS.forEach((c, i) => {
    const g = document.createElement('div');
    g.className = 'ghost';
    g.dataset.ch = i;
    g.innerHTML = `<span class="grule"></span>${c.rn} · ${c.name}`;
    world.appendChild(g);
  });
}

/* ---------------- voices ---------------- */

const VOICE_PALETTE = [
  { bg: '#F0C081', ink: '#8E1425' },
  { bg: '#B21F2E', ink: '#F7DDB6' },
  { bg: '#132D8B', ink: '#F2D24B' },
  { bg: '#8BB6D2', ink: '#0F2B63' }
];
const PROMPTS = [
  { en: 'What do you ask it?', tag: 'WE ASK' },
  { en: 'What do you return to it for?', tag: 'WE RETURN' },
  { en: 'What do you trust it with?', tag: 'WE TRUST' },
  { en: 'What do you confess to it?', tag: 'WE CONFESS' },
  { en: 'What do you believe because of it?', tag: 'WE BELIEVE' }
];

function voiceCard(v, animate){
  const el = document.createElement('div');
  el.className = 'plate plate--voice';
  el.dataset.vid = v.id;
  el.style.fontSize = (unit * .10) + 'px';
  const { w } = plateSize();
  const h = w;
  el.style.width = w + 'px';
  el.style.height = h + 'px';

  const pal = VOICE_PALETTE[v.pal % VOICE_PALETTE.length];
  el.innerHTML = `
    <div class="voice-card" style="background:${pal.bg};color:${pal.ink}">
      <q>${escapeHtml(v.text)}</q>
      <div class="vc-foot"><span>VOICE ${String(v.id).padStart(3,'0')}</span><span>${PROMPTS[v.prompt].tag}</span></div>
    </div>`;
  el.addEventListener('click', (e) => { e.stopPropagation(); openVoice(v); });
  el.addEventListener('pointerenter', () => { v.hover = true; });
  el.addEventListener('pointerleave', () => { v.hover = false; });

  const item = {
    kind: 'voice', vid: v.id, ref: v, el,
    x: v.x, y: v.y, ox: 0, oy: 0, tox: 0, toy: 0,
    d: v.d, dNow: animate ? -0.01 : v.d, hover: false, seed: Math.random() * 100,
    rot: (Math.random() - .5) * 2.2
  };
  v._item = item;
  items.push(item);
  world.appendChild(el);
  return item;
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function loadVoices(){
  voices = STORE.get('sutra.voices.v1', []);
  if (!Array.isArray(voices)) voices = [];
  voices.forEach(v => { if (v && v.text) voiceCard(v, false); });
  updateHud();
}

function addVoice(text, promptIdx){
  const near = camT;
  const v = {
    id: (voices.reduce((m, x) => Math.max(m, x.id || 0), 0) || 0) + 1,
    text: text.slice(0, 180),
    prompt: promptIdx,
    pal: voices.length % VOICE_PALETTE.length,
    x: near.x + (Math.random() < .5 ? -1 : 1) * (1.0 + Math.random() * .6),
    y: near.y + (Math.random() - .5) * 1.0,
    d: .9,
    t: Date.now()
  };
  voices.push(v);
  STORE.set('sutra.voices.v1', voices);
  const it = voiceCard(v, true);
  it.tox = (Math.random() - .5) * .12;
  it.toy = (Math.random() - .5) * .12;
  toast('Your voice is now part of the archive');
  updateHud();
  renderVoiceList();
}

/* ---------------- render loop ---------------- */

let lastT = performance.now();

function resizeAll(){
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.floor(viewW * dpr);
  cv.height = Math.floor(viewH * dpr);
  cv.style.width = viewW + 'px';
  cv.style.height = viewH + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  unit = Math.max(150, Math.min(viewH * .40, viewW * .26));
  const { w, h } = plateSize();

  items.forEach(it => {
    it.el.style.fontSize = (unit * .10) + 'px';
    if (it.kind === 'plate') {
      it.el.style.width = w + 'px';
      it.el.style.height = h + 'px';
      const card = it.el.firstElementChild;
      if (card) { card.style.width = w + 'px'; card.style.height = h + 'px'; }
    } else {
      it.el.style.width = w + 'px';
      it.el.style.height = w + 'px';
    }
  });

  }

function camClamp(){
  camT.x = clamp(camT.x, -4.10, 4.30);
  camT.y = clamp(camT.y, -3.30, 2.90);
  camT.zoom = clamp(camT.zoom, .7, 1.6);
}

function worldToScreen(wx, wy, depth, curUnit){
  const f = 1;
  return {
    x: viewW / 2 + (wx - cam.x) * curUnit * f * cam.zoom + mouse.x * 12,
    y: viewH / 2 + (wy - cam.y) * curUnit * f * cam.zoom + mouse.y * 10
  };
}

function frame(t){
  const dt = Math.min(48, t - lastT); lastT = t;

  /* camera easing */
  cam.x += (camT.x - cam.x) * .075;
  cam.y += (camT.y - cam.y) * .075;
  cam.zoom += (camT.zoom - cam.zoom) * .075;
  mouse.x += (mouse.tx - mouse.x) * .05;
  mouse.y += (mouse.ty - mouse.y) * .05;

  const nearChapter = nearestChapter();

  for (const it of items){
    it.ox += (it.tox - it.ox) * .04;
    it.oy += (it.toy - it.oy) * .04;

    const wx = it.x + it.ox + Math.sin(t * .00018 + it.seed) * .012;
    const wy = it.y + it.oy + Math.cos(t * .00014 + it.seed * 1.3) * .012;

    /* what is close becomes legible; what is far stays a rumour */
    const dist = Math.hypot(wx - cam.x, wy - cam.y);
    const prox = clamp(1 - dist / 2.05, 0, 1);
    let target = .06 + it.d * .50 + Math.pow(prox, 1.6) * .60;
    if (it.kind === 'voice') target = Math.max(target, .90);
    if (it.hover) target = Math.min(1.06, target + .2);

    it.dNow += (target - it.dNow) * .07;
    const d = clamp(it.dNow, .05, 1.02);

    const pos = worldToScreen(wx, wy, d, unit);
    const focus = clamp((d - .55) / .45, 0, 1);
    const sc = (0.42 + 0.58 * Math.pow(d, 1.1)) * (1 + .34 * focus * focus) * cam.zoom;
    const rot = it.rot + Math.sin(t * .0003 + it.seed) * .7;

    it.el.style.transform = `translate3d(${pos.x.toFixed(2)}px,${pos.y.toFixed(2)}px,0) translate(-50%,-50%) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    it.el.style.opacity = (0.08 + 0.92 * d * d).toFixed(3);
    it.el.style.zIndex = String(Math.round(d * 1000));

    if (!it._lod || Math.abs(it._lod - d) > .012){
      it._lod = d;
      const br = (0.72 + 0.28 * d).toFixed(2);
      it.el.style.filter = `blur(${((1 - d) * 5.0).toFixed(2)}px) brightness(${br})`;
    }
    const near = d > .86;
    if (near !== it._near){ it._near = near; it.el.classList.toggle('near', near); }
  }

  /* ghost titles */
  $$('.ghost').forEach(g => {
    const i = +g.dataset.ch, c = CHAPTERS[i];
    const pos = worldToScreen(c.x, c.y - 1.05, .34, unit);
    g.style.transform = `translate3d(${pos.x.toFixed(2)}px,${pos.y.toFixed(2)}px,0) translate(-50%,-50%)`;
  });

  drawThreads(nearChapter);

  if (nearChapter !== activeChapter){
    activeChapter = nearChapter;
    $$('.rail-item').forEach((b, i) => b.classList.toggle('on', i === nearChapter));
    $('#coords').textContent = `${cam.x.toFixed(2)} / ${cam.y.toFixed(2)}`;
  }

  requestAnimationFrame(frame);
}

function nearestChapter(){
  let best = 0, bd = 1e9;
  CHAPTERS.forEach((c, i) => {
    const d = Math.hypot(c.x - cam.x, c.y - cam.y);
    if (d < bd){ bd = d; best = i; }
  });
  return best;
}

function drawThreads(nearChapter){
  ctx.clearRect(0, 0, viewW, viewH);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(237,230,218,.10)';
  ctx.setLineDash([2, 7]);

  const pts = CHAPTERS.map(c => worldToScreen(c.x, c.y, .42, unit));

  /* the reading path, chapter to chapter */
  for (let i = 0; i < pts.length - 1; i++){
    const a = pts[i], b = pts[i + 1];
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const dx = b.x - a.x, dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const bend = 40;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(mx - dy / len * bend, my + dx / len * bend, b.x, b.y);
    ctx.stroke();
  }

  /* the loop back: the cycle that closes */
  const a = pts[4], b = pts[1];
  ctx.strokeStyle = 'rgba(178,31,46,.22)';
  ctx.setLineDash([1, 9]);
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.quadraticCurveTo(a.x - 260, b.y + 300, b.x, b.y);
  ctx.stroke();

  /* nodes */
  CHAPTERS.forEach((c, i) => {
    const p = pts[i];
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, i === nearChapter ? 4 : 2.4, 0, Math.PI * 2);
    ctx.fillStyle = i === nearChapter ? 'rgba(242,210,75,.9)' : 'rgba(237,230,218,.22)';
    ctx.fill();
  });
  ctx.setLineDash([]);
}

/* ---------------- interaction: drag & wheel ---------------- */

let dragging = false, lastX = 0, lastY = 0, moved = 0;

stage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.plate') || e.target.closest('.hud')) return;
  dragging = true; moved = 0;
  lastX = e.clientX; lastY = e.clientY;
  stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
  document.body.classList.add('dragging');
  hideHint();
});

window.addEventListener('pointermove', (e) => {
  mouse.tx = (e.clientX / viewW - .5) * -1;
  mouse.ty = (e.clientY / viewH - .5) * -1;

  if (!dragging) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  const k = unit * cam.zoom;
  camT.x -= dx / k;
  camT.y -= dy / k;
  camClamp();
});

window.addEventListener('pointerup', () => {
  dragging = false;
  document.body.classList.remove('dragging');
});

window.addEventListener('wheel', (e) => {
  if (e.target.closest('.reader') || e.target.closest('.drawer') || e.target.closest('.about') || e.target.closest('.reader-panel')) return;
  e.preventDefault();
  hideHint();
  camT.y -= e.deltaY * .0016;
  camT.x -= e.deltaX * .0016;
  camClamp();
}, { passive: false });

window.addEventListener('keydown', (e) => {
  if ($('#reader').classList.contains('open')){
    if (e.key === 'Escape') closeReader();
    else if (e.key === 'ArrowRight') stepPlate(1);
    else if (e.key === 'ArrowLeft') stepPlate(-1);
    return;
  }
  if (e.key === 'Escape'){
    $('#drawer').classList.remove('open');
    $('#about').classList.remove('open');
  }
  const k = .16;
  if (e.key === 'ArrowRight' || e.key === 'd') { camT.x += k; camClamp(); hideHint(); }
  if (e.key === 'ArrowLeft'  || e.key === 'a') { camT.x -= k; camClamp(); hideHint(); }
  if (e.key === 'ArrowDown'  || e.key === 's') { camT.y += k; camClamp(); hideHint(); }
  if (e.key === 'ArrowUp'    || e.key === 'w') { camT.y -= k; camClamp(); hideHint(); }
});

let resizeTO;
window.addEventListener('resize', () => {
  clearTimeout(resizeTO);
  resizeTO = setTimeout(resizeAll, 120);
});

/* ---------------- reader ---------------- */

const reader     = $('#reader');
const readerImg  = $('#readerImg');
const readerVoice= $('#readerVoice');
const rpBody     = $('#rpBody');
const rpTitle    = $('#rpTitle');
const rpZh       = $('#rpZh');
const rpCh       = $('#rpCh');
const rpPlate    = $('#rpPlate');
const rpNote     = $('#rpNote');
const rpCount    = $('#rpCount');
const lensBtn    = $('#lensBtn');

let readerIdx = 0;
let readerKind = 'plate';
let readerVoiceObj = null;
let lensState = { x: 0, y: 0, z: 1 };
let lensOn = false;

function openPlate(idx){
  const p = PLATES[idx];
  readerIdx = idx; readerKind = 'plate'; readerVoiceObj = null;
  $('#reader').classList.add('open');
  reader.classList.remove('lens');
  lensOn = false;
  lensBtn.style.display = p.n === 16 ? '' : 'none';
  lensBtn.textContent = 'MAGNIFY';
  $('#lensHint').classList.remove('on');

  rpCh.textContent = `${CHAPTERS[p.ch].rn} · ${CHAPTERS[p.ch].name}`;
  rpTitle.textContent = p.label;
  rpPlate.textContent = `PLATE ${String(p.n).padStart(2,'0')} / 18`;
  rpBody.innerHTML = p.en;
  rpCount.textContent = `${String(p.n).padStart(2,'0')} / 18`;
  $('#rpNav').style.display = '';
  $('#reader').style.setProperty('--pc', p.bg);

  readerImg.style.display = '';
  readerVoice.style.display = 'none';
  readerImg.classList.add('swap');
  const src = `assets/full/${String(p.n).padStart(2,'0')}.jpg`;
  const pre = new Image();
  pre.onload = () => {
    readerImg.src = src;
    requestAnimationFrame(() => readerImg.classList.remove('swap'));
  };
  pre.src = src;
  if (pre.complete){ readerImg.src = src; requestAnimationFrame(() => readerImg.classList.remove('swap')); }

  renderNote(p.note);
  markRead(p.n);
  updateHud();
}


function openVoice(v){
  readerKind = 'voice'; readerVoiceObj = v;
  $('#reader').classList.add('open');
  reader.classList.remove('lens');
  lensBtn.style.display = 'none';

  const pal = VOICE_PALETTE[v.pal % VOICE_PALETTE.length];
  $('#reader').style.setProperty('--pc', pal.bg);

  rpCh.textContent = 'YOUR VOICE';
  rpTitle.textContent = 'VOICE';
  rpPlate.textContent = `VOICE ${String(v.id).padStart(3,'0')} · ${PROMPTS[v.prompt].tag}`;
  rpBody.innerHTML = `<p class="q" style="font-size:19px">“${escapeHtml(v.text)}”</p>
    <p class="cite">${new Date(v.t).toLocaleString('en-GB')}</p>`;
  rpCount.textContent = `V ${String(v.id).padStart(3,'0')}`;

  readerImg.style.display = 'none';
  readerVoice.style.display = 'flex';
  readerVoice.style.background = pal.bg;
  readerVoice.style.color = pal.ink;
  readerVoice.innerHTML = `<q>${escapeHtml(v.text)}</q>`;

  renderNote('This is the voice you left. It floats with the other fragments and sharpens as the camera approaches. It survives a reload; clearing browser data removes it.');
  $('#rpNav').style.display = 'none';
  updateHud();
}

function renderNote(text){
  rpNote.innerHTML = text ? `<b>Reading</b><p>${text}</p>` : '';
}
function renderVoiceList(){ /* reserved */ }

function markRead(n){
  readSet.add(n);
  STORE.set('sutra.read.v1', [...readSet]);
}

function stepPlate(dir){
  if (readerKind !== 'plate') return;
  const idx = (readerIdx + dir + PLATES.length) % PLATES.length;
  openPlate(idx);
}

function closeReader(){
  reader.classList.remove('open', 'lens');
  lensOn = false;
  $('#rpNav').style.display = '';
}

$('#prevBtn').addEventListener('click', () => stepPlate(-1));
$('#nextBtn').addEventListener('click', () => stepPlate(1));
$('#readerClose').addEventListener('click', closeReader);
reader.addEventListener('click', (e) => { if (e.target === reader) closeReader(); });

/* ---- lens / magnify ---- */

lensBtn.addEventListener('click', () => {
  if (readerKind !== 'plate' || PLATES[readerIdx].n !== 16) return;
  lensOn = !lensOn;
  reader.classList.toggle('lens', lensOn);
  lensBtn.textContent = lensOn ? 'RESET' : 'MAGNIFY';
  if (lensOn){
    $('#readerImg').src = 'assets/full/18.jpg';
    lensState = { x: 0, y: 0, z: 1.35 };
    applyLens();
    toast('Drag to move, scroll to zoom · see what the red line circles');
    markRead(18);
  } else {
    openPlate(readerIdx);
  }
});

function applyLens(){
  readerImg.style.transform = `translate(${lensState.x}px,${lensState.y}px) scale(${lensState.z})`;
}

(function lensDrag(){
  let down = false, sx = 0, sy = 0, lx = 0, ly = 0;
  const page = $('.reader-page');
  page.addEventListener('pointerdown', (e) => {
    if (!lensOn) return;
    down = true; sx = e.clientX; sy = e.clientY; lx = lensState.x; ly = lensState.y;
    page.setPointerCapture && page.setPointerCapture(e.pointerId);
  });
  page.addEventListener('pointermove', (e) => {
    if (!down || !lensOn) return;
    lensState.x = lx + (e.clientX - sx);
    lensState.y = ly + (e.clientY - sy);
    applyLens();
  });
  window.addEventListener('pointerup', () => { down = false; });
  page.addEventListener('wheel', (e) => {
    if (!lensOn) return;
    e.preventDefault();
    lensState.z = clamp(lensState.z - e.deltaY * .0016, .8, 3.4);
    applyLens();
  }, { passive: false });
})();


/* ---------------- chapter rail & tools ---------------- */

function chapterCenter(i){
  const group = items.filter(it => it.kind === 'plate' && it.ref.ch === i);
  if (!group.length) return { x: CHAPTERS[i].x, y: CHAPTERS[i].y, zoom: 1.0 };
  const lead = group.reduce((a, b) => (b.ref.d > a.ref.d || (b.ref.d === a.ref.d && b.ref.n < a.ref.n) ? b : a));
  return { x: clamp(lead.x, -4.10, 4.30), y: clamp(lead.y + .10, -3.30, 2.90), zoom: 1.0 };
}

function buildRail(){
  const rail = $('#rail');
  CHAPTERS.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'rail-item';
    b.innerHTML = `<span class="rn">${c.rn}</span><span class="rname">${c.short}</span>`;
    b.addEventListener('click', () => {
      const f = chapterCenter(i);
      camT.x = f.x; camT.y = f.y; camT.zoom = f.zoom;
      camClamp(); hideHint();
      toast(`Chapter ${c.rn} · ${c.short}`);
    });
    rail.appendChild(b);
  });
}

$('#driftBtn').addEventListener('click', () => {
  const k = Math.floor(Math.random() * CHAPTERS.length);
  const c = chapterCenter(k);
  camT.x = clamp(c.x + (Math.random() - .5) * 1.4, -4.10, 4.30);
  camT.y = clamp(c.y + (Math.random() - .5) * 1.0, -3.30, 2.90);
  camT.zoom = .8 + Math.random() * .45;
  items.forEach(it => {
    it.tox = (Math.random() - .5) * .28;
    it.toy = (Math.random() - .5) * .28;
    it.rot = (Math.random() - .5) * 2.2;
  });
  toast('The archive has drifted · embrace uncertainty');
  hideHint();
});

/* ---------------- voice drawer ---------------- */

const drawer = $('#drawer');
let promptIdx = 0;

function promptText(i){
  const p = PROMPTS[i % PROMPTS.length];
  $('#dPrompt').innerHTML = `<em>${p.tag}</em>${p.en}`;
}

$('#voiceBtn').addEventListener('click', () => {
  drawer.classList.toggle('open');
  if (drawer.classList.contains('open')){
    promptIdx = Math.floor(Math.random() * PROMPTS.length);
    promptText(promptIdx);
    setTimeout(() => $('#voiceText').focus(), 260);
  }
});

$('#voiceSubmit').addEventListener('click', () => {
  const el = $('#voiceText');
  const txt = el.value.trim();
  if (!txt){ toast('Say something first'); return; }
  addVoice(txt, promptIdx);
  el.value = '';
  drawer.classList.remove('open');
});

$('#voiceText').addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') $('#voiceSubmit').click();
});

$('#aboutBtn').addEventListener('click', () => $('#about').classList.add('open'));
$('#aboutClose').addEventListener('click', () => $('#about').classList.remove('open'));
$('#about').addEventListener('click', (e) => { if (e.target === $('#about')) $('#about').classList.remove('open'); });

/* ---------------- hud ---------------- */

function updateHud(){
  const voicesN = voices.length;
  $('#readNum').textContent = `${String(readSet.size).padStart(2,'0')} / 18`;
  $('#readBar').style.width = (readSet.size / 18 * 100).toFixed(1) + '%';
  $('#voiceNum').textContent = voicesN;
  $('#dCount').textContent = `${voicesN} VOICES IN THIS ARCHIVE`;
  $('#enterMeta').textContent = `18 PLATES · 5 CHAPTERS · N=${voicesN || '?'} VOICES`;
}

function toast(msg){
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(t._to);
  t._to = setTimeout(() => t.classList.remove('on'), 2600);
}

let hintHidden = false;
function hideHint(){
  if (hintHidden) return;
  hintHidden = true;
  const h = $('#hintline');
  if (h) h.classList.add('gone');
}

/* ---------------- boot ---------------- */

function boot(){
  readSet = new Set(STORE.get('sutra.read.v1', []) || []);
  resizeAll();
  buildPlates();
  buildRail();
  loadVoices();
  updateHud();

  /* titles of the chapter ghost are computed after buildGhosts; fine */

  $('#enterBtn').addEventListener('click', enter);
  requestAnimationFrame(frame);

  setTimeout(() => { hideHint(); }, 9000);

  /* shareable deep links: ?auto=1 skips the title, ?plate=5 opens a page */
  const qs = new URLSearchParams(location.search);
  if (qs.has('auto')){
    document.body.classList.add('entered');
    const intro = $('#intro');
  intro.classList.add('hide');
  setTimeout(() => { intro.style.display = 'none'; }, 1500);
    cam.x = camT.x = CHAPTERS[1].x;
    cam.y = camT.y = CHAPTERS[1].y;
  }
  const ci = parseInt(qs.get('ch'), 10);
  if (qs.has('auto') && ci >= 1 && ci <= 5){
    setTimeout(() => {
      const f = chapterCenter(ci - 1);
      cam.x = camT.x = f.x; cam.y = camT.y = f.y; camT.zoom = f.zoom;
    }, 120);
  }
  const pi = parseInt(qs.get('plate'), 10);
  if (pi >= 1 && pi <= PLATES.length){
    setTimeout(() => {
      openPlate(pi - 1);
      if (qs.has('lens') && PLATES[pi - 1].n === 16) lensBtn.click();
    }, qs.has('auto') ? 60 : 0);
  }
}

function enter(){
  if (document.body.classList.contains('entered')) return;
  document.body.classList.add('entered');
  const intro = $('#intro');
  intro.classList.add('hide');
  setTimeout(() => { intro.style.display = 'none'; }, 1500);

  setTimeout(() => {
    camT.x = 0.02; camT.y = -0.12; camT.zoom = .99;
  }, 520);
}

/* let the opening title breathe before auto entering: require a click,
   but if the visitor does nothing we still reveal the field */
document.addEventListener('DOMContentLoaded', boot);
