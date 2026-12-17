# 3D legend film kit: guide

Two examples: `examples/vangogh/` (finished film) and `examples/jobs_look/` (Steve Jobs face, clothes, glasses and test places in the new format: a good start for episode.js).

One film = one famous person, shown inside his real world, about 50 seconds, 1080x1920, 24 fps. Only 4 files change per episode, in `~/sd/SLUG`: `person.py`, `episode.js`, `script.txt`, `sound.json`. Do NOT open `engine/` files; everything you need is here. A full finished example is in `examples/vangogh/` (its `scene.js` is an older one-file version: look at small parts of it only if you need an idea).

## The look (approved by the user, never change)
- **Night blue and gold.** Cold blue night everywhere. Gold light only on the thing that matters. Outdoors: soft blue and gold morning (`L:'dawn'`).
- Real human shape, about 7 heads tall. He must look like the real person, but clean. He always blinks, breathes, turns his head or moves an arm a little.
- Places look like **their own time and country**: right walls, floor, window, furniture, tools of that person's work. Worn and used, never empty. At least 8 objects per room. A plain modern room was rejected by the user.
- A new camera angle every 1-3 s, each with a slow smooth move. Mix: face close-up, hands, object close-up, over the shoulder, wide, from above, from behind, outside.
- Captions: white, under the face, one key word in gold. Keep faces and action out of the bottom 400 px and the right 150 px (YouTube buttons).
- NEVER: paper grain, postcard browns, old-style letters, logos, drawn YouTube buttons, the same angle twice in a row.

## The script (120-145 words, 44-58 s, simple English)
Put the viewer inside his life: "Imagine waking up in ...". Start in the place, then his day, then the idea from the bank (the psychology idea), then one surprising true detail that closes the story and makes the first line mean more.
1. 0-3 s: his NAME and the strange real place or moment. 2. what you see, hear, touch there. 3. what he did each day and why it was hard. 4. the idea, shown through one real action. 5. the surprising true end.
Short sentences. No lists of achievements. No invented facts, feelings or quotes. Write numbers as words. `[pause .4]` before big moments (3-5 of them). Voice: free Adam (`am_adam`), speed 1.0, normal pitch. Never change it.

## Who can be drawn well
Men with short hair (or bald), with or without beard or glasses, in shirt, T-shirt, polo, smock, sweater, turtleneck, trousers, jeans or shorts. Not built yet: women's bodies, long hair, dresses, suits and ties, hats, talking mouths. Pick a person the kit can draw. If the bank has none, add new ideas about such men. If the face does not look like him after 3 tries, choose another person and tell the user.

## person.py
Everything is explained inside the file. Look at 2-3 photos first (image search), write down the 4-6 things that make his face HIS, set the sliders, run `face`, compare, fix (it takes 5 s, do 2-4 rounds), then `body` (about 2.5 min). Change clothes shape here (sleeves, shorts, collar, looseness), colours in episode.js.

## episode.js
Units: the man is 3.75 tall, his eyes at y=3.45, chin 3.15, hands about 1.7, right hand of pose `reach` about y 2.6 in front. He stands at 0,0,0 and looks to +z. The window wall is at z=2.35 (hide it with `fr:0` when the camera stands outside it, z>2.2). Moon light comes through the window from the front.
**person({...})** options: `tag` 'messi' (standing) or 'paint' (right arm raised, left hand forward), `shirt collar pants shoes socks` colours, `buttons:false`, `gathers:true` (smock), `paint:true` (paint spots), hair `ha hb` (dark and light strand), brows `bra brb`, beard `ba bb`, `beardLen` .35 short .. 1, `hairTop` .04 buzz .. .30, `hairSide` .02 .. .10, `iris:[r,g,b]`, `glasses:'round'|'square'`, `frame` colour, `gaze:[x,y]`. Add a thing to the raised hand with `CAST.reach.hold=arm=>{...}` and joints `CAST.reach.J.wriR`, `.finR`, `.thR` (world positions).
**Places**: `const g=room(grp('name'),{w,d,h,wall:()=>material,floor:material,ceil,beams:4,skirt:'#4a3019',win:{x,hw,y0,y1,arch:true,bars:5,frame:'#hex',curtain:'#hex'},door:{x,hw,h,arch:true,color}})`; `win:null` or `door:null` = none. Back wall is at z=2.35-d, side walls at x=±w/2. Outside: `grp('name',{sky:true,L:'dawn'})`, then `ground(g,'#6f5c42')`, `tree(g,x,z,height,{leaf,bark})`, `meadow(g,n,colour,h,W,D,z0,fieldFn)`. `field:true` on a group or shot shows the far wheat field.
**Materials**: `wallM=wall(seed)` (rough stone with fallen plaster), `stoneM(c)`, `plasterM(c)`, `paperM(a,b,width)` striped wallpaper, `brickM(a,b)`, `plankM(c,w)`, `flagM()` stone floor, `oak(c)`, `ir` iron, `fabricM(c)`, `metalM(c,rough)`, `clay(c)` pottery, `glowM(c,power)`, `pic(W,H,(x,W,H)=>{canvas 2D drawing})`, `mat(c,{roughness,metalness,clearcoat})`.
**Shapes**: `box(g,w,h,d,x,y,z,m)`, `cyl(g,rTop,rBottom,h,x,y,z,m)`, `lathe(g,[[r,y],...],x,y,z,m)` (cups, bowls, lamps), `ring(g,R,r,x,y,z,m)`, `soft(g,w,h,d,x,y,z,'#hex')` cushions and pillows, `add(g,geometry,m)`, `arch(...)`.
**Furniture**: `table(g,x,z,ry,{w,d,h,c})` returns a group with `.top` (put things on it: `books(t,x,t.top,z,n)`), `chair`, `armchair`, `bed(g,x,z,ry,{c,quilt})`, `shelf(g,x,z,ry,{w,h,rows})`, `rug(g,x,z,w,d,c)`, `frame(g,x,y,z,ry,w,h,material)` picture on a wall, `addCandle(g,parent,x,y,z)`, `deskLamp(g,parent,x,y,z,{c})`, `easel`, `dust(g)`, `blob(x,z,g)` soft shadow under feet (always add it at 0,0). `rr(a,b)` random. Build his special objects yourself from these shapes (5-15 lines each): that is what makes it HIS world.
**Moving things**: `g.tick=(shot,u,t)=>{...}` on a place, or `fx:(u,t,G)=>{...}` on one shot.
**Shots** (list SHOTS, 20-32 of them): `{a:start second,set,who:'stand'|'reach'|0,v:'view name',d:'what we see',c:move([camera],[look at],fov,[camera end],[look at end],fov),fr:0,fo:[focus point],fo2:[second focus],ap:blur 2-8,mb:max blur,L:'night'|'dawn',lo:{light changes},lamp:0..2,act:(u,t)=>({yaw,pit,arm,lid:blink(t,sec),gaze:[x,y]}),pos:[x,z,turn],walk:[z0,z1],star:0|1|1.6,eye:true (seen through opening eyes),cap:caption height,d}`. u goes 0..1 in the shot, t is film seconds. Faces: fov 24-32, camera 2.4-3.4 away. Objects: fov 24-30, about 1-1.5 away. `lo` keys: `k` key strength, `kc` key colour, `kd:[x,y,z]` key direction, `r` rim, `f` fill, `e` room light, `rl` blue back light, `ex` exposure. If a face is half in a hard shadow, change `kd`.
Cut on the word: take times from the list that `voice` prints. Every noun that is spoken should be on screen when it is spoken.

## sound.json
`mood`: [[second, lonely|tense|warm|quiet|big|end], ...] makes new original piano and strings. `bells` on the big moment. `cues`: [name, start, length, volume], volume .04-.12, 12-22 of them. Names: bell deep_boom door_creak fire_crackle footsteps_gravel heartbeat low_hit magic_sparkle night_ambience page_flip paper_rustle pop riser rocks sparkle_whoosh thunder water_splash whoosh_cinematic wind_howl. `cap_fix`: show digits in captions. `gold`: 4-8 caption words.

## Steps
`python3 tools/l3d.py` + `setup` → `new` → `voice` → `face` → `body` → write episode.js → `stills` (look, fix; 2-3 rounds) → `stills SLUG big:T` (1-2 faces at full size) → `check` → `render` (about 80 min: run it again and again until DONE) → `finish` → look at sheet.jpg → `thumb`. Do all fixing BEFORE render: if episode.js changes, all frames start again (to redo only some frames: delete those files in `fin/`, `touch _keep`, render again).

## Tips from the first films
- A window with top `y1` under 4.7 throws a shadow over his eyes. Keep it 4.7 or higher, or change `kd`.
- Thumbnail: the words fill the top third, so use a frame where his face is in the middle or lower half. If no shot fits, add a short test shot, run `stills SLUG big:T`, and call `thumb SLUG big.jpg ...`. Then remove the test shot.
- The thumb check: famous name, big clear face, eyes not covered by words, one gold word.
- Before `render`, look for: hands or books inside other things, black areas, a face in hard shadow, the same room angle twice.
