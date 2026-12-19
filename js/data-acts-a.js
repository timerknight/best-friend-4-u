/* Activities, part A: ages 0–5. Step-by-step exercises for parents and children.
   Fields: id, band (age guide id), t (title), dom (domains), where ('in' | 'out' | 'both'), min (time), need (materials),
   g (evidence grade for this kind of activity), steps, why (why it matters for the child), you (what the parent gets),
   adapt (make it easier / harder), pr (optional printable id). Cite sources with [refId]. */
window.BF = window.BF || {};
BF.domains = {
  brain: {label: 'Brain & thinking', short: 'Brain'},
  speech: {label: 'Speech & language', short: 'Speech'},
  move: {label: 'Body & movement', short: 'Movement'},
  life: {label: 'Life skills', short: 'Life skills'},
  social: {label: 'Feelings & friends', short: 'Feelings'}
};
BF.places = {in: 'Indoors', out: 'Outdoors', both: 'Indoors or outdoors'};
BF.activities = BF.activities || [];
BF.activities.push(

/* ---------- 0–12 months ---------- */
{id:'copycat', band:'0-1', t:'Copycat faces and sounds', dom:['speech','social'], where:'in', min:'5 min, several times a day', need:'Just you', g:'A',
 steps:['Hold your baby face to face, about 20–30 cm away, when they are calm and alert.','Wait for your baby to do something: a look, a coo, a wiggle, a tongue poke.','Copy it back with a smile and an excited voice, then pause and wait again.','Take turns for as long as your baby stays interested. When they look away, they need a break, so let them rest.'],
 why:'Back-and-forth exchanges like this, called serve and return, build the brain connections for language and self-control [harvard_serve]. When parents answer babbling right away, babies\' sounds become more speech-like [goldstein2003], and the number of conversational turns predicts later language and brain activity in language areas [romeo2018].',
 you:'You learn to read your baby\'s signals, which makes crying and fussing easier to understand. Many parents find these little "chats" are when they first feel their baby truly responds to them.',
 adapt:'Easier: in the first weeks, just copy mouth shapes slowly. Harder: from 6 months, add new sounds ("ba-ba", "ma-ma") and see if your baby tries them.', pr:'serve'},

{id:'narrate', band:'0-1', t:'Parentese walk and talk', dom:['speech'], where:'out', min:'10–20 min a day', need:'Stroller or baby carrier', g:'A',
 steps:['Go for a walk with your baby facing you if possible, or stop often to face them.','Name what you see in "parentese": a warm, slow, sing-song voice with real words. "Look, a big red BUS! The bus goes vroom!"','Point at things as you name them, and follow your baby\'s gaze: talk about what THEY are looking at.','Pause after you speak, as if your baby will answer, and respond to any sound they make.'],
 why:'Babies who hear more one-on-one parentese babble more and know more words at age 2 [ramirez2014]. In a trial, coaching parents to use parentese and take turns raised their babies\' word count by 18 months [ferjan2020]. Babies learn speech sounds from live people, not from screens or audio [kuhl2003]. Daylight and fresh air are good for both of you, too.',
 you:'Narrating gets easier with practice and keeps you company on long days. A daily walk also lifts a parent\'s mood and breaks up time indoors.',
 adapt:'Easier: describe just one thing per street. Harder: at 9–12 months, ask "Where\'s the dog?" and wait for your baby to look or point.'},

{id:'tummy', band:'0-1', t:'Tummy time circuit', dom:['move'], where:'in', min:'Build up to 30 min a day in short bursts', need:'A blanket on the floor, a toy, a mirror', g:'A',
 steps:['Start from the first days: lay your baby on their tummy on your chest, face to face, for 1–2 minutes.','Move to a blanket on the floor when awake and alert. Get down at their eye level and talk or sing.','Put a toy or unbreakable mirror just in front of them, then slightly to each side, so they lift and turn their head.','Do several short sessions a day and stop before your baby gets upset. Always on the back for sleep.'],
 why:'Tummy time is linked with better gross motor development (rolling, crawling, sitting) and with less flat-head shape [hewitt2020]. The World Health Organization recommends at least 30 minutes a day spread out over the day for babies who are not yet mobile [who2019].',
 you:'Floor time gives you a calm, simple way to play, and you will see each new skill (lifting the head, pushing up, rolling) as it appears.',
 adapt:'Easier: roll up a small towel under the chest, with you watching. Harder: at 4–6 months, put a toy just out of reach to encourage pivoting and reaching.', pr:'tummy'},

{id:'pointname', band:'0-1', t:'Point and name', dom:['speech','brain'], where:'both', min:'A few minutes, many times a day', need:'Everyday objects', g:'B',
 steps:['Notice what your baby is looking at or reaching for.','Point to it and name it with one short sentence: "Ball! That\'s your ball."','From about 9 months, when your baby points, treat it like a question: name the thing and add one more word ("Dog! A fluffy dog.").','Use your own gestures often: waving bye-bye, nodding, shaking your head, pointing.'],
 why:'Words stick best when they match what the baby is already looking at [tamis2014]. Toddlers who point and gesture more at 14 months have larger vocabularies when they start school, and children gesture more when their parents do [rowe2009]. Formal "baby sign" is optional: it does not speed up talking, but it can help parents tune in to what their baby is thinking [kirk2013].',
 you:'Pointing is your baby\'s first way of telling you what they want, which means fewer guessing games and less frustration.',
 adapt:'Easier: name things during feeding, changing and bath only. Harder: ask "Where is the light?" and wait for your baby to look or point.'},

{id:'peekaboo', band:'0-1', t:'Peekaboo and find the toy', dom:['brain','social'], where:'in', min:'5 min', need:'A cloth and a favorite toy', g:'C',
 steps:['Play classic peekaboo: cover your face with your hands or a cloth, then reappear with "Peekaboo!"','From about 6 months: let your baby watch you hide a toy partly under a cloth, and encourage them to pull it off.','When they find it easily, hide it completely while they watch.','Celebrate every find with a big smile. Stop while it is still fun.'],
 why:'Learning that things still exist when they are out of sight (object permanence) is a key step in thinking and memory in the first year. Play like this builds attention, memory and the joy of learning together [yogman2018]. It also shows your baby, in a playful way, that you always come back.',
 you:'It is one of the easiest ways to get big laughs from your baby, and it helps with separation: "Mommy goes away and comes back."',
 adapt:'Easier: hide only half the toy. Harder: at 10–12 months, hide it under one of two cloths and see if your baby picks the right one.'},

{id:'firstbooks', band:'0-1', t:'Board book cuddle time', dom:['speech','social'], where:'in', min:'5–10 min a day', need:'Sturdy board books with big pictures or faces', g:'A',
 steps:['Pick a calm time, such as before a nap or at bedtime, and hold your baby on your lap.','Point to pictures and name them. Make the sounds: "The cow says moo!"','Let your baby touch, pat, turn pages and even chew the book. You don\'t need to read every word or finish the book.','Read the same favorites again and again. Repetition is how babies learn.'],
 why:'Shared reading predicts language growth, early literacy and later reading success [bus1995]. Pediatric programs that hand out books and encourage reading from infancy increase how often parents read and improve children\'s vocabulary [zuckerman2009].',
 you:'Books give you something to say when you run out of words, and a story at bedtime becomes a calming routine for both of you.',
 adapt:'Easier: try "touch-and-feel" books for young babies. Harder: at 9–12 months, pause and ask "Where\'s the duck?" before you point.'},

{id:'treasure', band:'0-1', t:'Treasure basket exploration', dom:['brain','move'], where:'in', min:'10 min', need:'A low basket with 6–10 safe household objects of different textures', g:'C',
 steps:['Fill a basket with safe things: a wooden spoon, a soft brush, a metal whisk, a fabric scrap, a large lid, a pine cone. Everything must be bigger than a toilet-paper tube is wide, so it can\'t be swallowed.','Sit your baby next to it (with support if needed) and let them pick freely.','Stay close and name what they touch: "Bumpy! Cold! Soft!"','Swap a few objects every week to keep it new. Never leave your baby alone with it.'],
 why:'Grasping, mouthing, banging and dropping objects teach babies how things work and build hand control. Free, hands-on play with a responsive adult nearby supports thinking, language and attention [yogman2018].',
 you:'It costs nothing, uses things you already have, and gives you a few minutes to sit, watch and enjoy your baby\'s curiosity.',
 adapt:'Easier: offer 2–3 objects at a time. Harder: add containers so your baby can practice putting objects in and taking them out.'},

{id:'cruise', band:'0-1', t:'Crawl and cruise course', dom:['move'], where:'in', min:'15 min', need:'Cushions, a sturdy sofa, a push toy (optional)', g:'B',
 steps:['From about 7 months, make a safe floor space with cushions and pillows to crawl over and around.','Put a toy on the far side to crawl toward.','When your baby starts pulling up (around 9–12 months), place toys along the sofa so they "cruise" sideways holding on.','Let them practice barefoot on safe floors, and skip the seated baby walker.'],
 why:'Babies learn to move by doing it, again and again. Seated baby walkers are linked with sitting, crawling and walking slightly later [garrett2002], and they cause falls and injuries. Plenty of floor play is what the WHO recommends for this age [who2019].',
 you:'Watching first crawls and steps is a highlight of the first year. A baby who uses up energy on the floor often sleeps better too.',
 adapt:'Easier: hold your baby\'s hands as they stand and bounce. Harder: put toys on low stable steps or a cushion stack to climb, with you right there.'},

{id:'rollball', band:'0-1', t:'Roll the ball, take turns', dom:['social','move'], where:'both', min:'5 min', need:'A soft ball', g:'C',
 steps:['Sit on the floor facing your baby (around 9–12 months), legs open to make a "fence".','Roll the ball gently to them and say "Your turn!"','Help them push it back, then cheer: "My turn!"','Keep the game short and repeat it often.'],
 why:'Turn-taking games are the same serve and return that builds the brain, now with an object between you [harvard_serve]. They teach waiting, sharing attention and the rhythm of conversation.',
 you:'You get an easy, active game for the whole family, and older siblings love to join in.',
 adapt:'Easier: hand the ball back and forth. Harder: roll it slightly to the side so your baby has to reach or crawl.'},

{id:'babyoutside', band:'0-1', t:'Blanket time outdoors', dom:['brain','move'], where:'out', min:'15–30 min', need:'A blanket, shade, sun hat', g:'C',
 steps:['Put a blanket in a shaded spot in the park or garden.','Lie together and look up at leaves, clouds and birds. Name what you see and hear.','Let your baby touch grass, leaves and bark (watch for small items going in the mouth).','Keep babies under 6 months out of direct sun, and dress for the weather.'],
 why:'Varied sights, sounds and textures give babies lots to notice and talk about, and outdoor play supports activity and wellbeing [yogman2018,who2019].',
 you:'Fresh air and a change of scene help parents too, especially in the long early months.',
 adapt:'Easier: start on a covered porch or by an open window. Harder: once crawling, let your baby explore the grass around the blanket.'},

/* ---------- 1–3 years ---------- */
{id:'peer', band:'1-3', t:'Dialogic reading: ask, don\'t just read', dom:['speech'], where:'in', min:'10 min a day', need:'Picture books', g:'A',
 steps:['Prompt: point to a picture and ask "What\'s that?" or "What is the dog doing?"','Evaluate: praise any answer warmly: "Yes, a dog!"','Expand: add a word or two: "A brown dog, running fast!"','Repeat: invite your child to say the longer version: "Can you say brown dog?" Use the CROWD questions on the cheat sheet.'],
 why:'In a classic trial, one month of this style of reading put 2-year-olds months ahead in expressive language [whitehurst1988]. A meta-analysis found it boosts vocabulary most for 2–3-year-olds [mol2008].',
 you:'Story time becomes a conversation rather than a performance, and you will hear your child\'s vocabulary grow week by week.',
 adapt:'Easier: just point and name together. Harder: ask open questions like "What do you think happens next?" or "Why is she sad?"', pr:'crowd'},

{id:'expand', band:'1-3', t:'Say more: expand every word', dom:['speech'], where:'both', min:'All day, in short moments', need:'Nothing', g:'A',
 steps:['Listen for any word or attempt: "Ca!"','Repeat it correctly and add 1–2 words: "Car! A blue car."','Don\'t ask them to repeat or correct them. Just model the right way.','Follow their lead: talk about what they are interested in, then wait for their reply.'],
 why:'Back-and-forth turns, not just the number of words a child hears, predict language skills and activity in the brain\'s language areas [romeo2018]. Quick replies that build on what the child is focused on speed word learning [tamis2014,ferjan2020].',
 you:'You don\'t need special time or materials, and your toddler feels heard, which reduces frustration and tantrums.',
 adapt:'Easier: for single words, add just one word. Harder: for 3-word speakers, add a "because" or a question: "Why is the car fast?"'},

{id:'puzzles', band:'1-3', t:'Puzzle play', dom:['brain'], where:'in', min:'10 min', need:'Shape sorters, knob puzzles, then 4–12 piece puzzles', g:'B',
 steps:['Start with a shape sorter or a knob puzzle with 3–5 pieces.','Let your child try first. Give the smallest hint you can: "Try turning it."','Use shape and position words: "This one is a circle. Turn it upside down."','Move to jigsaw puzzles with more pieces as your child succeeds.'],
 why:'Children who played with puzzles between ages 2 and 4 had better spatial skills (mentally turning and fitting shapes) at 4½, a foundation for later math and science [levine2012].',
 you:'Puzzles are a calm activity you can do side by side, and they teach patience to both of you.',
 adapt:'Easier: remove only one piece at a time. Harder: do puzzles with the picture face down, or time a "race" against yourself.'},

{id:'blocks', band:'1-3', t:'Build and copy towers', dom:['brain','move'], where:'in', min:'10–15 min', need:'Blocks or stacking cups', g:'B',
 steps:['Build freely together. Count blocks as you stack them.','Make a simple model of 2–4 blocks, and ask your child to "make one just like mine".','Use space words: on top, under, next to, behind, between.','Knock it down and build again. Toddlers love the crash.'],
 why:'Three-year-olds who are better at copying block models have stronger early math skills [verdine2014]. Spatial words used by parents during play predict children\'s spatial thinking.',
 you:'Blocks grow with your child for years, and building together is easy to join in without having to "teach".',
 adapt:'Easier: stack 2 blocks. Harder: copy a model from a picture instead of a real tower.'},

{id:'counting', band:'1-3', t:'Count what you can see', dom:['brain'], where:'both', min:'A few minutes during routines', need:'Stairs, snacks, toys, steps', g:'B',
 steps:['Count small sets of things your child can see and touch: "One, two, three grapes."','After counting, say the total again: "Three grapes!" This links counting to "how many".','Ask "How many?" for sets of 1–3, and help if needed.','Count stairs as you climb, spoons as you set the table and ducks at the pond.'],
 why:'Counting and naming the amount of objects children can see ("three apples") predicts later number understanding more than counting in the air [gunderson2011]. Early number skills are among the strongest predictors of later school achievement [duncan2007].',
 you:'It turns everyday routines into learning with no extra time, and builds your confidence that you can help with math.',
 adapt:'Easier: count to 2 or 3. Harder: ask "Do you have more or do I?" or count backwards from 5 for a "blast off".'},

{id:'pretend', band:'1-3', t:'Pretend play: kitchen, doctor, shop', dom:['speech','social'], where:'in', min:'15 min', need:'Pots, a toy phone, dolls, boxes', g:'C',
 steps:['Join your child\'s pretend game rather than directing it.','Play a role: "I\'m a hungry customer. What\'s for lunch?"','Add a small problem for them to solve: "Oh no, teddy is sick! What should we do?"','Let your child be the boss of the story.'],
 why:'Pretend play goes along with richer language, storytelling and understanding of others\' feelings. The evidence that it directly causes these skills is mixed, so enjoy it as play, not as a lesson [lillard2013]. Doctors recommend plenty of child-led play for healthy development [yogman2018].',
 you:'Child-led play is one of the most powerful ways to strengthen your bond, and toddlers often play out worries (doctors, new baby), which helps you understand them.',
 adapt:'Easier: copy everyday routines, such as feeding a doll. Harder: from 3, make a "shop" with real coins and prices.'},

{id:'climb', band:'1-3', t:'Playground climb and balance', dom:['move'], where:'out', min:'30–60 min', need:'A playground, park or garden', g:'B',
 steps:['Visit a playground or park most days if you can.','Let your toddler climb steps, slides and low frames, and stay close without lifting them up everything.','Practice walking on a low wall or line while holding your hand, jumping off a low step and kicking a ball.','Say "Hold on with both hands" and "Feet first" rather than "Be careful!"'],
 why:'The WHO recommends at least 180 minutes of varied activity a day for 1–2-year-olds [who2019]. Active outdoor play that includes some manageable challenge is linked with more activity, better social skills and more creativity [brussoni2015].',
 you:'Toddlers burn energy, eat and sleep better, and you get outdoor time and a chance to meet other parents.',
 adapt:'Easier: start with sandpits and toddler areas. Harder: from 2½, try a balance bike or stepping stones.'},

{id:'helper', band:'1-3', t:'Little helper jobs', dom:['life','social'], where:'in', min:'5–10 min a day', need:'Small, safe tasks', g:'B',
 steps:['Pick tiny real jobs: putting shoes in the basket, wiping the table, sorting socks, feeding the pet.','Show how, then do it together, then let them try alone.','Thank them warmly for helping: "You helped our family!" Skip rewards like toys or sweets.','Accept "toddler quality". The habit matters more than the result.'],
 why:'Toddlers want to help: by 18 months they help adults without any reward [warneken2006]. Rewarding helping with toys actually reduced later helping [warneken2008], so warm thanks works better than prizes.',
 you:'It is slower now, but helpers grow into children who contribute at home, which lightens your load in a few years.',
 adapt:'Easier: one job a day, done together. Harder: from 3, use a picture chore chart with 2–3 jobs.', pr:'chores'},

{id:'feelgame', band:'1-3', t:'Feelings faces game', dom:['social','speech'], where:'in', min:'5 min', need:'Feelings cards or a mirror', g:'B',
 steps:['Sit together with the feelings cards or in front of a mirror.','Make a face and name it: "This is my HAPPY face. This is my SAD face."','Ask your child to copy, then to guess your face.','Link feelings to everyday moments: "You were sad when the tower fell."'],
 why:'Children whose parents name and accept feelings (emotion coaching) regulate their emotions better and get on better with peers [gottman1996]. A short course teaching parents these skills reduced preschool behavior problems [havighurst2010].',
 you:'When your toddler has words for feelings, tantrums often become shorter and easier to calm.',
 adapt:'Easier: start with happy, sad and mad. Harder: add scared, surprised, proud and frustrated.', pr:'feelings'},

{id:'rhymes', band:'1-3', t:'Songs, rhymes and finger plays', dom:['speech','brain'], where:'both', min:'5–10 min', need:'Your voice', g:'C',
 steps:['Sing short songs with actions, such as clapping, finger plays and bouncing rhymes.','Repeat the same songs daily. Toddlers love to predict what comes next.','Pause before the last word of a line so your child can fill it in: "Twinkle, twinkle, little…"','Make up silly rhymes with their name: "Sam, Sam, eats jam!"'],
 why:'Songs and rhymes draw attention to the sounds inside words. That awareness of speech sounds is a foundation for learning to read later [nrp2000,castles2018].',
 you:'Songs are a quick way to calm a fussy toddler, fill a car ride or make tooth-brushing fun.',
 adapt:'Easier: just do the actions together. Harder: ask "Does cat rhyme with hat? With dog?"'},

{id:'scavenge1', band:'1-3', t:'Nature treasure hunt', dom:['brain','speech'], where:'out', min:'20–30 min', need:'A bag or egg carton, a park or garden', g:'C',
 steps:['Give your toddler a bag or an egg carton to collect treasures.','Ask them to find simple things: "Something green… a stone… a leaf."','Talk about each find: big or small, rough or smooth, what color.','At home, sort the treasures into groups (all leaves, all stones).'],
 why:'Outdoor, hands-on exploration builds vocabulary, attention and sorting skills, which are early thinking tools [yogman2018]. It also adds to the daily active time young children need [who2019].',
 you:'It turns an ordinary walk into an adventure, and sorting at home gives you a second calm activity.',
 adapt:'Easier: hunt for just one kind of thing. Harder: find things by feel ("something soft") or by shape.'},

/* ---------- 3–5 years ---------- */
{id:'redlight', band:'3-5', t:'Stop-and-go games (Red Light, Freeze Dance)', dom:['brain','move'], where:'both', min:'10 min, 2–3 times a week', need:'Music, open space', g:'B',
 steps:['Freeze Dance: play music and dance. When it stops, everyone freezes like a statue.','Red Light, Green Light: green means walk, red means stop.','When it\'s easy, switch the rules: purple means stop and orange means go, or slow music means fast moves.','Take turns being the leader. Keep it playful, not a test.'],
 why:'These games train self-control, attention and memory for rules. In trials, twice-weekly stop/go games improved preschoolers\' self-regulation, especially children who started with low self-control [tominey2011,schmitt2015]. Practice needs to get harder as children improve [diamond2011].',
 you:'Better self-control means easier bedtimes, mealtimes and transitions. These games are also great for burning energy on rainy days.',
 adapt:'Easier: use only stop and go. Harder: add "opposite" rules, such as "When I say STOP, you GO!"'},

{id:'opposite', band:'3-5', t:'Opposite Simon Says (Head-Toes)', dom:['brain'], where:'in', min:'5 min', need:'Nothing', g:'B',
 steps:['Start with normal Simon Says: "Touch your head!"','Then switch: "Now play the silly way: when I say touch your head, touch your toes!"','Add a second pair: knees and shoulders.','Go slowly at first, then speed up. Laugh at mistakes, including yours.'],
 why:'Doing the opposite of what you hear trains inhibitory control and working memory, core "executive function" skills that predict school success [diamond2011]. This game is close to the task used to measure self-regulation in the classroom trials [schmitt2015].',
 you:'It needs no equipment, so you can use it in waiting rooms, queues and car journeys.',
 adapt:'Easier: one pair of opposites. Harder: two pairs at once, or let your child be Simon.'},

{id:'numberrace', band:'3-5', t:'Number race board game', dom:['brain'], where:'in', min:'15 min, 4 times over 2 weeks', need:'The printable board, a coin or spinner', g:'A',
 steps:['Print the linear 1–10 board and make 2 pawns.','Take turns spinning 1 or 2 and moving your pawn.','Each time, say the numbers out loud while moving: "I\'m on 3… 4, 5!"','Play 4 or more short sessions over two weeks.'],
 why:'Four 15-minute sessions of a simple straight-line number board game improved preschoolers\' number skills for at least 9 weeks [ramani2008]. The straight line helps children "see" that numbers grow in size.',
 you:'It is a quick, cheap and proven way to prepare your child for school math, and it is fun for siblings too.',
 adapt:'Easier: spin 1 only. Harder: use a 1–20 board, or ask "How many more to get to 10?"', pr:'numberboard'},

{id:'ispy', band:'3-5', t:'Sound "I Spy" and rhyme games', dom:['speech','brain'], where:'both', min:'5–10 min', need:'Nothing', g:'A',
 steps:['Play "I spy with my little eye something that starts with mmm…" (say the sound, not the letter name).','Play rhyme games: "What rhymes with cat? Hat! Bat! Zat!" Silly words count.','Clap the syllables in names: "Al-ex-an-der" is 4 claps.','Once easy, try "What word do you get if you say c… a… t together?"'],
 why:'Hearing the separate sounds in words (phonemic awareness) is one of the strongest foundations for learning to read [nrp2000]. Children learn to read by linking letters to those sounds [castles2018].',
 you:'It turns car rides, queues and walks into reading practice with no books or screens needed.',
 adapt:'Easier: start with rhymes and clapping. Harder: change sounds: "Say cat. Now change c to h. What do you get?"'},

{id:'letters', band:'3-5', t:'Letter hunt and name writing', dom:['speech','move'], where:'in', min:'10 min', need:'Paper, crayons or chunky pencils, magnet letters', g:'B',
 steps:['Start with the letters in your child\'s name. Find them on signs, cereal boxes and books.','Practice writing the first letter by hand: big, in the air, in sand or with a finger, then with crayons.','Say the sound as you write it: "S says sss."','Put magnet letters on the fridge and build their name together.'],
 why:'When 5-year-olds practiced writing letters by hand, the reading-related areas of their brains began to respond to letters. Typing and tracing did not have this effect [james2012]. Letter-sound knowledge is the starting point of reading [castles2018].',
 you:'Your child\'s first written name is a proud moment, and it prepares them for school without pressure.',
 adapt:'Easier: draw lines and circles first. Harder: write short words like "mom", "dad" or "cat".'},

{id:'remember', band:'3-5', t:'Talk about your day (rich reminiscing)', dom:['speech','brain','social'], where:'in', min:'10 min, at dinner or bedtime', need:'Nothing (photos help)', g:'B',
 steps:['Pick something you did together: a park trip, a birthday, a visit.','Ask open questions: "What happened first? Who was there? What did you like best?"','Add details and feelings: "Yes, and the dog splashed us! You laughed so much."','Praise remembering, and if they get stuck, give a hint rather than the answer.'],
 why:'When mothers were taught this rich style of talking about the past, their preschoolers told longer, better-organized stories [reese2010]. These conversations also build memory, emotion understanding and a sense of self [salmon2016].',
 you:'You find out more about your child\'s day and inner world, and it becomes a warm ritual you can keep into the teen years.',
 adapt:'Easier: use photos on your phone as prompts. Harder: ask "How do you think your friend felt?" or "What would you do differently?"'},

{id:'shapes', band:'3-5', t:'Shape and pattern detective', dom:['brain'], where:'both', min:'10–15 min', need:'Paper shapes, pattern blocks or household items', g:'B',
 steps:['Go on a shape hunt: windows are rectangles, plates are circles, a roof is a triangle.','Ask "How do you know it\'s a triangle?" (3 sides, 3 corners).','Make patterns with spoons, blocks or beads: red-blue-red-blue… and ask "What comes next?"','Let your child make a pattern for you to continue.'],
 why:'Preschoolers learned shapes better through guided play, with an adult joining in and asking questions, than through free play or direct teaching [fisher2013]. Spatial and pattern skills support early math [verdine2014].',
 you:'Guided play gives you a simple way to teach without lecturing, and it works anywhere.',
 adapt:'Easier: find just circles. Harder: try three-part patterns (red-red-blue) or build shapes with sticks.'},

{id:'cook5', band:'3-5', t:'Little chef', dom:['life','brain'], where:'in', min:'20 min', need:'A simple recipe (salad, sandwich, pancakes)', g:'B',
 steps:['Pick a simple, safe recipe and set up a stool at the counter.','Give real jobs: washing vegetables, tearing lettuce, pouring, stirring, counting spoons.','Talk about amounts and order: "First, then, next… one cup, two cups."','Eat what you made together and praise their work.'],
 why:'Children who helped cook a meal ate more of it, including much more salad, than children whose parent cooked alone [vanderhorst2014]. Measuring and following steps also practices counting, sequencing and fine motor skills.',
 you:'Picky eating often eases when children cook, and it is quality time while getting a job done.',
 adapt:'Easier: one step only, such as stirring. Harder: let your child "read" a picture recipe and lead.'},

{id:'motor', band:'3-5', t:'Throw, catch, kick, hop', dom:['move'], where:'out', min:'30–60 min', need:'A ball, chalk, open space', g:'A',
 steps:['Practice one skill at a time: throwing overarm at a target, catching a big soft ball, kicking to a goal.','Show the move slowly, then let them try, with one tip at a time ("Step with the opposite foot").','Draw a hopscotch or a chalk obstacle course: hop, jump, balance, run.','Aim for 3 hours of activity across the day, including 1 hour of energetic play.'],
 why:'Planned practice of running, jumping, throwing and catching greatly improves young children\'s motor skills [logan2012]. The WHO recommends 180 minutes of activity a day for 3–4-year-olds, with at least 60 minutes energetic [who2019].',
 you:'Children who feel confident moving are more likely to join games and sports later, and a tired child is easier at bedtime.',
 adapt:'Easier: roll or bounce the ball. Harder: catch a smaller ball, or skip and gallop.'},

{id:'wild', band:'3-5', t:'Wild play: climb, explore, get muddy', dom:['move','brain','social'], where:'out', min:'45+ min', need:'A park, woods, beach or garden', g:'B',
 steps:['Go somewhere with natural features: trees, rocks, logs, streams (with close supervision near water).','Let your child choose challenges: climbing a low tree, balancing on a log, jumping off a rock.','Stay near but don\'t hover. Ask "How will you get down?" instead of saying "Be careful!"','Bring clothes that can get dirty.'],
 why:'Risky outdoor play (heights, speed, exploring) is linked with more physical activity, social skills and creativity [brussoni2015]. In a school trial, more daily time outdoors also cut new cases of nearsightedness [he2015].',
 you:'Children learn to judge their own limits, which makes them safer in the long run, and you build trust in their abilities.',
 adapt:'Easier: start in a playground with natural elements. Harder: let them lead the route on a familiar trail.'},

{id:'breathe', band:'3-5', t:'Calm-down breathing practice', dom:['social'], where:'in', min:'3 min a day', need:'A calm-down plan (printable)', g:'C',
 steps:['Practice when your child is calm, not during a meltdown.','"Smell the flower" (breathe in through the nose), "blow out the candle" (breathe out slowly through the mouth). Do 5 breaths.','Try "teddy breathing": lie down with a toy on the tummy and watch it rise and fall.','Make a calm-down plan together, then remind them of it when feelings get big.'],
 why:'Mindfulness and breathing practices give small benefits for attention and anxiety in children [dunning2019]. Practicing ahead of time means the skill is ready when it\'s needed. Naming feelings and coaching through them also helps [havighurst2010].',
 you:'Doing the breaths together calms you too, which helps you stay steady during tantrums.',
 adapt:'Easier: 3 breaths. Harder: count breaths on fingers or invent their own calm-down picture.', pr:'calm'},

{id:'swim', band:'3-5', t:'Water confidence and swim lessons', dom:['move','life'], where:'out', min:'30 min a week', need:'A pool, lessons with qualified instructors', g:'B',
 steps:['Sign up for formal swim lessons from about age 1–4, when your child is ready.','In the pool, practice blowing bubbles, floating with support, kicking and getting to the edge.','Teach water rules: always ask before going near water, and walk, don\'t run.','Always watch actively. Lessons never replace supervision.'],
 why:'In a case-control study, children aged 1–4 who had taken formal swim lessons had a much lower risk of drowning [brenner2009].',
 you:'You gain peace of mind on holidays and at pools, and swimming is a life-long family activity.',
 adapt:'Easier: play splashing games in the shallow end. Harder: practice jumping in and turning back to the wall.'},

{id:'feelbooks', band:'3-5', t:'Feelings detective with storybooks', dom:['social','speech'], where:'in', min:'10 min', need:'Picture books, the feelings thermometer', g:'A',
 steps:['While reading, pause and ask "How do you think he feels? How can you tell?"','Point to clues: face, body, what happened.','Ask "Have you ever felt like that? What helped?"','Use the feelings thermometer to rate how big the feeling is.'],
 why:'Talking about feelings and accepting them (emotion coaching) predicts better emotion control and friendships [gottman1996], and teaching parents these skills reduced preschool behavior problems in a trial [havighurst2010].',
 you:'You get a gentle way to talk about hard feelings (anger, jealousy, fear) without it being about a fight that just happened.',
 adapt:'Easier: use books with very clear faces. Harder: ask how two characters feel differently about the same event.', pr:'thermo'}
);
