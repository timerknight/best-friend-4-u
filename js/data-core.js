/* Core principles, evidence grades, myths, book & program library, app ideas.
   Citation markers in text: [refId] or [refA,refB] — rendered as clickable superscripts. */
window.BF = window.BF || {};

BF.grades = {
  A: {label:'Strong evidence', text:'Several randomized trials or meta-analyses agree.'},
  B: {label:'Good evidence', text:'At least one randomized trial, or consistent large long-term studies.'},
  C: {label:'Emerging / expert consensus', text:'Plausible and widely recommended, with limited direct testing.'},
  M: {label:'Myth', text:'Tested and not supported.'}
};

BF.principles = [
 {t:'Warm and firm at the same time', g:'A',
  p:['The single most replicated finding in parenting research is that children do best with parents who are both warm (affectionate, responsive, interested) and firm (clear rules, follow-through, age-appropriate expectations) [baumrind1966,pinquart2017]. Researchers call this the authoritative style.',
     'It beats the authoritarian style (strict but cold, "because I said so") and the permissive style (warm but no limits). It holds across every world region studied, although strict styles mean different things in different cultures [pinquart2018,chao1994].'],
  do:['Explain the reasons for rules in simple words.','Hold the limit kindly: "I won\'t let you hit. You can stomp your feet instead."','Let rules loosen as your child shows they can handle more.'],
  dont:['Rule by fear or insults.','Give in to whining or tantrums so they stop: it teaches that tantrums work.']},
 {t:'Connection is the foundation', g:'A',
  p:['Back-and-forth, responsive interaction, which researchers call "serve and return", literally builds brain circuits [harvard_serve]. Children with at least one stable, responsive adult are buffered against stress [shonkoff2012].',
     'Positive childhood experiences, such as feeling able to talk to family and feeling supported, predict good adult mental health even for children who faced adversity [bethell2019,felitti1998].'],
  do:['Give 10–15 minutes of child-led "special time" daily, phone away.','Notice and answer your child\'s bids for attention: a look, a question, a shown drawing.'],
  dont:['Let your phone interrupt most interactions. "Technoference" predicts more behavior problems [mcdaniel2018].']},
 {t:'Attention is your most powerful tool', g:'A',
  p:['Children work hard for attention, positive or negative. The best-tested parenting programs (Parent Management Training, PCIT, Triple P, Incredible Years) all start by greatly increasing specific praise and positive attention for the behavior you want [kaminski2008,thomas2007,sanders2014,menting2013].',
     'Aim for many more positive than corrective interactions each day. Then mild misbehavior can often be ignored, and serious misbehavior gets a calm, brief, predictable consequence.'],
  do:['Praise the exact behavior: "You put your shoes by the door the first time I asked. Thank you!"','Use "when–then": "When your teeth are brushed, then we read."'],
  dont:['Only notice your child when something goes wrong.']},
 {t:'Never hit, never humiliate', g:'A',
  p:['Spanking does not improve behavior in the long run. It predicts more aggression, more behavior problems, poorer relationships and poorer mental health [gershoff2016]. The American Academy of Pediatrics advises against it [sege2018].',
     'Harsh verbal discipline (yelling, insults, shaming) is harmful too: in teens it predicted more conduct problems and depression, even in otherwise warm families [wang2014].'],
  do:['Take a pause when you are angry: "I\'m too upset to talk. I\'ll be back in 5 minutes."','Repair after you lose it: "I yelled. That wasn\'t okay. I\'m sorry. Let\'s try again."'],
  dont:['Use physical punishment, threats of abandonment ("I\'ll leave you here") or name-calling.']},
 {t:'Coach emotions, don\'t dismiss them', g:'A',
  p:['Emotion-coaching parents notice feelings, name them, accept them, and then help solve the problem. Their children regulate emotions better and do better socially and academically [gottman1996]. Teaching parents to do this in a short course reduced behavior problems [havighurst2010].'],
  do:['Name it to tame it: "You\'re really disappointed the park is closed."','Accept all feelings while limiting behaviors.'],
  dont:['Say "Stop crying, it\'s nothing" or "Big boys don\'t cry."']},
 {t:'Talk, read and play every day', g:'A',
  p:['Conversational turns, not just words heard, predict language and brain development [romeo2018,gilkerson2018]. Shared reading is one of the best-evidenced things a parent can do [bus1995,mol2008], and play is how young children learn [yogman2018].',
     'Early learning pays off for decades. Children in two landmark early-education programs had better earnings, less crime and better adult health [heckman2010,campbell2014]. Much of what those programs did (rich conversation, play, reading, warm and responsive adults) is what parents can do at home.'],
  do:['Read together daily from birth, and ask questions as you read.','Play simple board, card and building games.'],
  dont:['Count on apps or videos to teach a baby language [kuhl2003,deloache2010].']},
 {t:'Protect the basics: sleep, movement, food, safety', g:'A',
  p:['Sleep, physical activity, regular family meals and basic safety (car seats, water, safe sleep, safe storage of medicines and firearms) protect health and learning more than any enrichment class [paruthi2016,bull2020,hammons2011,durbin2018,grossman2005].'],
  do:['Keep a consistent bedtime routine.','Keep devices out of bedrooms at night [carter2016].'],
  dont:['Trade sleep for activities or screens.']},
 {t:'Grow independence step by step', g:'A',
  p:['Children of autonomy-supportive parents, who offer choices, explain reasons and take the child\'s perspective, have better motivation, grades and wellbeing [vasquez2016]. Over-accommodating fears makes anxiety worse, and coaching parents to step back is an effective treatment [lebowitz2020].'],
  do:['Ask "What do you think you could try?" before giving the answer.','Give real responsibilities and real freedoms that grow with age.'],
  dont:['Rescue your child from every frustration, or do their work for them.']},
 {t:'There are no perfect parents, only repair', g:'B',
  p:['Even in healthy relationships, parent and baby are often "out of sync". What matters is noticing and reconnecting [tronick1978]. Children learn from watching you make mistakes and fix them.'],
  do:['Apologize when you get it wrong.','Notice what went well today, not only what went badly.'],
  dont:['Expect yourself to be calm 100% of the time.']},
 {t:'Look after yourself and your relationships', g:'A',
  p:['Parent depression, in mothers and in fathers, affects children, and treating it helps the whole family [goodman2011,paulson2010]. Hostile, unresolved conflict between adults harms children more than family structure does, while calm disagreement followed by repair can teach skills [cummings2010,amato2001]. Engaged fathers and co-parents make a measurable difference [sarkadi2008].'],
  do:['Ask your doctor about depression screening for both parents after a birth.','Let your children see you disagree respectfully and make up.'],
  dont:['Put children in the middle of adult conflicts or make them messengers.']}
];

BF.myths = [
 {m:'Holding a crying newborn too much will spoil them.', r:'Young babies cannot be spoiled by responsive care. Sensitive responding builds secure attachment [bakermans2003,ainsworth1978]. Teaching self-settling becomes reasonable later, from about 6 months.'},
 {m:'Baby videos and apps make babies smarter.', r:'Babies learned no more words from a best-selling word DVD than babies who did not watch it [deloache2010]. They learn speech sounds from live people, not screens [kuhl2003].'},
 {m:'Playing Mozart boosts IQ.', r:'Meta-analyses find no reliable effect [pietschnig2010]. Music lessons have little proven transfer to academics either [sala2017], so enjoy music for its own sake.'},
 {m:'Sugar makes children hyperactive.', r:'In blinded trials sugar had no effect on behavior. Parents who believed their child had sugar rated them as more hyperactive [wolraich1995].'},
 {m:'Children learn best in their "learning style" (visual, auditory, kinesthetic).', r:'Not supported by evidence [pashler2008]. Everyone benefits from varied methods, self-testing and spaced practice [dunlosky2013].'},
 {m:'Brain-training games raise general intelligence.', r:'They improve the games themselves, with little transfer to school or daily life [simons2016].'},
 {m:'A well-timed spanking works.', r:'Spanking predicts more problems, not fewer, across 75 studies [gershoff2016]. It is less harmful where it is common, but still harmful [lansford2005].'},
 {m:'Praise their intelligence to build confidence.', r:'Praise for being smart can make children avoid challenges [mueller1998]. Praise effort, strategies and progress instead [gunderson2013], and avoid inflated praise [brummelman2014].'},
 {m:'If we don\'t mention race, children won\'t notice it.', r:'Babies notice race by 3 months and children form biases by preschool, often filling the silence with stereotypes [kelly2005,katz1997,bigler2007]. Open conversations reduce bias [vittrup2011].'},
 {m:'Boys and girls are fundamentally different in their abilities.', r:'Most psychological differences between the sexes are small, and boys and girls perform equally in math [hyde2005,hyde2008]. There are some real average differences, covered in each age guide, but individual variation is far larger.'},
 {m:'Vaccines cause autism.', r:'Studies of over 1.2 million children show no link [taylor2014].'},
 {m:'The marshmallow test decides your child\'s future.', r:'Its predictive power shrank a lot in a larger replication [watts2018], and children wait longer for adults who keep promises [kidd2013].'},
 {m:'Asking a teen about suicide puts the idea in their head.', r:'Asking directly does not increase suicidal thoughts and may reduce distress [dazzi2014].'},
 {m:'Teens need less sleep than younger children.', r:'Teens need 8–10 hours, and puberty shifts their body clock later [paruthi2016,carskadon2011].'},
 {m:'Letting teens drink at home teaches responsible drinking.', r:'Teens given alcohol by parents were more likely to binge drink and develop problems [mattick2018].'},
 {m:'Sleep training causes lasting emotional harm.', r:'Randomized trials found no harm to attachment, stress or behavior up to 5 years later [price2012,gradisar2016].'},
 {m:'Low-income parents talk 30 million fewer words to their children.', r:'This came from a small 1995 study [hart1995]. Later work shows the gap is overstated and varies by community [sperry2019], although talk directed to the child still matters for every family [golinkoff2019,romeo2018].'},
 {m:'A growth mindset is a magic fix.', r:'Mindset effects are real but small on average, and largest for struggling students [sisk2018,yeager2019]. Effort only helps when paired with good strategies and support.'}
];

BF.books = [
 // [title, author, year, ages, grade, why]
 ['The Kazdin Method for Parenting the Defiant Child','Alan E. Kazdin',2008,'2–14','A','Step-by-step behavior training from Yale\'s Parent Management Training, which has dozens of randomized trials [kazdin2008].'],
 ['The Incredible Years: A Trouble-Shooting Guide for Parents','Carolyn Webster-Stratton',2006,'2–8','A','The parent book behind one of the most tested parenting programs [menting2013].'],
 ['Parenting the Strong-Willed Child','Rex Forehand & Nicholas Long',2010,'2–6','A','Based on the "Helping the Noncompliant Child" program, which has strong trial evidence.'],
 ['Breaking Free of Child Anxiety and OCD','Eli R. Lebowitz',2021,'4–17','A','The SPACE method: parents reduce accommodation of anxiety. It matched therapy in a trial [lebowitz2020].'],
 ['Raising an Emotionally Intelligent Child','John Gottman',1997,'2–15','B','Emotion coaching, built on Gottman\'s own longitudinal research [gottman1996].'],
 ['The Explosive Child','Ross W. Greene',2014,'3–15','B','Collaborative & Proactive Solutions for inflexible, explosive children, with trial support [greene2004].'],
 ['Thirty Million Words','Dana Suskind',2015,'0–5','B','Practical "tune in, talk more, take turns" approach to early language. Read it alongside the newer research on the word gap [sperry2019,romeo2018].'],
 ['Cribsheet / The Family Firm','Emily Oster',2019,'0–12','B','An economist\'s careful reading of the data on feeding, sleep, screens, school and activities.'],
 ['Age of Opportunity','Laurence Steinberg',2014,'10–18','B','Teen brain science and what it means for parenting, from a leading researcher [steinberg2008].'],
 ['Becoming Brilliant','Roberta Golinkoff & Kathy Hirsh-Pasek',2016,'0–12','B','The "6 Cs" (collaboration, communication, content, critical thinking, creative innovation, confidence) from two leading learning scientists.'],
 ['1-2-3 Magic','Thomas Phelan',2016,'2–12','B','Simple counting and time-out system with some trial evidence. Pair it with plenty of positive attention.'],
 ['How to Talk So Kids Will Listen & Listen So Kids Will Talk','Adele Faber & Elaine Mazlish',1980,'2–15','C','Classic practical scripts that fit well with emotion-coaching research.'],
 ['Siblings Without Rivalry','Adele Faber & Elaine Mazlish',1987,'2–15','C','Practical tools for sibling conflict: don\'t compare, describe, let them solve it.'],
 ['The Whole-Brain Child / No-Drama Discipline','Daniel Siegel & Tina Payne Bryson',2011,'1–12','C','Memorable tools (name it to tame it, connect then redirect). The brain metaphors are simplified and the books are not tested as programs.'],
 ['Mindset','Carol Dweck',2006,'3–15','B','Influential and useful, but later studies show smaller effects than the book suggests [sisk2018].'],
 ['The Gardener and the Carpenter','Alison Gopnik',2016,'0–15','C','A developmental scientist argues for providing a rich, safe environment rather than "shaping" children.'],
 ['Untangled / Under Pressure / The Emotional Lives of Teenagers','Lisa Damour',2016,'10–18','C','Clinically wise guides to adolescent girls, stress and teen emotions.'],
 ['The Self-Driven Child','William Stixrud & Ned Johnson',2018,'6–18','C','Autonomy support and a sense of control, consistent with research [vasquez2016].'],
 ['The Anxious Generation','Jonathan Haidt',2024,'6–18','C','A strong case for delaying smartphones and social media. Its causal claims are disputed [odgers2024].'],
 ['Of Boys and Men','Richard Reeves',2022,'5–18','B','A data-rich look at why many boys are falling behind in school and work [autor2019,oecd2019].'],
 ['Why Are All the Black Kids Sitting Together in the Cafeteria?','Beverly Daniel Tatum',2017,'5–18','B','A psychologist explains racial identity development for parents of every background.'],
 ['Solve Your Child\'s Sleep Problems','Richard Ferber',2006,'0–10','B','Graduated extinction, which trials found effective and safe from about 6 months [gradisar2016,price2012].'],
 ['Child of Mine: Feeding with Love and Good Sense','Ellyn Satter',2000,'0–8','C','The "division of responsibility" in feeding [satter2007].'],
 ['The Read-Aloud Handbook','Jim Trelease',2019,'0–15','C','Why and how to keep reading aloud, with long book lists.'],
 ['NurtureShock','Po Bronson & Ashley Merryman',2009,'0–15','C','Lively tour of surprising parenting research (praise, sleep, race talk). Some chapters are now dated.'],
 ['It\'s Perfectly Normal / It\'s So Amazing','Robie H. Harris',2014,'7–14','C','Books for children about bodies and puberty. Read them together.'],
 ['Guy Stuff: The Body Book for Boys / The Care and Keeping of You','Cara Natterson',2017,'8–13','C','Puberty guides for boys and for girls written by a pediatrician.'],
 ['Good Inside','Becky Kennedy',2022,'1–12','C','Popular, compassionate approach to connection and repair. Not yet tested as a program.']
];

BF.programs = [
 // [name, ages, grade, what, ref]
 ['Parent-Child Interaction Therapy (PCIT)','2–7','A','Live coaching through an earpiece while you play with your child. Very effective for defiance and aggression.','thomas2007'],
 ['Triple P – Positive Parenting Program','0–16','A','From brief seminars to intensive therapy. Available online in many countries.','sanders2014'],
 ['Incredible Years','2–12','A','Group program with video examples for parents, teachers and children.','menting2013'],
 ['Parent Management Training (Kazdin / Oregon model)','2–14','A','Teaches praise, rewards, effective commands and mild consequences.','kaminski2008'],
 ['Family Check-Up','2–17','A','Brief assessment plus tailored coaching for families.','dishion2008'],
 ['Nurse-Family Partnership','Pregnancy–2','A','Nurse home visits for first-time, lower-income mothers, with long-term benefits.','olds1997'],
 ['Tuning in to Kids / Tuning in to Teens','2–15','A','6–8 sessions of emotion coaching for parents.','havighurst2010'],
 ['SPACE (Supportive Parenting for Anxious Childhood Emotions)','4–17','A','Parent-only treatment for child anxiety and OCD.','lebowitz2020'],
 ['Strengthening Families Program 10–14','10–14','A','7 family sessions that reduce later alcohol and drug use.','spoth2001'],
 ['Circle of Security','0–6','B','Teaches parents to read the child\'s needs for exploring and for comfort.','hoffman2006'],
 ['Collaborative & Proactive Solutions','3–18','B','Solve problems with the child for explosive and inflexible kids.','greene2004'],
 ['Reach Out and Read','0–5','B','Books and reading advice given at pediatric checkups.','zuckerman2009'],
 ['Early Start Denver Model','1–4 (autism)','A','Play-based early intervention for autism.','dawson2010'],
 ['Kangaroo care / skin-to-skin','Newborn','A','Skin-to-skin holding, especially for small and preterm babies.','conde2016'],
 ['Period of PURPLE Crying','Newborn','B','Education about normal infant crying that helps prevent shaken baby syndrome.','barr2009']
];

BF.ideas = [
 {h:'Make it personal', items:[
  'Weekly "focus plan": each Monday the app picks 1 skill for each child (from their age guide) plus a 5-minute daily practice, and asks on Sunday how it went.',
  'Milestone tracker built on the 2022 CDC/AAP milestones, with a gentle "talk to your doctor" prompt and a printable summary for checkups.',
  'Behavior tracker: log one target behavior (for example, tantrums per day) and see a chart, so parents can tell whether a strategy is working.',
  'Separate profiles for each caregiver (parents, grandparents, nanny) so everyone follows the same plan. Consistency across caregivers is a key ingredient of programs that work.',
  'Temperament quiz (e.g., based on Rothbart\'s dimensions) that adapts the advice: a cautious child needs different coaching from a bold one.']},
 {h:'Practice, not just reading', items:[
  'Role-play scenarios: "Your 4-year-old refuses to leave the park — what do you say?" with feedback on the choices. Practicing with your own child was one of the strongest ingredients in parent-training research [kaminski2008].',
  'Daily 10-minute "special time" timer with PRIDE prompts (Praise, Reflect, Imitate, Describe, Enjoy) from PCIT.',
  'Short video demonstrations by child-development professionals of each core skill.',
  'Script cards: one tap shows what to say in hard moments (tantrum, lying, hitting a sibling, "I hate you", a teen breaking curfew).',
  'Child-facing mini-games: emotion-matching, the 1–10 number board game, breathing "balloon" animation, story prompts.']},
 {h:'Content to add', items:[
  'Pregnancy and the first 6 weeks: preparing the home, postpartum mental health for both parents, newborn care.',
  'Special situations: ADHD, autism, anxiety, giftedness, learning differences, chronic illness, adoption and foster care, divorce and blended families, grief, moving, new sibling, military families.',
  'Bilingual families: how to raise children in 2+ languages.',
  'Expanded culture and identity content written with experts from different communities, and versions in more languages.',
  'Ages 16–18: driving, first jobs, college, leaving home.',
  'Money literacy track by age (coins at 4, budgets at 9, bank accounts and compound interest at 13).',
  'Digital citizenship: online privacy, AI tools, scams, deepfakes, gaming purchases.']},
 {h:'Audio and accessibility', items:[
  'Professional narrated audio (or high-quality neural voices) with downloadable offline playback and sleep timer.',
  'Adjustable reading level ("Quick tips" vs "Deep dive") for each section.',
  'Translation into the major languages of your users, with culturally reviewed examples.',
  'Dyslexia-friendly font option, large-text mode, dark mode.']},
 {h:'Community and expert support', items:[
  'Moderated parent groups by child age, with expert Q&A sessions.',
  'Directory of evidence-based local programs (PCIT, Triple P, Incredible Years therapists) and crisis lines by country.',
  'Optional check-in questionnaires (e.g., validated parent stress or child behavior screeners) that suggest when to seek professional help.',
  'Share-with-partner feature so co-parents get the same weekly focus.']},
 {h:'Trust and quality', items:[
  'An advisory board (pediatrician, child psychologist, educator, researchers from diverse backgrounds) to review content each year.',
  '"Last reviewed" date and evidence grade on every page, with a changelog when science changes.',
  'Privacy-first design: child data stays on the device by default, no ads, no data selling. This is important for trust and for children\'s privacy laws (COPPA, GDPR-K).',
  'Clear disclaimer: educational, not medical advice, with "when to see a professional" boxes everywhere.']},
 {h:'Engagement without guilt', items:[
  'Streaks that celebrate consistency but never shame missed days.',
  'Gentle reminders tied to routines ("Bedtime in 30 min: try the 3-question chat tonight").',
  'Family "wins journal" where parents log moments that went well. This builds a positive-attention habit.',
  'Printable certificate or sticker sheets for children when the family completes a challenge.']}
];
