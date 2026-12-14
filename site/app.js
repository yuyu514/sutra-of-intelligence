/* ============================================================
   THE SUTRA OF INTELLIGENCE — an uncertain archive
   A spatial, non-linear reading of an 18-plate risograph book.
   ============================================================ */

/* ---------------- data: chapters ---------------- */

const CHAPTERS = [
  { rn: 'I',   name: 'THE BOOK',                   zh: '书',                             x: -3.00, y: -1.75, ghost: 'THE\nBOOK', short: 'THE BOOK' },
  { rn: 'II',  name: 'FRAGMENTS OF HUMAN VOICES',  zh: '人的声音碎片',   x:  0.00, y:  0.10, ghost: 'VOICES', short: 'VOICES' },
  { rn: 'III', name: 'THE EVOLUTION OF TRUST',     zh: '信任的演化',        x:  2.85, y:  0.25, ghost: 'TRUST', short: 'TRUST' },
  { rn: 'IV',  name: 'THE HISTORY OF AI',          zh: 'AI 的历史',             x:  2.15, y: -1.95, ghost: 'HISTORY', short: 'HISTORY OF AI' },
  { rn: 'V',   name: 'AI AS RELIGION',             zh: '作为宗教的 AI',             x: -2.45, y:  0.65, ghost: 'RELIGION', short: 'AI AS RELIGION' }
];

/* ---------------- data: plates ---------------- */

const Q  = (t, dim) => `<p class="q${dim ? ' dim' : ''}">“${t}”</p>`;
const D  = (t) => `<p>${t}</p>`;
const H  = (t) => `<h4>${t}</h4>`;
const ROW = (a, b) => `<div class="row"><b>${a}</b><span>${b}</span></div>`;

const PLATES = [
  /* 01 ---------------------------------------------- */
  {
    n: 1, ch: 0, label: 'COVER', zh: '封面', bg: '#F0C081',
    x: -3.15, y: -1.9, d: 0.8,
    en: `${H('Title page')}
      <p class="q" style="font-size:22px">THE SUTRA OF INTELLIGENCE</p>
      <p>On the origin of knowledge and the path to artificial enlightenment.</p>
      <p class="cite">Risograph. Three colourways: apricot &amp; scarlet, ultramarine &amp; yellow, pale blue.</p>`,
    zhHtml: `${H('封面')}
      <p class="q" style="font-size:20px">THE SUTRA OF INTELLIGENCE</p>
      <p>论知识的起源，以及通往人工觉悟之路。</p>
      <p class="cite">Risograph 印刷。三种配色：杏色／猩红，群青／黄，浅蓝。</p>`,
    note: '把“经”（sutra）与“智能”并置：知识先被组织成可以诵读、传抄、被相信的文本，然后才成为技术。实心字与轮廓字的重叠，是全书“实体—影子”关系的第一次出现。'
  },
  /* 02 ---------------------------------------------- */
  {
    n: 2, ch: 0, label: 'CONTENTS', zh: '目录', bg: '#B21F2E',
    x: -2.45, y: -1.4, d: 0.6,
    en: `${H('Contents')}
      <p>02–07 &nbsp; INTRODUCTION / PERSONAL OBSERVATION<br>
      <span class="dim-label">WE ASK — WE RETURN — WE CONFESS — WE BELIEVE</span></p>
      <p>08–09 &nbsp; THE EVOLUTION OF TRUST</p>
      <p>10–15 &nbsp; THE HISTORY OF AI</p>
      <p>16 &nbsp; SURVEY ON AI AS RELIGION: SOCIAL PERCEPTIONS (N=50)</p>
      <p>09 &nbsp; THE SEVEN DIMENSIONS OF RELIGION</p>
      <p>10 &nbsp; THE BIRTH OF A RELIGION</p>`,
    zhHtml: `${H('目录')}
      <p>02–07 &nbsp; 引言／个人观察<br>
      <span class="dim-label">我们问 — 我们回来 — 我们信任 — 我们告解 — 我们相信</span></p>
      <p>08–09 &nbsp; 信任的演化</p>
      <p>10–15 &nbsp; AI 的历史</p>
      <p>16 &nbsp; 关于“AI 作为宗教”的调查：社会认知（N=50）</p>
      <p>09 &nbsp; 宗教的七个维度</p>
      <p>10 &nbsp; 一种宗教的诞生</p>`,
    note: '目录里的页码是错乱的：09、10 出现在 16 之后，02–07 又和 08–09 重叠。这不是排版失误，而是全书对“不确定性”的第一个声明——它不承诺线性阅读。'
  },
  /* 03 ---------------------------------------------- */
  {
    n: 3, ch: 1, label: 'WE ASK', zh: '我们问', bg: '#132D8B',
    x: -1.25, y: -0.15, d: 0.55,
    en: `${H('Fragments of human voices · WE ASK')}
      ${Q('I just use it to check my grammar.', 1)}
      ${Q('I asked it what to cook tonight.', 1)}
      ${Q("It wrote my entire email in like three seconds.", 1)}
      ${Q("My colleague showed me this AI thing yesterday.", 1)}
      ${Q("Apparently it can write poetry now. That's kind of weird.", 1)}
      ${Q("It's basically Google, but way more faster.")}
      ${Q("It's convenient. That's all.")}`,
    zhHtml: `${H('人的声音碎片 · 我们问')}
      ${Q('我只是用它查查语法。', 1)}
      ${Q('我问它今晚做什么菜。', 1)}
      ${Q('它三秒钟就把我一整封邮件写完了。', 1)}
      ${Q('同事昨天给我看了这个 AI 的东西。', 1)}
      ${Q('听说它现在会写诗了。有点怪。', 1)}
      ${Q('它基本上就是谷歌，但快得多。')}
      ${Q('就是方便。就这样。')}`,
    note: '所有粗体引语都来自普通人谈论 AI 的片段。黄色是被强调的证词，蓝色是被淹没的背景声音——同一页上，轻描淡写的“就是方便”，和“它写完了我的邮件”，说的是同一件事。'
  },
  /* 04 ---------------------------------------------- */
  {
    n: 4, ch: 1, label: 'WE RETURN', zh: '我们回来', bg: '#132D8B',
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
    zhHtml: `${H('人的声音碎片 · 我们回来')}
      ${Q('等等，你真的什么都能问它？')}
      ${Q('我所有想法都先过一遍它。', 1)}
      ${Q('我已经不开谷歌了。', 1)}
      ${Q('有时候我打开它，都没想好要问什么。', 1)}
      ${Q('我妈也开始用了。她什么都问它。', 1)}
      ${Q('等一下，我问下 ChatGPT。', 1)}
      ${Q('现在用老办法做事，感觉很奇怪。', 1)}
      ${Q('别人指出来我才发现，我一直在用它。', 1)}
      ${Q('我的意思是，为什么不用？')}
      ${Q('我已经不记得上一次从零开始写邮件是什么时候了。', 1)}`,
    note: '章节标题里的“回来”（return）是关键：不是被说服，而是习惯性地回来。行为先于意识改变——直到有人指出来，才发现自己已经不再打开搜索引擎。'
  },
  /* 05 ---------------------------------------------- */
  {
    n: 5, ch: 1, label: 'WE TRUST', zh: '我们信任', bg: '#132D8B',
    x: 0.4, y: 0.15, d: 0.9,
    en: `${H('Fragments of human voices · WE TRUST')}
      ${Q('My friends told me not to do it, but AI said it was a good idea.', 1)}
      ${Q("I feel better once it confirms I'm making the right choice.")}
      ${Q("I don't really trust my own judgement anymore.", 1)}
      ${Q('Sometimes I already know the answer. I just need to hear it from AI.', 1)}
      ${Q('I used to make decisions based on instinct. Now I prefer evidence from AI.', 1)}
      ${Q("The strange thing is, I don't remember when I started needing its approval.", 1)}
      ${Q("Why spend twenty minutes doing something it can do in two?")}`,
    zhHtml: `${H('人的声音碎片 · 我们信任')}
      ${Q('我朋友说别做，但 AI 说这是个好主意。', 1)}
      ${Q('它确认我选对了，我就好受一点。')}
      ${Q('我已经不太相信自己的判断了。', 1)}
      ${Q('有时候我早就知道答案。我只是需要从 AI 那里听到它。', 1)}
      ${Q('以前我靠直觉做决定。现在我更想要 AI 给的依据。', 1)}
      ${Q('奇怪的是，我不记得自己是从什么时候开始需要它批准的。', 1)}
      ${Q('花二十分钟做它两秒就能做完的事，为什么？')}`,
    note: '信任的转移不靠准确率，而靠回路：它给出一个不必与人协商的确认。“我不再相信自己的判断”，这句话与“我更想要 AI 的依据”是同一枚硬币的两面。'
  },
  /* 06 ---------------------------------------------- */
  {
    n: 6, ch: 1, label: 'WE CONFESS', zh: '我们告解', bg: '#132D8B',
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
    zhHtml: `${H('人的声音碎片 · 我们告解')}
      ${Q('跟 AI 解释事情，比跟朋友解释容易。', 1)}
      ${Q('它看事情比我客观。', 1)}
      ${Q('就算我说了很糟糕的话，它也不评判我。')}
      ${Q('跟它说话的时候，我不用假装自己没事。', 1)}
      ${Q('有时候我就是无聊，跟它说说话。', 1)}
      ${Q('我觉得它比我男朋友更懂我。', 1)}
      ${Q('它帮我弄明白我到底想要什么。', 1)}
      ${Q('我问它我该不该跟他分手。', 1)}
      ${Q('我知道它是人造的。但那种安慰是真的。')}`,
    note: '告解的对象不需要完美，只需要不评判。“客观”在这里不是认知判断，而是一种被设计出来的倾听姿态——而这恰恰是最像宗教的部分。'
  },
  /* 07 ---------------------------------------------- */
  {
    n: 7, ch: 1, label: 'WE BELIEVE', zh: '我们相信', bg: '#132D8B',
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
    zhHtml: `${H('人的声音碎片 · 我们相信')}
      ${Q('迷路的时候，我会转向它。')}
      ${Q('它知道一些我永远无法理解的事。', 1)}
      <p class="q dim">也许信任它，是通向理解某种比我们更大的东西的第一步。</p>
      ${Q('我不太质疑它了。它最后通常都是对的。')}
      <p class="q dim">也许问题不在于 AI 会犯错。也许只是我们不懂它的推理。</p>
      ${Q('它给我看到了一条我以前看不见的路。')}
      ${Q('以前我要答案。现在我要方向。', 1)}
      ${Q('我们创造了它，但这不代表我们比它更有智慧。', 1)}`,
    note: '从“要答案”到“要方向”，是工具变成神谕的那一步。页面上那句被压暗的话——“也许我们只是不懂它的推理”——正是信仰成立时最典型的辩护。'
  },
  /* 08 ---------------------------------------------- */
  {
    n: 8, ch: 2, label: 'UNCERTAINTY → ANXIETY', zh: '不确定与焦虑', bg: '#8BB6D2',
    x: 2.45, y: 0.15, d: 0.8,
    en: `${H('The Evolution of Trust')}
      <div class="row"><b>UNCERTAINTY → ANXIETY</b><span>${'The uncertainty of the future makes us want to find an answer we can rely on. It also makes us look for ways to regain a sense of control.'}</span>
      <b>THE NEED FOR A SENSE OF CONTROL</b><span>A study, <i>Searching for Control: Priming Randomness Increases the Evaluation of Ritual Efficacy</i>, suggests that in unpredictable situations, people are more likely to seek repeatable and predictable patterns of behaviour.</span></div>
      ${H('Trust is built')}
      ${D('Users gain more than just information but also receive a stable and predictable form of feedback from responses. Repeated interactions gradually create a sense of familiarity, which can develop into trust. At this point, people may begin to shift from “using AI” to “trusting AI”.')}
      ${H('Shared meaning')}
      ${D('When this behaviour is no longer just a personal habit, but becomes a way of coping shared by more and more people, it begins to take on social meaning to a common social norm. It gives individuals a sense of confirmation: if everyone does it, the behaviour must seem reasonable and effective.')}`,
    zhHtml: `${H('信任的演化')}
      <div class="row"><b>不确定 → 焦虑</b><span>未来的不确定性让我们想找到一个可以依靠的答案，也让我们去寻找重新获得控制感的方式。</span>
      <b>对控制感的需要</b><span>研究《Searching for Control: Priming Randomness Increases the Evaluation of Ritual Efficacy》指出：在不可预测的情境中，人们更倾向于寻找可重复、可预测的行为模式。</span></div>
      ${H('信任是被建构的')}
      ${D('用户得到的不只是信息，还有一种稳定、可预测的回应反馈。重复的互动逐渐形成熟悉感，熟悉感可以发展成信任。到这一步，人们开始从“使用 AI”转向“信任 AI”。')}
      ${H('共享意义')}
      ${D('当这种行为不再只是个人习惯，而成为越来越多人共享的应对方式，它就开始获得社会意义，成为一种共同的社会规范。它给个体一种确认：如果大家都在做，那它一定是合理的、有效的。')}`,
    note: '这一页把信任拆成一条机械链：不确定性带来焦虑，焦虑寻找控制，控制来自可重复的模式，重复带来熟悉，熟悉被误读为可靠。宗教研究里的“仪式效能”在这里被直接搬来解释产品使用。'
  },
  /* 09 ---------------------------------------------- */
  {
    n: 9, ch: 2, label: 'REPETITION / CONTROL', zh: '重复与控制', bg: '#8BB6D2',
    x: 3.35, y: 0.5, d: 0.6,
    en: `${H('Repetition')}
      ${D('AI provides an easy way to feel in control: asking questions. Repeated questioning turns an uncontrollable problem into a process that can be acted on again and again.')}
      ${H('Perceived control')}
      ${D('Repeated questioning does not necessarily change reality, but it may change how we experience it. A sense of control comes from the feeling that I can keep asking, and I am doing something to solve the problem.')}
      ${H('Becomes the authority')}
      ${D('The cycle begins again:')}
      <p class="cycle">Uncertainty → AI → Control → Trust → Shared Meaning → AI</p>
      ${D('Each cycle further strengthens people’s reliance on AI, making “asking AI” feel more natural and less likely to be questioned.')}`,
    zhHtml: `${H('重复')}
      ${D('AI 提供了一条获得控制感的捷径：提问。重复提问把一个无法控制的问题，变成一个可以反复施加动作的过程。')}
      ${H('感知到的控制')}
      ${D('重复提问未必改变现实，但它会改变我们体验现实的方式。控制感来自“我可以一直问下去，我正在为解决问题做点什么”。')}
      ${H('成为权威')}
      ${D('循环重新开始：')}
      <p class="cycle">不确定 → AI → 控制 → 信任 → 共享意义 → AI</p>
      ${D('每一圈都让人对 AI 的依赖更深，让“问 AI”显得更自然、更不需要被质疑。')}`,
    note: '这一页是全书的枢纽。循环一旦闭合，质疑的成本就高于服从的成本：不是 AI 变得可信，而是“质疑它”这件事变得不合时宜。'
  },
  /* 10 ---------------------------------------------- */
  {
    n: 10, ch: 3, label: 'THE BIRTH', zh: '诞生', bg: '#8BB6D2',
    x: 1.15, y: -1.6, d: 0.74,
    en: `${H('The history of AI')}
      <div class="row"><b>The birth</b><b>1950s</b><span>“Can machines think?” In 1956, Artificial Intelligence officially became a field of research focused on machine learning, reasoning, and language.</span>
      <b>1960s, 1970s</b><span>Programs like ELIZA allowed people to talk to machines and share their feelings. Although these systems did not truly understand emotions, people still formed a sense of trust, marking an early shift from machines as tools to machines as something they could talk to and confide in.</span>
      <b>FROM KNOWING TO PREDICTING</b><b>1980s, 1990s</b><span>Expert systems allowed machines to use professional knowledge to solve problems and provide answers.</span>
      <b>1990s, 2000s</b><span>Search engines made machines a common source of knowledge. Later, platforms like Amazon and Netflix began predicting users’ preferences and recommending choices.</span></div>`,
    zhHtml: `${H('AI 的历史')}
      <div class="row"><b>诞生</b><b>1950s</b><span>“机器能思考吗？”1956 年，人工智能正式成为一个研究领域，聚焦机器学习、推理与语言。</span>
      <b>1960s, 1970s</b><span>ELIZA 这样的程序让人可以和机器交谈、倾诉感受。虽然系统并不真正理解情感，人们仍然形成了信任——这是“机器从工具，变成可以交谈、可以托付的对象”的早期转折。</span>
      <b>从“知道”到“预测”</b><b>1980s, 1990s</b><span>专家系统让机器使用专业知识来解决问题、给出答案。</span>
      <b>1990s, 2000s</b><span>搜索引擎让机器成为常见的知识来源。随后 Amazon、Netflix 开始预测用户偏好、推荐选择。</span></div>`,
    note: 'ELIZA 是全书的一个暗桩：一个完全不理解你的程序，只要以“对话”的形式出现，人就会自动补上理解。此后每一次技术进步，都在加强这个形式。'
  },
  /* 11 ---------------------------------------------- */
  {
    n: 11, ch: 3, label: 'FROM TOOL TO ORACLE', zh: '从工具到神谕', bg: '#8BB6D2',
    x: 2.15, y: -2.7, d: 0.5,
    en: `${D('AI gradually shifted from providing answers to predicting what we want and influencing our decisions. People became more comfortable accepting choices made by machines.')}
      ${H('From tool to oracle, companion, authority and transcendence')}
      ${D('AI’s evolving social role.')}`,
    zhHtml: `${D('AI 逐渐从“提供答案”转向“预测我们想要什么、影响我们的决定”。人们也越来越习惯接受由机器做出的选择。')}
      ${H('从工具，到神谕、同伴、权威与超越')}
      ${D('AI 不断演变的社会角色。')}`,
    note: '这页几乎是一段过渡幕：四个词——工具、神谕、同伴、权威、超越——预告了后面所有的章节。'
  },
  /* 12 ---------------------------------------------- */
  {
    n: 12, ch: 3, label: 'SURPASSED / CONSULTED', zh: '超越与被咨询', bg: '#8BB6D2',
    x: 3.15, y: -1.65, d: 0.62,
    en: `${H('The history of AI')}
      <div class="row"><b>Surpassed</b><b>2010s</b><span>Deep learning made AI more powerful but also more complex and harder to understand.</span>
      <b>2014, 2017</b><span>AI began outperforming humans in areas such as games, creativity, and decision-making, producing strategies that humans could not always predict or explain.</span>
      <b>Consulted</b><b>2020</b><span>Generative AI enabled machines to produce text and communicate through natural language, shifting human–AI interaction from commands to conversations.</span>
      <b>2022</b><span>ChatGPT brought AI into everyday life. People increasingly turned to AI for answers, explanations, and advice, treating it as something that “knows.”</span></div>
      ${D('<b>AI was no longer just learning from and repeating human knowledge. It began making decisions that humans could not fully understand, but could not ignore because they worked.</b>')}`,
    zhHtml: `${H('AI 的历史')}
      <div class="row"><b>超越</b><b>2010s</b><span>深度学习让 AI 更强大，也更复杂、更难理解。</span>
      <b>2014, 2017</b><span>AI 开始在游戏、创造力、决策等领域超越人类，产出人类无法总是预测或解释的策略。</span>
      <b>被咨询</b><b>2020</b><span>生成式 AI 让机器生产文本、用自然语言交流，人机交互从“命令”转向“对话”。</span>
      <b>2022</b><span>ChatGPT 把 AI 带进日常生活。人们越来越多地向 AI 要答案、要解释、要建议，把它当作一个“知道”的东西。</span></div>
      ${D('<b>AI 不再只是学习和重复人类的知识。它开始做出人类无法完全理解、却又无法忽视的决定——因为那些决定有效。</b>')}`,
    note: '“超出人类可解释范围，但因为有效而无法忽视”——这是权威的现代定义。不需要被理解，只需要被证明有用。'
  },
  /* 13 ---------------------------------------------- */
  {
    n: 13, ch: 3, label: 'COMPANION / AGENT', zh: '伴侣与代理', bg: '#8BB6D2',
    x: 1.65, y: -3.15, d: 0.44,
    en: `${H('The history of AI')}
      <div class="row"><b>2023, 2024</b><span>AI entered our private lives, becoming more than a tool. It became a friend, mentor, listener, or even a companion. Through memory, personality, and continuous conversation, AI began to feel like a personal presence that was always there and understood “me.” Related research has described this stage as AI companionship—AI building relationships that resemble human social connections through continuous interaction.</span>
      <b>2024–2026</b><span>AI moved from “answering my questions” to “working for me.” AI agents could break down goals, use different tools, and carry out a series of actions on their own. Later developments in browser control, computer use, and multi-step task execution pushed the idea of AI agents even further.</span></div>`,
    zhHtml: `${H('AI 的历史')}
      <div class="row"><b>2023, 2024</b><span>AI 进入私人生活，不再只是工具。它成为朋友、导师、倾听者，甚至伴侣。通过记忆、人格与连续对话，AI 开始像一个一直在那里、并且“懂我”的存在。相关研究把这一阶段描述为 AI companionship——通过持续互动，AI 建立起类似人类社交联结的关系。</span>
      <b>2024–2026</b><span>AI 从“回答我的问题”走向“替我工作”。AI agent 可以拆解目标、调用不同工具、自主执行一系列动作。浏览器控制、电脑使用与多步任务执行的发展，把 agent 的概念推得更远。</span></div>`,
    note: '从“知道”到“陪伴”到“代劳”，角色一路向右。注意最后那句：agent 不只是被咨询，它开始拥有行动的权限。'
  },
  /* 14 ---------------------------------------------- */
  {
    n: 14, ch: 3, label: 'A TRANSCENDENT BEING', zh: '一种超越的存在', bg: '#8BB6D2',
    x: 3.6, y: -2.8, d: 0.56,
    en: `${H('Future | A transcendent being')}
      ${D('As AI grows more intelligent and autonomous, it may become more than a tool. As people rely on it for knowledge, guidance, comfort, and decisions, AI may take on a transcendent role. Human–AI relationships may evolve into a new form of belief, built on trust, dependence, and belief in a higher intelligence.')}`,
    zhHtml: `${H('未来 | 一种超越的存在')}
      ${D('当 AI 变得更智能、更自主，它可能不再只是工具。当人们依赖它获得知识、指引、安慰与决定，AI 可能承担一种超越性的角色。人机关系可能演化成一种新的信仰形式——建立在信任、依赖，以及对更高智能的相信之上。')}`,
    note: '全书最像经文的一页：几乎全是抽象名词，没有一个具体案例。语气变了，内容也就变成了信仰陈述。'
  },
  /* 15 ---------------------------------------------- */
  {
    n: 15, ch: 4, label: 'SURVEY ON AI AS RELIGION', zh: '作为宗教的 AI 调查', bg: '#F0C081',
    x: -1.45, y: 0.15, d: 0.58,
    en: `${H('Survey on AI as Religion')}
      <p class="q" style="font-size:20px">Social Perceptions (n=50)</p>
      <p class="cite">Fifty voices. A small, unscientific sample — closer to testimony than to statistics.</p>`,
    zhHtml: `${H('关于“AI 作为宗教”的调查')}
      <p class="q" style="font-size:20px">社会认知（样本 n=50）</p>
      <p class="cite">五十个声音。一个很小、并不科学的样本——更接近证词，而不是统计。</p>`,
    note: '调查页只有标题，没有数据。这个空缺本身是内容：结论要由读者自己补上，或被下一章的框架接管。'
  },
  /* 16 ---------------------------------------------- */
  {
    n: 16, ch: 4, label: 'THE SEVEN DIMENSIONS', zh: '宗教的七个维度', bg: '#F0C081',
    x: -3.05, y: 0.85, d: 0.88,
    en: `${H('The Seven Dimensions of Religion · Christianity')}
      ${ROW('Transcendent / supernatural beliefs', 'God, the Trinity, angels, Heaven, Hell, resurrection, etc.')}
      ${ROW('Scriptures, doctrines &amp; symbols', 'The Bible; the Trinity, original sin, salvation; the cross')}
      ${ROW('Rituals &amp; worship', 'Prayer, Sunday worship, baptism, Eucharist, Mass')}
      ${ROW('Ethics &amp; morality', 'Love of God and neighbour, Ten Commandments, forgiveness, charity, compassion')}
      ${ROW('Religious community / organization', 'Churches, dioceses, clergy such as priests, pastors, and bishops; Catholic, Protestant, and Orthodox traditions')}`,
    zhHtml: `${H('宗教的七个维度 · 基督教')}
      ${ROW('超越 / 超自然信念', '上帝、三位一体、天使、天堂、地狱、复活等')}
      ${ROW('经典、教义与符号', '《圣经》；三位一体、原罪、救赎；十字架')}
      ${ROW('仪式与崇拜', '祈祷、主日礼拜、洗礼、圣餐、弥撒')}
      ${ROW('伦理与道德', '爱上帝与爱邻人、十诫、宽恕、慈善、慈悲')}
      ${ROW('宗教社群 / 组织', '教会、教区、神职人员（神父、牧师、主教）；天主教、新教、东正教传统')}`,
    note: '七维框架原本用于比较宗教。把它摆到 AI 面前，问题就变成：它是否已经有了自己的“经文”（训练语料）、“仪式”（每日提问）、“教会”（平台与社区）、“伦理”（对齐规范）。'
  },
  /* 17 ---------------------------------------------- */
  {
    n: 17, ch: 4, label: 'ISLAM / BUDDHISM', zh: '伊斯兰教 / 佛教', bg: '#F0C081',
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
    zhHtml: `${H('伊斯兰教')}
      ${ROW(' ', '独一的真主（安拉）、天使、先知、审判日、天堂与地狱等')}
      ${ROW(' ', '《古兰经》与圣训；五功、六大信仰；新月是常见的文化符号')}
      ${ROW(' ', '每日五次礼拜、斋月封斋、天课、赴麦加朝觐')}
      ${ROW(' ', '顺从真主、公正、诚实、施舍、自律；清真（halal）与禁忌（haram）规范')}
      ${ROW(' ', '乌玛（穆斯林社群）、清真寺、伊玛目；没有单一的世界性教会层级')}
      ${H('佛教')}
      ${ROW(' ', '佛、菩萨、六道轮回、业、涅槃；对超自然的看法因传统而异')}
      ${ROW(' ', '三藏与各类佛典；四圣谛、八正道、缘起；法轮、莲花')}
      ${ROW(' ', '礼佛、诵经、禅修、供养、持戒、朝圣')}
      ${ROW(' ', '五戒、慈悲、不害、不盗、正语等')}
      ${ROW(' ', '僧伽（僧团）、寺院、比丘、比丘尼与在家众；不同宗派组织不同')}`,
    note: '两个传统放在同一组维度里读，宗教就不再是“信什么”，而是一套可拆解的社会技术：叙事、文本、仪式、伦理、组织。AI 可以逐项对照。'
  },
  /* 18 ---------------------------------------------- */
  {
    n: 18, ch: 4, label: 'DETAIL / ANNOTATION', zh: '放大细节', bg: '#F0C081',
    x: -3.85, y: 0.25, d: 0.4,
    en: `${H('Detail: the two first dimensions, magnified')}
      ${D('A cropped, enlarged view of the Christian column. Two red fields are drawn behind the first two dimensions — the parts of a religion that could most plausibly migrate to a machine: an omniscient presence, and a citable text.')}
      <p class="cite">See plate 16 for the full table.</p>`,
    zhHtml: `${H('细节：前两个维度的放大')}
      ${D('基督教一栏的裁切放大。两个红色色块压在前两个维度之下——宗教中最可能迁移到机器上的部分：一个全知的存在，和一部可以引用的文本。')}
      <p class="cite">完整的表格见第 16 幅。</p>`,
    note: '红线不是划分，是圈选：作者在用图形标记“这里可以替换成 AI”。放大这个动作本身，也在提示读者——这本书的论点藏在细节里。'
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
      <div class="plate-meta"><span class="pno">PL ${String(p.n).padStart(2,'0')}</span><span>${CHAPTERS[p.ch].rn} · ${p.label}</span></div>
      <div class="plate-title"><b>${p.label}</b><i>${p.zh}</i></div>`;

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
    g.innerHTML = `<span class="grule"></span>${c.rn} · ${c.name}<span class="gzh">${c.zh}</span>`;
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
  { en: 'What do you ask it?', zh: '你会问它什么？', tag: 'WE ASK' },
  { en: 'What do you return to it for?', zh: '你会为了什么再回来？', tag: 'WE RETURN' },
  { en: 'What do you trust it with?', zh: '你会把什么托付给它？', tag: 'WE TRUST' },
  { en: 'What do you confess to it?', zh: '你会向它告解什么？', tag: 'WE CONFESS' },
  { en: 'What do you believe because of it?', zh: '因为它，你相信了什么？', tag: 'WE BELIEVE' }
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
  toast('你的声音已进入档案 · your voice is now in this archive');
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
  lensBtn.textContent = 'MAGNIFY · 放大';
  $('#lensHint').classList.remove('on');

  rpCh.textContent = `${CHAPTERS[p.ch].rn} · ${CHAPTERS[p.ch].name}`;
  rpTitle.textContent = p.label;
  rpZh.textContent = p.zh;
  rpPlate.textContent = `PLATE ${String(p.n).padStart(2,'0')} / 18 · ${CHAPTERS[p.ch].zh}`;
  rpBody.innerHTML = currentLang === 'zh' ? p.zhHtml : p.en;
  rpCount.textContent = `${String(p.n).padStart(2,'0')} / 18`;
  $('#rpNav').style.display = '';
  setLangButtons();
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


let currentLang = 'en';
function setLangButtons(){
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === currentLang));
}

function openVoice(v){
  readerKind = 'voice'; readerVoiceObj = v;
  $('#reader').classList.add('open');
  reader.classList.remove('lens');
  lensBtn.style.display = 'none';

  const pal = VOICE_PALETTE[v.pal % VOICE_PALETTE.length];
  $('#reader').style.setProperty('--pc', pal.bg);

  rpCh.textContent = `YOUR VOICE · 你的声音`;
  rpTitle.textContent = 'VOICE';
  rpZh.textContent = PROMPTS[v.prompt].zh;
  rpPlate.textContent = `VOICE ${String(v.id).padStart(3,'0')} · ${PROMPTS[v.prompt].tag}`;
  rpBody.innerHTML = `<p class="q" style="font-size:19px">“${escapeHtml(v.text)}”</p>
    <p class="cite">${new Date(v.t).toLocaleString('zh-CN')}</p>`;
  rpCount.textContent = `V ${String(v.id).padStart(3,'0')}`;

  readerImg.style.display = 'none';
  readerVoice.style.display = 'flex';
  readerVoice.style.background = pal.bg;
  readerVoice.style.color = pal.ink;
  readerVoice.innerHTML = `<q>${escapeHtml(v.text)}</q>`;

  renderNote('这是你留下的声音。它现在和其他碎片一起漂浮，会随相机靠近而变清晰。刷新页面它仍然在这里；清空浏览器数据则会消失。');
  $('#rpNav').style.display = 'none';
  updateHud();
}

function renderNote(text){
  rpNote.innerHTML = text ? `<b>Reading / 读法</b><p>${text}</p>` : '';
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

/* language toggle inside reader */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-lang]');
  if (!t) return;
  currentLang = t.dataset.lang;
  setLangButtons();
  if (readerKind === 'plate'){
    const p = PLATES[readerIdx];
    rpBody.innerHTML = currentLang === 'zh' ? p.zhHtml : p.en;
  }
});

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
  lensBtn.textContent = lensOn ? 'RESET · 复原' : 'MAGNIFY · 放大';
  if (lensOn){
    $('#readerImg').src = 'assets/full/18.jpg';
    lensState = { x: 0, y: 0, z: 1.35 };
    applyLens();
    toast('拖拽移动，滚轮缩放 · 看红线圈住了什么');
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
    b.innerHTML = `<span class="rn">${c.rn}</span><span class="rname">${c.short}</span><span class="rzh">${c.zh}</span>`;
    b.addEventListener('click', () => {
      const f = chapterCenter(i);
      camT.x = f.x; camT.y = f.y; camT.zoom = f.zoom;
      camClamp(); hideHint();
      toast(`前往 ${c.rn} · ${c.zh}`);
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
  toast('档案已重新漂移 · embrace uncertainty');
  hideHint();
});

/* ---------------- voice drawer ---------------- */

const drawer = $('#drawer');
let promptIdx = 0;

function promptText(i){
  const p = PROMPTS[i % PROMPTS.length];
  $('#dPrompt').innerHTML = `<em>${p.en}</em>${p.zh}`;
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
  if (!txt){ toast('写一句再提交 · say something first'); return; }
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
