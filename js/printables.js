/* Printable worksheets, games and trackers. Each returns HTML for one or two printed pages. */
window.BF = window.BF || {};
(() => {
const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const sheet = (title, sub, body, src) =>
  `<section class="sheet"><header class="sh-head"><h1>${title}</h1><p>${sub}</p></header>${body}
   <footer class="sh-foot">Best Friend 4 U · ${src}</footer></section>`;
const lines = (n, label='') => Array.from({length:n}, () => `<div class="wline">${label}</div>`).join('');
const table = (head, rows, h=34) =>
  `<table class="pt"><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${
    rows.map(r=>`<tr style="height:${h}px">${r.map((c,i)=>i===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const blankRows = (labels, cols) => labels.map(l => [l, ...Array(cols).fill('')]);

// --- simple face drawing for feeling cards ---
const mouths = {smile:'M32 62 Q50 78 68 62', big:'M30 58 Q50 86 70 58 Z', frown:'M32 72 Q50 58 68 72', flat:'M34 67 L66 67', wavy:'M30 68 Q37 61 44 68 T58 68 T72 68', o:'', small:'M42 66 Q50 70 58 66'};
const face = (mouth, brow, extra='') => `<svg viewBox="0 0 100 100" class="face"><circle cx="50" cy="50" r="44" fill="none" stroke="#222" stroke-width="3"/>
 ${brow==='angry'?'<path d="M26 30 L42 38 M74 30 L58 38" stroke="#222" stroke-width="3"/>':''}
 ${brow==='worried'?'<path d="M26 36 L42 30 M74 36 L58 30" stroke="#222" stroke-width="3"/>':''}
 ${brow==='raised'?'<path d="M28 28 Q36 22 44 28 M56 28 Q64 22 72 28" fill="none" stroke="#222" stroke-width="3"/>':''}
 ${brow==='sleepy'?'<path d="M30 44 Q36 48 42 44 M58 44 Q64 48 70 44" fill="none" stroke="#222" stroke-width="3"/>':'<circle cx="36" cy="44" r="4.5"/><circle cx="64" cy="44" r="4.5"/>'}
 ${mouth==='o'?'<ellipse cx="50" cy="68" rx="8" ry="10" fill="none" stroke="#222" stroke-width="3"/>':`<path d="${mouths[mouth]}" fill="none" stroke="#222" stroke-width="3"/>`}${extra}</svg>`;
const feelings = [
 ['Happy','smile',''],['Sad','frown','','<path d="M35 52 q-3 7 0 9 q3 -2 0 -9" fill="#5aa0d8"/>'],['Angry','flat','angry'],['Scared','o','worried'],
 ['Surprised','o','raised'],['Tired','small','sleepy'],['Proud','big',''],['Frustrated','wavy','angry'],
 ['Worried','wavy','worried'],['Excited','big','raised'],['Calm','small',''],['Disappointed','frown','worried']];

BF.printables = [
{id:'tummy', t:'Tummy time tracker', ages:'0–1', who:'Parent', d:'Log short tummy-time sessions and build up to 30+ minutes a day.', ref:'who2019',
 html:()=>sheet('Tummy time tracker','Aim for 30+ minutes a day in short sessions. Start with 1–3 minutes, several times a day. Tummy-to-chest counts!',
  table(['Week of ____','Session 1','Session 2','Session 3','Session 4','Session 5','Total min'], blankRows(days,6), 52) +
  `<div class="tips"><b>Ideas:</b> lie face to face · roll a towel under the chest · mirror on the floor · toys just out of reach · sing and talk at eye level.<br><b>Ask your doctor</b> if baby always turns the head one way or strongly hates every position.</div>`,
  'WHO (2019) guidelines for children under 5; Hewitt et al. (2020) Pediatrics')},

{id:'serve', t:'Serve & return daily log', ages:'0–3', who:'Parent', d:'The 5 steps of serve and return, with a week of practice notes.', ref:'harvard_serve',
 html:()=>sheet('Serve & return: 5 steps','Back-and-forth moments build your child\'s brain. Practice once a day and jot down what happened.',
  `<ol class="steps"><li><b>Notice the serve.</b> What is your child looking at, pointing at, babbling about?</li><li><b>Return it.</b> Smile, nod, touch, pick up the object, talk.</li><li><b>Name it.</b> "That\'s a dog! A big brown dog."</li><li><b>Take turns and wait.</b> Give your child time to respond.</li><li><b>Practice endings and beginnings.</b> Notice when they\'re done and follow their next interest.</li></ol>` +
  table(['Day','What did my child "serve"?','How I returned it','How many turns?'], blankRows(days,3), 56),
  'Center on the Developing Child, Harvard; Romeo et al. (2018) Psychological Science')},

{id:'feelings', t:'Feelings faces cards', ages:'1–8', who:'Together', d:'12 cut-out emotion cards for naming feelings, games and check-ins.', ref:'havighurst2010',
 html:()=>sheet('Feelings faces','Cut out the cards. Name the feeling, make the face together, and ask "When did you feel like this?"',
  `<div class="cards">${feelings.map(([n,m,b,x])=>`<div class="card">${face(m,b,x||'')}<b>${n}</b></div>`).join('')}</div>
  <div class="tips"><b>Games:</b> Feelings charades · "How does the character feel?" during stories · morning check-in: point to your feeling · Memory game with two printed sets.</div>`,
  'Emotion coaching: Gottman et al. (1996); Havighurst et al. (2010)')},

{id:'routine', t:'Routine picture cards', ages:'2–6', who:'Together', d:'Morning and bedtime routine cards your child draws or decorates.', ref:'mindell2015',
 html:()=>{const mk=(title,steps)=>`<h2>${title}</h2><div class="routine">${steps.map((s,i)=>`<div class="rcard"><span class="num">${i+1}</span><div class="draw">draw or glue a photo</div><b>${s}</b></div>`).join('')}</div>`;
  return sheet('My routines','Let your child draw each step or glue a photo of them doing it. Hang it at their eye level and point to the next step instead of nagging.',
   mk('Morning',['Wake up','Toilet & wash','Get dressed','Breakfast','Brush teeth','Shoes & coat'])+mk('Bedtime',['Bath','Pajamas','Brush teeth','Book','Song & cuddle','Lights out']),
   'Mindell et al. (2015) Sleep: consistent bedtime routines improve sleep');}},

{id:'food', t:'New food explorer chart', ages:'1–8', who:'Together', d:'Track up to 15 tiny tastes of new foods, with no pressure.', ref:'wardle2003',
 html:()=>sheet('Food explorer','Children often need 8–15 tries before liking a new food. A tiny taste counts. Lick, sniff or touch counts too! Color a circle for each try.',
  `<table class="pt food"><thead><tr><th>Food</th>${Array.from({length:15},(_,i)=>`<th>${i+1}</th>`).join('')}</tr></thead><tbody>${
   Array.from({length:8},()=>`<tr><th class="wide"></th>${'<td><span class="dot"></span></td>'.repeat(15)}</tr>`).join('')}</tbody></table>
   <div class="tips"><b>Rules for grown-ups:</b> you decide what, when and where; your child decides whether and how much. Serve one "safe" food each meal. No pressure, bribes or dessert deals. Eat the food yourself and enjoy it!</div>`,
  'Wardle et al. (2003) Appetite; Galloway et al. (2006) Appetite; Satter (2007)')},

{id:'numberboard', t:'Number race board game (1–10)', ages:'3–6', who:'Together', d:'The simple linear board game shown to boost preschool number skills in 4 sessions.', ref:'ramani2008',
 html:()=>sheet('Number race 1 to 10','Play 4+ times over two weeks, about 15 minutes each. On your turn, spin, move, and say the numbers out loud: "five, six!"',
  `<div class="board"><div class="bs start">START</div>${Array.from({length:10},(_,i)=>`<div class="bs c${i%2}">${i+1}</div>`).join('')}<div class="bs end">FINISH</div></div>
   <div class="row2"><div><h2>Spinner</h2><svg viewBox="0 0 200 200" class="spin"><circle cx="100" cy="100" r="90" fill="none" stroke="#222" stroke-width="3"/><line x1="10" y1="100" x2="190" y2="100" stroke="#222" stroke-width="3"/><text x="100" y="65" font-size="48" text-anchor="middle">1</text><text x="100" y="165" font-size="48" text-anchor="middle">2</text><circle cx="100" cy="100" r="5"/></svg><p class="small">Hold a paper clip at the center with a pencil tip and flick it.</p></div>
   <div><h2>Players</h2><div class="pawns">${['','',''].map(()=>'<div class="pawn"><div></div><span>cut, fold, color</span></div>').join('')}</div>
   <h2>Why it works</h2><p class="small">A straight line of numbers helps children build a "mental number line": bigger numbers are farther along. Saying the numbers while moving was key in the research.</p></div></div>`,
  'Ramani & Siegler (2008) Child Development')},

{id:'crowd', t:'Dialogic reading cheat sheet', ages:'2–6', who:'Parent', d:'PEER and CROWD prompts to turn story time into conversation.', ref:'whitehurst1988',
 html:()=>sheet('Dialogic reading: PEER + CROWD','Turn your child into the storyteller. Use 1–2 prompts per page, not every page, and keep it fun.',
  `<h2>PEER: the sequence</h2><div class="g4"><div><b>P</b>rompt<br>Ask about the book</div><div><b>E</b>valuate<br>Praise or gently correct</div><div><b>E</b>xpand<br>Add words to their answer</div><div><b>R</b>epeat<br>Let them say it again</div></div>
   <h2>CROWD: types of prompts</h2>${table(['Prompt','What it is','Example'],[
    ['C — Completion','Leave a blank at the end of a line','"Brown bear, brown bear, what do you ___?"'],
    ['R — Recall','Ask what happened','"What did the caterpillar eat on Monday?"'],
    ['O — Open-ended','Describe a picture','"Tell me what\'s happening here."'],
    ['W — Wh- questions','What, where, who, why','"Why is the boy sad?"'],
    ['D — Distancing','Link to your child\'s life','"Remember when we saw a duck at the park?"']],48)}
   <h2>Example</h2><p>Child: "Dog!" · Parent: "Yes! A <i>spotted</i> dog. What is the spotted dog doing?" · Child: "Running." · Parent: "He\'s running after the ball! Can you say that?"</p>`,
  'Whitehurst et al. (1988) Developmental Psychology; Mol et al. (2008)')},

{id:'calm', t:'My calm-down plan', ages:'3–11', who:'Together', d:'Child picks strategies for big feelings. Make it together when everyone is calm.', ref:'havighurst2010',
 html:()=>sheet('My calm-down plan','Fill this in together when everyone is calm. Practice the strategies when calm, so they work when upset.',
  `<div class="row2"><div><h2>My body tells me I\'m upset when…</h2>${lines(3)}<h2>My calm-down spot is…</h2>${lines(1)}</div>
   <div><h2>Things that help me (circle)</h2><ul class="choices"><li>Balloon breathing: in through the nose 4, out through the mouth 6</li><li>Squeeze a pillow or soft toy</li><li>Count to 10, then back down</li><li>Get a hug</li><li>Drink water</li><li>Jump 10 times or run in place</li><li>Draw my feeling</li><li>Listen to a song</li><li>Look for 5 things I can see</li><li>My idea: ____________</li></ul></div></div>
   <h2>After I calm down, I can…</h2><p>Talk about what happened · Fix things up · Try again · Ask for help</p><h2>Grown-ups can help me by…</h2>${lines(2)}`,
  'Emotion coaching (Havighurst et al., 2010); executive function (Diamond & Lee, 2011)')},

{id:'thermo', t:'Feelings thermometer', ages:'4–11', who:'Together', d:'Rate feeling intensity 1–5 and match a strategy to each level.', ref:'gottman1996',
 html:()=>sheet('Feelings thermometer','How big is my feeling? Point to the number, then pick what to do.',
  `<div class="thermo">${[[5,'EXPLODING','I need help to be safe. Go to calm spot, adult helps.'],[4,'Very upset','Breathing, squeeze, move my body.'],[3,'Upset','Name it, take a break, ask for help.'],[2,'A bit bothered','Talk about it, try again.'],[1,'Calm and OK','Ready to learn and play!']].map(([n,a,b])=>`<div class="tl l${n}"><span>${n}</span><b>${a}</b><em>${b}</em></div>`).join('')}</div>
   <h2>My own words for each level</h2>${table(['Level','How it feels in my body','What helps me'],blankRows(['5','4','3','2','1'],2),40)}`,
  'Gottman et al. (1996); Havighurst et al. (2010)')},

{id:'stars', t:'Behavior star chart', ages:'3–8', who:'Together', d:'Short-term chart for one new behavior, built on Parent Management Training rules.', ref:'kazdin2008',
 html:()=>sheet('Star chart','Use for ONE hard new behavior, for 2–4 weeks, then fade out. Praise every time a star is earned.',
  `<div class="row2"><div><h2>The behavior (positive, specific)</h2>${lines(1)}<p class="small">Example: "Put shoes by the door when we get home." Not "Be good".</p></div><div><h2>Stars needed for a reward</h2>${lines(1)}</div></div>`+
  table(['Week','Mon','Tue','Wed','Thu','Fri','Sat','Sun'], blankRows(['Week 1','Week 2','Week 3','Week 4'],7), 70) +
  `<h2>Reward menu (small, cheap, often time with you)</h2><div class="g4"><div>Extra story</div><div>Pick dinner</div><div>Park trip</div><div>Stay up 10 min</div></div>
   <div class="tips"><b>Make it work:</b> 1. Praise right away and specifically. 2. Give stars immediately. 3. Never take stars away. 4. Start easy so success comes fast. 5. Fade: stars every other time, then a weekly reward, then just praise.</div>`,
  'Kazdin (2008); Kaminski et al. (2008) J Abnormal Child Psychology')},

{id:'pride', t:'Special time (PRIDE) log', ages:'2–8', who:'Parent', d:'Daily 5–10 minute child-led play using the PRIDE skills from PCIT.', ref:'thomas2007',
 html:()=>sheet('Special time with PRIDE skills','5–10 minutes daily. Child leads the play; you follow. No commands, questions or criticism during special time.',
  `<div class="g5"><div><b>P</b>raise<br><i>"Great idea to build a tower!"</i></div><div><b>R</b>eflect<br><i>Repeat their words: "A red car."</i></div><div><b>I</b>mitate<br><i>Copy their play</i></div><div><b>D</b>escribe<br><i>"You\'re stacking the blue block."</i></div><div><b>E</b>njoy<br><i>Smile, laugh, warm voice</i></div></div>`+
  table(['Day','Minutes','Labeled praises','What we played','How it went (1–5)'], blankRows(days,4), 50),
  'Parent-Child Interaction Therapy: Thomas & Zimmer-Gembeck (2007)')},

{id:'chores', t:'Family chores chart', ages:'4–15', who:'Together', d:'Weekly chart with age-appropriate chore ideas.', ref:'white2019',
 html:()=>sheet('Family team chores','Everyone helps because we are a team. Fill in names and jobs together.',
  table(['Name / job','Mon','Tue','Wed','Thu','Fri','Sat','Sun'], blankRows(['','','','','',''],7), 44) +
  `<h2>Ideas by age</h2>${table(['Age','Chores'],[['2–3','Put toys away, put clothes in the hamper, feed a pet with help'],['4–5','Set the table, match socks, water plants, make the bed simply'],['6–8','Clear the table, sort laundry, simple meal prep, take out recycling'],['9–11','Load the dishwasher, vacuum, make a simple meal, laundry with help'],['12–15','Cook a family meal, do own laundry, mow the lawn, babysit siblings briefly']],36)}`,
  'White, DeBoer & Scharf (2019) J Developmental & Behavioral Pediatrics')},

{id:'jars', t:'Save · Spend · Give jars', ages:'5–11', who:'Child', d:'Jar labels and a money tracker for early money habits.', ref:'whitebread2013',
 html:()=>sheet('Save · Spend · Give','Cut out the labels and stick them on three jars. Split every bit of money you get.',
  `<div class="g3 jars"><div><b>SAVE</b><span>for something big</span><em>My goal: ________</em></div><div><b>SPEND</b><span>for now</span><em>&nbsp;</em></div><div><b>GIVE</b><span>to help others</span><em>&nbsp;</em></div></div>`+
  table(['Date','Money in','Save','Spend','Give','What I did with it'], blankRows(Array(10).fill(''),5), 34),
  'Whitebread & Bingham (2013) Money Advice Service')},

{id:'readlog', t:'Reading log', ages:'2–11', who:'Together', d:'Track books read together, with a star rating and a favorite part.', ref:'mol2011',
 html:()=>sheet('Our reading log','Read together every day. Draw or write your favorite part!',
  table(['Date','Book title','Who read?','Stars ☆☆☆','Favorite part'], blankRows(Array(14).fill(''),4), 38),
  'Bus et al. (1995); Mol & Bus (2011) Psychological Bulletin')},

{id:'woop', t:'WOOP goal sheet', ages:'8–15', who:'Child', d:'Wish, Outcome, Obstacle, Plan: a tested goal-setting method.', ref:'duckworth2011',
 html:()=>sheet('WOOP my goal','A goal-setting method tested in teens. Picture it, then plan for what gets in the way.',
  ['W — Wish: what do I want to achieve (challenging but possible)?','O — Outcome: what is the best result? How will I feel?','O — Obstacle: what inside ME might stop me? (e.g., getting distracted, feeling tired)','P — Plan: If ________ (obstacle) happens, then I will ________.'].map(h=>`<h2>${h}</h2>${lines(3)}`).join('') +
  `<h2>Check-in</h2>${table(['Date','Did I follow my plan?','What will I change?'],blankRows(['','','',''],2),34)}`,
  'Duckworth, Oettingen et al. (2011) Educational Psychology')},

{id:'stopthink', t:'Stop · Think · Go problem solver', ages:'5–11', who:'Together', d:'Step-by-step worksheet for social problems and conflicts.', ref:'durlak2011',
 html:()=>sheet('Stop · Think · Go','When there\'s a problem, use the traffic light.',
  `<div class="traffic"><div class="tr red"><b>STOP</b><span>Calm down. How do I feel?</span>${lines(1)}</div>
   <div class="tr amber"><b>THINK</b><span>What is the problem? What could I do? (3 ideas)</span>${lines(1,'Problem:')}${lines(1,'1.')}${lines(1,'2.')}${lines(1,'3.')}<span>What might happen with each? Which is fair and safe?</span></div>
   <div class="tr green"><b>GO</b><span>Try the best idea. How did it go?</span>${lines(2)}</div></div>`,
  'Social-emotional learning: Durlak et al. (2011) Child Development')},

{id:'meeting', t:'Family meeting agenda', ages:'5–15', who:'Together', d:'15–20 minute weekly meeting format with problem-solving.', ref:'greene2004',
 html:()=>sheet('Family meeting','Once a week, 15–20 minutes, everyone gets a say. Rotate who leads.',
  ['1. Appreciations: one thing I noticed someone do well this week','2. Last week\'s solutions: did they work?','3. Problem to solve (one at a time): everyone shares ideas, no idea is silly','4. We agree to try…','5. Plans: calendar for next week','6. Fun: pick a family activity'].map(h=>`<h2>${h}</h2>${lines(2)}`).join(''),
  'Collaborative problem solving (Greene et al., 2004); autonomy support (Vasquez et al., 2016)')},

{id:'media', t:'Family media agreement', ages:'7–15', who:'Together', d:'Write your own family rules for phones, games and social media.', ref:'apa2023',
 html:()=>sheet('Our family media agreement','Make this together. Grown-ups agree to rules too! Review every 6 months.',
  ['Screen-free times and places (meals, bedrooms at night, homework time…)','Where devices charge overnight','Which apps, games and sites are OK, and when we\'ll revisit','Privacy and safety: passwords, sharing photos, talking to strangers','Kindness: what we post and how we treat others online','If something goes wrong online I will… (and parents promise not to overreact)','Grown-ups promise to…'].map(h=>`<h2>${h}</h2>${lines(2)}`).join('') +
  `<div class="sign">Signed: ${lines(1)}</div>`,
  'APA (2023) health advisory; U.S. Surgeon General (2023); Carter et al. (2016)')},

{id:'planb', t:'Solve it together (Plan B)', ages:'6–15', who:'Parent', d:'Collaborative problem-solving worksheet for recurring conflicts.', ref:'greene2004',
 html:()=>sheet('Solve it together','For recurring problems. Do it at a calm time, not in the middle of a conflict.',
  `<h2>1. Empathy: understand their concern</h2><p class="small">"I\'ve noticed that ________ has been hard. What\'s up?" Listen, reflect, ask "What else?"</p>${lines(3,'Their concern:')}
   <h2>2. Define your concern</h2><p class="small">"My concern is…" Be specific about why it matters.</p>${lines(2,'My concern:')}
   <h2>3. Invitation: brainstorm solutions that work for both</h2><p class="small">"I wonder if there\'s a way we could… Do you have any ideas?"</p>${lines(4,'Idea:')}
   <h2>4. Choose one, try it, check back</h2>${lines(2,'We\'ll try:')}${lines(1,'Check back on:')}`,
  'Greene et al. (2004) J Consulting & Clinical Psychology')},

{id:'hand', t:'My trusted adults hand', ages:'3–8', who:'Together', d:'Trace a hand and name five safe adults; includes body safety rules.', ref:'walsh2015',
 html:()=>sheet('My helping hand','Trace your child\'s hand. Write a trusted adult on each finger, people they can tell anything.',
  `<div class="row2"><div class="trace">Trace hand here</div><div>${[1,2,3,4,5].map(n=>`<h2>Finger ${n}</h2>${lines(1,'Name & phone:')}`).join('')}</div></div>
   <h2>My body safety rules</h2><ol class="steps"><li>My body belongs to me.</li><li>Private parts are the parts covered by my swimsuit.</li><li>No one should touch my private parts or ask me to touch theirs (except a doctor with my parent there).</li><li>We don\'t keep secrets about touching. Surprises are OK; secrets are not.</li><li>If something feels wrong I say NO, go away, and TELL a grown-up on my hand. It\'s never my fault.</li></ol>`,
  'Walsh et al. (2015) Cochrane Review of body-safety education')},

{id:'sleeplog', t:'Two-week sleep diary', ages:'0–15', who:'Parent', d:'Track bedtime, wake time, night wakings and naps to spot patterns.', ref:'paruthi2016',
 html:()=>sheet('Sleep diary (2 weeks)','Record for 2 weeks before changing anything, then share with your doctor if needed.',
  table(['Day','Lights out','Fell asleep','Night wakings','Woke up','Naps','Screens before bed?','Mood next day'], blankRows(Array.from({length:14},(_,i)=>`Day ${i+1}`),7), 30) +
  `<div class="tips"><b>Hours needed per 24 h:</b> 4–12 mo 12–16 · 1–2 y 11–14 · 3–5 y 10–13 · 6–12 y 9–12 · 13–18 y 8–10.</div>`,
  'Paruthi et al. (2016) American Academy of Sleep Medicine consensus')},

{id:'parentcheck', t:'Parent weekly check-in', ages:'All', who:'Parent', d:'Self-care, mood and positive-attention check for you.', ref:'goodman2011',
 html:()=>sheet('Parent weekly check-in','Children do better when parents are supported. Be honest and kind with yourself.',
  table(['This week','Rating 1–5','Note'],[['My sleep','',''],['My mood','',''],['My stress','',''],['Time for myself','',''],['Support from partner / family / friends','',''],['Positive moments with my child','',''],['Times I lost my temper (and repaired?)','','']],44) +
  `<h2>Three things that went well</h2>${lines(3)}<h2>One thing I\'ll try next week</h2>${lines(2)}
   <div class="tips"><b>Get help</b> if low mood, anxiety or irritability lasts more than 2 weeks, or you have thoughts of harming yourself or your child. Talk to your doctor or call a crisis line (US/Canada 988 · UK/Ireland 116 123 · Australia 13 11 14).</div>`,
  'Goodman et al. (2011); Paulson & Bazemore (2010)')},

{id:'gratitude', t:'Three good things journal', ages:'8–15', who:'Child', d:'A week of gratitude prompts for tweens and teens.', ref:'froh2008',
 html:()=>sheet('Three good things','Each evening, write three things that went well and why. Small things count.',
  days.map(d=>`<div class="gday"><b>${d}</b>${lines(3)}</div>`).join(''),
  'Froh, Sefick & Emmons (2008) J School Psychology')}
];
BF.printById = Object.fromEntries(BF.printables.map(p=>[p.id,p]));
})();
