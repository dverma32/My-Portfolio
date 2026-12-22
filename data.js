/* ==== EDIT HERE ====
   This file feeds every page: index.html, stills.html, nature.html, ai.html and videos.html.
   Every file sits next to index.html (no sub-folders).
   AI pictures: save them as ai-1.jpg, ai-2.jpg … and they appear automatically.
   Each photo can carry its own story for the viewer's "How I shot it" panel:
   note (the story), light, setup, tip. AI pictures use tool and prompt.
   Videos: save as video-1.mp4 (+ a still video-1.jpg), or put a YouTube link in "link". */
const STILLS=[
 {img:"neon-red.jpg",title:"Red room",tag:"RED GEL",
   note:"One red gel and a little haze in a dark room. Everything else stays black so the red does all the talking.",light:"1 RGB light, red",setup:"Dark room, light high and to one side",tip:"Lower exposure until the shadows go fully black."},
 {img:"neon-magenta.jpg",title:"Magenta",tag:"PURPLE GEL",
   note:"Purple key light on the face, with small green lights behind turning into soft bokeh dots.",light:"Purple key + green practicals",setup:"Background lights far behind me",tip:"Keep the background lights far away so they blur into dots."},
 {img:"neon-teal.jpg",title:"Teal",tag:"CYAN LIGHT",
   note:"A single cyan light from the side. Half the face lit, half lost in shadow.",light:"1 RGB light, cyan",setup:"Light at 90° to the face",tip:"Turn the face slowly until the light just wraps the nose."},
 {img:"neon-ember.jpg",title:"Ember & jade",tag:"ORANGE + GREEN",
   note:"Orange key on the face and green fill from behind: two opposite colours that make each other glow.",light:"Orange key + green rim",setup:"Key in front, rim light behind",tip:"Opposite colours on the colour wheel always pop."},
 {img:"me-city-night.jpg",title:"City lights",tag:"NIGHT",
   note:"No studio at all. The city at night does the lighting.",light:"Street and shop lights",setup:"Night, by the road",tip:"Stand close to a bright sign and let it be your key light."}
];
const NATURE=[
 {img:"dew-leaf-1.jpg",title:"After rain",tone:"green",
   note:"Right after a shower, with drops still sitting on a fresh leaf.",light:"Soft overcast daylight",tip:"Get close, tap the nearest drop to focus."},
 {img:"ixora-petal-1.jpg",title:"Ixora, close",tone:"red",
   note:"I kept moving in on one ixora cluster until the petals filled the frame.",light:"Daylight",tip:"Fill the frame with one subject, nothing else."},
 {img:"moss-dew-1.jpg",title:"Moss forest",tone:"green",
   note:"Down at moss level, the tiny strands start to look like a forest.",light:"Soft daylight",tip:"Put the phone on the ground and shoot almost flat."},
 {img:"hills.jpg",title:"The hills",tone:"land",
   note:"A misty morning in the hills, framed through the pines.",light:"Morning haze",tip:"Use trees at the edge to frame the view."},
 {img:"dew-jade.jpg",title:"Jade",tone:"green",
   note:"Water drops on round jade-green leaves.",light:"Daylight",tip:"Spray a little water if the rain has dried."},
 {img:"ixora.jpg",title:"Ixora by the door",tone:"red",
   note:"The ixora growing by the doorway, red against green.",light:"Daylight",tip:"Look for one strong colour against a calm background."},
 {img:"moss-1.jpg",title:"Needles of light",tone:"green",
   note:"Backlit moss tips catching the sun like tiny needles.",light:"Backlight",tip:"Shoot towards the light so thin edges glow."},
 {img:"dew-clover.jpg",title:"Three leaves",tone:"green",
   note:"Three small leaves, each holding its own drops.",light:"Soft daylight",tip:"Odd numbers usually look better in a frame."},
 {img:"ixora-petal-2.jpg",title:"Crossroads",tone:"red",
   note:"Four petals meeting in the middle.",light:"Daylight",tip:"Centre the shape when it is symmetrical."},
 {img:"dew-sprig.jpg",title:"Sprig",tone:"green",
   note:"One small sprig with drops along its edges.",light:"Soft daylight",tip:"Keep the background far away so it melts."},
 {img:"velvet-leaf.jpg",title:"Velvet",tone:"green",
   note:"A leaf so soft it looks like velvet up close.",light:"Side light",tip:"Light from the side brings out texture."},
 {img:"moss-dew-2.jpg",title:"Moss, wet",tone:"green",
   note:"Moss just after rain, every strand beaded with water.",light:"Overcast",tip:"Shoot right after rain, before the drops dry."},
 {img:"ixora-petal-3.jpg",title:"Soft focus",tone:"red",
   note:"Petals in soft focus, letting colour do the work.",light:"Daylight",tip:"Sometimes leave the focus soft on purpose."},
 {img:"dew-leaf-2.jpg",title:"Beads",tone:"green",
   note:"Rows of tiny water beads on a leaf.",light:"Soft daylight",tip:"Lower exposure a touch so drops keep their shine."},
 {img:"moss-2.jpg",title:"Golden tips",tone:"green",
   note:"Moss tips turning gold in low sun.",light:"Low evening sun",tip:"Shoot in the last hour before sunset."}
];
const AI=[
 {img:"ai-1.jpg",title:"Out of the dark",tool:"ChatGPT",prompt:"low-key portrait, black blazer, floral shirt, round sunglasses, single top light, pure black background"},
 {img:"ai-3.jpg",title:"Sound of silence",tool:"ChatGPT",prompt:"profile with glowing headphones, eyes closed, a beam of light from above, dark blue mood"},
 {img:"ai-4.jpg",title:"Two of me",tool:"ChatGPT",prompt:"two of me, one standing and one crouching, red and blue split lighting, dark studio"},
 {img:"ai-8.jpg",title:"Golden hour",tool:"ChatGPT",prompt:"ribbed turtleneck, adjusting round sunglasses, hard golden window light across a table"},
 {img:"ai-16.jpg",title:"Rain in the city",tool:"Gemini",prompt:"walking down a wet city street in the rain, trench coat over a hoodie, glasses"},
 {img:"ai-20.jpg",title:"Candle & book",tool:"AI image tool",prompt:"reading an old book in a red velvet chair, candle on a side table, dark room"},
 {img:"ai-24.jpg",title:"The wolf",tool:"ChatGPT",prompt:"dark portrait in a black suit and sunglasses, gold watch, a snarling black wolf behind"},
 {img:"ai-22.jpg",title:"Code rain",tool:"ChatGPT",prompt:"black and white close-up portrait with falling digital code over the face"},
 {img:"ai-2.jpg",title:"Looking up",tool:"ChatGPT",prompt:"black and white, profile looking up, round sunglasses, dark suit, soft side light, film grain"},
 {img:"ai-5.jpg",title:"Verandah",tool:"ChatGPT",prompt:"leaning on a wooden railing, white tee, round sunglasses, forest behind, warm film look"},
 {img:"ai-6.jpg",title:"Carved window",tool:"ChatGPT",prompt:"leaning out of a carved wooden window, linen shirt, holding sunglasses, leaves in the foreground"},
 {img:"ai-7.jpg",title:"After hours",tool:"ChatGPT",prompt:"sitting on stone steps at night, black turtleneck and coat, glasses, warm windows behind"},
 {img:"ai-9.jpg",title:"Gallery",tool:"ChatGPT",prompt:"black and white, long coat, standing still in a gallery while people blur past"},
 {img:"ai-10.jpg",title:"Garden of stone",tool:"Gemini",prompt:"leaning on a carved stone wall covered in flowers, black linen shirt, golden hour"},
 {img:"ai-11.jpg",title:"Night walk inside",tool:"Gemini",prompt:"double exposure, my profile filled with a moonlit forest path, crescent moon"},
 {img:"ai-12.jpg",title:"Chair, white room",tool:"Gemini",prompt:"black and white, sitting backwards on a wooden chair, open blazer, glass in hand, roses on the floor"},
 {img:"ai-13.jpg",title:"Studio, sitting",tool:"Gemini",prompt:"black and white, sitting on a chair in a white studio, suit, glasses, hand on chin, soft window light"},
 {img:"ai-14.jpg",title:"City lights",tool:"Gemini",prompt:"by a window at night, white tee, round sunglasses, city traffic light trails behind"},
 {img:"ai-15.jpg",title:"Through the leaves",tool:"Gemini",prompt:"leaning from a carved wooden window, cream shirt, big green leaves in front, soft daylight"},
 {img:"ai-17.jpg",title:"On the steps",tool:"Gemini",prompt:"sitting on granite steps, black coat and turtleneck, warm lobby lights behind"},
 {img:"ai-18.jpg",title:"Ember",tool:"AI image tool",prompt:"suit and glasses, glowing orange smoke on one side, dark background"},
 {img:"ai-19.jpg",title:"The boss",tool:"AI image tool",prompt:"black and white, leather armchair, white shirt with suspenders, glass in hand, looking straight at camera"},
 {img:"ai-21.jpg",title:"Exhale",tool:"AI image tool",prompt:"black and white, leaning on a wall, eyes closed, head back, white shirt, glass in hand, hard side light"},
 {img:"ai-23.jpg",title:"Ink notes",tool:"ChatGPT",prompt:"profile portrait as an ink sketch on old paper, handwritten notes and splashes"},
 {img:"ai-25.jpg",title:"Pencil study",tool:"ChatGPT",prompt:"detailed pencil sketch, aviator glasses, sherpa-collar jacket and plaid scarf"},
 {img:"ai-26.jpg",title:"Name card",tool:"Gemini",prompt:"poster: full-length photo in a black suit beside a line-art portrait, my name and Instagram handle"},
 {img:"ai-27.jpg",title:"Splash sketch",tool:"Gemini",prompt:"ink and watercolour sketch, glasses, plaid scarf, colour splashes on old paper"},
 {img:"ai-28.jpg",title:"Reflection",tool:"Gemini",prompt:"looking into a mirror lit by LED strips, black shirt, glasses, seen over the shoulder"},
 {img:"ai-29.jpg",title:"Arrival",tool:"Gemini",prompt:"stepping out of an old car in the desert, black kurta and coat, aviators, hazy mountains"},
 {img:"ai-30.jpg",title:"Mirror talk",tool:"Gemini",prompt:"facing my reflection in an LED mirror, black shirt and chain, moody room"},
 {img:"ai-31.jpg",title:"Red room",tool:"Gemini",prompt:"side portrait in deep red light, sunglasses, chains and an earring"}
];
const VIDEOS=[
 /* YouTube videos: put the video id (the part after youtu.be/) in yt. Poster comes from YouTube automatically. */
 {yt:"1ipCnkKuIZQ",poster:"video-meta-quest.jpg",title:"Meta Quest 3 VR Headset",meta:"Edit · AevyTv Cohort 10 · 4:49",
  note:"Paced a long raw recording down to the target length, then added B-roll and used J-cuts, L-cuts and zoom cuts throughout to keep it moving."},
 {yt:"FrW878Mhr30",poster:"video-ai-revolution.jpg",title:"AI Revolution in India",meta:"Edit · AevyTv Cohort 10 · 4:37",
  note:"Built a storyline from raw talking footage: hard cuts and jump cuts for pace, zoom cuts for emphasis, and dialogue rearranged so the argument flows."},
 /* Instagram reels: put the code from the reel link (instagram.com/reel/CODE/) in ig. They show in a separate Reels row. */
 {ig:"C9U94NHPb_A",title:"Full Nibba mode",meta:"Instagram reel · 2024 · 1 min",
  note:"A comedy skit with my friend Gaurav. I was the cameraman and director, and edited it for Instagram."}
];
const FLOATING=["dew-leaf-1.jpg","neon-magenta.jpg","ixora-petal-1.jpg","neon-teal.jpg","moss-dew-1.jpg","neon-red.jpg","hills.jpg","neon-ember.jpg"];
/* ==== END EDIT ==== */

/* ==== DESIGN PROJECTS (design.html) ====
   Each project is shown as a case study. "items" are the images; the first one is the key art.
   Save images next to index.html (no sub-folders). */
const DESIGN=[
 {no:"01",title:"Alter Ego",kind:"Film poster campaign · Concept",
  brief:"A psychological thriller about a man who battles his hidden self.",
  palette:["#0B0F14","#1F3A40","#E7E4DF","#B30D12"],fonts:"Bebas Neue · Montserrat",apps:"Film poster, bus-stop display, print, Instagram",
  why:"The contrast between the oversized face and the isolated silhouette shows the conflict between the outer identity and the hidden self.",
  items:[
   {img:"design-alter-ego-key.jpg",title:"Key art",note:"The face splits along a crack while his lone self waits under a streetlight below."},
   {img:"design-alter-ego-mirror.jpg",title:"Cracked reflection",note:"He looks down; his reflection doesn't. The crack in the mirror is the only red."},
   {img:"design-alter-ego-shadow.jpg",title:"Shadow in the fog",note:"His shadow reaches back for him: the hidden self refusing to let go."},
   {img:"design-alter-ego-board.jpg",title:"Campaign board",board:true,note:"The full system: fonts, palette, grid, design decisions and real-world mockups."},
   {img:"design-alter-ego-board-2.jpg",title:"Case study board",board:true,note:"Creative rationale, concept pillars, moodboard, alternate directions and billboard, bus-stop and Instagram mockups."}]},
 {no:"02",title:"The Therapist",kind:"Film poster series · Concept",
  brief:"A chess-inspired psychological thriller about the conflict between good and evil.",
  palette:["#0A0A0A","#8B0A1A","#E8E4DE"],fonts:"Cormorant Garamond · Montserrat",apps:"Film poster, teaser series",
  why:"Chess is the language of manipulation: every piece, shadow and crack is a move in a game between good and evil inside one mind.",
  items:[
   {img:"design-therapist-king.jpg",title:"The cracked king",note:"One king, split between white and crimson. Good and evil share the same mind."},
   {img:"design-therapist-standoff.jpg",title:"The standoff",note:"Two kings, shoulder to shoulder, with a crack running between them. Same mind, two sides."},
   {img:"design-therapist-duel.jpg",title:"The duel",note:"Two hands, two knights, nose to nose. Light against shadow on one board."},
   {img:"design-therapist-checkmate.jpg",title:"Checkmate in shadows",note:"The black king's shadow is the therapist himself. The white king has already fallen."},
   {img:"design-therapist-board.jpg",title:"Design board",board:true,note:"The key art with its system: palette, key textures, typography and layout sketch."}]},
 {no:"03",title:"Lumen Nights",kind:"Event poster · Concept",
  brief:"A neon photography walk at Cyber Hub, Gurugram.",
  palette:["#0A0A0B","#F5F1EC","#FF4A3D"],fonts:"Wide geometric sans",apps:"Event poster, Instagram",
  why:"Built on night architecture and neon reflections, the same light I shoot, so the poster feels like the walk itself.",
  items:[
   {img:"design-lumen-nights.jpg",title:"Event poster",note:"Glowing title, one neon curve leading the eye, date and venue kept clean at the bottom."}]},
 {no:"04",title:"Nocturne",kind:"Magazine cover · Concept",
  brief:"Issue 01 of an independent photography magazine about light after dark.",
  palette:["#0A0A0B","#EDE8E1","#E0262B","#1F5C63"],fonts:"High-contrast serif masthead · Condensed sans cover lines",apps:"Print magazine, newsstand, Instagram",
  why:"Three covers, one system: the same masthead, cover lines and red accent hold together while the light changes from teal to magenta to ember. The teal and magenta covers use my own RGB photographs; the ember cover uses one of my AI portraits.",
  items:[
   {img:"design-nocturne-teal.jpg",title:"Cover · Teal",note:"My own teal-gel portrait. His head breaks through the masthead, the way real magazine covers layer the subject over the title."},
   {img:"design-nocturne-magenta.jpg",title:"Cover · Magenta",note:"My own magenta portrait with green bokeh. The same layout proves the system works with a completely different colour."},
   {img:"design-nocturne-ember.jpg",title:"Cover · Ember",note:"A darker, more editorial version: a full-length portrait in orange smoke, the red DARK echoing the light."}]}
];

/* ==== ABOUT: skills and tools (shown in the About section) ==== */
const SKILLS=["RGB & low-light portraits","Macro & nature","AI image direction","Poster & magazine design","Photo editing & colour"];
const TOOLS=["iPhone 14","ChatGPT","Gemini"];   /* add the apps you use, e.g. "Lightroom", "Snapseed", "Canva" */

/* ==== BEFORE / AFTER edits (Stills page and homepage) ====
   The section appears by itself once this list has entries. Example:
   {before:"raw-red-room.jpg",after:"neon-red.jpg",title:"Red room",note:"Lifted the reds, crushed the blacks, cooled the shadows."} */
const EDITS=[];

/* ==== TESTIMONIALS (Contact section) ====
   Appears by itself once this list has entries. Example:
   {quote:"Deepak made our cafe menu look incredible.",name:"Riya Sharma",role:"Owner, Brew Theory"} */
const TESTIMONIALS=[];

/* ==== CV: upload your CV as cv.pdf next to index.html and a "Download CV" button appears in About. ==== */
