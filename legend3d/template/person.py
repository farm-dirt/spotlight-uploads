# THE PERSON. Sliders 0..1 (names = files in ~/mh/makehuman/makehuman/data/targets; '*' = left and right eye, ear, cheek).
m='macrodetails/'; E='expression/units/caucasian/'; Y=m+'universal-male-young-'; O_=m+'universal-male-old-'
# body: ethnic base (caucasian|african|asian) + age (young|old) must add up to 1; then muscle/weight (minweight|averageweight|maxweight) adds up to about 1
LOOK={m+'caucasian-male-young':.60, m+'caucasian-male-old':.40, Y+'averagemuscle-averageweight':.35, Y+'averagemuscle-minweight':.35, O_+'averagemuscle-averageweight':.30,
 m+'height/male-young-averagemuscle-averageweight-minheight':.05, m+'proportions/male-young-averagemuscle-averageweight-idealproportions':.40}
# face: look at 2-3 photos, pick the 4-6 things that make this face HIS (nose, chin, brow, eyes, cheeks, lips) and push those .3-.6
FACE={'head/head-oval':.30,'head/head-rectangular':.25,'head/head-fat-decr':.20,'forehead/forehead-scale-vert-incr':.15,'ears/*-ear-scale-incr':.20,
 'neck/neck-scale-horiz-incr':.20,'neck/neck-scale-vert-decr':.35,
 'nose/nose-scale-vert-incr':.30,'nose/nose-hump-incr':.15,'nose/nose-point-width-incr':.20,
 'eyes/*-eye-push1-in':.15,'eyes/*-eye-eyefold-down':.15,'eyes/*-eye-bag-incr':.15,
 'eyebrows/eyebrows-trans-down':.50,'eyebrows/eyebrows-trans-forward':.25,'eyebrows/eyebrows-angle-up':.15,
 'mouth/mouth-upperlip-volume-decr':.25,'chin/chin-prominent-incr':.15,'chin/chin-height-incr':.15,'cheek/*-cheek-bones-incr':.35,'cheek/*-cheek-volume-decr':.30}
SHAPE={'measure/measure-shoulder-dist-decr':.50,'torso/torso-vshape-decr':.2}
SMILE={E+'eye-left-opened-up':.42,E+'eye-right-opened-up':.42,E+'mouth-corner-puller':.25}
# skin '#hex' (light '#dcae92', tan '#c99372', brown '#8a5a40', dark '#5a3826'); HAIR_SKIN/BEARD_SKIN = skin under the hair, dark version of the hair colour (linear 0..1)
SKIN='#dcae92'; HAIR_SKIN=[.030,.022,.016]; BEARD_SKIN=[.035,.026,.020]
BEARD=0.      # 0 none, .3 short, 1 full
STUBBLE=.10   # shadow on the jaw when BEARD is 0 (0..0.25)
# hairline height at 13 spots from neck (first) over the ear (6-8) to the forehead (last 4). Higher = hair starts higher. Last 4 at .30,.46,.54,.50 = low full hairline; .50,.74,.80,.74 = high forehead
HAIRLINE=[-.62,-.60,-.54,-.44,-.32,-.06,-.16,-.16,.14,.42,.60,.66,.62]; TEMPLES=.10   # TEMPLES .3 = receding sides
BEARD_TOP=[-.33,-.335,-.375,-.50,-.55,-.50,-.22,.16]
# clothes: SLEEVES long|short, PANTS long|short, HEM .03 tucked-length .. .09 long smock, LOOSE .4 fitted (jeans, polo) .. 1 wide work clothes, COLLAR .010 tiny .. .045 turtleneck, COLLAR_FLARE .30 open shirt .. .05 tight
SLEEVES='long'; PANTS='long'; HEM=.05; COLLAR=.017; COLLAR_FLARE=.30; LOOSE=1.
# poses: None = the two ready ones. 'messi' stands relaxed, 'paint' has the right arm raised in front and the left hand forward
POSE_A=None; POSE_B=None
