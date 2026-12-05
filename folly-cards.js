/* Folly card archive · 2026-10-14
   Deliberately not a film player: quiet magnetic cards first, projected moving
   images only after selection. Source media and score notation remain in
   folly-archive. Existing site routing / locale switch remain unchanged. */
(function () {
  'use strict';
  if (typeof renderRoom !== 'function' || typeof state === 'undefined') return;

  var ARCHIVE = 'https://ruin-archive.site/';
  var LOCAL_VIDEO = './works/ruin-garden/';
  var PHOTOS = ARCHIVE + 'thumbnails/garden-128/';
  var SERIES = [
    {id:'folly-1',roman:'I',title:{zh:'沉墟心室',en:'Sunken Ventricle',ja:'沈墟の心室'},
     media:LOCAL_VIDEO+'folly-1/',poster:PHOTOS+'effluent-sedimentation.webp',
     assets:{structure:['structure-1.jpg','structure-2.jpg','structure-3.jpg'].map(function(f){return LOCAL_VIDEO+'folly-1-assets/'+f;}),detail:['instrument-1.jpg','instrument-2.jpg','instrument-3.jpg'].map(function(f){return LOCAL_VIDEO+'folly-1-assets/'+f;}),film:LOCAL_VIDEO+'folly-1-assets/instrument-1.mp4'},
     year:2025,kind:'linear',endTime:150,
     stages:[
       {start:0, end:20, zh:'滞岸',en:'Stranded',ja:'滞岸'},
       {start:20,end:42,zh:'维系',en:'Holding',ja:'維持'},
       {start:42,end:56,zh:'蚀变',en:'Erosion',ja:'侵食'},
       {start:56,end:84,zh:'挣动',en:'Struggle',ja:'抗い'},
       {start:84,end:124,zh:'空撑',en:'Futile Support',ja:'空支'},
       {start:124,end:150,zh:'余响',en:'Afterecho',ja:'余韻'}
     ]},
    {id:'folly-2',roman:'II',title:{zh:'朽塔焦土',en:'Rusted Tower · Scorched Earth',ja:'朽塔の焦土'},
     media:LOCAL_VIDEO+'folly-2/',poster:PHOTOS+'aether-scorched-earth.webp',
     assets:{structure:['structure-1.jpeg','structure-2.JPG','structure-3.JPG','structure-4.jpeg'].map(function(f){return LOCAL_VIDEO+'folly-2-assets/'+f;}),detail:['instrument-1.jpg','instrument-2.jpeg','instrument-3.jpeg'].map(function(f){return LOCAL_VIDEO+'folly-2-assets/'+f;}),film:LOCAL_VIDEO+'folly-2-assets/instrument-2.mp4'},
     year:2026,kind:'radial',endTime:255,
     stages:[
       {start:0,end:28,zh:'狭间',en:'Aether Interval',ja:'狭間'},
       {start:28,end:67,zh:'构合',en:'Assembly',ja:'構合'},
       {start:67,end:105,zh:'震颤',en:'Tremor',ja:'震動'},
       {start:105,end:142,zh:'风蚀',en:'Weathering',ja:'風食'},
       {start:142,end:198,zh:'共振',en:'Resonance',ja:'共振'},
       {start:198,end:231,zh:'余鸣',en:'Reverberation',ja:'残響'},
       {start:231,end:255,zh:'虚基',en:'Absent Base',ja:'虚基'}
     ]}
  ];
  var COPY = {
    zh:{group:'废墟园林 / 图景',instruction:'向右翻阅散落的瞬间',seek:'滑动阶段',open:'观看这一瞬间',close:'回到图景',prev:'上一阶段',next:'下一阶段',sound:'打开声音',mute:'静音',play:'继续',pause:'暂停',score:'检视图谱',reset:'复位',loading:'影像就位中',missing:'这一阶段的影像尚未就位',allEnd:'本卷已至尾声',hintI:'图谱随时间逆行 · 悬停校准指针',hintII:'二十一帧图谱随影片顺序更替 · 指针可选',loadingPoster:'',zoom:'放大'},
    en:{group:'FOLLY / TABLEAUX',instruction:'Move right through scattered moments.',seek:'Move through stages',open:'Open this moment',close:'Return to the tableaux',prev:'Previous stage',next:'Next stage',sound:'Sound on',mute:'Mute',play:'Resume',pause:'Pause',score:'Inspect the score',reset:'Reset',loading:'Preparing the moving image',missing:'This fragment is not available yet',allEnd:'The sequence has ended',hintI:'Score runs in reverse · Hover to calibrate',hintII:'21 score frames in sequence · Optional pointer',loadingPoster:'',zoom:'Zoom'},
    ja:{group:'フォリー / 風景の断片',instruction:'右へ進み、散らばった瞬間をたどる。',seek:'段階を移動',open:'この瞬間を見る',close:'風景に戻る',prev:'前の段階',next:'次の段階',sound:'音声オン',mute:'消音',play:'再開',pause:'一時停止',score:'楽譜を検視',reset:'リセット',loading:'映像を準備中',missing:'この断片はまだありません',allEnd:'この巻は終わりました',hintI:'楽譜は逆行 · ホバーで校正',hintII:'21コマの譜面が順に進む · 指針は任意',loadingPoster:'',zoom:'拡大'}
  };
  // Short interim captions stay close to the physical artefacts. They can be
  // replaced with the artist's full Chinese/English/Japanese texts later.
  var SERIES_COPY=[
    {
      structure:{
        zh:'主体结构在正面与背面之间显露出不同的构件关系。影像开始之前，先让它作为一件静止的构造被观看。',
        en:'Seen from the front and back, the structure reveals different relationships among its parts. Before the film begins, it remains here as a still construction.',
        ja:'表裏から見ると、構造体の各部材は異なる関係を見せる。映像が始まる前に、まず静止した構築物として見る。'
      },
      instrument:{
        zh:'仪器与主体的局部构造并置于此。下方的影像记录了仪器在运行中逐渐发生的变化。',
        en:'The instrument and the body are set side by side. The moving fragment below records the instrument as it begins to change.',
        ja:'器械と本体の細部を並べて示す。下の映像は、器械が動きのなかで少しずつ変化する様子を記録する。'
      },
      score:{
        zh:'图谱与横向排列的影像共享同一段时间。滑动切片或移动下方滑轨，十五帧记谱便沿原有的机械顺序逆向更替。',
        en:'The notation shares its timeline with the film strip. Move the cards or the rail below; the fifteen score frames advance in the reverse mechanical order.',
        ja:'この譜面は横に並ぶ映像と同じ時間軸を共有する。カードや下のスライダーを動かすと、十五の譜面が機構の逆順に入れ替わる。'
      }
    },
    {
      structure:{
        zh:'主体与背面的两幅图像保留了结构各自的面貌。它们在运动之前，已将构造的重心、连接与空隙呈现出来。',
        en:'The two views retain the structure from either side. Even at rest, its weight, connections and openings become visible.',
        ja:'二つの視点から、構造体の表と裏を記録する。動き始める前から、重み、接合、空隙が見えている。'
      },
      instrument:{
        zh:'仪器的局部与主体细节在此分开陈列；接下来的短片让这些静止的部分进入时间。',
        en:'Details of the instrument and body are displayed separately; the following moving image returns these still parts to time.',
        ja:'器械と本体の細部を分けて並べる。次の短い映像では、静止した各部が時間の中に戻される。'
      },
      score:{
        zh:'二十一帧图谱与影片共享同一段时间。横向滑动影像或移动时间滑轨时，图谱依照新编排的顺序由第一帧推进至最后一帧；指针可以独立显示或隐藏。',
        en:'The twenty-one score frames share the film’s timeline. Scrolling the film strip or moving its slider advances the notation from the first frame to the last; the pointer can be shown or hidden independently.',
        ja:'二十一コマの譜面は映像と時間軸を共有する。フィルムを横に送るかスライダーを動かすと、譜面が最初から最後のコマへ順に切り替わる。指針は独立して表示・非表示を切り替えられる。'
      }
    }
  ];
  var SECTION_TERMS={
    zh:{front:'正面 / 全貌',back:'背面',instrument:'仪器',body:'主体细部',moving:'影像卡片',movement:'废墟剧场',score:'废墟乐谱',scoreOpen:'展开图谱',scoreClose:'返回图谱',scoreFold:'折叠 / 展开',scoreReset:'复位',frame:'记谱帧'},
    en:{front:'Full view',back:'Back view',instrument:'Instrument',body:'Body detail',moving:'Film Card',movement:'Ruin Theater',score:'Ruin Score',scoreOpen:'Enlarge score',scoreClose:'Return to score',scoreFold:'Fold / unfold',scoreReset:'Reset',frame:'Score frame'},
    ja:{front:'全景',back:'背面',instrument:'器械',body:'本体細部',moving:'映像カード',movement:'廃墟劇場',score:'廃墟の楽譜',scoreOpen:'譜面を拡大',scoreClose:'譜面に戻る',scoreFold:'折る / 開く',scoreReset:'リセット',frame:'譜面フレーム'}
  };
  function term(key){return (SECTION_TERMS[state.lang]||SECTION_TERMS.zh)[key];}
  function essay(si,key){return label(SERIES_COPY[si][key]);}
  // Exhibition reading texts: sourced from the two authored site statements
  // and the manifesto's chapters on postdramatic space, the collapsible
  // instrument and the final self-destroying note. Editable by series/phase.
  var GARDEN_READING={
    zh:{
      heads:['坍塌结构','废墟乐器','废墟剧场'],
      stage:{structure:[['建造','下垂','坍缩'],['垂立','松动','失衡','倒塌']],detail:[['置放','搏动','熔毁'],['悬挂','感应','摔碎']]},
      works:[
        {garden:"死水心室由爆裂形态的储水外壳、残余的心室构造与一潭死水连接而成。它借用了现场一道被挡土墙切开的城市剖面：高处的人工湖成为新城的景观，渗过岩层与破损管道的水却在低处的旧址停滞。\n\n储水构造一旦破裂，水体便缓慢流失。原先由水与连接共同维持的承托逐渐消退，水泥内核在自重中挤压、碎裂、下沉，最后向内收缩。坍塌没有使它离开这处废墟；残部仍浸在死水里，继续腐蚀。",
         instrument:"心脏原本深藏于身体内部，在这里却像被翻到了废墟的表面。《锈心铃》只有人的心脏般大小：从现场拾来的锈铁碎片被封入玻璃罩，锈痕像一具裸露器官的内部肌理。它没有血液，维持搏动的却是钢缆、滑轮、泵片与电路。\n\n随着死水心室缓缓下沉，穿行于钢筋间、如同「主动脉」的连接将牵引传给泵片，把几乎察觉不到的位移变成越来越急促的敲击。这是一种失调的「器官共鸣」：金属在振动中对抗自己的阻塞，每次发声又耗去一部分维系发声的条件，直到过载使这颗小小的心脏熔毁。",
         theatre:"一片原本没有湖泊的土地，被人工湖重新划出两种生活。水面上的新城继续扩张，挡土墙下方的旧址却承受着穿过基岩与破损污水管道的渗漏；沉泥与污水在低处积聚，原本被当作景观的水，成了无法止息的残余。挡土墙看似把新旧城市分开，水却不断越过它们之间的界线。\n\n在这道切开的地层里，一颗文明的心脏仿佛正在失去循环：曾经在此流动的生活退去，污泥凝结在创口上，成为一层难以愈合的「血痂」。「心血的干涸」也发生在这些留下的结构中——人们曾倾注的劳动、期待与记忆，随着生活和维护的撤离逐渐失去依托。\n\n园林把这种缓慢的失去交给一颗暴露在外的机械器官。水位下降，心室坍缩，《锈心铃》却借着坍塌传来的力量越敲越快。它无法让旧址重新恢复循环，只能在一次次失调的搏动中耗损自己，直至最后一击毁坏了发声的身体。演奏停止以后，沉墟与残构仍继续留给时间。",
         score:'这份图谱由「坍塌结构：死水心室」的钢筋残片结构设计图与「废墟乐器：锈心铃」循环开关的电路图叠合而成。两套图线在同一平面交错：随着钢筋锈蚀、应力衰减，图谱记录着心室坍缩时构件的位移与机械联动，而坍塌的进程又经感应装置传入电子线路，转化为不断加速的敲击与搏动。位移、断裂与发声逐渐加重「锈心铃」的运行负荷，使它在愈发急促的跳动中最终熔毁；原本用于设计与记录的图纸，也由此成为心室残响的变奏曲乐谱。',
         phases:{
           structure:[
             [
               "由储水外壳、心室残构与死水潭形成的初始园林。",
               "构件以预设的连接与承托关系暂时维持形态，水的重量与被围困的空隙共同组成建造后的静止状态。"
             ],
             [
               "承托退去，心室构件开始下垂。",
               "水体流失以后，受重力牵引的构件逐渐改变方向，原先维持距离的部分彼此靠近，坍缩从内部开始。"
             ],
             [
               "心室向内坍缩，残部留在死水之中。",
               "挤压、碎裂与下沉使初始结构失去轮廓；园林的毁坏没有随这次坍缩结束，材料仍继续浸泡和腐蚀。"
             ]
           ],
           detail:[
             [
               "锈心铃被置放在心室的传力路径末端，像一颗被翻出体外的器官。",
               "锈蚀金属碎片封存在玻璃罩内，与钢索、滑轮和泵片相连，等待园林传来的牵引。"
             ],
             [
               "心室的沉降被转成一次次搏动。",
               "金属摩擦、泵片运动和渐密的敲击共同构成声音，乐器在运作中不断耗损维持自身的连接。"
             ],
             [
               "锈心铃在终末运动中熔毁。",
               "由园林传来的力量和持续的过载终于破坏其发声构造；这场执意的销毁使原先的运作秩序无法恢复。"
             ]
           ]
         }},
        {garden:"朽塔借一套精巧而勉强的张拉关系站立在焦土上。三处锚点向外牵住钢缆，顶端悬垂的重物将松散构件拉回中心，底部的一颗玻璃轴球容纳细微的摆动。它看似垂直，维持这副姿态的却是几股随时可能不再平衡的力量。\n\n随着钢缆疲劳、重物下滑，塔身的重心逐渐偏移。地面旋转的「磨」又反复掠过混凝土与支撑线，使原先用于维持稳定的连接不断损耗；当偏移越过轴球允许的角度，残余的拉力反而将塔身推向倒塌。",
         instrument:"《以太琴》被安放在朽塔的天线之间。一层层有机玻璃片面像标记感应范围的刻线，彼此叠合，既呼应着旧玻璃制品厂的遗址，也仿佛能够把空中无形的「以太」暂时捕捉下来。它的形体保留着这种近乎天真的愿望，内部却由天线、特雷门琴式的感应回路与砂盘构成。\n\n塔身摇摆时，天线之间的关系不断变化；电磁信号经由频率与声音转为结构振动，使黑砂聚成短暂的波纹，又在下一次扰动中散开。砂粒像一种不断被耗去的显影材料，让无法看见的变化留下形迹。随着静电、信号干扰与电子噪声累积，试图标记这些力量的回路也逐渐逼近烧毁的边缘。",
         theatre:"这里曾有短波天线阵列，也有金属玻璃制品加工厂。无线电信号穿过铁皮厂房、机器与焊接回路；厂房拆除以后，天线塔及放射状伸展的拉线仍占据周围土地，使大片地面难以继续使用。失去照料的砖石在海风里磨耗，雨水、草根与尘沙沿裂隙进入。所谓「以太」没有亲手侵蚀土地，却以看不见的通信秩序为荒芜留下了空间。\n\n朽塔在钢缆的张力中勉强垂立；《以太琴》试图把天线之间的无形变化转成声音与砂纹；地面的「磨」则将原本向上攀升的阶梯意象倒转成贴地旋转的齿口，反复碾压砂土、碎石与维系塔身的支撑。一个结构因精密的秩序而发声，另一个结构以同样执拗的运动破坏它的平衡。以太给秩序以混沌，又给混沌以秩序。这场循环的灾难便开始了。\n\n「尘埃的落定」在这里始终只是短暂的一刻。每当「磨」重新掠过，先前沉积的尘土又被扬起，不同时刻留下的残屑混在一起，像是连时间也被反复碾磨。即使朽塔最终倾覆，砂粒、风与残余构件仍会继续改变地面的痕迹；这场演奏没有一个能够长久保持的终止姿态。",
         score:'这份图谱由「坍塌结构：朽塔」的摆动结构设计图与「废墟乐器：以太琴」的频差电路图叠合而成。两套图线在同一平面交错：随着张拉结构的松动、塔体失衡，图谱记录着朽塔天线重叠时构件的位移与信号干扰，而干扰的信号又经感应装置传入信号回路与电磁系统，转化为不断变换频率的声音。干扰的叠加与过载逐渐加重「以太琴」的运行负荷，使它在愈发嘈杂的振动中最终烧毁；原本用于设计与记录的图纸，也由此成为朽塔以太的谐虐曲乐谱。',
         phases:{
           structure:[
             [
               "钢缆与悬垂重物将朽塔维持在垂立状态。",
               "三点锚固和底部轴球承受着细微的偏移，塔身暂时停留在近乎失衡的张拉关系之中。"
             ],
             [
               "连接与牵引开始松动。",
               "钢缆逐渐疲劳，地面「磨」的反复扰动传入支撑部位，原本紧绷的关系出现间隙。"
             ],
             [
               "重心偏移，朽塔进入失衡。",
               "承重与牵引不再彼此抵消，底部的倾斜逐渐扩大，维系直立的力量反过来推动倾倒。"
             ],
             [
               "张拉结构失效，朽塔最终倒塌。",
               "塔身越过底部轴球允许的角度并撞向地面，残余钢缆与「磨」继续搅动散落的材料。"
             ]
           ],
           detail:[
             [
               "以太琴的透明片层与感应部件被悬挂起来。",
               "天线、线缆与砂盘建立起尚未运作的联系，乐器暂时维持着等待感应的姿态。"
             ],
             [
               "电磁干涉被感应并转成声音与振动。",
               "砂盘留下短暂的图形；静电、砂粒的散落与不断积累的噪声，使这一回路始终处于扰动之中。"
             ],
             [
               "乐器在传来的冲击中摔碎。",
               "园林失衡的力量沿连接传至以太琴，感应与发声的构件遭到破坏，原有回路随之终止。"
             ]
           ]
         }}
      ]
    },
    en:{
      heads:['Collapsing Structure','Ruin Instrument','Ruin Theater'],
      stage:{structure:[['Construction','Sagging','Inward Collapse'],['Upright','Loosening','Imbalance','Collapse']],detail:[['Placement','Pulsation','Meltdown'],['Suspension','Sensing','Shattering']]},
      works:[
        {garden:"The Stagnant Heart Chamber joins the ruptured shell of a reservoir, the remains of a ventricular structure, and a pool of standing water. Its form draws on a section of the city split by a retaining wall: above, an artificial lake is presented as scenery for the new district; below, water seeping through rock and damaged pipes collects among the old remains.\n\nOnce the reservoir shell breaks, its water slowly drains away. The support that once held the concrete core in place recedes; under its own weight, it compresses, fractures, sinks, and contracts inward. Collapse does not remove it from the site. Its surviving parts remain immersed, where corrosion continues.",
         instrument:"A heart is ordinarily hidden deep within a body. Here it seems to have been brought out into the open, among the ruins. No larger than a human heart, the strain organ encloses rusted iron fragments gathered on site in a glass vessel. Their corroded surfaces resemble the exposed interior of an organ. What makes it beat is not blood but cables, pulleys, a pump plate, and a circuit.\n\nAs the chamber settles, connections running through the rebar like an aorta transmit its pull to the pump plate. Displacement too slow to notice becomes a succession of increasingly rapid blows. This is an organ resonance out of joint: the metal trembles against its own resistance, and every sound uses up a little of what allows it to sound, until overload destroys the small heart.",
         theatre:"An artificial lake divided a place that had never held one into two kinds of urban life. The new district continues to grow above the waterline, while the old ground below the retaining wall receives seepage passing through rock and broken sewage pipes. Mud and wastewater gather beneath the landscape designed for the city above. The wall appears to separate the two, yet the water keeps crossing that boundary.\n\nWithin this exposed section of ground, a city's heart seems to be losing its circulation. The life once sustained here has withdrawn; silt clings to the wound like a scab that will not heal. When the heart's blood runs dry, it is also the labor, hopes, and memories once invested in these buildings that lose their place as daily life and maintenance disappear.\n\nThe Folly entrusts this slow loss to a small mechanical organ laid bare. As the water falls and the chamber contracts, the strain organ borrows force from the collapse and beats faster. It cannot restore circulation to the abandoned ground. Each uneven pulse instead wears away its own means of sounding, until the final blow destroys it. The performance ends; the remaining structures continue to weather.",
         score:'This score overlays the structural drawing of the rebar fragments in “Collapsing Structure: Stagnant Heart Chamber” with the circuit diagram of the cycling switch in “Ruin Instrument: strain organ.” Their lines intersect on a single plane: as the steel corrodes and its stresses diminish, the drawing records the shifting components and mechanical linkages of the chamber’s collapse, while sensors carry the progress of that collapse into an electronic circuit, turning it into increasingly rapid knocks and pulses. Each displacement, fracture and sound adds to the load on strain organ, driving its beat faster until it finally melts down. What began as a drawing for design and documentation thus becomes the score of variations on the chamber’s lingering echoes.',
         phases:{
           structure:[
             [
               "The reservoir shell, chamber remnants and still water form the garden’s initial construction.",
               "Connections and supports hold the elements in place. Water and the spaces enclosed by the structure remain momentarily still."
             ],
             [
               "As support recedes, the chamber’s components begin to sag.",
               "With the loss of water, gravity draws the members out of alignment. Previously separated parts move closer as collapse begins within."
             ],
             [
               "The chamber collapses inward, leaving remnants in still water.",
               "Compression, fractures, and subsidence undo its initial outline; immersion and corrosion continue after the collapse."
             ]
           ],
           detail:[
             [
               "The strain organ sits at the end of the chamber’s force-transmission path, like a heart brought out into the open.",
               "Rusted fragments are sealed in glass and connected to cables, pulleys, and a pump blade, awaiting the pull of the garden."
             ],
             [
               "The chamber’s descent becomes a succession of pulses.",
               "Friction, the pump blade and increasingly frequent impacts make sound while wearing away the connections that sustain the instrument."
             ],
             [
               "The strain organ melts apart in its final motion.",
               "Force transmitted from the garden and continuing overload destroy its sounding structure; this deliberate destruction ends its former order of operation."
             ]
           ]
         }},
        {garden:"The Rusted Tower stands through a precise yet precarious arrangement of tension. Guy wires pull outward toward three anchors, a suspended weight draws its loose members toward the center, and a glass bearing ball at the base admits the slightest sway. The tower appears upright, but its posture depends on forces that can cease to balance at any moment.\n\nAs the cables fatigue and the weight slips lower, the center of gravity shifts. The Grind turns along the ground, repeatedly wearing at the concrete and supporting lines. Connections built to keep the tower standing are slowly consumed; once the tilt exceeds the angle its glass pivot can bear, the remaining tension itself draws the tower into collapse.",
         instrument:"The aether loom hangs among the tower's antennas. Its layers of acrylic glass resemble marks tracing the reach of a sensor. Their overlapping transparency recalls the site's former glassworks, while seeming almost capable of catching the invisible \"aether\" between the antennas. The form holds on to that improbable wish; within it, antennas, a theremin-like sensing circuit, and a sand plate form a tangible chain of transmission.\n\nAs the tower sways, the relationships between its antennas change. Electromagnetic signals are carried into frequency, sound, and structural vibration, gathering black sand into fleeting ripples that disperse at the next disturbance. The grains act like a reagent slowly being used up, allowing unseen changes to leave visible traces. Accumulating static, interference, and electronic noise gradually push the circuit toward burnout.",
         theatre:"Shortwave antenna arrays once occupied this ground beside a metal-and-glass factory. Radio signals passed through the sheet-metal workshops, machines, and welding circuits. After the factory was demolished, the tower and its radiating guy wires continued to occupy the surrounding land, restricting how it could be used. Without maintenance, rainwater, roots, and sea wind entered the cracks and wore the exposed masonry down. \"Aether\" did not erode the ground itself; the invisible order of transmission left room for that desolation to take hold.\n\nThe tower barely stands within the pull of its cables. The aether loom turns unseen changes between the antennas into sound and patterns in sand. At ground level, the Grind inverts the image of an ascending stairway into teeth that revolve against the earth, repeatedly wearing down the sand, rubble, and supports beneath the tower. One structure sounds through its carefully arranged order; another, no less insistent, grinds that balance away. Aether gives chaos to order, and order to chaos. Thus begins this cycle of calamity.\n\nThe settling of dust is only ever temporary here. Each return of the Grind lifts what has already fallen, mixing fragments deposited at different moments, as though time itself were passing repeatedly beneath its teeth. Even after the tower falls, sand, wind, and broken members continue to alter what the performance has left behind.",
         score:'This score overlays the drawing of the tower’s oscillating structure in “Collapsing Structure: Rusted Tower” with the beat-frequency circuit diagram of “Ruin Instrument: aether loom.” Their lines intersect on a single plane: as the tensioned structure loosens and the tower loses its balance, the drawing records the displacement of components and signal interference between the tower’s overlapping antennas. Sensors carry those disrupted signals into the signal circuits and electromagnetic system, where they become sounds of continually shifting frequency. The accumulation of interference and overload steadily increases the strain on aether loom, until the instrument finally burns out amid ever noisier vibrations. What began as a drawing for design and documentation thus becomes the score of a cruel scherzo for the tower’s aether.',
         phases:{
           structure:[
             [
               "Cables and a suspended weight hold the tower upright.",
               "Three anchors and the glass pivot accommodate minute deviations; the tower stands only through a precarious balance of tension."
             ],
             [
               "Connections and restraints begin to loosen.",
               "Cable fatigue and repeated disturbance from the ground-level grinder open gaps in what had been a taut arrangement."
             ],
             [
               "The center of gravity shifts and the tower loses balance.",
               "Load and counter-tension no longer cancel one another; the tilt at the base grows as the original supports begin to drive the fall."
             ],
             [
               "The tensile order fails and the tower collapses.",
               "It passes the pivot’s permissible angle and strikes the ground while the cables and grinder continue to disturb the debris."
             ]
           ],
           detail:[
             [
               "The transparent layers and sensing elements of aether loom are suspended.",
               "Antennas, cables and a sand plate are connected but still at rest, holding the instrument in readiness."
             ],
             [
               "Electromagnetic interference is sensed and converted into sound and vibration.",
               "The sand briefly retains its patterns while static, falling grains and accumulating noise disturb the circuit."
             ],
             [
               "The instrument shatters under the transmitted impact.",
               "The garden’s loss of balance reaches aether loom through its connections, breaking the components of sensing and sound."
             ]
           ]
         }}
      ]
    },
    ja:{
      heads:['崩壊する構造','廃墟の楽器','廃墟劇場'],
      stage:{structure:[['構築','垂下','圧潰'],['直立','緩み','均衡喪失','倒壊']],detail:[['設置','鼓動','溶融崩壊'],['懸架','感応','落下破砕']]},
      works:[
        {garden:"「死水心室」は、破裂したような貯水殻、心室を思わせる残構、そして一潭の淀んだ水をつないで造られている。その形は擁壁によって切り分けられた都市の断面に由来する。上では人工湖が新市街の景観となり、下では岩盤や破損した管を通った水が旧市街の跡に滞留している。\n\n貯水部が破れると、水はゆっくり失われていく。水と接続によって保たれていた支えが退き、コンクリートの核は自重で圧縮され、亀裂を生じ、沈み込み、内側へ縮んでいく。崩壊後も残部は水中にとどまり、腐食を続ける。",
         instrument:"心臓は本来、身体の奥に隠されている。ここではその器官が廃墟の表面へ引き出されたかのように見える。人の心臓ほどの大きさの「錆心鈴」は、現場で拾った錆びた鉄片をガラス容器に封じたものだ。酸化した表面は、むき出しになった器官の内側を思わせる。血液に代わって鼓動を生むのは、鋼索と滑車、ポンプ片、そして回路である。\n\n心室が沈むにつれ、鉄筋のあいだを大動脈のように通る接続が力をポンプ片へ伝え、ほとんど目に見えない変位を次第に速まる打撃へ変える。それは調子の外れた「器官の共鳴」でもある。金属は自らの詰まりに抗うように震え、音を発するたびに発声の条件をすり減らし、ついには過負荷によって小さな心臓を壊してしまう。",
         theatre:"もともと湖のなかった土地に人工湖が造られ、そこには二つの都市の暮らしが重なることになった。水面の上では新市街の開発が続き、擁壁の下では岩盤や破損した下水管を通った水が旧市街の跡に染み出す。景観のための水が、下方では泥や汚水を伴う淀みとなる。壁は新旧の街を隔てているようでいて、水は今もその境界を越え続けている。\n\n切り開かれた地層の中で、都市の心臓は循環を失いつつあるように見える。かつての生活が退き、沈泥は癒えない傷口のかさぶたのようにとどまる。「心血の枯渇」は、建築に注がれた労働や期待、記憶が、日々の暮らしと維持管理を失って行き場をなくすことでもある。\n\nフォリーはこの緩やかな喪失を、外へさらされた小さな機械の器官に託す。水位が下がり、心室が縮むほど、「錆心鈴」は崩壊から力を借りて速く打ち続ける。失われた循環を取り戻すことはできず、不揃いな鼓動のたびに自らの発声機構を消耗し、最後の一打で壊れていく。演奏が終わっても、残構の風化は続いている。",
         score:'この譜面は、「崩壊構造：死水心室」の鉄筋残片の構造設計図と、「廃墟の楽器：錆心鈴」の循環スイッチの回路図を重ね合わせて生まれた。二つの図面の線は同じ平面で交わり、鉄筋の腐食と応力の低下に伴って心室が圧潰していく過程で、部材の変位と機械的な連動を記録する。同時に、崩壊の進行は感知装置から電子回路へと伝えられ、次第に速まる打撃と鼓動の音へと変わっていく。変位と断裂、発声を重ねるほど「錆心鈴」にかかる負荷は増し、鼓動を速めながら、ついには溶け崩れる。こうして設計と記録のために引かれた線は、心室に残る響きの変奏曲の譜面となる。',
         phases:{
           structure:[
             [
               "貯水槽の殻と心室の残構、淀んだ水によって園林が組み上がる。",
               "部材はあらかじめ配置された接続と支持によって形を保ち、水の重みと囲い込まれた空隙が静止した姿をつくる。"
             ],
             [
               "支えを失った心室の部材が垂れ下がり始める。",
               "水が減るにつれ、重力に引かれた部材の向きが変わり、離れていた部分が近づいて内部から崩れ始める。"
             ],
             [
               "心室が内側へ圧潰し、残部が淀んだ水に残る。",
               "圧縮、亀裂、沈下によって当初の輪郭が失われる。崩壊のあとも浸水と腐食は続いていく。"
             ]
           ],
           detail:[
             [
               "錆心鈴は心室の力の伝達経路の末端に、体の外へ引き出された器官のように置かれる。",
               "錆びた金属片はガラスに封じられ、鋼索、滑車、ポンプ片を通じて園林からの牽引を待つ。"
             ],
             [
               "心室の沈下が繰り返す鼓動へと変わる。",
               "摩擦、ポンプ片の運動、密度を増す打撃が音を生み、楽器は発声しながら自らの接続をすり減らす。"
             ],
             [
               "錆心鈴は最後の運動のなかで溶融し、壊れていく。",
               "園林から届く力と過負荷が発声の構造を破壊し、意図された終結によって元の運作秩序は失われる。"
             ]
           ]
         }},
        {garden:"「朽塔」は、精密でありながら危うい張力の関係によって立っている。三つの地上の錨点へ伸びる鋼索が塔を引き、頂部から吊られた重りが部材を中心へ寄せる。基部のガラス球はわずかな揺れを受け止める。直立して見える姿も、いくつもの力がかろうじて釣り合うことで保たれている。\n\n鋼索が疲労し、重りが下がるにつれ、重心はずれていく。地表では「磨」が回転し、コンクリートや支持線を繰り返し削る。塔を立たせるための接続が消耗し、傾きがガラス球の許容角を越えると、残された張力そのものが塔を倒壊へと引き込む。",
         instrument:"「エーテル琴」は朽塔のアンテナのあいだに吊られる。有機ガラスの板が層をなして重なり、感応範囲を示す目盛りのように見える。その透明な層は、かつてのガラス製品工場の跡を思わせるとともに、目に見えない「エーテル」を一瞬だけ捉えられるかのようだ。その不思議な願いをかたちにしながら、内部ではアンテナとテルミンに似た感応回路、砂盤が一つの伝達経路をつくっている。\n\n塔が揺れるたび、アンテナ相互の関係が変わる。電磁信号の変化は周波数、音、構造の振動へと伝わり、黒砂に短い波紋をつくるが、次の揺らぎでまた散ってしまう。砂粒は次第に使い尽くされる現像の材料のように、不可視の変化を一時だけ残す。静電気と干渉、電子雑音が積み重なり、回路もやがて焼損の限界へ近づいていく。",
         theatre:"この一帯には短波アンテナ群と金属・ガラス製品の加工工場が並んでいた。電波は鉄板の工場建屋、機械、溶接回路のあいだを通っていた。工場が撤去されたあとも、鉄塔と放射状の支線は周囲の土地を占め、利用を制限し続ける。管理の途絶えた地面には雨水と草の根が入り、海風が露出した煉瓦や石を磨耗させる。「エーテル」が直接大地を侵食したわけではない。目に見えない通信の秩序が、人の去った空白を長く残したのである。\n\n朽塔は鋼索の張力の中でかろうじて立ち、「エーテル琴」はアンテナ間の見えない変化を音と砂紋に変えようとする。地面を回る「磨」は、天へ伸びる階段のイメージを反転させ、地表を削り続ける歯となって、砂と瓦礫、塔の支持部を繰り返し削る。一つの構造は緻密な秩序によって音を生み、もう一つの構造は同じように頑なな運動でその均衡を壊していく。エーテルは秩序に混沌を与え、混沌に秩序を与える。こうして災厄の循環が始まる。\n\n「塵埃の沈降」はここでは一瞬のことに過ぎない。「磨」が通るたび、すでに積もった砂塵は再び舞い上がり、異なる時刻に残された破片が混ざり合う。まるで時間まで繰り返しすり潰されているかのように。塔が倒れたあとも、砂と風、残された部材は、演奏の痕跡を少しずつ書き換え続ける。",
         score:'この図譜は、「崩壊構造：朽塔」の揺動構造の設計図と、「廃墟の楽器：エーテル琴」の周波数差を利用する回路図を重ね合わせて生まれた。二つの図面の線は同じ平面で交わる。張力によって保たれた構造が緩み、塔が均衡を失うにつれ、図譜は朽塔のアンテナが重なり合うときの部材の変位と信号干渉を記録する。干渉した信号は感知装置を通じて信号回路と電磁系へ伝えられ、周波数を絶えず変える音となる。干渉の重なりと過負荷は「エーテル琴」の稼働負荷を徐々に高め、騒々しさを増す振動のなかで、ついには焼損に至る。こうして設計と記録のために引かれた線は、朽塔のエーテルをめぐる諧虐曲の譜面となる。',
         phases:{
           structure:[
             [
               "鋼索と吊り重りが朽塔を直立させている。",
               "三点の錨と底部のガラスの軸球がわずかなずれを受け止め、塔は危うい張力の均衡によって立っている。"
             ],
             [
               "接続部と鋼索の緊張が緩み始める。",
               "鋼索の疲労と地上の磨盤による反復した揺さぶりが、張り詰めていた支持関係に隙間を生む。"
             ],
             [
               "重心が移動し、朽塔は均衡を失う。",
               "荷重と牽引が釣り合わなくなり、基部の傾きが増して、支える力そのものが転倒を促す。"
             ],
             [
               "張力による支持が破綻し、朽塔は倒壊する。",
               "塔は軸球の許容角を越えて地面に落ち、鋼索と磨盤が散らばった部材をなお動かし続ける。"
             ]
           ],
           detail:[
             [
               "エーテル琴の透明な層と感応部が宙に吊られる。",
               "アンテナ、鋼索、砂盤が接続され、まだ動き出さない楽器は感応を待つ姿勢を保つ。"
             ],
             [
               "電磁的な干渉が感知され、音と振動に変わる。",
               "砂盤には一時的な模様が残り、静電気と落ちる砂、増していく雑音が回路を揺さぶる。"
             ],
             [
               "伝わってきた衝撃によって楽器が落下し、砕ける。",
               "園林の均衡喪失が接続を通じてエーテル琴に及び、感応と発声を担う部材を破壊する。"
             ]
           ]
         }}
      ]
    }
  };
  function reading(si){return (GARDEN_READING[state.lang]||GARDEN_READING.zh).works[si];}
  function readingHead(i){return (GARDEN_READING[state.lang]||GARDEN_READING.zh).heads[i];}
  function phaseName(si,kind,i){return (GARDEN_READING[state.lang]||GARDEN_READING.zh).stage[kind][si][i];}
  var i18n=function(k){return (COPY[state.lang]||COPY.zh)[k]||'';};
  var label=function(obj){return obj[state.lang]||obj.zh||'';};
  var esc=function(v){return escapeHtml(v == null?'':String(v));};
  var pad=function(n){return String(n).padStart(2,'0');};
  var clamp=function(x,min,max){return Math.max(min,Math.min(max,Number(x)||0));};
  var source=function(s,i){return s.media+String(i+1)+'.mp4';};
  // Artist's newly uploaded fifteen-frame Folly I stop-motion score.
  // Use the real local frames on both desktop and mobile until a distinct
  // authored mobile sequence exists; do not silently fall back to Ruin Archive.
  var FILES_I=Array.from({length:15},function(_,i){return LOCAL_VIDEO+'score-1/score-1-'+(i+1)+'.webp?v=20261107-score1-original';});
  var FILES_I_MOBILE=FILES_I;
  // Originals remain archival. Live playback uses optimized files and a
  // small bounded image cache on all browsers, including Safari.
  var scoreUA=navigator.userAgent||'';
  var scoreIOS=/iPad|iPhone|iPod/.test(scoreUA)||
    (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var SCORE_WEBKIT_SINGLE_FRAME=scoreIOS||
    (/Safari\//.test(scoreUA)&&!/Chrome|Chromium|Edg|OPR|Firefox|CriOS|FxiOS/.test(scoreUA));
  var FOLD_BASE=LOCAL_VIDEO+'score-2/';
  // Folly II's newly revised artwork is numbered in the final reading order:
  // the film begins on 1.webp and ends on 22.webp. Folly I stays reversed.
  // Number 8 is intentionally omitted; every timeline position remains contiguous.
  var SCORE2_FRAMES=[1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,20,21,22];
  var FILES_II=SCORE2_FRAMES.map(function(number){return FOLD_BASE+number+'.webp';});
  function scoreIIImage(frame){return FILES_II[clamp(frame,1,FILES_II.length)-1];}
  // Retain the five older folding PNGs in the repository as source archives.
  var selection={series:0,index:0,focus:[0,0],open:false,muted:false,paused:false,scoreInspect:false,scoreZoom:1,scorePanX:0,scorePanY:0,folds:[0,0,0],lastTime:0,manualFrame:null,instrument:false};
  var scene=null,player=null,serial=0,queue=[],previewInFlight=0,previewComplete=new Set(),mountedToken=0;
  // Only one in-card film is allowed to play. The still-image extraction uses
  // a different off-screen video so hovering cannot disturb decoding.
  var hoverFilm={
    card:null,video:null,si:-1,index:-1,kind:'film',timer:0,leaveTimer:0,
    request:0,active:false,scrubbing:false,sliderHover:false,seekFraction:null,followRail:false
  };
  var hoverRailMotion=0;
  function stopHoverRailMotion(){if(hoverRailMotion){cancelAnimationFrame(hoverRailMotion);hoverRailMotion=0;}}
  // A time-driven travelling film strip. A single RAF follows media time;
  // each frame advances the *real* horizontal scroll position, not a fake transform.
  function followHoverFilm(){
    if(hoverRailMotion)return;
    var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function tick(){
      hoverRailMotion=0;
      if(!isLive()||!hoverFilm.active||!hoverFilm.followRail||
         hoverFilm.kind!=='film'||selection.open)return;
      var si=hoverFilm.si,rail=railFor(si),video=hoverFilm.video;
      if(!rail||!video)return;
      if(!hoverFilm.scrubbing){
        var stage=SERIES[si].stages[hoverFilm.index];
        var frac=video.duration>0?clamp(video.currentTime/video.duration,0,1):0;
        var absolute=stage.start+(stage.end-stage.start)*frac;
        var max=Math.max(0,rail.scrollWidth-rail.clientWidth);
        var target=max*clamp(absolute/SERIES[si].endTime,0,1);
        // Set the lock through the following scroll event; otherwise its
        // ordinary gallery logic would overwrite the film-driven slider.
        railOriginLocks[si]=true;
        var diff=target-rail.scrollLeft;
        if(Math.abs(diff)>.4)rail.scrollLeft+=diff*(reduced?1:.095);
        // Autoplay deliberately suppresses the rail's scroll listener, so
        // the synchronized score MUST be driven from the film clock here.
        // Its discrete images and the score-II push-pull lever now advance
        // even while the preview rail glides under pointer control.
        updateInlineScore(si,absolute);
        var slider=block(si)?.querySelector('[data-fc-slider]');
        if(slider&&document.activeElement!==slider)
          slider.value=String(Math.round(clamp(absolute/SERIES[si].endTime,0,1)*1000));
        hoverFilm.card?.style.setProperty('--fc-card-progress',Math.round(frac*100)+'%');
      }
      hoverRailMotion=requestAnimationFrame(tick);
    }
    hoverRailMotion=requestAnimationFrame(tick);
  }
  function stopHoverFilm(){
    stopHoverRailMotion();
    hoverFilm.request++;
    clearTimeout(hoverFilm.timer);
    clearTimeout(hoverFilm.leaveTimer);
    hoverFilm.timer=0;hoverFilm.leaveTimer=0;
    if(hoverFilm.video){
      try{
        hoverFilm.video.ontimeupdate=null;
        hoverFilm.video.onended=null;
        hoverFilm.video.pause();
        hoverFilm.video.removeAttribute('src');
        hoverFilm.video.load();
      }catch(_){}
    }
    hoverFilm.card?.classList.remove('is-hovering','is-previewing');
    hoverFilm.card?.style.removeProperty('--fc-card-progress');
    if(hoverFilm.si>=0)block(hoverFilm.si)?.querySelector('[data-fc-slider]')?.classList.remove('is-hover-progress');
    var previousSeries=hoverFilm.si;
    if(previousSeries>=0)railOriginLocks[previousSeries]=false;
    hoverFilm.card=null;hoverFilm.video=null;
    hoverFilm.si=-1;hoverFilm.index=-1;hoverFilm.kind='film';
    hoverFilm.active=false;hoverFilm.scrubbing=false;hoverFilm.sliderHover=false;
    hoverFilm.followRail=false;hoverFilm.seekFraction=null;
    if(previousSeries>=0&&scene&&!selection.open){
      var rail=railFor(previousSeries),range=block(previousSeries)?.querySelector('[data-fc-slider]');
      if(rail&&range){
        var max=Math.max(1,rail.scrollWidth-rail.clientWidth);
        range.value=String(Math.round(1000*rail.scrollLeft/max));
        range.style.setProperty('--fc-preview-progress',range.value/10+'%');
      }
    }
  }
  // Allow the pointer to travel from a card to the slider below it
  // without erasing the playing preview at the first pixel of empty space.
  function scheduleHoverStop(delay){
    clearTimeout(hoverFilm.leaveTimer);
    hoverFilm.leaveTimer=window.setTimeout(function(){
      hoverFilm.leaveTimer=0;
      if(!hoverFilm.scrubbing&&!hoverFilm.sliderHover)stopHoverFilm();
    },delay||750);
  }
  function seekPreviewFraction(video,fraction){
    if(!video||!Number.isFinite(video.duration)||video.duration<=0)return;
    var target=Math.min(video.duration-.06,video.duration*clamp(fraction,0,1));
    try{video.currentTime=Math.max(0,target);}catch(_){}
  }
  function startHoverFilm(card,si,index,delay,options){
    if(!card?.isConnected||selection.open||!isLive())return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var opts=options||{};
    // A moving reading page passes beneath a stationary mouse. Do not
    // confuse that incidental pointerenter with deliberate film hovering.
    if(Date.now()-verticalFilmLastPageScroll<700&&!opts.fromFocus&&!opts.fromSlider)return;
    // A deliberate hover still owns the original autoplay/full-viewer route.
    releaseVerticalFilmFrame();
    var fraction=Number.isFinite(opts.fraction)?clamp(opts.fraction,0,1):null;
    if(hoverFilm.card===card&&(hoverFilm.active||hoverFilm.timer||hoverFilm.video)){
      clearTimeout(hoverFilm.leaveTimer);hoverFilm.leaveTimer=0;
      if(fraction!==null){
        hoverFilm.seekFraction=fraction;
        if(hoverFilm.video)seekPreviewFraction(hoverFilm.video,fraction);
      }
      return;
    }
    stopHoverFilm();
    var rail=railFor(si);
    if(!rail||rail.classList.contains('is-dragging'))return;
    var isInstrument=card.hasAttribute('data-fc-instrument-card');
    hoverFilm.card=card;hoverFilm.si=si;hoverFilm.index=index;
    hoverFilm.kind=isInstrument?'instrument':'film';
    hoverFilm.scrubbing=!!opts.scrubbing;
    hoverFilm.sliderHover=!!opts.fromSlider;
    hoverFilm.followRail=!isInstrument;
    hoverFilm.seekFraction=fraction;
    card.classList.add('is-hovering');
    var ticket=hoverFilm.request;
    var film=card.querySelector('.fc-hover-video');
    if(!film){stopHoverFilm();return;}
    // Warm only the video metadata while the mouse settles. Previously
    // network loading began AFTER the dwell timer, extending the wait.
    hoverFilm.video=film;
    film.loop=isInstrument;
    film.muted=true;
    film.playsInline=true;
    film.preload='metadata';
    film.src=isInstrument?SERIES[si].assets.film:source(SERIES[si],index);
    try{film.load();}catch(_){}
    hoverFilm.timer=window.setTimeout(function(){
      hoverFilm.timer=0;
      if(ticket!==hoverFilm.request||selection.open||!card.isConnected)return;
      film.onended=function(){
        if(ticket!==hoverFilm.request||selection.open||isInstrument)return;
        var next=index+1;
        if(next>=SERIES[si].stages.length){
          stopHoverRailMotion();
          hoverFilm.followRail=false;
          return;
        }
        var nextCard=block(si)?.querySelector('[data-fc-card="'+next+'"]');
        if(nextCard)startHoverFilm(nextCard,si,next,0,{fraction:0});
      };
      film.ontimeupdate=function(){
        if(hoverFilm.video!==film||selection.open||hoverFilm.scrubbing)return;
        var duration=Number.isFinite(film.duration)&&film.duration>0?film.duration:1;
        var fraction=clamp(film.currentTime/duration,0,1);
        var stage=SERIES[si].stages[index];
        var t=isInstrument?SERIES[si].endTime*fraction:stage.start+(stage.end-stage.start)*fraction;
        updateInlineScore(si,t);
        var range=block(si)?.querySelector('[data-fc-slider]');
        if(range){
          range.value=String(Math.round(1000*clamp(t/SERIES[si].endTime,0,1)));
          range.style.setProperty('--fc-preview-progress',range.value/10+'%');
          range.classList.add('is-hover-progress');
        }
        card.style.setProperty('--fc-card-progress',Math.round(fraction*100)+'%');
      };
      function begin(){
        if(ticket!==hoverFilm.request||selection.open||!card.isConnected)return;
        // Playing immediately avoids a second range request to seek 2 seconds
        // into the video. Explicit scrubbing still seeks on metadata.
        if(hoverFilm.seekFraction!==null){
          if(film.readyState>=1)seekPreviewFraction(film,hoverFilm.seekFraction);
          else film.addEventListener('loadedmetadata',function(){
            if(ticket===hoverFilm.request&&hoverFilm.video===film)
              seekPreviewFraction(film,hoverFilm.seekFraction);
          },{once:true});
        }
        var promise;
        try{promise=film.play();}catch(_){return;}
        if(promise?.then)promise.then(function(){
          if(ticket!==hoverFilm.request){film.pause();return;}
          hoverFilm.active=true;
          card.classList.add('is-previewing');
          if(hoverFilm.scrubbing)film.pause();
          else if(!isInstrument)followHoverFilm();
        }).catch(function(){/* A browser may restrict muted preview autoplay. */});
      }
      // Submit the playback request at 1s, without waiting for the
      // loadedmetadata event; the browser resolves it when ready.
      begin();
    },delay);
  }
  // The rail's range input is a gallery navigator at rest. During a
  // hover preview it becomes a *time* scrubber, including across clips.
  function seekHoverFilmByTime(si,absolute){
    if(hoverFilm.si!==si||hoverFilm.kind!=='film'||!hoverFilm.card)return false;
    var series=SERIES[si],at=clamp(absolute,0,series.endTime);
    var idx=stageByTime(series,at),stage=series.stages[idx];
    var fraction=clamp((at-stage.start)/Math.max(.001,stage.end-stage.start),0,1);
    if(idx!==hoverFilm.index){
      var target=block(si)?.querySelector('[data-fc-card="'+idx+'"]');
      if(!target)return false;
      startHoverFilm(target,si,idx,0,{fraction:fraction,scrubbing:true,fromSlider:true});
      // A manually moved time line positions the real card rail directly.
      var rail=railFor(si);
      if(rail){
        railOriginLocks[si]=true;
        rail.scrollLeft=Math.max(0,rail.scrollWidth-rail.clientWidth)*at/series.endTime;
      }
    }else{
      hoverFilm.scrubbing=true;hoverFilm.sliderHover=true;
      hoverFilm.seekFraction=fraction;
      if(hoverFilm.video){
        hoverFilm.video.pause();
        seekPreviewFraction(hoverFilm.video,fraction);
      }
      var rail=railFor(si);
      if(rail){
        railOriginLocks[si]=true;
        rail.scrollLeft=Math.max(0,rail.scrollWidth-rail.clientWidth)*at/series.endTime;
      }
    }
    hoverFilm.card?.style.setProperty('--fc-card-progress',Math.round(fraction*100)+'%');
    var range=block(si)?.querySelector('[data-fc-slider]');
    if(range){
      range.value=String(Math.round(1000*at/series.endTime));
      range.style.setProperty('--fc-preview-progress',range.value/10+'%');
      range.classList.add('is-hover-progress');
    }
    focusCard(si,idx,false);
    updateInlineScore(si,at);
    return true;
  }
  var io=null,scrollFrame=0,playRaf=0,hoverRAF=0,lastTrigger=null,resizeTimer=0;
  var upcomingVideo=null;
  function releaseUpcoming(){
    if(!upcomingVideo)return;
    try{upcomingVideo.pause();upcomingVideo.removeAttribute('src');upcomingVideo.load();}catch(_){}
    upcomingVideo=null;
  }
  function warmFollowing(){
    releaseUpcoming();
    if(!selection.open||!isLive())return;
    var next=selection.index+1;
    if(selection.instrument||next>=current().stages.length||navigator.connection?.saveData)return;
    // Range-cache just the next clip's metadata; no mass download or autoplay.
    var warm=document.createElement('video');
    warm.preload='metadata';
    warm.muted=true;
    warm.src=source(current(),next);
    try{warm.load();upcomingVideo=warm;}catch(_){}
  }

  function current(){return SERIES[selection.series];}
  function sourceScoreFrame(fraction,total){
    var count=total||FILES_I.length;
    return clamp(count-Math.round(clamp(fraction,0,1)*(count-1)),1,count);
  }
  function sourceScore2Frame(fraction){
    return clamp(1+Math.round(clamp(fraction,0,1)*(FILES_II.length-1)),1,FILES_II.length);
  }
  function mechanicalImage(frame){
    return window.matchMedia('(max-width: 700px)').matches?FILES_I_MOBILE[frame-1]:FILES_I[frame-1];
  }
  function foldMarkup(isShadow){
    return '<div class="fc-fold-stage fc-folly2-fold-stage '+(isShadow?'fc-fold-shadow-stage':'')+'">'+
      '<div class="fc-fold-core"><img src="'+FOLD_BASE+'score-center.png" alt="" draggable="false"></div>'+
      [1,2,3].map(function(i){
        return '<div class="fc-fold-axis fc-fold-axis-'+i+'" data-fc-wing="'+(i-1)+'">'+
          '<div class="fc-fold-wing" data-fc-drag-wing="'+(i-1)+'">'+
            '<div class="fc-fold-face fc-fold-face-front"><img src="'+FOLD_BASE+'score-'+i+'.png" alt="" draggable="false"></div>'+
            '<div class="fc-fold-face fc-fold-face-back"><img src="'+FOLD_BASE+'score-'+i+'.png" alt="" draggable="false"></div>'+
          '</div></div>';
      }).join('')+
      '<div class="fc-fold-finish"><img src="'+FOLD_BASE+'score-final-replacement.png" alt="" draggable="false"></div>'+
      '</div>';
  }
  /* Folly I: keep the original mechanical lever and its two-stage timing,
     but let the shared lightweight image engine own frame loading.
     Never decode/cache the fifteen 10-megapixel originals at once. */
  var MECHANICAL_CFG={
    stage1Frames:7,knobBottom:14.55,knobTop:6.80,
    ringBottom:14.35,ringTop:9.70,centerX:49.85,
    guideTop:6.45,guideHeight:9.15,engageStart:.10,engageEnd:.95
  };
  function mechanicalStageForFilm(fraction){
    var videoProgress=clamp(fraction,0,1),p=1-videoProgress;
    var frameIndex=clamp(Math.round(p*14),0,14),split=6/14;
    var stage2=p<=split?0:clamp((p-split)/(1-split),0,1);
    var engagement=clamp((stage2-MECHANICAL_CFG.engageStart)/
      (MECHANICAL_CFG.engageEnd-MECHANICAL_CFG.engageStart),0,1);
    return {progress:p,frame:frameIndex+1,stage:frameIndex<7?1:2,
      engagement:engagement,
      knobTop:MECHANICAL_CFG.knobBottom+(MECHANICAL_CFG.knobTop-MECHANICAL_CFG.knobBottom)*p,
      ringTop:MECHANICAL_CFG.ringBottom+(MECHANICAL_CFG.ringTop-MECHANICAL_CFG.ringBottom)*engagement};
  }
  function paintMechanicalCanvas(cluster,frame){
    return showScoreFrame(cluster,0,frame);
  }
  function ensureMechanicalFrames(){
    warmScoreFrames(0);
    return Promise.resolve(true);
  }

  // Safari score recovery: WebP files in this repository use VP8X with an
  // embedded ICC profile. If Safari rejects one, retry using only its original
  // VP8 image chunk (no recompression, no invented intermediate frames).
  // This is a fallback: normal browsers use the original WebP unmodified.
  var scoreTemporaryUrls=[];
  function releaseScoreTemporaryUrls(){
    scoreTemporaryUrls.forEach(function(url){try{URL.revokeObjectURL(url);}catch(_){}});
    scoreTemporaryUrls=[];
  }
  function simpleWebPFromResponse(buffer){
    var src=new Uint8Array(buffer),view=new DataView(buffer);
    function four(at){return String.fromCharCode(src[at],src[at+1],src[at+2],src[at+3]);}
    if(src.length<32||four(0)!=='RIFF'||four(8)!=='WEBP')
      throw new Error('Not a RIFF WebP');
    var found=-1,size=0;
    for(var at=12;at+8<=src.length;){
      var length=view.getUint32(at+4,true),end=at+8+length+(length%2);
      if(end>src.length)break;
      if(four(at)==='VP8 '||four(at)==='VP8L'){found=at;size=end-at;break;}
      at=end;
    }
    if(found<0)throw new Error('Unsupported WebP container');
    var output=new Uint8Array(size+12),outView=new DataView(output.buffer);
    output.set([82,73,70,70],0); // RIFF
    outView.setUint32(4,output.length-8,true);
    output.set([87,69,66,80],8); // WEBP
    output.set(src.subarray(found,found+size),12);
    var url=URL.createObjectURL(new Blob([output],{type:'image/webp'}));
    scoreTemporaryUrls.push(url);
    return url;
  }
  /* Both Folly scores use the same image-backed, two-surface frame viewer.
     GitHub Actions generates lightweight display WebPs. Unlike the old
     canvas engine this never recompresses images in the visitor's browser,
     never decodes all 22 originals at entry, and never erases a visible
     frame while its successor is still being decoded. */
  // Mobile-specific display WebPs keep the complete decoded set below the
  // memory footprint of the desktop source frames, especially on iOS Safari.
  // GitHub Actions writes both versions whenever the source artwork changes.
  var scoreCompactArtwork=scoreIOS||window.matchMedia('(max-width:700px)').matches;
  // WebKit Safari has shown broken-image placeholders on some of the updated
  // VP8X/ICC WebPs, including the very first still. The build now publishes
  // reliable, alpha-preserving PNG equivalents, so Safari should not have
  // to decode a WebP just to show the score at all.
  var scoreSafariPng=SCORE_WEBKIT_SINGLE_FRAME;
  var scoreDisplayDir=scoreCompactArtwork?'optimized/mobile/':'optimized/';
  var scoreFrameSources=[
    FILES_I.map(function(_,i){
      var name='score-1-'+(i+1);
      return scoreSafariPng
        ?LOCAL_VIDEO+'score-1/optimized/safari/'+name+'.png?v=20261115-safari-png-v1'
        :LOCAL_VIDEO+'score-1/'+scoreDisplayDir+name+'.webp?v=20261115-full-ready-v5';
    }),
    SCORE2_FRAMES.map(function(number){
      return scoreSafariPng
        ?FOLD_BASE+'optimized/safari/'+number+'.png?v=20261115-safari-png-v1'
        :FOLD_BASE+scoreDisplayDir+number+'.webp?v=20261115-full-ready-v5';
    })
  ];
  var scoreFrameCaches=[new Map(),new Map()];
  var scoreFramePending=new Map(),scoreFrameQueue=[],scoreFrameActive=0,scoreFrameGeneration=0;
  var scoreFramePlayers=new WeakMap();
  // The previous 4/7-image LRU discarded already decoded frames, forcing
  // the first full scrub to decode them all over again. Retain exactly
  // the authored 15 / 21 optimized frames while the Folly page is mounted.
  var scoreFrameLimit=[FILES_I.length,FILES_II.length];
  var scoreFrameParallel=SCORE_WEBKIT_SINGLE_FRAME?1:2;
  var scorePreparation=[0,1].map(function(){
    return {status:'idle',loaded:new Set(),failed:new Set(),promise:null,timer:0};
  });

  // Network-warm the small, optimized WebP sequence before the visitor
  // reaches each score. Fetching compressed bytes fills the HTTP cache
  // without retaining 36 high-resolution decoded bitmaps in Safari memory.
  // All foreground scrubbing still goes through the existing priority queue.
  var scoreNetworkQueue=[],scoreNetworkControllers=new Set(),scoreNetworkQueued=new Set();
  var scoreNetworkActive=0,scoreNetworkEpoch=0,scoreNetworkBusyUntil=0;
  var scoreNetworkTimer=0,scoreNetworkStarted=[false,false];
  var scoreNetworkParallel=SCORE_WEBKIT_SINGLE_FRAME?1:2;
  function stopScoreNetworkWarmup(){
    scoreNetworkEpoch++;
    if(scoreNetworkTimer){clearTimeout(scoreNetworkTimer);scoreNetworkTimer=0;}
    scoreNetworkControllers.forEach(function(controller){controller.abort();});
    scoreNetworkControllers.clear();
    scoreNetworkQueue=[];scoreNetworkQueued.clear();
    scoreNetworkActive=0;scoreNetworkBusyUntil=0;
    scoreNetworkStarted=[false,false];
  }
  function pumpScoreNetworkWarmup(){
    if(!scene||!scene.isConnected||document.hidden)return;
    if(!scoreNetworkQueue.length)return;
    var delay=scoreNetworkBusyUntil-Date.now();
    if(delay>0){
      if(!scoreNetworkTimer)scoreNetworkTimer=setTimeout(function(){
        scoreNetworkTimer=0;pumpScoreNetworkWarmup();
      },Math.max(80,delay+30));
      return;
    }
    while(scoreNetworkActive<scoreNetworkParallel&&scoreNetworkQueue.length){
      // Block-scoped references keep concurrent requests independent.
      let job=scoreNetworkQueue.shift();
      let epoch=scoreNetworkEpoch,controller=new AbortController();
      scoreNetworkControllers.add(controller);
      scoreNetworkActive++;
      // Wait for the full response body: fetch() alone resolves at headers.
      // No Image.decode(), canvas draw, or full-size archive fallback here.
      fetch(job.url,{cache:'force-cache',priority:'low',signal:controller.signal})
        .then(function(response){
          if(!response.ok)throw new Error('Score warmup HTTP '+response.status);
          return response.blob();
        })
        .catch(function(){/* Offline/slow links retain on-demand fallback. */})
        .then(function(){
          scoreNetworkControllers.delete(controller);
          if(epoch!==scoreNetworkEpoch)return;
          scoreNetworkActive=Math.max(0,scoreNetworkActive-1);
          // Yield between batches to video playback and interactive requests.
          window.setTimeout(pumpScoreNetworkWarmup,30);
        });
    }
  }
  function startScoreNetworkWarmup(si){
    if(scoreNetworkStarted[si]||navigator.connection?.saveData)return;
    scoreNetworkStarted[si]=true;
    var epoch=scoreNetworkEpoch;
    var count=scoreFrameSources[si].length;
    var begin=si===0?count:1,step=si===0?-1:1,order=[];
    function add(frame){
      if(frame>=1&&frame<=count&&order.indexOf(frame)<0)order.push(frame);
    }
    // Immediate neighbours first; also prepare midpoint/end for a quick jump.
    for(var k=0;k<5;k++)add(begin+k*step);
    add(Math.ceil(count/2));add(si===0?1:count);
    for(var n=0;n<count;n++)add(begin+n*step);
    function enqueue(){
      if(epoch!==scoreNetworkEpoch||!scene||!scene.isConnected)return;
      order.forEach(function(frame){
        var key=si+':'+frame,url=scoreSource(si,frame);
        if(scoreNetworkQueued.has(key)||scoreFrameCaches[si].has(frame))return;
        scoreNetworkQueued.add(key);
        scoreNetworkQueue.push({url:url,key:key});
      });
      pumpScoreNetworkWarmup();
    }
    // Avoid competing with the opening layout, video and photographs.
    if('requestIdleCallback' in window)
      window.requestIdleCallback(enqueue,{timeout:1700});
    else window.setTimeout(enqueue,650);
  }
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden)pumpScoreNetworkWarmup();
  });
  function releaseScoreFrameAssets(){
    stopScoreNetworkWarmup();
    scoreFrameGeneration++;
    scoreFrameQueue.forEach(function(task){task.resolve(null);});
    scoreFrameQueue=[];
    scoreFramePending.clear();
    scoreFrameActive=0;
    scoreFrameCaches.forEach(function(cache){cache.clear();});
    scorePreparation.forEach(function(prep){
      if(prep.timer)clearTimeout(prep.timer);
      prep.timer=0;prep.status='idle';prep.loaded.clear();
      prep.failed.clear();prep.promise=null;
    });
  }
  function cachedScoreFrame(si,frame){
    var cache=scoreFrameCaches[si];
    if(!cache.has(frame))return null;
    var image=cache.get(frame);
    cache.delete(frame);
    cache.set(frame,image);
    return image;
  }
  function rememberScoreFrame(si,frame,image){
    var cache=scoreFrameCaches[si];
    cache.delete(frame);
    cache.set(frame,image);
    while(cache.size>scoreFrameLimit[si])cache.delete(cache.keys().next().value);
  }
  function scoreSource(si,frame){
    return scoreFrameSources[si][frame-1];
  }
  function scoreOriginal(si,frame){
    return si===0?mechanicalImage(frame):scoreIIImage(frame);
  }
  function pumpScoreFrameQueue(){
    while(scoreFrameActive<scoreFrameParallel&&scoreFrameQueue.length){
      let task=scoreFrameQueue.shift();
      if(task.generation!==scoreFrameGeneration){task.resolve(null);continue;}
      scoreFrameActive++;
      task.started=true;
      let img=new Image(),stage=0,timeout=0,done=false;
      img.decoding='async';
      function finish(ok){
        if(done)return;
        done=true;
        if(timeout)clearTimeout(timeout);
        if(task.generation===scoreFrameGeneration){
          if(ok&&img.naturalWidth){
            rememberScoreFrame(task.si,task.frame,img);
            task.resolve(img);
          }else task.resolve(null);
          scoreFramePending.delete(task.key);
          scoreFrameActive=Math.max(0,scoreFrameActive-1);
          window.setTimeout(pumpScoreFrameQueue,0);
        }else task.resolve(null);
      }
      function retry(){
        if(stage===0){stage=1;img.src=scoreOriginal(task.si,task.frame);return;}
        if(stage===1&&SCORE_WEBKIT_SINGLE_FRAME){
          stage=2;
          fetch(scoreOriginal(task.si,task.frame),{cache:'force-cache'})
            .then(function(r){if(!r.ok)throw Error('Missing WebP');return r.arrayBuffer();})
            .then(simpleWebPFromResponse)
            .then(function(url){if(!done)img.src=url;})
            .catch(function(){finish(false);});
          return;
        }
        finish(false);
      }
      img.onload=function(){
        var decoding=img.decode?img.decode():Promise.resolve();
        Promise.resolve(decoding).catch(function(){}).then(function(){
          if(img.naturalWidth)finish(true);
          else retry();
        });
      };
      img.onerror=retry;
      timeout=window.setTimeout(function(){finish(false);},16000);
      img.src=scoreSource(task.si,task.frame);
    }
  }
  function getScoreFrame(si,frame,urgent){
    // Scrubbing takes network priority over speculative preloading.
    if(urgent)scoreNetworkBusyUntil=Date.now()+950;
    frame=clamp(frame,1,si===0?FILES_I.length:FILES_II.length);
    var image=cachedScoreFrame(si,frame);
    if(image)return Promise.resolve(image);
    var key=si+':'+frame;
    var task=scoreFramePending.get(key);
    if(task){
      if(urgent&&!task.started){
        task.urgent=true;
        scoreFrameQueue=scoreFrameQueue.filter(function(t){return t!==task;});
        scoreFrameQueue.unshift(task);
      }
      return task.promise;
    }
    var resolve;
    var promise=new Promise(function(done){resolve=done;});
    task={si:si,frame:frame,key:key,resolve:resolve,promise:promise,
      urgent:!!urgent,started:false,generation:scoreFrameGeneration};
    scoreFramePending.set(key,task);
    if(urgent)scoreFrameQueue.unshift(task);
    else scoreFrameQueue.push(task);
    // Discard stale, low-priority queued prefetches during fast scrubbing.
    while(scoreFrameQueue.length>8){
      var dropIndex=-1;
      for(var d=scoreFrameQueue.length-1;d>=0;d--){
        if(!scoreFrameQueue[d].urgent){dropIndex=d;break;}
      }
      if(dropIndex<0)dropIndex=scoreFrameQueue.length-1;
      var dropped=scoreFrameQueue.splice(dropIndex,1)[0];
      scoreFramePending.delete(dropped.key);
      dropped.resolve(null);
    }
    pumpScoreFrameQueue();
    return promise;
  }
  // Prepare both complete, optimized sequences without tying them to the
  // interactive frame queue. A stalled fallback for one source must never
  // block the other 35 frames or leave the artwork hidden indefinitely.
  function renderScorePreparation(si){
    var score=block(si)?.querySelector('[data-fc-inline-score]');
    if(!score)return;
    var prep=scorePreparation[si],total=scoreFrameSources[si].length;
    var loading=prep.status==='loading';
    score.dataset.fcScoreReady=prep.status;
    var progress=score.querySelector('[data-fc-score-load-text]');
    if(progress){
      var labels={zh:'加载中',en:'Loading',ja:'読み込み中'};
      var lang=state.lang||'zh';
      progress.textContent=(labels[lang]||labels.zh)+'… '+prep.loaded.size+' / '+total;
    }
    var device=score.querySelector('.fc-inline-score-device');
    if(device)device.setAttribute('aria-busy',loading?'true':'false');
    score.querySelectorAll('[data-fc-action="score-pointer"],[data-fc-score2-handle],.fc-mechanical-v2-knob').forEach(function(input){
      input.disabled=loading;
      input.setAttribute('aria-disabled',loading?'true':'false');
    });
  }
  function loadScoreReadyFrame(si,frame,token){
    // Fetch ONLY the lightweight optimized WebP during preparation. Full-
    // resolution originals remain a fallback for normal interactive viewing,
    // never an expensive mandatory condition for revealing the score.
    var existing=cachedScoreFrame(si,frame);
    if(existing)return Promise.resolve(existing);
    return new Promise(function(resolve){
      var source=scoreSource(si,frame),img=new Image(),done=false,deadline=0;
      img.decoding='async';
      function finish(ok){
        if(done)return;
        done=true;
        if(deadline)clearTimeout(deadline);
        img.onload=null;img.onerror=null;
        if(ok&&token===scoreFrameGeneration&&img.naturalWidth){
          rememberScoreFrame(si,frame,img);
          resolve(img);
        }else resolve(null);
      }
      img.onload=function(){
        // Safari's decode() promise can remain pending even after onload.
        // Bound the optional explicit decode so progress cannot deadlock.
        if(!img.decode){finish(true);return;}
        Promise.race([
          img.decode().catch(function(){return null;}),
          new Promise(function(done){setTimeout(done,1600);})
        ]).then(function(){finish(img.naturalWidth>0);});
      };
      img.onerror=function(){finish(false);};
      deadline=setTimeout(function(){finish(false);},9500);
      img.src=source;
      if(img.complete&&img.naturalWidth)img.onload();
    });
  }
  function warmScoreFrames(si){
    var prep=scorePreparation[si];
    if(prep.status!=='idle')return prep.promise||Promise.resolve();
    var token=scoreFrameGeneration,total=scoreFrameSources[si].length;
    var order=Array.from({length:total},function(_,i){return si===0?total-i:i+1;});
    prep.status='loading';
    renderScorePreparation(si);
    function stopWaiting(){
      if(prep.timer){clearTimeout(prep.timer);prep.timer=0;}
      if(token!==scoreFrameGeneration)return;
      prep.status=prep.loaded.size===total?'ready':'partial';
      renderScorePreparation(si);
      // Partial is a functional fallback; the user can now see the original
      // score still and scrub while any unfinished frames continue loading.
      updateInlineScore(si,inlineTime[si]);
    }
    // A genuine safety limit. Previously, required serial full-image retry
    // could keep the entire artwork invisible for minutes on Safari.
    prep.timer=setTimeout(function(){
      if(token!==scoreFrameGeneration||prep.status!=='loading')return;
      stopWaiting();
    },14500);
    async function lane(start){
      for(var i=start;i<order.length;i+=2){
        if(token!==scoreFrameGeneration||!scene||!scene.isConnected)return;
        var frame=order[i],image=await loadScoreReadyFrame(si,frame,token);
        if(token!==scoreFrameGeneration)return;
        if(image&&image.naturalWidth){
          prep.loaded.add(frame);
          prep.failed.delete(frame);
        }else prep.failed.add(frame);
        renderScorePreparation(si);
      }
    }
    prep.promise=Promise.all([lane(0),lane(1)]).then(function(){
      if(token!==scoreFrameGeneration||!scene||!scene.isConnected)return;
      stopWaiting();
    }).catch(function(){
      if(token!==scoreFrameGeneration)return;
      stopWaiting();
    });
    return prep.promise;
  }
  // Preserve the authored still as a permanent fallback. Two independent
  // overlay images alternate only after the incoming frame is fully loaded.
  // Earlier code alternated the fallback <img> itself and kept "wanted"
  // locked even after a dropped request, causing the score to freeze.
  function scoreFramePlayer(holder,si,inspect){
    var viewer=scoreFramePlayers.get(holder);
    if(viewer)return viewer;
    var sheet=inspect?holder:(si===0
      ?holder.querySelector('[data-fc-mechanical-sheet]')
      :holder.querySelector('[data-fc-score2-sheet]'));
    var base=inspect
      ?holder.querySelector(si===0?'[data-fc-inspect-img]':'[data-fc-inspect-score2-img]')
      :holder.querySelector(si===0?'[data-fc-score-shadow-img]':'[data-fc-score2-img]');
    if(!sheet||!base)return null;
    var layers=[0,1].map(function(){
      var img=document.createElement('img');
      img.className='fc-score-frame-playback';
      img.alt='';img.decoding='async';img.draggable=false;
      img.setAttribute('aria-hidden','true');
      img.style.opacity='0';
      sheet.appendChild(img);
      return img;
    });
    viewer={holder:holder,base:base,layers:layers,active:-1,
      wanted:null,shown:null,request:0,loading:false,prefetchTimers:[]};
    scoreFramePlayers.set(holder,viewer);
    return viewer;
  }
  function showPredecodedScoreFrame(viewer,si,frame,inspect){
    // The inline score is the primary interaction. Display already decoded
    // Image objects themselves, instead of assigning their URLs into a new
    // image buffer (which triggers another Safari image decode).
    if(inspect||scorePreparation[si].status!=='ready'||
       !viewer.holder.closest('[data-fc-inline-score]'))return false;
    if(!viewer.readyLayers){
      var count=scoreFrameSources[si].length,frames=[];
      for(var i=1;i<=count;i++){
        var img=scoreFrameCaches[si].get(i);
        if(!img||!img.naturalWidth)return false;
        frames[i]=img;
      }
      var sheet=viewer.holder.querySelector(
        si===0?'[data-fc-mechanical-sheet]':'[data-fc-score2-sheet]');
      if(!sheet)return false;
      viewer.request++;
      viewer.loading=false;
      viewer.layers.forEach(function(layer){
        layer.style.opacity='0';
        layer.style.display='none';
      });
      frames.slice(1).forEach(function(img,i){
        img.className='fc-score-frame-playback fc-score-predecoded-frame';
        img.alt='';img.draggable=false;
        img.decoding='sync';img.loading='eager';
        img.setAttribute('aria-hidden','true');
        img.dataset.frame=String(i+1);
        img.style.opacity='0';
        sheet.appendChild(img);
      });
      viewer.readyLayers=frames;
      viewer.shown=null;
      sheet.classList.add('fc-score-playback-active');
    }
    if(viewer.shown!==frame){
      if(viewer.shown&&viewer.readyLayers[viewer.shown])
        viewer.readyLayers[viewer.shown].style.opacity='0';
      viewer.readyLayers[frame].style.opacity='1';
      viewer.shown=frame;
    }
    viewer.wanted=frame;
    return true;
  }
  function presentScoreFrame(holder,si,frame,inspect){
    var viewer=scoreFramePlayer(holder,si,inspect);
    if(!viewer)return false;
    var count=si===0?FILES_I.length:FILES_II.length;
    frame=clamp(frame,1,count);
    if(showPredecodedScoreFrame(viewer,si,frame,inspect))return true;
    if(viewer.shown===frame){
      // A rapid gesture may return to the current image while another frame
      // is decoding. Cancel that stale request instead of showing it later.
      if(viewer.wanted!==frame){
        viewer.request++;
        viewer.wanted=frame;
        viewer.loading=false;
      }
      return true;
    }
    if(viewer.wanted===frame&&viewer.loading)return true;
    var request=++viewer.request;
    viewer.wanted=frame;
    viewer.loading=true;
    getScoreFrame(si,frame,true).then(function(image){
      if(request!==viewer.request||!viewer.holder.isConnected)return;
      if(!image||!image.naturalWidth){
        // A rejected prefetch must not permanently pin the displayed frame.
        viewer.loading=false;
        viewer.wanted=null;
        return;
      }
      var index=viewer.active===0?1:0;
      var incoming=viewer.layers[index];
      var settled=false;
      function commit(){
        if(settled||request!==viewer.request||!incoming.naturalWidth)return;
        settled=true;
        incoming.style.opacity='1';
        viewer.layers[1-index].style.opacity='0';
        // Both scores use transparent WebPs over an initial still.
        // As soon as a buffered frame has decoded, hide that still so it
        // cannot ghost through transparency on any later frame.
        var surface=inspect?holder:holder.querySelector(
          si===0?'[data-fc-mechanical-sheet]':'[data-fc-score2-sheet]');
        if(surface)surface.classList.add('fc-score-playback-active');
        viewer.active=index;
        viewer.shown=frame;
        viewer.loading=false;
      }
      function failed(){
        if(request===viewer.request){viewer.loading=false;viewer.wanted=null;}
      }
      incoming.onload=commit;
      incoming.onerror=failed;
      incoming.dataset.frame=String(frame);
      // The source has already been decoded once by the small shared cache.
      // Loading it into the inactive layer does not clear the current image.
      if(incoming.getAttribute('src')!==image.src)incoming.src=image.src;
      if(incoming.complete&&incoming.naturalWidth)commit();
      else if(incoming.decode)incoming.decode().then(commit).catch(function(){
        if(incoming.complete&&incoming.naturalWidth)commit();
        else failed();
      });
    }).catch(function(){
      if(request===viewer.request){viewer.loading=false;viewer.wanted=null;}
    });
    viewer.prefetchTimers.forEach(clearTimeout);
    viewer.prefetchTimers=[];
    var near=[frame+1,frame-1];
    near.forEach(function(neighbor){
      if(neighbor<1||neighbor>count)return;
      viewer.prefetchTimers.push(window.setTimeout(function(){
        if(viewer.wanted===frame&&viewer.holder.isConnected)
          getScoreFrame(si,neighbor,false);
      },220));
    });
    return true;
  }
  function showScoreFrame(cluster,si,frame){
    return cluster?presentScoreFrame(cluster,si,frame,false):false;
  }
  function showScoreInspectFrame(overlay,si,frame){
    var target=si===0
      ?overlay?.querySelector('.fc-inspection .fc-inspect-mechanical')
      :overlay?.querySelector('.fc-inspection .fc-inspect-score2');
    if(target)return presentScoreFrame(target,si,frame,true);
    return false;
  }
  function watchSafariScoreImageErrors(){
    if(!SCORE_WEBKIT_SINGLE_FRAME||!scene)return;
    scene.querySelectorAll('[data-fc-score-shadow-img], [data-fc-inspect-img], [data-fc-score2-img], [data-fc-inspect-score2-img]').forEach(function(img){
      function failed(){
        if(!img.isConnected)return;
        var isSecond=img.hasAttribute('data-fc-score2-img')||img.hasAttribute('data-fc-inspect-score2-img');
        var count=isSecond?FILES_II.length:FILES_I.length;
        var frame=clamp(Number(img.dataset.frame)||count,1,count);
        var original=isSecond?scoreIIImage(frame):mechanicalImage(frame);
        var png=scoreSource(isSecond?1:0,frame);
        // Recover any old WebP still/inspection layer to the generated PNG.
        // Never let an inaccessible GitHub raw-domain URL become the first
        // Safari fallback when our own domain already hosts the PNG.
        var current=img.getAttribute('src')||'';
        if(scoreSafariPng&&current!==png&&
           img.dataset.fcScoreRetryStage!=='png'){
          img.dataset.fcScoreRetryStage='png';
          img.src=png;
          return;
        }
        var raw='https://raw.githubusercontent.com/ll-llllll-ll-lllllll-ll/sky-lake-sea-cloud/main/works/ruin-garden/'+
          (isSecond?'score-2/'+SCORE2_FRAMES[frame-1]+'.webp':'score-1/score-1-'+frame+'.webp');
        var key=String(frame);
        if(img.dataset.fcScoreRetryFrame!==key){
          img.dataset.fcScoreRetryFrame=key;
          img.dataset.fcScoreRetryStage='';
        }
        if(!img.dataset.fcScoreRetryStage){
          img.dataset.fcScoreRetryStage='simplify';
          fetch(original,{cache:'force-cache'})
            .then(function(response){
              if(!response.ok)throw new Error('Missing score image');
              return response.arrayBuffer();
            })
            .then(simpleWebPFromResponse)
            .then(function(url){
              if(img.isConnected&&(img.dataset.frame||'15')===key)img.src=url;
              else URL.revokeObjectURL(url);
            })
            .catch(function(){
              // A user may have moved to a different frame while fetch/decode
              // was pending. Never let an obsolete request override that frame.
              if(img.isConnected&&(img.dataset.frame||'15')===key){
                img.dataset.fcScoreRetryStage='raw';
                img.src=raw;
              }
            });
          return;
        }
        if(img.dataset.fcScoreRetryStage==='simplify'){
          img.dataset.fcScoreRetryStage='raw';
          img.src=raw;
        }
      }
      img.addEventListener('error',failed);
      // Safari can settle an eager image error before a deferred section wires.
      if(img.complete&&!img.naturalWidth)failed();
    });
  }
  // Keep the updated source PNG as a fallback if an older Safari or a
  // transient network failure prevents the lightweight compiled WebP loading.
  // This attachment is separate from the 21 animated Score II frames.
  function wireCompiledScoreFallback(){
    if(!scene)return;
    scene.querySelectorAll('[data-fc-score2-compiled]').forEach(function(img){
      img.addEventListener('error',function(){
        if(img.dataset.fcCompiledFallback==='original')return;
        img.dataset.fcCompiledFallback='original';
        img.src=FOLD_BASE+'compiled.png?v=20261107-new-original';
      });
    });
  }
  function watchMechanicalScoreSizes(){
    // Frame artwork now scales with CSS; no canvas resize/repaint observer.
  }
  function releaseMechanicalScoreAssets(){
    cancelScore1PointerRewind();
    cancelScore2PointerRewind();
    releaseScoreTemporaryUrls();
    releaseScoreFrameAssets();
  }
  function mechanicalLeverMarkup(interactive){
    return '<div class="fc-mechanical-v2-lever" data-fc-stage="1" '+
      'style="--fc-m2-knob:6.8%;--fc-m2-ring:9.7%;--fc-m2-engage:1">'+
      '<i class="fc-mechanical-v2-guide" aria-hidden="true"></i>'+
      '<i class="fc-mechanical-v2-ring" aria-hidden="true"></i>'+
      (interactive?
        '<button type="button" class="fc-mechanical-v2-knob" role="slider" '+
          'aria-label="Ruin Score · mechanical lever" aria-valuemin="1" aria-valuemax="15" aria-valuenow="15" '+
          'aria-orientation="vertical" title="拖动中央圆环 · 15 / 01"></button>':
        '<i class="fc-mechanical-v2-knob" aria-hidden="true"></i>')+
      '</div>';
  }
  function scoreMarkup(s){
    var mechanical=s.kind==='linear';
    if(mechanical){
      var sheet='<div class="fc-shadow-scan fc-mechanical-v2-sheet" data-fc-mechanical-sheet>'+
        '<img data-fc-score-shadow-img src="'+scoreSource(0,15)+'" loading="'+
           (SCORE_WEBKIT_SINGLE_FRAME?'eager':'lazy')+'" decoding="async" alt="">'+
        '<canvas data-fc-mechanical-canvas class="fc-mechanical-v2-canvas" aria-hidden="true"></canvas>'+
        mechanicalLeverMarkup(true)+'</div>';
      var arcs='<svg class="fc-mechanical-v2-arcs" viewBox="-100 -100 200 200" aria-hidden="true" '+
        'xmlns="http://www.w3.org/2000/svg"><g data-fc-arcs style="transform-origin:-17px -52.5px">'+
        '<path transform="translate(-10,-50) rotate(160)" d="M -7.07,-7.07 A 10,10 0 0,1 7.07,-7.07"/>'+
        '<path transform="translate(-15,-55) rotate(-150)" d="M -14.14,-14.14 A 20,20 0 0,1 14.14,-14.14"/>'+
        '<path transform="translate(-10,-55) rotate(160)" d="M -21.21,-21.21 A 30,30 0 0,1 21.21,-21.21"/>'+
        '</g></svg>';
      return '<div class="fc-score-cluster fc-score-linear fc-mechanical-v2" data-fc-frame="15">'+
        '<div class="fc-score-shadow" data-fc-score-shadow>'+sheet+'</div>'+
        '<div class="fc-score-hud" data-fc-score-hud>'+
          '<div class="fc-score-notation fc-mechanical-notation">'+
            '<div class="fc-mechanical-v2-graphics">'+arcs+
              '<i class="fc-scan-line" data-fc-line></i>'+
              '<i class="fc-scan-pulse" data-fc-pulse></i>'+
            '</div>'+
          '</div>'+
        '</div>'+
        '<p class="fc-score-manual">'+esc(i18n('hintI'))+'</p>'+
        '<button class="fc-score-expand" type="button" data-fc-action="inspect">'+esc(i18n('score'))+' <span class="site-link-arrow" aria-hidden="true"></span></button>'+
      '</div>';
    }
    // The actual twenty-two-frame print shares the film timeline with Folly I.
    return '<div class="fc-score-cluster fc-score-linear fc-score2-sequence" data-fc-frame="1">'+
      '<div class="fc-score-shadow" data-fc-score-shadow>'+
        '<div class="fc-score2-sheet" data-fc-score2-sheet role="img" aria-label="Folly II · 21 score frames">'+
          '<img data-fc-score2-img data-frame="1" src="'+scoreSource(1,1)+'" alt="" draggable="false" loading="lazy" decoding="async">'+
          '<canvas data-fc-score2-canvas aria-hidden="true"></canvas></div>'+
        // The assembled notation is revealed only after pointer-on has
        // returned the live frame sequence to its opening exposure.
        '<img class="fc-score2-compiled" data-fc-score2-compiled '+
          'src="'+FOLD_BASE+'optimized/compiled.webp?v=20261107-rebuilt-v1" alt="" loading="lazy" decoding="async" draggable="false">'+
      '</div>'+
      // Ported directly from Ruin Atlas / attachment viewer:
      // the paired radial Folly II needles, not a free-floating circle.
      '<div class="fc-score-hud" data-fc-score-hud aria-hidden="true">'+
        '<div class="fc-score2-native-center">'+
          '<div class="folly2-score-pointer-layer fc-score2-native-pointer-layer">'+
            '<i class="folly2-score-playhead" data-fc-folly2-playhead></i>'+
            '<i class="folly2-score-playhead folly2-score-playhead-2" data-fc-folly2-playhead-2></i>'+
          '</div>'+
        '</div>'+
      '</div>'+
      '<p class="fc-score-manual">'+esc(i18n('hintII'))+'</p>'+
      '<button class="fc-score-expand" type="button" data-fc-action="inspect">'+esc(i18n('score'))+' <span class="site-link-arrow" aria-hidden="true"></span></button>'+
    '</div>';
  }
  function posterFor(si,index,kind){
    var suffix=kind==='instrument'?'instrument':String(index+1);
    return LOCAL_VIDEO+'thumbnails/folly-'+(si+1)+'-'+suffix+'.jpg?v=20261109-poster-3s';
  }
  // Static JPEGs are generated from the actual clips in the GitHub build.
  // Only a failed JPEG uses the legacy MP4 frame extraction; on mobile with
  // a valid poster, not even one MP4 request is needed to display the rail.
  function wirePosters(){
    if(!isLive())return;
    scene.querySelectorAll('.fc-thumbnail[data-fc-poster-si]').forEach(function(img){
      var card=img.closest('.fc-card');
      if(!card)return;
      var si=Number(img.dataset.fcPosterSi);
      var instrument=img.dataset.fcPosterKind==='instrument';
      var index=instrument?0:Number(img.dataset.fcPosterIndex);
      function loaded(){
        if(!card.isConnected)return;
        img.dataset.posterStatus='loaded';
        card.classList.add('has-thumbnail');
        if(img.naturalWidth&&img.naturalHeight){
          var ratio=img.naturalWidth+' / '+img.naturalHeight;
          if(instrument)card.style.setProperty('--fc-instrument-aspect',ratio);
          else block(si)?.style.setProperty('--fc-video-aspect',ratio);
        }
      }
      function failed(){
        if(!card.isConnected)return;
        img.dataset.posterStatus='error';
        img.hidden=true;
        // Fallback for an image that has not yet been generated, or for
        // an older cached deployment. Decoding is now one card at a time.
        var key=si+':'+(instrument?'instrument':index);
        if(previewComplete.has(key))return;
        queue.unshift({si:si,index:index,kind:instrument?'instrument':'film',key:key});
        processPreviews();
      }
      img.dataset.posterStatus='pending';
      img.addEventListener('load',loaded,{once:true});
      img.addEventListener('error',failed,{once:true});
      if(img.complete){
        if(img.naturalWidth>0)loaded();
        else failed();
      }
    });
  }
  function cardMarkup(stage,index,s){
    return '<li class="fc-card" data-fc-card="'+index+'" data-fc-series="'+SERIES.indexOf(s)+'">'+
      '<button class="fc-card-button" type="button" data-fc-action="select" data-fc-index="'+index+'" data-fc-series="'+SERIES.indexOf(s)+'" aria-label="'+esc(i18n('open')+': '+label(stage))+'">'+
        '<span class="fc-frame">'+
          '<img class="fc-thumbnail" data-fc-poster-si="'+SERIES.indexOf(s)+'" data-fc-poster-index="'+index+'" '+
            'alt="" loading="'+(index<2?'eager':'lazy')+'" decoding="async" src="'+esc(posterFor(SERIES.indexOf(s),index,'film'))+'">'+
          '<canvas class="fc-preview-frame" aria-hidden="true"></canvas>'+
          '<video class="fc-preview" playsinline webkit-playsinline preload="none" muted aria-hidden="true"></video>'+
          '<video class="fc-hover-video" playsinline webkit-playsinline preload="none" muted loop aria-hidden="true"></video>'+
          '<span class="fc-card-filmwash" aria-hidden="true"></span><span class="fc-card-open-sign" aria-hidden="true"></span></span>'+
        '<span class="fc-card-copy"><span class="fc-card-count">'+pad(index+1)+' <small>/ '+pad(s.stages.length)+'</small></span>'+
        '<span class="fc-card-name">'+esc(label(stage))+'</span></span>'+
      '</button></li>';
  }


  function assetPairMarkup(s,si,kind){
    // Every phase has a dedicated, artist-supplied photograph; the number
    // of structure phases may differ from one Folly to another.
    var items=s.assets[kind];
    var names=items.map(function(_,i){return phaseName(si,kind,i);});
    var notes=reading(si).phases[kind];
    var faces=items.map(function(image,index){
      return '<figure class="fc-artifact fc-swap-face'+(index===0?' is-current':'')+
        '" data-fc-swap-face="'+index+'" aria-hidden="'+(index===0?'false':'true')+'">'+
        '<div class="fc-artifact-image"><img src="'+esc(image)+'" loading="lazy" decoding="async" alt="'+esc(label(s.title)+' — '+names[index])+'"></div>'+
      '</figure>';
    }).join('');
    var options=items.map(function(k,index){
      return '<button type="button" class="fc-swap-option'+(index===0?' is-active':'')+
        '" data-fc-action="swap-option" data-fc-index="'+index+
        '" aria-pressed="'+(index===0?'true':'false')+'">'+esc(names[index])+'</button>';
    }).join('<span class="fc-swap-separator" aria-hidden="true">/</span>');
    var metadata=items.map(function(k,index){
      return '<div class="fc-photo-meta-panel" data-fc-meta-face="'+index+'" '+(index?'hidden':'')+'>'+

        '<p class="fc-photo-meta-note">'+esc(notes[index][0])+'</p>'+
      '</div>';
    }).join('');
    return '<div class="fc-asset-pair fc-asset-pair-'+kind+'" data-fc-swap data-fc-series="'+si+
      '" data-fc-active="0" aria-label="'+esc(names.join(' / '))+'">'+
      '<div class="fc-photo-column">'+
        '<div class="fc-swap-stage">'+faces+'</div>'+
        '<div class="fc-swap-controls" role="group" aria-label="'+esc(names.join(' / '))+'">'+
          '<div class="fc-swap-options">'+options+'</div>'+
        '</div>'+
        '<div class="fc-photo-meta">'+metadata+'</div>'+
      '</div>'+

    '</div>';
  }
  function instrumentMarkup(s,si){
    return '<section class="fc-instrument-wrap">'+
      '<div class="fc-instrument-layout">'+
        '<div class="fc-instrument-card fc-card" data-fc-instrument-card data-fc-series="'+si+'">'+
          '<button class="fc-card-button" type="button" data-fc-action="instrument" data-fc-series="'+si+'" aria-label="'+esc(term('moving'))+'">'+
            '<span class="fc-frame"><img class="fc-thumbnail" data-fc-poster-si="'+si+'" data-fc-poster-kind="instrument" '+
              'alt="" loading="lazy" decoding="async" src="'+esc(posterFor(si,0,'instrument'))+'">'+
              '<canvas class="fc-preview-frame" aria-hidden="true"></canvas>'+
            '<video class="fc-preview" playsinline webkit-playsinline preload="none" muted aria-hidden="true"></video>'+
            '<video class="fc-hover-video" playsinline webkit-playsinline preload="none" muted loop aria-hidden="true"></video>'+
            '<span class="fc-card-open-sign" aria-hidden="true"></span></span>'+
            '<span class="fc-card-copy"><span class="fc-card-count">01 <small>/ 01</small></span>'+
            '<span class="fc-card-name">'+esc(term('moving'))+'</span></span>'+
          '</button></div>'+
      '</div>'+
      '<p class="fc-instrument-lead">'+esc(instrumentLead(si))+'</p>'+
    '</section>';
  }
  // Each Folly has its own authored score title, distinct from the
  // common category label used by the score controls and page navigation.
  var FOLLY_SCORE_TITLES={
    zh:['《心室残响变奏曲》','《朽塔以太谐虐曲》'],
    en:['Variations on the Chamber’s Afterecho','Tower Aether: A Cruel Scherzo'],
    ja:['《心室残響変奏曲》','《朽塔エーテル諧虐曲》']
  };
  function scoreWorkTitle(si){
    return (FOLLY_SCORE_TITLES[state.lang]||FOLLY_SCORE_TITLES.zh)[si];
  }
  function scoreHeadingTitle(si){
    // Keep each work's established title unchanged; prepend its category.
    // The existing Chinese/Japanese titles already include book-title marks.
    var prefix={zh:'废墟乐谱：',en:'Ruin Score: ',ja:'廃墟楽譜：'}[state.lang]||'废墟乐谱：';
    return prefix+scoreWorkTitle(si);
  }
  // Physical dimensions of Folly I's paper score. Thickness changes
  // alongside the paper collapse; it is not the lever travel distance.
  var FOLLY_I_SCORE_FACTS={
    zh:{frames:'帧数',frameUnit:'帧',dimensions:'尺寸',
      brief:'30 × 20 cm；厚 24–3 mm',
      value:'高 30 cm × 宽 20 cm；厚度 24 → 3 mm（随纸面坍塌同步变化）'},
    en:{frames:'Frames',frameUnit:'frames',dimensions:'Dimensions',
      brief:'30 × 20 cm; thickness 24–3 mm',
      value:'H 30 × W 20 cm; thickness 24 → 3 mm (in sync with the paper’s collapse)'},
    ja:{frames:'コマ数',frameUnit:'コマ',dimensions:'寸法',
      brief:'30 × 20 cm；厚さ 24–3 mm',
      value:'高さ 30 cm × 幅 20 cm；厚さ 24 → 3 mm（紙面の崩壊に連動）'}
  };
  // Folly II is a 23 cm equilateral triangular body with three movable
  // pages. The 36 / 43 cm dimensions describe two successive unfolded
  // inverted-triangle configurations (NOT thickness or fixed body size).
  var FOLLY_II_SCORE_FACTS={
    zh:{
      brief:'边长 23 cm；展开 36 / 43 cm',
      value:'主体为边长 23 cm 的等边三角形，另有三片可摆动的页面。三片页面平摊后，在主体上方倒置呈现边长 36 cm 的等边三角形（图1）；页面翻转后，倒置三角形的边长变为 43 cm（图2）。'
    },
    en:{
      brief:'Side 23 cm; unfolded 36 / 43 cm',
      value:'An equilateral triangular body measuring 23 cm per side, with three movable leaves. When the three leaves lie flat, an inverted equilateral triangle measuring 36 cm per side appears above the body (image 1). After the leaves are turned over, the inverted triangle measures 43 cm per side (image 2).'
    },
    ja:{
      brief:'一辺 23 cm；展開 36 / 43 cm',
      value:'一辺 23 cm の正三角形を本体とし、可動する3枚のページを備える。3枚を平らに広げると、本体の上に一辺 36 cm の倒立した正三角形が現れる（図1）。ページを裏返すと、倒立した正三角形の一辺は 43 cm になる（図2）。'
    }
  };
  function scoreFactsMarkup(si){
    var copy=FOLLY_I_SCORE_FACTS[state.lang]||FOLLY_I_SCORE_FACTS.zh;
    if(si===1){
      var score2=FOLLY_II_SCORE_FACTS[state.lang]||FOLLY_II_SCORE_FACTS.zh;
      return '<dl class="fc-score-object-facts" aria-label="'+esc(copy.frames+' / '+copy.dimensions)+'">'+
        '<div class="fc-score-object-fact"><dt>'+esc(copy.frames)+'</dt>'+
          '<dd>'+FILES_II.length+' '+esc(copy.frameUnit)+'</dd></div>'+
        '<div class="fc-score-object-fact"><dt>'+esc(copy.dimensions)+'</dt>'+
          '<dd>'+factDisclosure(score2.brief,score2.value)+'</dd></div>'+
      '</dl>';
    }
    if(si!==0)return '';
    var frames=FILES_I.length;
    return '<dl class="fc-score-object-facts" aria-label="'+esc(copy.frames+' / '+copy.dimensions)+'">'+
      '<div class="fc-score-object-fact"><dt>'+esc(copy.frames)+'</dt><dd>'+
        frames+' '+esc(copy.frameUnit)+'</dd></div>'+
      '<div class="fc-score-object-fact"><dt>'+esc(copy.dimensions)+'</dt>'+
      '<dd>'+factDisclosure(copy.brief,copy.value)+'</dd></div>'+
    '</dl>';
  }
  // Reference-figure lever: the large white ring moves along the diagonal.
  // The small ring travels against it; both track the same film-strip time.
  function score2LeverMarkup(){
    var name={zh:'推拉乐谱进度',en:'Drag score progress',ja:'譜面の進行を動かす'}[state.lang]||'推拉乐谱进度';
    return '<div class="fc-score2-diagonal" data-fc-score2-diagonal>'+
      '<svg viewBox="0 0 260 160" preserveAspectRatio="none" aria-hidden="true">'+
        '<path d="M 22 22 L 238 138"></path></svg>'+
      '<span class="fc-score2-trailer" data-fc-score2-trailer aria-hidden="true"></span>'+
      '<button class="fc-score2-handle" type="button" data-fc-score2-handle role="slider" '+
        'aria-label="'+esc(name)+'" aria-valuemin="1" aria-valuemax="'+FILES_II.length+'" '+
        'aria-valuenow="1" aria-orientation="horizontal" '+
        'title="'+esc(name)+'"></button>'+
    '</div>';
  }
  function updateScore2Lever(score,ratio){
    var rail=score.querySelector('[data-fc-score2-diagonal]');
    if(!rail)return;
    var t=clamp(ratio,0,1);
    var x=(22+216*t)/260*100,y=(22+116*t)/160*100;
    var handle=rail.querySelector('[data-fc-score2-handle]');
    var trailer=rail.querySelector('[data-fc-score2-trailer]');
    if(handle){
      handle.style.left=x.toFixed(3)+'%';
      handle.style.top=y.toFixed(3)+'%';
      handle.setAttribute('aria-valuenow',String(sourceScore2Frame(t)));
      handle.setAttribute('aria-valuetext',SCORE2_FRAMES[sourceScore2Frame(t)-1]+' / 22');
    }
    if(trailer){
      trailer.style.left=((238-216*t)/260*100).toFixed(3)+'%';
      trailer.style.top=((138-116*t)/160*100).toFixed(3)+'%';
    }
  }
  function inlineScoreMarkup(s,si){
    var pointerLabel={
      zh:['显示指针','隐藏指针'],en:['Show pointers','Hide pointers'],
      ja:['指針を表示','指針を非表示']
    }[state.lang]||['显示指针','隐藏指针'];
    return '<section class="fc-inline-score" data-fc-inline-score="'+si+'" data-fc-pointers="off" data-fc-score-ready="idle">'+
      '<div class="fc-inline-score-main">'+
        '<div class="fc-inline-score-device">'+scoreMarkup(s)+(si===1?score2LeverMarkup():'')+
          '<div class="fc-score-preparing" role="status" aria-live="polite">'+
            '<span data-fc-score-load-text></span></div></div>'+
        '<h3 class="fc-score-caption">'+esc(scoreHeadingTitle(si))+'</h3>'+
        scoreFactsMarkup(si)+
        '<div class="fc-score-controls-bottom">'+
          ''+
          '<button type="button" class="fc-pointer-switch" data-fc-action="score-pointer" data-fc-series="'+si+'" role="switch" aria-checked="false" data-fc-label-off="'+esc(pointerLabel[0])+'" data-fc-label-on="'+esc(pointerLabel[1])+'">'+
            '<span class="fc-pointer-switch-track" aria-hidden="true"><i></i></span>'+
            '<span class="fc-pointer-switch-text">'+esc(pointerLabel[0])+'</span>'+
          '</button>'+
        '</div>'+
      '</div>'+
    '</section>';
  }
  // Each film is laid out independently; neither is hidden by a series tab.
  function projectionMarkup(s, si) {
    return '<div class="fc-projection" data-fc-projection="'+si+'" hidden role="dialog" aria-modal="true" aria-label="'+esc(i18n('open'))+'">'+
      '<div class="fc-projection-scrim" data-fc-action="close"></div>'+
      '<div class="fc-projection-shell">'+
        '<div class="fc-projection-top"><span>FOLLY '+s.roman+' <b data-fc-projection-count>01 / '+pad(s.stages.length)+'</b></span>'+
          '<button type="button" data-fc-action="close" aria-label="'+esc(i18n('close'))+'">×</button></div>'+
        '<div class="fc-projection-center">'+
          '<button type="button" class="fc-projection-arrow fc-arrow-prev" data-fc-action="previous" aria-label="'+esc(i18n('prev'))+'">←︎</button>'+
          '<div class="fc-film-wrap"><video class="fc-film" data-fc-film playsinline webkit-playsinline preload="metadata" tabindex="0" aria-label="'+esc(i18n('open')+' / '+label(s.title))+'"></video>'+
            '<div class="fc-film-vignette"></div><span class="fc-film-status" data-fc-film-status aria-live="polite"></span>'+
            '<button class="fc-film-pause-sign" type="button" data-fc-action="play" aria-label="'+esc(i18n('pause'))+'">Ⅱ</button></div>'+
          '<button type="button" class="fc-projection-arrow fc-arrow-next" data-fc-action="next" aria-label="'+esc(i18n('next'))+'">→︎</button>'+
        '</div>'+
        (s.kind==='radial'?'':scoreMarkup(s))+
        '<div class="fc-projection-bottom"><span class="fc-time-index"><strong data-fc-time-index>01</strong><small data-fc-total> / '+pad(s.stages.length)+'</small></span>'+
          '<span class="fc-now-title" data-fc-now-title>'+esc(label(s.stages[0]))+'</span>'+
          '<div class="fc-play-actions"><button type="button" data-fc-action="play" aria-label="'+esc(i18n('pause'))+'">Ⅱ</button>'+
            '<button type="button" data-fc-action="sound" aria-label="'+esc(i18n('mute'))+'">♫</button></div></div>'+
        '<div class="fc-inspection" data-fc-inspection hidden>'+
          '<div class="fc-inspection-head"><span>FOLLY '+s.roman+' / SCORE</span>'+
            '<button type="button" data-fc-action="stop-inspect" aria-label="'+esc(i18n('close'))+'">×</button></div>'+
          '<div class="fc-inspection-body">'+(s.kind==='linear'?
              '<div class="fc-inspect-mechanical"><img data-fc-inspect-img src="'+scoreSource(0,15)+'" alt="">'+
                '<input class="fc-inspect-lever" data-fc-inspect-lever type="range" min="1" max="15" step="1" value="15" orient="vertical" aria-label="15 score frames"></div>':
              '<div class="fc-inspect-mechanical fc-inspect-score2"><img data-fc-inspect-score2-img data-frame="1" src="'+scoreSource(1,1)+'" loading="lazy" decoding="async" alt="">'+
                '<canvas data-fc-score2-canvas aria-hidden="true"></canvas>'+
                '<input class="fc-inspect-lever" data-fc-inspect-lever type="range" min="1" max="'+FILES_II.length+'" step="1" value="1" orient="vertical" aria-label="21 score frames"></div>')+
          '</div><div class="fc-inspection-foot">'+
            '<button type="button" data-fc-action="zoom-out" aria-label="Zoom out">−</button>'+
            '<button type="button" data-fc-action="zoom-in" aria-label="Zoom in">+</button>'+
            '<button type="button" data-fc-action="reset-score">'+esc(i18n('reset'))+' ↺</button></div>'+
        '</div>'+
      '</div></div>';
  }
  function chapterPart(si){
    return ({
      zh:['其一','其二'],en:['Part One','Part Two'],ja:['其の一','其の二']
    }[state.lang]||['其一','其二'])[si];
  }
  // Chapter II is deliberately not constructed until the reader crosses
  // this boundary. No photograph, mask or teaser asset belongs here.
  var activeChapter=0,chapterChanging=false;
  // Each Folly is a self-contained page surface. The reader can scroll
  // through either entire page and pass between them without wheel locks,
  // synthetic momentum, or DOM replacement.
  // Folly's closing is a quiet path to two existing portfolio rooms.
  // These are internal hash routes, never links to the separate archive site.
  var FOLLY_RELATED={
    zh:{heading:'延伸阅读',entries:[
      {name:'《墟域图·遗构馆》',description:'地图上的都市如墨迹散落，遗构录中的废墟则渐渐进入它们的缝隙。漫游与记录仍在继续，使这张文明地表不断生长。',link:'进入遗构馆',slug:'ruin-atlas'},
      {name:'《墟构师宣言》',description:'从对废墟的观察出发，沿着建造、材料与声音展开的十则及后续文字，记录“墟构师”如何将这些认识带入《废墟园林》的实践。',link:'阅读宣言',slug:'ruinwright-manifesto'}
    ]},
    en:{heading:'Further reading',entries:[
      {name:'Ruin Atlas · Relic Archive',description:'Cities stain the map like ink. The recorded ruins settle into their margins and gaps as the atlas grows through continued wandering and observation.',link:'Enter the archive',slug:'ruin-atlas'},
      {name:'Manifesto of the Ruinwright',description:'Ten tenets and the writing that follows trace a way of working with ruins, material, construction, and sound, extending into the practice of the Folly series.',link:'Read the manifesto',slug:'ruinwright-manifesto'}
    ]},
    ja:{heading:'関連する記録',entries:[
      {name:'『墟域図・遺構館』',description:'都市が墨跡のように地図上へ散り、記録された廃墟はその縁や隙間に重なる。歩き、記録し続けることで、この地表は少しずつ広がっていく。',link:'遺構館へ',slug:'ruin-atlas'},
      {name:'『墟構師宣言』',description:'廃墟の観察から建造、素材、音へと向かう十則とその後の文章。そこで育った考えが『フォリー』の制作へ入っていく過程を記す。',link:'宣言を読む',slug:'ruinwright-manifesto'}
    ]}
  };
  function follyRelatedMarkup(){
    var copy=FOLLY_RELATED[state.lang]||FOLLY_RELATED.zh;
    return '<section class="fc-related-reading" aria-label="'+esc(copy.heading)+'">'+
      '<p class="fc-related-heading">'+esc(copy.heading)+'</p>'+
      '<div class="fc-related-grid">'+copy.entries.map(function(entry){
        return '<article class="fc-related-entry">'+
          '<h3>'+esc(entry.name)+'</h3>'+
          '<p>'+esc(entry.description)+'</p>'+
          '<a href="#'+entry.slug+'">'+esc(entry.link)+' <span class="site-link-arrow" aria-hidden="true"></span></a>'+
        '</article>';
      }).join('')+'</div>'+
    '</section>';
  }
  function chapterBodyMarkup(){
    return '<section class="fc-chapter-page fc-chapter-page-one" data-fc-chapter-page="0" '+
        'aria-label="'+esc(chapterPart(0)+' · '+label(SERIES[0].title))+'">'+
        '<div class="fc-page-shadow" data-fc-page-shadow="0" aria-hidden="true"></div>'+
        sectionMarkup(SERIES[0],0)+
        '<div class="fc-chapter-threshold" data-fc-chapter-threshold="0"><div class="fc-threshold-sticky"><button type="button" class="fc-threshold-link" data-fc-action="chapter-next" data-fc-series="1">'+esc(folioIntro('next'))+' · '+esc(workChapterLabel(1))+' <span class="site-link-arrow" aria-hidden="true"></span></button><div class="fc-threshold-progress" aria-hidden="true"><i></i></div></div></div>'+
      '</section>'+
      '<section class="fc-chapter-page fc-chapter-page-two" data-fc-chapter-page="1" '+
        'aria-label="'+esc(chapterPart(1)+' · '+label(SERIES[1].title))+'">'+
        '<div class="fc-page-shadow" data-fc-page-shadow="1" aria-hidden="true"></div>'+
        sectionMarkup(SERIES[1],1)+
        follyRelatedMarkup()+
      '</section>';
  }
  var FOLLY_INTRO={
    zh:{lead:'一座废墟园林，从建成之时便开始排练自己的坍塌。\n\n它被建造在仍不断崩解的废墟之中。墟构师将新的构造接入残构，借用瓦砾间那些偶然、无序而尚未平息的力量，使细微的牵引与位移沿着机械连接传至废墟乐器，化作敲击、振动与不断变化的声响。那些原本难以察觉的力量，由此获得了可以被聆听的形态，汇成一场随废墟变化而演进的演奏。\n\n随着演奏持续，原本经过编排的运动逐渐失序，乐器在其中耗损，园林的结构也在愈发混沌的运动中倾覆。演奏结束之后，余下的形体仍留在废墟之中，继续交给时间。',about:'关于废墟园林',contents:'作品目录',next:'继续阅读'},
    en:{lead:'A Folly begins rehearsing its own collapse from the moment it is built.\n\nIt is constructed within ruins that are still coming apart. The Ruinwright connects new structures to the surviving remains, drawing on the chance, disorderly forces still at work among the rubble. Subtle pulls and shifts travel through mechanical linkages to the ruin instruments, becoming knocks, vibrations, and ever-changing sounds. Forces that could scarcely be perceived take on an audible form, gathering into a performance that unfolds with the changing ruins.\n\nAs the performance continues, movements once carefully arranged gradually fall out of order. The instruments wear down, while the garden\'s structures give way amid the growing disorder. When the performance ends, what remains stays among the ruins, left to time.',about:'About Folly',contents:'Works',next:'Continue reading'},
    ja:{lead:'一つのフォリーは、完成したときから自らの崩壊を稽古し始める。\n\nそれは、今なお崩れ続ける廃墟の中に建てられる。墟構師は新たな構造を残構につなぎ、瓦礫のあいだに残る偶発的で無秩序な、まだ鎮まらない力を借りる。かすかな引っ張りや変位は機械的な連結を通じて廃墟楽器へと伝わり、打撃や振動、絶えず変化する音となる。それまでほとんど感じ取れなかった力は、こうして耳で捉えられる形を得て、廃墟の変化とともに展開する一度の演奏へと集まっていく。\n\n演奏が続くにつれ、当初は綿密に組み立てられていた動きが次第に秩序を失い、楽器は摩耗し、園林の構造も混沌を増す運動の中で崩れ落ちる。演奏が終わったあとも、残された形は廃墟の中にとどまり、その先を時間に委ねる。',about:'フォリーについて',contents:'作品目次',next:'続きを読む'}
  };
  var INSTRUMENT_TITLES={
    zh:['锈心铃','以太琴'],
    en:['strain organ · Ferrhythm','aether loom · Interferium'],
    ja:['錆心鈴','エーテル琴']
  };
  function folioIntro(key){return (FOLLY_INTRO[state.lang]||FOLLY_INTRO.zh)[key];}
  function instrumentLead(si){return (INSTRUMENT_TITLES[state.lang]||INSTRUMENT_TITLES.zh)[si];}
  function workChapterLabel(si){return chapterPart(si)+' · '+label(SERIES[si].title);}
  // Site-specific names for the three successive parts of each Folly.
  // The overall theatre title may differ from the structure's name.
  var READING_PART_NAMES={
    zh:[['死水心室','锈心铃','沉墟心室'],['朽塔','以太琴','朽塔焦土']],
    en:[['Stagnant Heart Chamber','strain organ · Ferrhythm','Sunken Ventricle'],['Rusted Tower','aether loom · Interferium','Rusted Tower · Scorched Earth']],
    ja:[['死水心室','錆心鈴','沈墟の心室'],['朽塔','エーテル琴','朽塔の焦土']]
  };
  function readingSectionName(si,i){
    return (READING_PART_NAMES[state.lang]||READING_PART_NAMES.zh)[si][i];
  }
  function readingSectionLabel(si,i){
    return readingHead(i)+('｜')+readingSectionName(si,i);
  }
  function readingPartHeading(i,si){
    return '<div class="fc-reading-part-head"><h3>'+
      '<span class="fc-reading-part-kind">'+esc(readingHead(i))+'</span>'+
      '<span class="fc-reading-part-divider">'+esc('｜')+'</span>'+
      '<span class="fc-reading-part-title">'+esc(readingSectionName(si,i))+'</span>'+
      '</h3></div>';
  }
  // Public-facing primary materials only; technical fabrication remains
  // documented separately instead of crowding the Folly reading.
  var WORK_FACTS={
    zh:{
      labels:{dimensions:'尺寸',materials:'主要材料'},
      works:[
        {
          structure:{
            dimensions:'高约 200 cm（自平台上表面起）；平台直径：水上约 200 cm、水下最大约 260 cm；水塘约 10 m²，最大水深约 40 cm',
            materials:'现场建筑残料、水泥、钢质构件、积水'
          },
          instrument:{
            dimensions:'玻璃容器高 20 cm、直径 8 cm（外置电路另计）',
            materials:'废墟锈铁残片、玻璃、电磁铁、控制电路'
          }
        },
        {
          structure:{
            dimensions:'塔高约 190 cm；沙盘直径约 400 cm；三根拉线自塔基水平延伸约 330 cm，近似 120° 分布',
            materials:'现场沙土、混凝土、钢管、钢缆、玻璃及金属构件'
          },
          instrument:{
            dimensions:'高约 60 cm；中央最大水平截面为边长约 23 cm 的等边三角形',
            materials:'有机玻璃、天线、电磁铁、特雷门琴'
          }
        }
      ]
    },
    en:{
      labels:{dimensions:'Dimensions',materials:'Primary materials'},
      works:[
        {
          structure:{
            dimensions:'Approx. 200 cm high above the platform; platform diameter approx. 200 cm above water and 260 cm at its widest underwater point; pond area approx. 10 m², maximum water depth approx. 40 cm',
            materials:'On-site construction debris, cement, steel components, and standing water'
          },
          instrument:{
            dimensions:'Glass vessel: H 20 × Ø 8 cm (external circuitry excluded)',
            materials:'Rusted iron fragments found in the ruin, glass, electromagnets, and control circuitry'
          }
        },
        {
          structure:{
            dimensions:'Tower height approx. 190 cm; sand field diameter approx. 400 cm; three guy wires extend approx. 330 cm horizontally from the tower base, spaced roughly 120° apart',
            materials:'On-site sand, concrete, steel tubing, steel cables, glass, and metal fittings'
          },
          instrument:{
            dimensions:'H approx. 60 cm; widest central cross-section is an equilateral triangle with sides approx. 23 cm long',
            materials:'Acrylic glass, antennas, electromagnets, and theremin'
          }
        }
      ]
    },
    ja:{
      labels:{dimensions:'寸法',materials:'主な素材'},
      works:[
        {
          structure:{
            dimensions:'台座上面からの高さ約 200 cm。台座直径は水上約 200 cm、水中最大約 260 cm。池の面積約 10 m²、最大水深約 40 cm',
            materials:'現場の建築廃材、セメント、鋼製部材、滞留水'
          },
          instrument:{
            dimensions:'ガラス容器：高さ 20 cm、直径 8 cm（外部回路を除く）',
            materials:'廃墟で見つけた錆びた鉄片、ガラス、電磁石、制御回路'
          }
        },
        {
          structure:{
            dimensions:'塔の高さ約 190 cm。砂場の直径約 400 cm。3 本の張線は塔の基部から水平方向に約 330 cm 延び、およそ 120° 間隔で配置',
            materials:'現場の砂、コンクリート、鋼管、鋼索、ガラス、金属接合部材'
          },
          instrument:{
            dimensions:'高さ約 60 cm。中央の最大水平断面は一辺約 23 cm の正三角形',
            materials:'有機ガラス、アンテナ、電磁石、テルミン'
          }
        }
      ]
    }
  };
  // Short public-facing labels and optional material detail. The existing
  // WORK_FACTS.dimensions texts remain the complete, measured descriptions.
  // Internal foam and other unpublished fabrication notes stay off the page.
  var WORK_FACTS_BRIEF={
    zh:[
      {
        structure:{
          dimensions:'高约 200 cm · 最大直径约 260 cm',
          materials:'建筑残料、水泥、钢质构件、积水',
          materialsFull:'现场黄沙、砖块、钢筋与积水；另有水泥、钢缆、螺纹钢、连接件和铁球'
        },
        instrument:{
          dimensions:'玻璃容器：高 20 × 直径 8 cm',
          materials:'锈铁残片、玻璃、电子元件',
          materialsFull:'废墟中的锈铁片及铁制工件残片、玻璃容器、电磁铁、外置滑动变阻器、循环开关电路与电线'
        }
      },
      {
        structure:{
          dimensions:'塔高约 190 cm · 沙盘直径约 400 cm',
          materials:'现场沙土、混凝土、钢缆、玻璃',
          materialsFull:'现场沙土、混凝土块、钢管、钢缆、玻璃球、滑轮及连接件'
        },
        instrument:{
          dimensions:'高约 60 cm · 中央边长约 23 cm',
          materials:'有机玻璃、天线、电子元件',
          materialsFull:'有机玻璃、特雷门琴、电磁铁与天线'
        }
      }
    ],
    en:[
      {
        structure:{
          dimensions:'H ~200 cm · max. Ø ~260 cm',
          materials:'Found construction debris, cement, steel, and standing water',
          materialsFull:'On-site sand, bricks, reinforcing steel, and standing water; cement, steel cables, threaded steel rods, connectors, and iron balls'
        },
        instrument:{
          dimensions:'Glass vessel: H 20 × Ø 8 cm',
          materials:'Rusted iron fragments, glass, and electronics',
          materialsFull:'Rusted iron sheets and broken iron fittings found in the ruin, glass vessel, electromagnets, external slide rheostat, cyclic switching circuit, and wiring'
        }
      },
      {
        structure:{
          dimensions:'Tower H ~190 cm · sand field Ø ~400 cm',
          materials:'On-site sand, concrete, steel cables, and glass',
          materialsFull:'On-site sand, concrete blocks, steel tubing, steel cables, glass sphere, pulleys, and connectors'
        },
        instrument:{
          dimensions:'H ~60 cm · triangle side ~23 cm',
          materials:'Acrylic glass, antennas, and electronics',
          materialsFull:'Acrylic glass, theremin, electromagnets, and antennas'
        }
      }
    ],
    ja:[
      {
        structure:{
          dimensions:'高さ約 200 cm · 最大直径約 260 cm',
          materials:'建築廃材、セメント、鋼製部材、滞留水',
          materialsFull:'現場の砂、煉瓦、鉄筋、滞留水。加えてセメント、鋼索、ねじ付き鉄筋、接合部材、鉄球'
        },
        instrument:{
          dimensions:'ガラス容器：高さ 20 × 直径 8 cm',
          materials:'錆びた鉄片、ガラス、電子部品',
          materialsFull:'廃墟で見つけた錆びた鉄板や鉄製部品の破片、ガラス容器、電磁石、外付けスライド抵抗器、周期スイッチ回路、配線'
        }
      },
      {
        structure:{
          dimensions:'塔高約 190 cm · 砂場直径約 400 cm',
          materials:'現場の砂、コンクリート、鋼索、ガラス',
          materialsFull:'現場の砂、コンクリートブロック、鋼管、鋼索、ガラス球、滑車、接合部材'
        },
        instrument:{
          dimensions:'高さ約 60 cm · 中央の一辺約 23 cm',
          materials:'有機ガラス、アンテナ、電子部品',
          materialsFull:'有機ガラス、テルミン、電磁石、アンテナ'
        }
      }
    ]
  };
  // <details> is keyboard-operable and restores the shorter record on
  // a second click. No additional JavaScript or reflow animation is needed.
  function factDisclosure(shortText,fullText){
    return '<details class="fc-fact-disclosure">'+
      '<summary><span class="fc-fact-short">'+esc(shortText)+'</span>'+
      '<span class="fc-fact-ellipsis" aria-hidden="true">…</span></summary>'+
      '<div class="fc-fact-expanded">'+esc(fullText)+'</div>'+
    '</details>';
  }
  function workFactsMarkup(si,kind){
    var locale=WORK_FACTS[state.lang]||WORK_FACTS.zh;
    var record=locale.works[si][kind];
    var summary=(WORK_FACTS_BRIEF[state.lang]||WORK_FACTS_BRIEF.zh)[si][kind];
    return '<dl class="fc-work-facts" aria-label="'+esc(locale.labels.dimensions+' / '+locale.labels.materials)+'">'+
      '<div class="fc-work-fact"><dt>'+esc(locale.labels.dimensions)+'</dt>'+
      '<dd>'+factDisclosure(summary.dimensions,record.dimensions)+'</dd></div>'+
      '<div class="fc-work-fact"><dt>'+esc(locale.labels.materials)+'</dt>'+
      '<dd>'+factDisclosure(summary.materials,summary.materialsFull)+'</dd></div>'+
    '</dl>';
  }
  function sectionMarkup(s, si) {
    return '<section class="fc-series-block" data-fc-series-block="'+si+
      '" id="fc-chapter-'+(si+1)+'" style="--fc-video-aspect:16 / 9;--fc-ratio-number:1.77778">'+
      '<div class="fc-series-heading">'+
        '<h2>'+esc(workChapterLabel(si))+'</h2>'+
        '<span class="fc-series-year">'+s.year+'</span>'+
      '</div>'+
      '<div class="fc-series-composition">'+
        '<section class="fc-reading-part fc-reading-garden" aria-label="'+esc(readingSectionLabel(si,0))+'">'+
          readingPartHeading(0,si)+
          assetPairMarkup(s,si,'structure')+
          '<p class="fc-reading-copy fc-garden-copy">'+esc(reading(si).garden)+'</p>'+
           workFactsMarkup(si,'structure')+
        '</section>'+
        '<section class="fc-reading-part fc-reading-instrument" aria-label="'+esc(readingSectionLabel(si,1))+'">'+
          readingPartHeading(1,si)+
          instrumentMarkup(s,si)+
          assetPairMarkup(s,si,'detail')+
          '<p class="fc-reading-copy fc-instrument-full">'+esc(reading(si).instrument)+'</p>'+
           workFactsMarkup(si,'instrument')+
        '</section>'+
      '</div>'+
      '<section class="fc-reading-part fc-reading-theatre" aria-label="'+esc(readingSectionLabel(si,2))+'">'+
        '<div class="fc-film-head">'+
          '<div class="fc-reading-film-title">'+readingPartHeading(2,si)+'</div>'+

        '</div>'+
        '<p class="fc-reading-copy fc-theatre-copy">'+esc(reading(si).theatre)+'</p>'+
        '<div class="fc-gallery-area"><div class="fc-gallery-hint" data-fc-gallery-hint="'+si+'" tabindex="0"><p>'+esc(i18n('instruction'))+'</p></div><div class="fc-rail" data-fc-rail="'+si+
        '" tabindex="0" aria-label="'+esc(i18n('seek')+' / '+label(s.title))+'">'+
          '<ol class="fc-strip">'+s.stages.map(function(stage,index){return cardMarkup(stage,index,s);}).join('')+'</ol>'+
        '</div></div>'+
        '<div class="fc-navigation">'+
          '<input class="fc-slider" data-fc-slider="'+si+
          '" type="range" min="0" max="1000" value="0" step="1" aria-label="'+
          esc(i18n('seek')+' / '+label(s.title))+'"></div>'+
        inlineScoreMarkup(s,si)+
        '<p class="fc-reading-copy fc-score-reading">'+esc(reading(si).score)+'</p>'+
      '</section>'+
    '</section>';
  }
  function pageMarkup(item) {
    return '<section class="room-view fc-room"><header class="room-head">'+
      '<button type="button" data-action="home" class="room-back">←︎ '+esc(labels[state.lang].back)+'</button>'+
      '<p>'+esc(labels[state.lang].works)+' / '+esc(localised(item.title))+'</p>'+languageSwitch()+'</header>'+
      '<div class="fc-page" data-fc-scene>'+
        '<div class="fc-page-heading"><div class="fc-heading-primary">'+
          '<h1>'+esc(localised(item.title))+'</h1></div></div>'+
        '<div class="fc-scroll-content" data-fc-chapter-body>'+
        '<section class="fc-about" aria-label="'+esc(folioIntro('about'))+'">'+
          '<h2>'+esc(folioIntro('about'))+'</h2>'+
          folioIntro('lead').split(/\n\n+/).map(function(paragraph){
            return '<p>'+esc(paragraph)+'</p>';
          }).join('')+
          '<nav class="fc-about-index" aria-label="'+esc(folioIntro('contents'))+'">'+
            '<ol class="fc-about-list">'+SERIES.map(function(series,i){return '<li><a href="#fc-chapter-'+(i+1)+'" data-fc-chapter-link="'+i+'"><span>'+esc(workChapterLabel(i))+'</span><span class="fc-about-year">（'+series.year+'）</span></a></li>';}).join('')+'</ol>'+
          '</nav></section>'+chapterBodyMarkup()+'</div>'+
        '<div data-fc-projection-slot>'+SERIES.map(projectionMarkup).join('')+'</div>'+
      '</div></section>';
  }
  var originalRoom=renderRoom;
  renderRoom=function(item){return item&&item.slug==='ruin-garden'?pageMarkup(item):originalRoom(item);};

  function activeOverlay(){return scene?.querySelector('[data-fc-projection="'+selection.series+'"]')||null;}
  function block(si){return scene?.querySelector('[data-fc-series-block="'+si+'"]')||null;}
  function railFor(si){return block(si)?.querySelector('[data-fc-rail]')||null;}
  function isLive(){return !!(scene&&scene.isConnected);}
  function stopMedia(){
    serial++;
    if(player){try{player.pause();player.removeAttribute('src');player.load();}catch(_){}}
    if(playRaf){cancelAnimationFrame(playRaf);playRaf=0;}
  }
  function clearPreviews(){
    stopHoverFilm();
    mountedToken++;queue=[];previewComplete=new Set();previewInFlight=0;
    if(io){io.disconnect();io=null;}
    if(scene)scene.querySelectorAll('.fc-preview').forEach(function(v){
      try{v.pause();v.removeAttribute('src');v.load();}catch(_){}
    });
  }
  function align(si,index,smooth) {
    var rail=railFor(si),card=block(si)?.querySelector('[data-fc-card="'+index+'"]');
    if(!rail||!card)return;
    // Explicit keyboard/next-stage navigation only: bring an off-screen
    // card into view, without aligning its centre to a magnetic point.
    var viewport=rail.getBoundingClientRect(),r=card.getBoundingClientRect();
    var inset=24,delta=0;
    if(r.left<viewport.left+inset)delta=r.left-viewport.left-inset;
    else if(r.right>viewport.right-inset)delta=r.right-viewport.right+inset;
    if(delta)rail.scrollBy({left:delta,behavior:smooth?'smooth':'auto'});
  }
  function focusCard(si,index,scroll) {
    if(!isLive())return;
    var s=SERIES[si],i=clamp(index,0,s.stages.length-1),root=block(si);
    if(!root)return;
    selection.focus[si]=i;
    if(!selection.open){selection.series=si;selection.index=i;}
    // Record the nearest stage for the counter only. No selected/magnetic
    // class, implicit scrolling or forced rest position.
    var counter=root.querySelector('[data-fc-index-display]');
    if(counter)counter.textContent=pad(i+1);
    var slider=root.querySelector('[data-fc-slider]');
    var rail=railFor(si);
    var max=rail?Math.max(0,rail.scrollWidth-rail.clientWidth):0;
    if(slider&&document.activeElement!==slider&&!(hoverFilm.followRail&&hoverFilm.si===si))slider.value=String(max?Math.round(rail.scrollLeft/max*1000):0);
    if(scroll)align(si,i,true);
    if(nearViewport(root))prioritizePreviews(si,i);
    if(selection.open&&selection.series===si){
      var overlay=activeOverlay();
      overlay.querySelector('[data-fc-now-title]').textContent=label(s.stages[i]);
      overlay.querySelector('[data-fc-time-index]').textContent=pad(i+1);
      overlay.querySelector('[data-fc-total]').textContent=' / '+pad(s.stages.length);
      overlay.querySelector('[data-fc-projection-count]').textContent=pad(i+1)+' / '+pad(s.stages.length);
    }
  }
  function nearViewport(element) {
    if(!element||!element.isConnected)return false;
    var box=element.getBoundingClientRect();
    return box.bottom>-300 && box.top<window.innerHeight+420;
  }
  function prioritizePreviews(si,index) {
    if(!isLive())return;
    // The JPEG pipeline controls preview readiness; do not fetch a 25MB
    // video just to prepare a still while the lightweight image is loading.
    // When a JPEG fails, wirePosters explicitly requests a single fallback.
    if(scene.querySelector('.fc-thumbnail[data-fc-poster-si]'))return;
    // Only the current neighbourhood, not all thirteen videos at once.
    var n=SERIES[si].stages.length;
    var nearby=[index,index+1,index-1,index+2,index-2].filter(function(i){return i>=0&&i<n;});
    var waiting=nearby.map(function(i){return {si:si,index:i,key:si+':'+i,kind:'film'};})
      .concat([{si:si,index:0,key:si+':instrument',kind:'instrument'}])
      .filter(function(task){return !previewComplete.has(task.key) && !queue.some(function(q){return q.key===task.key;});});
    queue=waiting.concat(queue);
    processPreviews();
  }
  function applyVideoRatio(si,video) {
    if(!video||!video.videoWidth||!video.videoHeight)return;
    var root=block(si);if(!root)return;
    var ratio=video.videoWidth/video.videoHeight;
    // Metadata, rather than the image's thumbnail crop, defines every frame's physical shape.
    if(ratio>.2&&ratio<6){
      root.style.setProperty('--fc-video-aspect',video.videoWidth+' / '+video.videoHeight);
      root.style.setProperty('--fc-ratio-number',String(ratio));
    }
  }
  // Decode a genuine film frame near 3 seconds into a light canvas still.
  // Once captured, detach the 25MB source from the preview video.
  // Each MP4 is only prepared as its series approaches the viewport.
  function processPreviews() {
    if(!isLive())return;
    while(previewInFlight<2&&queue.length){
      let task=queue.shift();
      if(previewComplete.has(task.key))continue;
      let root=block(task.si),card=task.kind==='instrument'?
        root?.querySelector('[data-fc-instrument-card]'):
        root?.querySelector('[data-fc-card="'+task.index+'"]');
      if(!card)continue;
      let v=card.querySelector('video'),canvas=card.querySelector('.fc-preview-frame');
      let token=mountedToken,settled=false,usedFallback=false,watchdog=0;
      previewComplete.add(task.key);
      previewInFlight++;
      function dropVideo(){
        try{v.pause();v.removeAttribute('src');v.load();}catch(_){}
      }
      function release(ok){
        if(settled)return;
        settled=true;
        clearTimeout(watchdog);
        v.removeEventListener('loadedmetadata',meta);
        v.removeEventListener('seeked',seek);
        v.removeEventListener('loadeddata',onData);
        v.removeEventListener('error',bad);
        dropVideo();
        if(token!==mountedToken)return;
        if(ok){
          card.classList.add('has-frame');
          card.classList.remove('has-poster-fallback');
        }else{
          card.classList.add('has-poster-fallback');
          card.title=i18n('missing');
        }
        previewInFlight=Math.max(0,previewInFlight-1);
        processPreviews();
      }
      function capture(){
        if(settled||token!==mountedToken)return;
        if(v.readyState<2||!v.videoWidth||!v.videoHeight)return;
        try{
          var w=Math.min(780,v.videoWidth);
          var h=Math.max(1,Math.round(w*v.videoHeight/v.videoWidth));
          canvas.width=w;canvas.height=h;
          canvas.getContext('2d',{alpha:false}).drawImage(v,0,0,w,h);
          release(true);
        }catch(error){release(false);}
      }
      function meta(){
        if(settled||token!==mountedToken)return;
        if(task.kind==='instrument'){
          card.style.setProperty('--fc-instrument-aspect',v.videoWidth+' / '+v.videoHeight);
        }else applyVideoRatio(task.si,v);
        try{
          if(!Number.isFinite(v.duration)||v.duration<.15){release(false);return;}
          var target=Math.min(3,Math.max(.04,v.duration-.12));
          v.currentTime=target;
        }catch(_){release(false);}
      }
      function seek(){
        if(v.readyState>=2){capture();}
        else v.addEventListener('loadeddata',onData,{once:true});
      }
      function onData(){capture();}
      function bad(){release(false);}
      v.addEventListener('loadedmetadata',meta);
      v.addEventListener('seeked',seek);
      v.addEventListener('error',bad);
      watchdog=window.setTimeout(function(){release(false);},15500);
      v.preload='metadata';
      v.muted=true;
      v.src=task.kind==='instrument'?SERIES[task.si].assets.film:source(SERIES[task.si],task.index);
      v.load();
    }
  }
  function paintScore(overlay,s,absolute,si) {
    if(!overlay)return;
    var ratio=clamp(absolute/s.endTime,0,1);
    if(s.kind==='linear'){
      // Original Ruin Archive relation: moving image 0→︎100% corresponds to
      // stop-motion 15→︎01, with the first seven score frames forming stage I.
      var state=mechanicalStageForFilm(ratio);
      overlay.querySelectorAll('.fc-mechanical-v2').forEach(function(cluster){
        cluster.dataset.fcFrame=String(state.frame);
        cluster.dataset.fcStage=String(state.stage);
        cluster.querySelectorAll('.fc-mechanical-v2-lever').forEach(function(lever){
          lever.dataset.fcStage=String(state.stage);
          lever.style.setProperty('--fc-m2-knob',state.knobTop.toFixed(3)+'%');
          lever.style.setProperty('--fc-m2-ring',state.ringTop.toFixed(3)+'%');
          lever.style.setProperty('--fc-m2-engage',state.engagement.toFixed(4));
        });
        var knob=cluster.querySelector('.fc-mechanical-v2-knob');
        if(knob)knob.setAttribute('aria-valuenow',String(state.frame));
        // The complete fifteen-frame sequence and the original HUD live in
        // the SAME artwork coordinate space. Never change the fallback source
        // in the paint loop; that had caused a second, drifting image layer.
        showScoreFrame(cluster,0,state.frame);
        // Direct port of Ruin Atlas attachment viewer / bindVideoUI:
        // 12%-88% scan, 72%-94% pulse path, in the image's real CSS pixels.
        // The scan begins at left:0 to avoid the source desktop's extra offset.
        var geometry=cluster.querySelector('.fc-mechanical-v2-graphics');
        var w=geometry?geometry.clientWidth:0;
        var h=geometry?geometry.clientHeight:0;
        if(w&&h){
          var x=w*(.12+.76*ratio);
          var scan=cluster.querySelector('[data-fc-line]');
          if(scan)scan.style.transform='translateX('+x.toFixed(3)+'px)';
          var pulse=cluster.querySelector('[data-fc-pulse]');
          if(pulse){
            var pulseY=h*(.94-.22*ratio);
            var frequency=.8+(3-.8)*ratio;
            var sine=Math.sin(performance.now()*.001*frequency*Math.PI);
            var beating=sine>0;
            pulse.style.opacity=absolute>=113?'0':(beating?'1':'.12');
            pulse.style.transform='translate('+(x-3).toFixed(3)+'px,'+
              pulseY.toFixed(3)+'px) scale('+
              (beating?(1-Math.pow(sine,2)*.4):1).toFixed(3)+')';
          }
        }
        var arcs=cluster.querySelector('[data-fc-arcs]');
        if(arcs)arcs.style.transform='scale('+(1+3.5*ratio).toFixed(3)+')';
      });
    }else{
      var frame=sourceScore2Frame(ratio);
      overlay.querySelectorAll('.fc-score2-sequence').forEach(function(cluster){
        cluster.dataset.fcFrame=String(frame);
        showScoreFrame(cluster,1,frame);
        // The image is display-only; the diagonal handle owns slider ARIA.
        // Ruin Atlas Folly II / bindVideoUI's two independent needles.
        // The first sweeps -65° → 30°; the second -55° → 74° and
        // completes its sweep at 5/6 of the film duration.
        var n1=cluster.querySelector('[data-fc-folly2-playhead]');
        var n2=cluster.querySelector('[data-fc-folly2-playhead-2]');
        if(n1)n1.style.transform='rotate('+(-65+95*ratio).toFixed(3)+'deg)';
        if(n2)n2.style.transform='rotate('+(-55+129*Math.min(1,ratio*1.2)).toFixed(3)+'deg)';
      });
    }
  }
  var inlineTime=[0,0],manualWings=[null,null],expandedScore=-1,scoreScale=[1,1],scorePan=[[0,0],[0,0]],railOriginLocks=[false,false];
  function stageByTime(s,t){
    var value=clamp(t,0,s.endTime),idx=0;
    for(var i=0;i<s.stages.length;i++){
      if(value>=s.stages[i].start)idx=i;
    }
    return idx;
  }
  function updateInlineScore(si,absolute) {
    var root=block(si),s=SERIES[si];
    if(!root||!s)return;
    var at=clamp(absolute,0,s.endTime);
    inlineTime[si]=at;
    var score=root.querySelector('[data-fc-inline-score]');
    if(!score)return;
    paintScore(score,s,at,si);
    if(si===1)updateScore2Lever(score,at/s.endTime);
    var cluster=score.querySelector('.fc-score-cluster');
    if(cluster)cluster.style.transform='translate('+scorePan[si][0]+'px,'+scorePan[si][1]+'px) scale('+scoreScale[si]+')';
    // The single progress slider is now positioned between the films and
    // the score. Its state is maintained by the rail and score seek handlers.
  }
  function updateScore(absolute) {
    paintScore(activeOverlay(),current(),absolute);
    updateInlineScore(selection.series,absolute);
  }
  function scoreFromRail(si){
    if(railOriginLocks[si])return;
    var rail=railFor(si),s=SERIES[si];
    if(!rail||!s)return;
    var max=Math.max(1,rail.scrollWidth-rail.clientWidth);
    var ratio=clamp(rail.scrollLeft/max,0,1);
    manualWings[si]=null;
    updateInlineScore(si,s.endTime*ratio);
  }
  // Folly I runs backwards through its numbered artwork: the opening exposure
  // of the film is score-1-15.webp and the final exposure is score-1-1.webp.
  // When its pointer is enabled, travel back through the actual score frames
  // before unveiling the original HUD. The art itself remains untouched.
  var score1PointerRewind={raf:0,token:0};
  function cancelScore1PointerRewind(){
    score1PointerRewind.token++;
    if(score1PointerRewind.raf)cancelAnimationFrame(score1PointerRewind.raf);
    score1PointerRewind.raf=0;
  }
  function revealScore1Pointer(score,token){
    if(token!==score1PointerRewind.token||!score.isConnected||
       score.dataset.fcPointers!=='on')return;
    // Do not show the pointer ahead of the opening WebP's actual decode.
    getScoreFrame(0,FILES_I.length,true).then(function(image){
      if(token!==score1PointerRewind.token||!score.isConnected||
         score.dataset.fcPointers!=='on')return;
      var base=score.querySelector('[data-fc-score-shadow-img]');
      if(!image&&!base?.naturalWidth)return;
      // Commit the final frame, then allow a rendering turn before its HUD.
      seekFilmFromScore(0,0,{fromPointerRewind:true});
      requestAnimationFrame(function(){
        if(token===score1PointerRewind.token&&score.isConnected&&
           score.dataset.fcPointers==='on'&&
           sourceScoreFrame(inlineTime[0]/SERIES[0].endTime)===FILES_I.length)
          score.dataset.fcRewindReady='on';
      });
    }).catch(function(){});
  }
  function beginScore1PointerRewind(score){
    cancelScore1PointerRewind();
    var token=score1PointerRewind.token;
    score.dataset.fcRewindReady='off';
    var end=SERIES[0].endTime;
    var startFrame=sourceScoreFrame(inlineTime[0]/end);
    var firstFrame=FILES_I.length;
    if(startFrame>=firstFrame){
      seekFilmFromScore(0,0,{fromPointerRewind:true});
      revealScore1Pointer(score,token);
      return;
    }
    // Warm the next two real artwork frames, without decoding all 15 at once.
    getScoreFrame(0,Math.min(firstFrame,startFrame+1),true);
    if(startFrame<firstFrame-1)getScoreFrame(0,startFrame+2,false);
    var reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    var duration=reduced?0:Math.min(2800,520+110*(firstFrame-startFrame));
    var firstTime=null,previousFrame=startFrame;
    function tick(now){
      if(token!==score1PointerRewind.token||!score.isConnected||
         score.dataset.fcPointers!=='on')return;
      if(firstTime===null)firstTime=now;
      var p=duration===0?1:clamp((now-firstTime)/duration,0,1);
      var ease=1-Math.pow(1-p,2.4);
      var step=Math.min(firstFrame,Math.round(startFrame+(firstFrame-startFrame)*ease));
      if(step!==previousFrame){
        previousFrame=step;
        seekFilmFromScore(0,end*(firstFrame-step)/(firstFrame-1),
          {fromPointerRewind:true});
      }
      if(p<1){
        score1PointerRewind.raf=requestAnimationFrame(tick);
      }else{
        score1PointerRewind.raf=0;
        seekFilmFromScore(0,0,{fromPointerRewind:true});
        revealScore1Pointer(score,token);
      }
    }
    score1PointerRewind.raf=requestAnimationFrame(tick);
  }

  // Pointer-on for Folly II is a ritual return to the first of its
  // twenty-one authored frames. During the rewind the real frame art stays
  // visible; only after reaching frame 1 does compiled.png fade in.
  var score2PointerRewind={raf:0,token:0};
  function cancelScore2PointerRewind(){
    score2PointerRewind.token++;
    if(score2PointerRewind.raf)cancelAnimationFrame(score2PointerRewind.raf);
    score2PointerRewind.raf=0;
  }
  function revealScore2Compiled(score,token){
    if(token!==score2PointerRewind.token||
       !score.isConnected||score.dataset.fcPointers!=='on')return;
    var image=score.querySelector('[data-fc-score2-compiled]');
    if(!image)return;
    function reveal(){
      if(token!==score2PointerRewind.token||!score.isConnected||
         score.dataset.fcPointers!=='on'||!image.naturalWidth)return;
      // The compiled sheet should not cover a frame that has yet to return
      // home. Wait for the lightweight frame-one decode to finish first.
      getScoreFrame(1,1,true).then(function(){
        if(token===score2PointerRewind.token&&score.isConnected&&
           score.dataset.fcPointers==='on')
          score.dataset.fcCompiledActive='on';
      }).catch(function(){});
    }
    if(image.complete&&image.naturalWidth){reveal();return;}
    image.addEventListener('load',reveal,{once:true});
    // Fetch was begun on pointer enable and runs concurrently with the
    // rewind. decode() may be unavailable on older Safari.
    if(image.decode)image.decode().then(reveal).catch(function(){});
  }
  function beginScore2PointerRewind(score){
    cancelScore2PointerRewind();
    var token=score2PointerRewind.token;
    score.dataset.fcCompiledActive='off';
    var image=score.querySelector('[data-fc-score2-compiled]');
    if(image){
      image.loading='eager';
      if(image.decode)image.decode().catch(function(){});
    }
    var end=SERIES[1].endTime;
    var from=clamp(inlineTime[1]/end,0,1);
    var startFrame=sourceScore2Frame(from);
    if(startFrame<=1){
      seekFilmFromScore(1,0,{fromPointerRewind:true});
      revealScore2Compiled(score,token);
      return;
    }
    var reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    // ~110 ms per authored step at maximum travel. A fixed 1.5-second
    // rewind can outrun WebP decoding and look like an abrupt jump.
    var duration=reduced?0:Math.min(2800,520+110*(startFrame-1));
    // The first two predecessors are cheap optimized WebPs; warming them
    // increases the chance of seeing each physical step without stalling.
    getScoreFrame(1,Math.max(1,startFrame-1),true);
    if(startFrame>2)getScoreFrame(1,startFrame-2,false);
    var firstTime=null,previousFrame=startFrame;
    function tick(now){
      if(token!==score2PointerRewind.token||!score.isConnected||
         score.dataset.fcPointers!=='on')return;
      if(firstTime===null)firstTime=now;
      var p=duration===0?1:clamp((now-firstTime)/duration,0,1);
      var ease=1-Math.pow(1-p,2.4);
      var step=Math.max(1,Math.round(startFrame-(startFrame-1)*ease));
      if(step!==previousFrame){
        previousFrame=step;
        seekFilmFromScore(1,end*(step-1)/(FILES_II.length-1),
          {fromPointerRewind:true});
      }
      if(p<1){
        score2PointerRewind.raf=requestAnimationFrame(tick);
      }else{
        score2PointerRewind.raf=0;
        seekFilmFromScore(1,0,{fromPointerRewind:true});
        revealScore2Compiled(score,token);
      }
    }
    score2PointerRewind.raf=requestAnimationFrame(tick);
  }
  function seekFilmFromScore(si,absolute,opts){
    if(!(opts&&opts.fromPointerRewind))markVerticalFilmManual(si);
    releaseVerticalFilmFrame();
    // Direct interaction overrides the Score I return, exactly as in Score II.
    if(si===0&&score1PointerRewind.raf&&!(opts&&opts.fromPointerRewind)){
      cancelScore1PointerRewind();
      var score1=block(0)?.querySelector('[data-fc-inline-score]');
      if(score1?.dataset.fcPointers==='on')
        score1.dataset.fcRewindReady='on';
    }
    // A direct drag interrupts the automated return; keep compiled notation
    // visible if the user elects to intervene while pointer mode is enabled.
    if(si===1&&score2PointerRewind.raf&&!(opts&&opts.fromPointerRewind)){
      cancelScore2PointerRewind();
      var score=block(1)?.querySelector('[data-fc-inline-score]');
      if(score?.dataset.fcPointers==='on')
        revealScore2Compiled(score,score2PointerRewind.token);
    }
    var s=SERIES[si],rail=railFor(si);
    if(!s||!rail)return;
    var at=clamp(absolute,0,s.endTime),ratio=at/s.endTime;
    // This suppresses the scroll -> score feedback during a score-originated
    // gesture, while retaining the browser's free, unsnapped film strip.
    railOriginLocks[si]=true;
    if(!(opts&&opts.keepWings))manualWings[si]=null;
    if(hoverFilm.card && hoverFilm.si===si)stopHoverFilm();
    rail.scrollLeft=Math.max(0,rail.scrollWidth-rail.clientWidth)*ratio;
    var filmSlider=block(si)?.querySelector('[data-fc-slider]');
    if(filmSlider)filmSlider.value=String(Math.round(ratio*1000));
    focusCard(si,stageByTime(s,at),false);
    updateInlineScore(si,at);
    var release=function(){requestAnimationFrame(function(){railOriginLocks[si]=false;});};
    requestAnimationFrame(release);
  }
  function setScoreExpanded(si,open){
    if(!isLive())return;
    var root=block(si),score=root?.querySelector('[data-fc-inline-score]');
    if(!score)return;
    if(open){
      if(expandedScore!==-1&&expandedScore!==si)setScoreExpanded(expandedScore,false);
      expandedScore=si;
      score.classList.add('is-expanded');
      document.body.classList.add('fc-score-expanded');
      score.querySelectorAll('[data-fc-action="score-expand"]').forEach(function(b){
        b.setAttribute('aria-expanded','true');
        b.textContent=term('scoreClose')+' ×';
      });
      score.querySelector('[data-fc-action="score-expand"]')?.focus({preventScroll:true});
    }else{
      expandedScore=-1;
      score.classList.remove('is-expanded');
      document.body.classList.remove('fc-score-expanded');
      score.querySelectorAll('[data-fc-action="score-expand"]').forEach(function(b){
        b.setAttribute('aria-expanded','false');
        b.innerHTML=esc(term('scoreOpen'))+' <span class="site-link-arrow" aria-hidden="true"></span>';
      });
      score.querySelector('[data-fc-action="score-expand"]')?.focus({preventScroll:true});
    }
  }
  /* Folly II · authored three-wing instrument from Ruin Archive attachment
     viewer (opt91 / v318 / v328 / v341 / v347 / v357).
     The four-piece physical score is independent of the film timeline.
     Geometry, sequential folding, face order and calibration live here.
     Video progress continues to own ONLY the two live needle angles. */
  var folly2ScoreControllers=new WeakMap();
  var folly2ScoreCleanup=null;
  function installFolly2Score(score){
    if(folly2ScoreCleanup){folly2ScoreCleanup();folly2ScoreCleanup=null;}
    var cluster=score.querySelector('.fc-folly2-score');
    var stage=cluster?.querySelector('.fc-folly2-fold-stage');
    if(!cluster||!stage)return;
    var axes=Array.from(stage.querySelectorAll('[data-fc-wing]'));
    var triangle=cluster.querySelector('[data-fc-f2-calibrate]');
    var button=score.querySelector('[data-fc-action="score-fold"]');
    var images=Array.from(stage.querySelectorAll('img'));
    var angles=[0,0,0],stamps=[0,0,0],serial=0;
    var timers=[],observer=null,resizer=null,drag=null;
    var destroyed=false,busy=false,targetFolded=false,locked=false;
    var compact=window.matchMedia('(max-width:700px), (hover:none)').matches;
    var FOLD_MS=720,OVERLAP_MS=432,WAIT_MS=2500;
    var orderFold=[2,1,0],orderUnfold=[0,1,2];
    function later(callback,delay){
      var timer=window.setTimeout(function(){
        timers=timers.filter(function(v){return v!==timer;});
        if(!destroyed&&score.isConnected)callback();
      },delay);
      timers.push(timer);
    }
    function cancelTimers(){
      timers.forEach(clearTimeout);
      timers=[];
    }
    function layout(){
      if(destroyed||!stage.isConnected)return;
      var r=stage.getBoundingClientRect();
      if(!r.width||!r.height)return;
      var side=Math.min(r.width*(compact?.54:.40),r.height*(compact?.56:.44));
      var high=side*Math.sqrt(3)/2;
      var cx=r.width/2,cy=r.height/2+Math.min(r.height*.025,12);
      var L={x:cx-side/2,y:cy-high/3},R={x:cx+side/2,y:cy-high/3};
      var D={x:cx,y:cy+high*2/3};
      // Geometry always comes from the actual score box, never a presumed
      // fixed CSS width; the bottom edges of the triangular wings are hinges.
      cluster.style.setProperty('--fc-f2-side',side+'px');
      cluster.style.setProperty('--fc-f2-high',high+'px');
      cluster.style.setProperty('--fc-f2-left',L.x+'px');
      cluster.style.setProperty('--fc-f2-top',L.y+'px');
      [
        {x:(L.x+R.x)/2,y:L.y,rotation:0},
        {x:(D.x+L.x)/2,y:(D.y+L.y)/2,rotation:-120},
        {x:(R.x+D.x)/2,y:(R.y+D.y)/2,rotation:120}
      ].forEach(function(p,i){
        if(!axes[i])return;
        axes[i].style.left=p.x+'px';axes[i].style.top=p.y+'px';
        axes[i].style.setProperty('--fc-f2-axis',p.rotation+'deg');
        // The same outward normal used in Ruin Archive's score gesture.
        // A positive displacement *toward* the hinged edge folds the wing,
        // no matter whether this is the top, left or right flap.
        axes[i].dataset.fcF2AxisRotation=String(p.rotation);
      });
    }
    function syncLayers(){
      var ranked=stamps.map(function(value,i){return {value:value,i:i};})
        .filter(function(a){return a.value>0;})
        .sort(function(a,b){return a.value-b.value;});
      axes.forEach(function(axis,i){
        var rank=ranked.findIndex(function(a){return a.i===i;});
        axis.style.zIndex=String(rank<0?2:3+rank);
      });
    }
    function applyWing(i,angle,animate){
      angles[i]=clamp(angle,0,180);
      var axis=axes[i];
      if(!axis)return;
      axis.classList.toggle('fc-f2-fold-animate',!!animate);
      axis.style.setProperty('--fc-fold-angle',angles[i]+'deg');
      if(angles[i]>90 && !stamps[i])stamps[i]=++serial;
      if(angles[i]<6)stamps[i]=0;
      syncLayers();
    }
    function clearLock(){
      locked=false;
      cluster.classList.remove('fc-f2-locked');
      cluster.style.removeProperty('--fc-f2-hover-x');
      cluster.style.removeProperty('--fc-f2-hover-y');
    }
    function revealFinal(){
      if(destroyed||!angles.every(function(a){return a>=174;}))return;
      cluster.classList.add('fc-f2-final');
    }
    function syncFolded(delayedLive){
      var done=angles.every(function(a){return a>=174;});
      targetFolded=done;
      cluster.classList.toggle('fc-f2-folded',done);
      if(done){
        later(revealFinal,280);
        if(delayedLive)later(function(){cluster.classList.add('fc-f2-live');},1000);
        else cluster.classList.add('fc-f2-live');
      }else{
        // The live score/pointers belong to the folded centre alone.
        // They must leave when even one wing opens again.
        cluster.classList.remove('fc-f2-final','fc-f2-live');
        if(!busy)clearLock();
      }
      updateButton();
    }
    function updateButton(){
      if(!button)return;
      button.disabled=busy;
      var names={
        zh:targetFolded?['展开图谱 △','展开图谱']:['折叠图谱 ▽','折叠图谱'],
        en:targetFolded?['UNFOLD SCORE △','Unfold score']:['FOLD SCORE ▽','Fold score'],
        ja:targetFolded?['図譜を展開 △','図譜を展開']:['図譜を折畳 ▽','図譜を折畳']
      };
      var value=names[state.lang]||names.zh;
      button.textContent=value[0];
      button.setAttribute('aria-label',value[1]);
    }
    function sequence(fold,automatic){
      if(destroyed)return;
      cancelTimers();clearLock();busy=true;targetFolded=fold;
      updateButton();
      cluster.classList.remove('fc-f2-final','fc-f2-folded','fc-f2-live');
      if(fold){stamps=[0,0,0];serial=0;syncLayers();}
      var order=fold?orderFold:orderUnfold;
      var startDelay=!fold&&cluster.dataset.fcF2HadFinal==='true'?190:0;
      cluster.dataset.fcF2HadFinal='false';
      order.forEach(function(i,rank){
        later(function(){applyWing(i,fold?180:0,true);},startDelay+rank*OVERLAP_MS);
      });
      later(function(){
        busy=false;
        axes.forEach(function(axis){axis.classList.remove('fc-f2-fold-animate');});
        if(fold){
          cluster.classList.add('fc-f2-folded');
          cluster.dataset.fcF2HadFinal='true';
        }else{
          cluster.classList.remove('fc-f2-live');
          cluster.dataset.fcF2HadFinal='false';
        }
        syncFolded(!!automatic);
      },startDelay+(order.length-1)*OVERLAP_MS+FOLD_MS+60);
    }
    var controller={
      toggle:function(){sequence(!targetFolded);},
      fold:function(){sequence(true);},
      unfold:function(){sequence(false);},
      resetLock:clearLock,
      get angles(){return angles.slice();},
      destroy:function(){
        destroyed=true;cancelTimers();observer?.disconnect();resizer?.disconnect();
        if(triangle){triangle.onpointermove=null;triangle.onpointerleave=null;}
        folly2ScoreControllers.delete(score);
      }
    };
    folly2ScoreControllers.set(score,controller);
    folly2ScoreCleanup=controller.destroy;
    axes.forEach(function(axis,i){
      var wing=axis.querySelector('[data-fc-drag-wing]');
      if(!wing)return;
      var gesture=null;
      wing.addEventListener('pointerdown',function(ev){
        if(ev.pointerType==='mouse'&&ev.button!==0)return;
        cancelTimers();busy=false;clearLock();
        var rect=stage.getBoundingClientRect();
        var axisX=rect.left+(parseFloat(axis.style.left)||0);
        var axisY=rect.top+(parseFloat(axis.style.top)||0);
        var theta=(parseFloat(axis.dataset.fcF2AxisRotation)||0)*Math.PI/180;
        // Port of folly-archive createFoldScoreScene.axisGeometry().
        // The outward vector points towards the visible wing tip.
        // Dragging inward decreases the pointer's projection and folds it.
        var outwardX=Math.sin(theta),outwardY=-Math.cos(theta);
        gesture={
          id:ev.pointerId,angle:angles[i],
          axisX:axisX,axisY:axisY,outwardX:outwardX,outwardY:outwardY,
          projection:(ev.clientX-axisX)*outwardX+(ev.clientY-axisY)*outwardY
        };
        axis.classList.add('fc-f2-dragging');
        try{wing.setPointerCapture(ev.pointerId);}catch(_){}
        ev.preventDefault();ev.stopPropagation();
      });
      wing.addEventListener('pointermove',function(ev){
        if(!gesture||gesture.id!==ev.pointerId)return;
        var currentProjection=
          (ev.clientX-gesture.axisX)*gesture.outwardX+
          (ev.clientY-gesture.axisY)*gesture.outwardY;
        var towardsHinge=gesture.projection-currentProjection;
        applyWing(i,gesture.angle+towardsHinge*.78,false);
        cluster.classList.remove('fc-f2-final','fc-f2-folded','fc-f2-live');
        ev.preventDefault();ev.stopPropagation();
      });
      function release(ev){
        if(!gesture||ev.pointerId!==gesture.id)return;
        var finalAngle=angles[i]>92?180:0;
        gesture=null;axis.classList.remove('fc-f2-dragging');
        applyWing(i,finalAngle,true);
        later(function(){
          axis.classList.remove('fc-f2-fold-animate');
          syncFolded();
        },FOLD_MS+30);
      }
      wing.addEventListener('pointerup',release);
      wing.addEventListener('pointercancel',release);
      wing.addEventListener('lostpointercapture',release);
    });
    // A hovering calibration triangle drifts by at most 6px. Reaching any
    // of the three physical corners locks the glass and both needles to the
    // printed lower triangle. No hover calibration on compact/touch layouts.
    if(triangle&&!compact){
      triangle.addEventListener('pointermove',function(ev){
        if(busy||locked||!cluster.classList.contains('fc-f2-folded')||
           score.dataset.fcPointers!=='on')return;
        var rect=triangle.getBoundingClientRect();
        if(!rect.width||!rect.height)return;
        var x=clamp((ev.clientX-rect.left)/rect.width,0,1);
        var y=clamp((ev.clientY-rect.top)/rect.height,0,1);
        cluster.style.setProperty('--fc-f2-hover-x',((x-.5)*12).toFixed(2)+'px');
        cluster.style.setProperty('--fc-f2-hover-y',((y-.5)*12).toFixed(2)+'px');
        if((x<.18&&y<.18)||(x>.82&&y<.18)||(Math.abs(x-.5)<.14&&y>.80)){
          locked=true;cluster.classList.add('fc-f2-locked');
          cluster.style.setProperty('--fc-f2-hover-x','0px');
          cluster.style.setProperty('--fc-f2-hover-y','0px');
        }
      });
      triangle.addEventListener('pointerleave',function(){
        if(!locked)clearLock();
      });
    }
    var booted=false,assetsReady=false;
    function maybeBoot(){
      if(booted||!assetsReady||destroyed)return;
      booted=true;
      later(function(){sequence(true,true);},WAIT_MS);
    }
    Promise.all(images.map(function(img){
      if(img.complete&&img.naturalWidth)return Promise.resolve(true);
      if(img.decode)return img.decode().then(function(){return true;}).catch(function(){return false;});
      return new Promise(function(done){
        img.addEventListener('load',function(){done(true);},{once:true});
        img.addEventListener('error',function(){done(false);},{once:true});
      });
    })).then(function(ok){
      if(destroyed)return;
      assetsReady=true;
      cluster.classList.toggle('fc-f2-assets-partial',ok.some(function(v){return !v;}));
      if(!observer)maybeBoot();
    });
    // Align the three real PNG flaps before any fold. No fixed offsets
    // borrowed from the Ruin Archive full-screen attachment viewer.
    layout();
    if(typeof ResizeObserver!=='undefined'){
      resizer=new ResizeObserver(layout);resizer.observe(stage);
    }
    if(typeof IntersectionObserver!=='undefined'){
      observer=new IntersectionObserver(function(entries){
        if(entries.some(function(e){return e.isIntersecting;})){
          maybeBoot();observer?.disconnect();observer=null;
        }
      },{threshold:.15});
      observer.observe(score);
    }
    updateButton();
  }
  function foldInlineScore(si){
    if(si!==1)return;
    var score=block(si)?.querySelector('[data-fc-inline-score]');
    var controller=score&&folly2ScoreControllers.get(score);
    if(controller)controller.toggle();
  }
  function updateInspect() {
    var overlay=activeOverlay();if(!overlay)return;
    if(current().kind==='linear'){
      var frame=selection.manualFrame==null?sourceScoreFrame(selection.lastTime/current().endTime):selection.manualFrame;
      var lever=overlay.querySelector('[data-fc-inspect-lever]'),img=overlay.querySelector('[data-fc-inspect-img]');
      showScoreInspectFrame(overlay,0,frame);
      if(lever&&document.activeElement!==lever)lever.value=frame;
    }else{
      var frame=selection.manualFrame==null
        ?sourceScore2Frame(selection.lastTime/current().endTime)
        :selection.manualFrame;
      var lever=overlay.querySelector('[data-fc-inspect-lever]');
      showScoreInspectFrame(overlay,1,frame);
      if(lever&&document.activeElement!==lever)lever.value=String(frame);
    }
    var target=overlay.querySelector('.fc-inspection .fc-inspect-mechanical, .fc-inspection .fc-inspect-fold');
    if(target)target.style.transform='translate('+selection.scorePanX+'px,'+selection.scorePanY+'px) scale('+selection.scoreZoom+')';
  }
  function progress() {
    if(!isLive()||!player||!selection.open)return;
    var m=current().stages[selection.index];
    var length=selection.instrument?current().endTime:m.end-m.start;
    var fraction=Number.isFinite(player.duration)&&player.duration>0
      ?clamp((Number(player.currentTime)||0)/player.duration,0,1)
      :0;
    selection.lastTime=(selection.instrument?0:m.start)+length*fraction;
    updateScore(selection.lastTime);
    if(selection.scoreInspect)updateInspect();
  }
  function syncPlayButton(){
    var overlay=activeOverlay();if(!overlay)return;
    overlay.querySelectorAll('[data-fc-action="play"]').forEach(function(btn){
      btn.textContent=selection.paused?'▶':'Ⅱ';
      btn.setAttribute('aria-label',i18n(selection.paused?'play':'pause'));
    });
  }
  function syncSoundButton(){
    var overlay=activeOverlay();if(!overlay)return;
    overlay.querySelectorAll('[data-fc-action="sound"]').forEach(function(btn){
      btn.textContent=selection.muted?'♪̸':'♫';
      btn.setAttribute('aria-label',i18n(selection.muted?'sound':'mute'));
      btn.setAttribute('aria-pressed',String(!selection.muted));
    });
  }
  function select(si,index,isInstrument) {
    if(!isLive())return;
    if(selection.open)closeProjection();
    lastTrigger=document.activeElement;
    // Continue from the real currentTime of the in-card film when applicable.
    var hoverResume=(hoverFilm.active&&hoverFilm.si===si&&hoverFilm.index===index&&
      (hoverFilm.kind==='instrument')===Boolean(isInstrument)&&
      hoverFilm.video&&Number.isFinite(hoverFilm.video.currentTime))
      ?hoverFilm.video.currentTime:null;
    var scrollResume=(!isInstrument&&verticalFilmScrub.si===si&&
      verticalFilmScrub.index===index&&verticalFilmScrub.video&&
      verticalFilmScrub.frameReady&&Number.isFinite(verticalFilmScrub.video.currentTime))
      ?verticalFilmScrub.video.currentTime:0;
    var resume=hoverResume!==null?hoverResume:scrollResume;
    releaseVerticalFilmFrame();
    stopHoverFilm();
    selection.series=si;
    selection.open=true;selection.instrument=Boolean(isInstrument);selection.index=clamp(index,0,SERIES[si].stages.length-1);
    selection.paused=false;selection.scoreInspect=false;
    var overlay=activeOverlay();
    if(!overlay)return;
    overlay.hidden=false;
    scene.classList.add('is-projected');
    if(!selection.instrument)block(si)?.querySelector('[data-fc-card="'+selection.index+'"]')?.classList.add('is-playing');
    else block(si)?.querySelector('[data-fc-instrument-card]')?.classList.add('is-playing');
    document.body.classList.add('fc-modal-open');
    scene.querySelectorAll('.fc-page-heading,.fc-scroll-content').forEach(function(node){node.inert=true;});
    if(!selection.instrument)focusCard(si,index,false);
    else {
      overlay.querySelector('[data-fc-now-title]').textContent=term('moving');
      overlay.querySelector('[data-fc-time-index]').textContent='01';
      overlay.querySelector('[data-fc-total]').textContent=' / 01';
      overlay.querySelector('[data-fc-projection-count]').textContent='INSTRUMENT / 01';
    }
    overlay.querySelector('[data-fc-film]')?.focus({preventScroll:true});
    loadSelected(resume);
  }
  function loadSelected(startAt){
    if(!isLive()||!selection.open)return;
    stopMedia();
    var token=serial,s=current(),i=selection.index,overlay=activeOverlay();
    if(!overlay)return;
    player=overlay.querySelector('[data-fc-film]');
    var video=player,status=overlay.querySelector('[data-fc-film-status]');
    var frame=overlay.querySelector('.fc-film-wrap');
    frame.classList.remove('has-error','has-started');
    status.textContent=i18n('loading');
    selection.lastTime=selection.instrument?0:s.stages[i].start;
    selection.paused=false;syncPlayButton();updateScore(selection.lastTime);
    // Opening a film is an explicit user gesture: enable its authored sound.
    // Hover films remain permanently muted for unobtrusive preview playback.
    video.defaultMuted=false;
    video.muted=selection.muted;
    try{video.volume=1;}catch(_){}
    syncSoundButton();
    video.loop=false;video.controls=false;
    video.preload='auto';video.playsInline=true;
    video.removeAttribute('poster');
    // Match the film's actual encoded aspect ratio. The projection frame
    // and its two-part caption both follow this ratio, so no unused black
    // margins appear beside portrait or landscape footage.
    overlay.style.setProperty('--fc-projection-ratio','1.77778');
    video.addEventListener('loadedmetadata',function(){
      if(token!==serial||!isLive()||!selection.open||player!==video)return;
      if(video.videoWidth>0&&video.videoHeight>0){
        overlay.style.setProperty('--fc-projection-ratio',
          (video.videoWidth/video.videoHeight).toFixed(6));
      }
    },{once:true});
    var initialTime=clamp(Number(startAt)||0,0,1e7),started=false;
    var sourceUrl=selection.instrument?s.assets.film:source(s,i);
    function isCurrent(){return token===serial&&isLive()&&selection.open&&player===video;}
    function startedPlayback(){
      if(!isCurrent()||started)return;
      started=true;frame.classList.add('has-started');
      frame.classList.remove('has-error');status.textContent='';
      selection.paused=false;syncPlayButton();warmFollowing();
    }
    function unsuccessful(){
      if(!isCurrent()||started)return;
      selection.paused=true;syncPlayButton();
      status.textContent=i18n('play')+' ▶';
      video.controls=true; // direct native recovery even when autoplay is blocked
      frame.classList.add('has-started');
    }
    function attemptPlay(){
      if(!isCurrent()||started)return;
      try{
        var playAttempt=video.play();
        if(playAttempt&&typeof playAttempt.then==='function')
          playAttempt.then(startedPlayback).catch(unsuccessful);
        else if(!video.paused)startedPlayback();
      }catch(_){unsuccessful();}
    }
    video.addEventListener('playing',startedPlayback,{once:true});
    if(initialTime>.08){
      video.addEventListener('loadedmetadata',function(){
        if(!isCurrent())return;
        if(Number.isFinite(video.duration)&&video.duration>0){
          try{video.currentTime=Math.min(initialTime,Math.max(0,video.duration-.12));}catch(_){}
        }
      },{once:true});
    }
    video.addEventListener('loadeddata',function(){
      if(isCurrent()&&!started&&video.paused)attemptPlay();
    },{once:true});
    // Start under the click's user activation, rather than waiting for
    // loadedmetadata / canplay, which can be deferred on Safari and Chrome.
    video.src=sourceUrl;
    video.load();
    attemptPlay();
    // An already-active player or a delayed frame both remain recoverable.
  }
  function nextStage(dir) {
    if(!isLive()||!selection.open)return;
    if(selection.instrument){
      selection.paused=true;syncPlayButton();
      activeOverlay()?.querySelector('[data-fc-film-status]')?.replaceChildren(document.createTextNode(i18n('allEnd')));
      return;
    }
    var n=selection.index+dir,s=current();
    if(n<0||n>=s.stages.length){
      if(dir>0){
        selection.paused=true;syncPlayButton();
        activeOverlay().querySelector('[data-fc-film-status]').textContent=i18n('allEnd');
      }
      return;
    }
    var currentBlock=block(selection.series);
    currentBlock?.querySelectorAll('.fc-card.is-playing').forEach(function(card){card.classList.remove('is-playing');});
    selection.index=n;
    currentBlock?.querySelector('[data-fc-card="'+n+'"]')?.classList.add('is-playing');
    focusCard(selection.series,n,true);
    loadSelected();
  }
  function setInspect(open) {
    var overlay=activeOverlay();if(!overlay||!selection.open)return;
    selection.scoreInspect=open;
    var pane=overlay.querySelector('[data-fc-inspection]');
    pane.hidden=!open;
    if(open){
      selection.manualFrame=null;selection.scoreZoom=1;selection.scorePanX=0;selection.scorePanY=0;
      updateInspect();pane.querySelector('button')?.focus({preventScroll:true});
    }else{
      overlay.querySelector('[data-fc-action="inspect"]')?.focus({preventScroll:true});
    }
  }
  function closeProjection() {
    if(!selection.open||!isLive())return;
    stopMedia();
    stopHoverFilm();
    releaseUpcoming();
    var overlay=activeOverlay();
    overlay.querySelector('[data-fc-inspection]').hidden=true;
    overlay.hidden=true;
    overlay.querySelector('.fc-score-cluster')?.classList.remove('is-magnetic');
    selection.open=false;selection.instrument=false;selection.scoreInspect=false;
    scene.classList.remove('is-projected');
    scene.querySelectorAll('.fc-card.is-playing').forEach(function(card){card.classList.remove('is-playing');});
    document.body.classList.remove('fc-modal-open');
    scene.querySelectorAll('.fc-page-heading,.fc-scroll-content').forEach(function(node){node.inert=false;});
    if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});
    else block(selection.series)?.querySelector('[data-fc-card="'+selection.index+'"] button')?.focus({preventScroll:true});
  }
  function nearest(si){
    var rail=railFor(si);if(!rail)return 0;
    var r=rail.getBoundingClientRect(),cx=r.left+r.width/2,best=0,diff=Infinity;
    rail.querySelectorAll('[data-fc-card]').forEach(function(card,i){
      var v=card.getBoundingClientRect(),d=Math.abs((v.left+v.right)/2-cx);
      if(d<diff){best=i;diff=d;}
    });
    return best;
  }
  function wireRail(si){
    var rail=railFor(si),root=block(si);
    if(!rail||!root)return;
    var drag=null,scrollRaf=0,manualMode=false;
    var slider=root.querySelector('[data-fc-slider]');
    function syncRange(){
      if(!slider||document.activeElement===slider||(hoverFilm.followRail&&hoverFilm.si===si))return;
      var max=Math.max(0,rail.scrollWidth-rail.clientWidth);
      slider.value=String(max?Math.round(1000*rail.scrollLeft/max):0);
    }
    // Manual exploration wins over auto-follow until the pointer has
    // completely left the gallery. This prevents hover-enter events from
    // stealing control while the strip is being dragged.
    function claimManualControl(preserveFrame){
      manualMode=true;
      if(hoverFilm.si!==si||hoverFilm.kind!=='film')return;
      // A pending dwell timer or video metadata load must not resume
      // playback underneath a held pointer. Only an already-playing
      // preview can be preserved as a paused frame for click-to-open.
      if(!preserveFrame||!hoverFilm.active){
        stopHoverFilm();
        return;
      }
      stopHoverRailMotion();
      hoverFilm.followRail=false;
      hoverFilm.video?.pause();
    }
    // Trackpad horizontal deltas and touch swipes belong entirely to the
    // browser's native inertial scroller. Vertical mouse wheel stays vertical.
    rail.addEventListener('wheel',function(event){
      if(selection.open)return;
      // Vertical wheel belongs to the page's native scroll timeline.
      // Only intentional sideways movement takes manual gallery ownership.
      var horizontal=event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)+2;
      if(horizontal){
        markVerticalFilmManual(si);
        claimManualControl(false);
        releaseVerticalFilmFrame();
      }
      if(!event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
      event.preventDefault();
      rail.scrollLeft+=event.deltaY*(event.deltaMode===1?22:event.deltaMode===2?rail.clientWidth:1);
    },{passive:false});
    // Mouse drag is a free pixel-wise translation, with no release centring.
    rail.addEventListener('pointerdown',function(event){
      // On iPad a finger-down may lead to ordinary vertical page scrolling.
      // Reserve the manual override for actual horizontal rail movement;
      // the rail's native scroll handler detects that direction.
      if(event.pointerType==='mouse'){
        markVerticalFilmManual(si);
        releaseVerticalFilmFrame();
      }
      if(event.pointerType==='touch'||event.pointerType==='pen'){
        claimManualControl(false);
        return;
      }
      if(event.pointerType!=='mouse'||event.button!==0)return;
      // Stop the moving rail on *press*, before the six-pixel drag threshold.
      // Keep the paused video frame until click vs drag is resolved, so a
      // simple click can still open the full film at the preview timestamp.
      claimManualControl(true);
      drag={pointerId:event.pointerId,x:event.clientX,left:rail.scrollLeft,moved:false};
    });
    rail.addEventListener('pointermove',function(event){
      if(!drag||drag.pointerId!==event.pointerId)return;
      var dx=event.clientX-drag.x;
      if(Math.abs(dx)>6&&!drag.moved){
        drag.moved=true;
        if(hoverFilm.si===si)stopHoverFilm();
        rail.classList.add('is-dragging');
        try{rail.setPointerCapture(event.pointerId);}catch(_){}
      }
      if(drag.moved){
        rail.scrollLeft=drag.left-dx;
        event.preventDefault();
      }
    });
    function finishDrag(event){
      if(!drag||(event?.pointerId!=null&&event.pointerId!==drag.pointerId))return;
      var wasMoved=drag.moved;
      drag=null;
      rail.classList.remove('is-dragging');
      if(wasMoved){
        rail.dataset.fcJustDragged='1';
        window.setTimeout(function(){
          if(rail.isConnected)delete rail.dataset.fcJustDragged;
        },170);
      }
      // Leave manualMode active while the pointer remains over the rail.
      // A fresh pointer exit and re-entry is needed to restart autoplay.
      if(!rail.matches(':hover'))manualMode=false;
      // Intentionally no scrollTo, scroll-snap or alignment on release.
    }
    rail.addEventListener('pointerup',finishDrag);
    rail.addEventListener('pointercancel',finishDrag);
    rail.addEventListener('lostpointercapture',finishDrag);
    rail.addEventListener('click',function(event){
      if(rail.dataset.fcJustDragged){event.preventDefault();event.stopPropagation();}
    },true);
    // Hover can magnify/play a single card after a short, deliberate rest.
    root.querySelectorAll('.fc-card').forEach(function(card){
      var index=Number(card.dataset.fcCard);
      card.addEventListener('pointerenter',function(event){
        if(event.pointerType!=='mouse'||drag||manualMode||selection.open||
           (hoverFilm.followRail&&hoverFilm.si===si))return;
        // Intentional dwell: no instant play when a moving gallery passes
        // beneath the pointer. Pressing anywhere always takes control.
        startHoverFilm(card,si,index,1000);
      });
      card.addEventListener('pointerleave',function(){
        if(hoverFilm.card!==card)return;
        // Dwell is valid only while this particular card is still hovered.
        // Once playback is active, allow the moving film to drift freely.
        if(!hoverFilm.active){stopHoverFilm();return;}
        if(!hoverFilm.followRail)scheduleHoverStop(600);
      });
      card.addEventListener('pointermove',function(event){
        // A stationary cursor can remain over the card after the user stops
        // scrolling. The next deliberate movement restores 1s hover playback.
        if(event.pointerType!=='mouse'||drag||manualMode||selection.open||
           hoverFilm.card||Date.now()-verticalFilmLastPageScroll<700)return;
        startHoverFilm(card,si,index,1000);
      });
      card.addEventListener('focusin',function(event){
        if(!manualMode&&event.target.matches('.fc-card-button'))
          startHoverFilm(card,si,index,1000,{fromFocus:true});
      });
      card.addEventListener('focusout',function(){
        if(hoverFilm.card===card)stopHoverFilm();
      });
    });
    rail.addEventListener('scroll',function(){
      if(isVerticalFilmRailWrite(si))return;
      if(!(hoverFilm.followRail&&hoverFilm.si===si)){
        markVerticalFilmManual(si);
        // Horizontal touch swipes or free wheel navigation take over the
        // strip and discard the independent scroll-seek video decoder.
        releaseVerticalFilmFrame();
      }
      if(hoverFilm.card?.closest('.fc-rail')===rail&&!hoverFilm.followRail&&!hoverFilm.scrubbing&&!hoverFilm.sliderHover&&!(manualMode&&drag&&!drag.moved))stopHoverFilm();
      if(hoverFilm.followRail&&hoverFilm.si===si)return;
      if(!scrollRaf)scrollRaf=requestAnimationFrame(function(){
        scrollRaf=0;
        syncRange();
        var closest=nearest(si);
        if(selection.focus[si]!==closest)focusCard(si,closest,false);
        scoreFromRail(si);
      });
      // Manual scrolling does not re-trigger autoplay on idle. A fresh
      // hover after exiting the rail is required to resume the sequence.
    },{passive:true});
    rail.addEventListener('pointerleave',function(){
      if(!drag)manualMode=false;
      if(hoverFilm.si===si&&!hoverFilm.sliderHover&&!hoverFilm.scrubbing)
        scheduleHoverStop(380);
    });
    if(slider){
      function finishPreviewScrub(){
        if(hoverFilm.si!==si||hoverFilm.kind!=='film'||!hoverFilm.scrubbing)return;
        hoverFilm.scrubbing=false;
        if(hoverFilm.followRail)followHoverFilm();
        // Continue the silent inline film from the exact sought frame.
        var film=hoverFilm.video;
        if(film?.paused && film.readyState>=1){
          var promise=film.play();
          if(promise?.catch)promise.catch(function(){});
        }
        if(!hoverFilm.sliderHover)scheduleHoverStop(550);
      }
      slider.addEventListener('pointerenter',function(){
        if(hoverFilm.si!==si||hoverFilm.kind!=='film'||!hoverFilm.card)return;
        clearTimeout(hoverFilm.leaveTimer);hoverFilm.leaveTimer=0;
        hoverFilm.sliderHover=true;
      });
      slider.addEventListener('pointerleave',function(){
        if(hoverFilm.si!==si||hoverFilm.kind!=='film'||!hoverFilm.card)return;
        hoverFilm.sliderHover=false;
        if(!hoverFilm.scrubbing)scheduleHoverStop(550);
      });
      slider.addEventListener('pointerdown',function(){
        markVerticalFilmManual(si);
        releaseVerticalFilmFrame();
        if(hoverFilm.si!==si||hoverFilm.kind!=='film'||!hoverFilm.card)return;
        clearTimeout(hoverFilm.leaveTimer);hoverFilm.leaveTimer=0;
        hoverFilm.scrubbing=true;hoverFilm.sliderHover=true;
        hoverFilm.video?.pause();
      });
      slider.addEventListener('pointerup',finishPreviewScrub);
      slider.addEventListener('pointercancel',finishPreviewScrub);
      slider.addEventListener('input',function(event){
        markVerticalFilmManual(si);
        releaseVerticalFilmFrame();
        var at=SERIES[si].endTime*clamp(Number(event.target.value)/1000,0,1);
        if(seekHoverFilmByTime(si,at))return;
        // No active preview: preserve the freely scrolling card gallery.
        if(hoverFilm.card?.closest('.fc-rail')===rail)stopHoverFilm();
        var max=Math.max(0,rail.scrollWidth-rail.clientWidth);
        rail.scrollLeft=max*Number(event.target.value)/1000;
        scoreFromRail(si);
      });
      slider.addEventListener('change',function(){
        if(hoverFilm.si===si&&hoverFilm.kind==='film'){
          finishPreviewScrub();
          return;
        }
        syncRange();
      });
    }
    rail.addEventListener('keydown',function(event){
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
        markVerticalFilmManual(si);
        releaseVerticalFilmFrame();
      }
      if(event.key==='ArrowRight'){focusCard(si,selection.focus[si]+1,true);event.preventDefault();}
      else if(event.key==='ArrowLeft'){focusCard(si,selection.focus[si]-1,true);event.preventDefault();}
      else if(event.key==='Enter'){select(si,selection.focus[si]);event.preventDefault();}
    });
    syncRange();
  }
  function wireOverlay(si) {
    var overlay=scene.querySelector('[data-fc-projection="'+si+'"]');
    var video=overlay.querySelector('[data-fc-film]');
    video.addEventListener('timeupdate',function(){
      if(selection.open&&selection.series===si)progress();
    });
    video.addEventListener('ended',function(){
      if(selection.open&&selection.series===si)nextStage(1);
    });
    video.addEventListener('error',function(){
      if(!selection.open||selection.series!==si||video!==player)return;
      overlay.querySelector('[data-fc-film-status]').textContent=i18n('missing');
      overlay.querySelector('.fc-film-wrap').classList.add('has-error','has-started');
      video.controls=true;
      selection.paused=true;syncPlayButton();
    });
    // Folly II intentionally has no modal score cluster: its notation
    // lives beneath the film strip. Do not let an absent optional control
    // abort every later chapter initializer (including vertical scroll).
    var cluster=overlay.querySelector('.fc-score-cluster');
    if(cluster){
      cluster.addEventListener('pointerenter',function(){
        if(window.matchMedia('(hover:hover)').matches)cluster.classList.add('is-magnetic');
      });
      cluster.addEventListener('pointerleave',function(){
        cluster.classList.remove('is-magnetic');
        cluster.style.setProperty('--fc-magnet-x','0px');
        cluster.style.setProperty('--fc-magnet-y','0px');
      });
      cluster.addEventListener('pointermove',function(ev){
        if(!cluster.classList.contains('is-magnetic'))return;
        var r=cluster.getBoundingClientRect();
        cluster.style.setProperty('--fc-magnet-x',(((ev.clientX-r.left)/r.width-.5)*9).toFixed(1)+'px');
        cluster.style.setProperty('--fc-magnet-y',(((ev.clientY-r.top)/r.height-.5)*8).toFixed(1)+'px');
      },{passive:true});
    }
    var lever=overlay.querySelector('[data-fc-inspect-lever]');
    if(lever)lever.addEventListener('input',function(){
      if(selection.series!==si)return;
      selection.manualFrame=Number(lever.value);
      if(si===0){
        showScoreInspectFrame(overlay,0,selection.manualFrame);
      }else{
        showScoreInspectFrame(overlay,1,selection.manualFrame);
      }
    });
    overlay.querySelectorAll('.fc-inspection [data-fc-drag-wing]').forEach(function(wing){
      var wi=Number(wing.dataset.fcDragWing),start=null,deg=[0,120,-120][wi]*Math.PI/180;
      wing.addEventListener('pointerdown',function(ev){
        if(ev.pointerType==='mouse'&&ev.button!==0)return;
        start={id:ev.pointerId,x:ev.clientX,y:ev.clientY,angle:selection.folds[wi]};
        try{wing.setPointerCapture?.(ev.pointerId);}catch(_){}
        ev.preventDefault();
      });
      wing.addEventListener('pointermove',function(ev){
        if(!start||ev.pointerId!==start.id)return;
        var dx=ev.clientX-start.x,dy=ev.clientY-start.y;
        selection.folds[wi]=clamp(start.angle+(dx*Math.sin(deg)-dy*Math.cos(deg))*.8,0,180);
        updateInspect();ev.preventDefault();
      });
      var finish=function(ev){
        if(!start||(ev.pointerId!=null&&ev.pointerId!==start.id))return;
        selection.folds[wi]=selection.folds[wi]>=90?180:0;start=null;updateInspect();
      };
      wing.addEventListener('pointerup',finish);
      wing.addEventListener('pointercancel',finish);
    });
    var body=overlay.querySelector('.fc-inspection-body'),pan=null;
    body.addEventListener('pointerdown',function(ev){
      if(ev.target.closest('button,input,[data-fc-drag-wing]'))return;
      pan={id:ev.pointerId,x:ev.clientX,y:ev.clientY,px:selection.scorePanX,py:selection.scorePanY};
      try{body.setPointerCapture?.(ev.pointerId);}catch(_){}
    });
    body.addEventListener('pointermove',function(ev){
      if(!pan||ev.pointerId!==pan.id)return;
      selection.scorePanX=pan.px+ev.clientX-pan.x;
      selection.scorePanY=pan.py+ev.clientY-pan.y;updateInspect();
    });
    body.addEventListener('pointerup',function(){pan=null;});
    body.addEventListener('pointercancel',function(){pan=null;});
  }
  function wireInstrument(si){
    var card=block(si)?.querySelector('[data-fc-instrument-card]');
    if(!card)return;
    card.addEventListener('pointerenter',function(event){
      if(event.pointerType==='mouse'&&!selection.open)startHoverFilm(card,si,0,550);
    });
    card.addEventListener('pointerleave',function(){
      if(hoverFilm.card===card)stopHoverFilm();
    });
    card.addEventListener('focusin',function(){
      if(!selection.open)startHoverFilm(card,si,0,850);
    });
    card.addEventListener('focusout',function(){
      if(hoverFilm.card===card)stopHoverFilm();
    });
  }
  function wireInlineScore(si){
    var score=block(si)?.querySelector('[data-fc-inline-score]');
    if(!score)return;
    if(si===0){
      var knob=score.querySelector('.fc-mechanical-v2-knob');
      var sheet=score.querySelector('[data-fc-mechanical-sheet]');
      if(knob&&sheet){
        var activePointer=null,dragBounds=null,pendingY=null,dragFrame=0;
        var syncKnob=function(y){
          if(!dragBounds)return;
          // Geometry matches Ruin Archive's authored 14.55%→︎6.80%,
          // with the film mapped in reverse (frame 15→︎frame 01).
          var bottom=dragBounds.top+dragBounds.height*MECHANICAL_CFG.knobBottom/100;
          var top=dragBounds.top+dragBounds.height*MECHANICAL_CFG.knobTop/100;
          var stageProgress=clamp((bottom-y)/Math.max(1,bottom-top),0,1);
          seekFilmFromScore(0,SERIES[0].endTime*(1-stageProgress));
        };
        var flushKnob=function(){dragFrame=0;if(pendingY!==null){syncKnob(pendingY);pendingY=null;}};
        knob.addEventListener('pointerdown',function(ev){
          if(ev.pointerType==='mouse'&&ev.button!==0)return;
          activePointer=ev.pointerId;
          dragBounds=sheet.getBoundingClientRect();
          pendingY=ev.clientY;
          try{knob.setPointerCapture(ev.pointerId);}catch(_){}
          knob.classList.add('is-dragging');
          flushKnob();ev.preventDefault();ev.stopPropagation();
        });
        knob.addEventListener('pointermove',function(ev){
          if(ev.pointerId!==activePointer)return;
          pendingY=ev.clientY;
          if(!dragFrame)dragFrame=requestAnimationFrame(flushKnob);
          ev.preventDefault();ev.stopPropagation();
        });
        var endKnob=function(ev){
          if(ev.pointerId!==activePointer)return;
          if(dragFrame){cancelAnimationFrame(dragFrame);dragFrame=0;}
          flushKnob();
          activePointer=null;dragBounds=null;
          knob.classList.remove('is-dragging');
          ev.stopPropagation();
        };
        knob.addEventListener('pointerup',endKnob);
        knob.addEventListener('pointercancel',endKnob);
        knob.addEventListener('lostpointercapture',function(){activePointer=null;dragBounds=null;knob.classList.remove('is-dragging');});
        knob.addEventListener('keydown',function(ev){
          var delta={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[ev.key];
          var frame=sourceScoreFrame(inlineTime[0]/SERIES[0].endTime);
          if(delta!=null)frame=clamp(frame+delta,1,15);
          else if(ev.key==='Home')frame=1;
          else if(ev.key==='End')frame=15;
          else return;
          seekFilmFromScore(0,SERIES[0].endTime*(15-frame)/14);
          ev.preventDefault();ev.stopPropagation();
        });
      }
    }
    if(si===1){
      var diagonal=score.querySelector('[data-fc-score2-diagonal]');
      var whiteRing=diagonal?.querySelector('[data-fc-score2-handle]');
      if(diagonal&&whiteRing){
        var held=null,waiting=null,raf=0;
        function atPointer(event){
          var bounds=diagonal.getBoundingClientRect();
          // Orthogonal projection onto the actual dashed line, so horizontal,
          // vertical and diagonal hand movements give the same physical travel.
          var ax=bounds.left+bounds.width*(22/260);
          var ay=bounds.top+bounds.height*(22/160);
          var dx=bounds.width*(216/260),dy=bounds.height*(116/160);
          var along=((event.clientX-ax)*dx+(event.clientY-ay)*dy)/
            Math.max(1,dx*dx+dy*dy);
          seekFilmFromScore(1,SERIES[1].endTime*clamp(along,0,1));
        }
        function flush(){raf=0;if(waiting){atPointer(waiting);waiting=null;}}
        whiteRing.addEventListener('pointerdown',function(event){
          if(event.pointerType==='mouse'&&event.button!==0)return;
          held=event.pointerId;
          waiting={clientX:event.clientX,clientY:event.clientY};
          whiteRing.classList.add('is-dragging');
          try{whiteRing.setPointerCapture(event.pointerId);}catch(_){}
          flush();event.preventDefault();event.stopPropagation();
        });
        whiteRing.addEventListener('pointermove',function(event){
          if(event.pointerId!==held)return;
          waiting={clientX:event.clientX,clientY:event.clientY};
          if(!raf)raf=requestAnimationFrame(flush);
          event.preventDefault();event.stopPropagation();
        });
        function finish(event){
          if(held!==event.pointerId)return;
          if(raf){cancelAnimationFrame(raf);raf=0;}
          flush();
          held=null;whiteRing.classList.remove('is-dragging');
          event.stopPropagation();
        }
        whiteRing.addEventListener('pointerup',finish);
        whiteRing.addEventListener('pointercancel',finish);
        whiteRing.addEventListener('lostpointercapture',function(){
          held=null;waiting=null;
          if(raf){cancelAnimationFrame(raf);raf=0;}
          whiteRing.classList.remove('is-dragging');
        });
        whiteRing.addEventListener('keydown',function(event){
          var change={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[event.key];
          var step=sourceScore2Frame(inlineTime[1]/SERIES[1].endTime);
          if(change!=null)step=clamp(step+change,1,FILES_II.length);
          else if(event.key==='Home')step=1;
          else if(event.key==='End')step=FILES_II.length;
          else return;
          seekFilmFromScore(1,SERIES[1].endTime*(step-1)/(FILES_II.length-1));
          event.preventDefault();event.stopPropagation();
        });
      }
    }
    var cluster=score.querySelector('.fc-score-cluster');
    if(cluster){
      cluster.addEventListener('pointerenter',function(ev){
        if(window.matchMedia('(hover:hover)').matches)cluster.classList.add('is-magnetic');
      });
      cluster.addEventListener('pointerleave',function(){
        cluster.classList.remove('is-magnetic');
        cluster.style.setProperty('--fc-magnet-x','0px');
        cluster.style.setProperty('--fc-magnet-y','0px');
      });
      cluster.addEventListener('pointermove',function(ev){
        if(!cluster.classList.contains('is-magnetic'))return;
        var box=cluster.getBoundingClientRect();
        cluster.style.setProperty('--fc-magnet-x',(((ev.clientX-box.left)/box.width-.5)*10).toFixed(2)+'px');
        cluster.style.setProperty('--fc-magnet-y',(((ev.clientY-box.top)/box.height-.5)*9).toFixed(2)+'px');
      },{passive:true});
    }
    // The expanded score inherits viewer-style zoom and gentle hand panning.
    var device=score.querySelector('.fc-inline-score-device'),panGesture=null;
    device.addEventListener('wheel',function(event){
      if(expandedScore!==si)return;
      if(!event.ctrlKey && !event.metaKey)return;
      event.preventDefault();
      scoreScale[si]=clamp(scoreScale[si]*(event.deltaY<0?1.10:1/1.10),.72,3.6);
      updateInlineScore(si,inlineTime[si]);
    },{passive:false});
    device.addEventListener('pointerdown',function(event){
      if(expandedScore!==si)return;
      if(event.pointerType==='mouse'&&event.button!==0)return;
      if(event.target.closest('button,.fc-mechanical-lever,[data-fc-drag-wing]'))return;
      panGesture={id:event.pointerId,x:event.clientX,y:event.clientY,px:scorePan[si][0],py:scorePan[si][1]};
      try{device.setPointerCapture(event.pointerId);}catch(_){}
    });
    device.addEventListener('pointermove',function(event){
      if(!panGesture||panGesture.id!==event.pointerId)return;
      scorePan[si]=[
        clamp(panGesture.px+event.clientX-panGesture.x,-290,290),
        clamp(panGesture.py+event.clientY-panGesture.y,-240,240)
      ];
      updateInlineScore(si,inlineTime[si]);
    });
    device.addEventListener('pointerup',function(){panGesture=null;});
    device.addEventListener('pointercancel',function(){panGesture=null;});
    // Score II is display-only: touching, swiping or tapping the artwork must
    // never seek the film. The dedicated diagonal handle remains its sole
    // inline score-time input (with its own pointer and keyboard support).
    // Folly I: drag the small knob along its guide; the authored fifteen
    // frames and two-stage large ring then follow the same rail timeline.
    var lever=score.querySelector('.fc-mechanical-notation .fc-mechanical-lever');
    if(lever){
      var dragging=-1;
      var seekLever=function(event){
        var rect=lever.getBoundingClientRect();
        var y=(event.clientY-rect.top)/Math.max(1,rect.height);
        var ratio=clamp((y-.15)/.70,0,1);
        seekFilmFromScore(si,SERIES[si].endTime*ratio);
      };
      lever.addEventListener('pointerdown',function(event){
        if(event.pointerType==='mouse'&&event.button!==0)return;
        dragging=event.pointerId;
        try{lever.setPointerCapture(event.pointerId);}catch(_){}
        seekLever(event);event.preventDefault();
      });
      lever.addEventListener('pointermove',function(event){
        if(dragging!==event.pointerId)return;
        seekLever(event);event.preventDefault();
      });
      var end=function(event){if(dragging===event.pointerId)dragging=-1;};
      lever.addEventListener('pointerup',end);
      lever.addEventListener('pointercancel',end);
      lever.addEventListener('lostpointercapture',function(){dragging=-1;});
    }
    // With the HUD switched on, its paired pointers can also scrub the film
    // from within the score itself. The underlying folded artwork stays put.
    var needles=score.querySelector('.fc-score-hud .fc-radial-needles');
    if(needles){
      var needleGesture=null;
      function seekNeedle(ev){
        var rect=needles.getBoundingClientRect();
        var ratio=clamp((ev.clientX-rect.left)/Math.max(1,rect.width),0,1);
        seekFilmFromScore(si,SERIES[si].endTime*ratio);
      }
      needles.addEventListener('pointerdown',function(ev){
        if(score.dataset.fcPointers!=='on')return;
        if(ev.pointerType==='mouse'&&ev.button!==0)return;
        needleGesture=ev.pointerId;
        try{needles.setPointerCapture(ev.pointerId);}catch(_){}
        seekNeedle(ev);ev.preventDefault();
      });
      needles.addEventListener('pointermove',function(ev){
        if(needleGesture!==ev.pointerId)return;
        seekNeedle(ev);ev.preventDefault();
      });
      var endNeedle=function(ev){if(needleGesture===ev.pointerId)needleGesture=null;};
      needles.addEventListener('pointerup',endNeedle);
      needles.addEventListener('pointercancel',endNeedle);
      needles.addEventListener('lostpointercapture',function(){needleGesture=null;});
    }
    // Folly II: three authored hinged wings remain independently draggable.
    score.querySelectorAll(si===1?'.fc-f2-no-legacy-wing-wiring':'.fc-score-shadow [data-fc-drag-wing]').forEach(function(wing){
      var wi=Number(wing.dataset.fcDragWing),gesture=null;
      wing.addEventListener('pointerdown',function(event){
        if(event.pointerType==='mouse'&&event.button!==0)return;
        var angles=manualWings[si] || [0,0,0];
        gesture={id:event.pointerId,startY:event.clientY,startX:event.clientX,start:angles[wi]};
        manualWings[si]=angles.slice();
        try{wing.setPointerCapture(event.pointerId);}catch(_){}
        event.preventDefault();
      });
      wing.addEventListener('pointermove',function(event){
        if(!gesture||gesture.id!==event.pointerId)return;
        var displacement=(gesture.startY-event.clientY)*.78+(event.clientX-gesture.startX)*.32;
        manualWings[si][wi]=clamp(gesture.start+displacement,0,180);
        // Use the original score's hinge schedule to return to the same
        // point in film time, not a fabricated stage interpretation.
        var rank=[2,1,0].indexOf(wi);
        var t=2.5+rank*.432+(manualWings[si][wi]/180)*.720;
        seekFilmFromScore(si,t,{keepWings:true});
        event.preventDefault();
      });
      var finish=function(event){
        if(!gesture||gesture.id!==event.pointerId)return;
        manualWings[si][wi]=manualWings[si][wi]>92?180:0;
        var rank=[2,1,0].indexOf(wi);
        var t=2.5+rank*.432+(manualWings[si][wi]/180)*.720;
        gesture=null;
        seekFilmFromScore(si,t,{keepWings:true});
      };
      wing.addEventListener('pointerup',finish);
      wing.addEventListener('pointercancel',finish);
    });
  }
  var imageSwapStates=new Map(),imageSwapObserver=null,imageSwapFallback=null;
  // Photograph switches must work even if a later, unrelated score/video
  // setup fails. Recover state from the real DOM instead of requiring a
  // global initialization step to have run successfully.
  function imageSwapStateFor(root){
    if(!root)return null;
    var found=imageSwapStates.get(root);
    if(found)return found;
    var faces=root.querySelectorAll('[data-fc-swap-face]');
    if(!faces.length)return null;
    var current=Number(root.dataset.fcActive);
    if(!Number.isInteger(current)||current<0||current>=faces.length)current=0;
    found={root:root,active:current,visible:false,timer:0,fade:0,
      copyTimer:0,copyFrame:0};
    imageSwapStates.set(root,found);
    return found;
  }
  function resetSwapTimer(state){
    if(!state)return;
    clearTimeout(state.timer);
    state.timer=0;
    if(!state.visible || document.hidden || !state.root.isConnected)return;
    // The clock starts only on entry to the viewport (or manual switch).
    state.timer=window.setTimeout(function(){
      state.timer=0;
      if(!state.visible || document.hidden || !state.root.isConnected)return;
      advanceSwap(state,1);
    },6000);
  }
  // First let the old caption recede; only then reveal the matching note.
  // Match a caption to the PAINTED photograph, not the larger 16:9
  // container. object-fit: contain can leave vacant space at its right edge.
  var photoReadingCleanup=null;
  function contentBoundsForContainedImage(img){
    var box=img.getBoundingClientRect();
    var width=box.width,height=box.height;
    var actualWidth=width,actualHeight=height;
    if(img.naturalWidth>0&&img.naturalHeight>0&&width>0&&height>0){
      var ratio=Math.min(width/img.naturalWidth,height/img.naturalHeight);
      actualWidth=img.naturalWidth*ratio;
      actualHeight=img.naturalHeight*ratio;
    }
    return {right:box.left+actualWidth,bottom:box.top+(height-actualHeight)/2+actualHeight};
  }
  function alignPhotoAside(root){
    if(!root)return;
    if(window.innerWidth<=1200){
      ['--fc-caption-left','--fc-caption-top','--fc-photo-min-height'].forEach(function(k){root.style.removeProperty(k);});
      return;
    }
    var frame=root.querySelector('[data-fc-swap-face="'+root.dataset.fcActive+'"] img');
    var aside=root.querySelector('.fc-asset-aside');
    var photoColumn=root.querySelector('.fc-photo-column');
    if(!frame||!aside||!photoColumn)return;
    var box=root.getBoundingClientRect(),painted=contentBoundsForContainedImage(frame);
    var left=Math.max(0,painted.right-box.left+50);
    var top=Math.max(0,painted.bottom-box.top+35);
    root.style.setProperty('--fc-caption-left',left.toFixed(1)+'px');
    root.style.setProperty('--fc-caption-top',top.toFixed(1)+'px');
    root.style.setProperty('--fc-photo-min-height',Math.ceil(Math.max(photoColumn.offsetHeight,top+aside.scrollHeight+20))+'px');
  }
  function alignInstrumentAside(layout){
    if(!layout)return;
    if(window.innerWidth<=1200){
      ['--fc-instrument-caption-left','--fc-instrument-caption-top','--fc-instrument-min-height'].forEach(function(k){layout.style.removeProperty(k);});
      return;
    }
    var frame=layout.querySelector('.fc-instrument-card .fc-frame');
    var card=layout.querySelector('.fc-instrument-card');
    var aside=layout.querySelector('.fc-instrument-description');
    if(!frame||!card||!aside)return;
    var box=layout.getBoundingClientRect(),image=frame.getBoundingClientRect();
    var left=Math.max(0,image.right-box.left+50),top=Math.max(0,image.bottom-box.top+35);
    layout.style.setProperty('--fc-instrument-caption-left',left.toFixed(1)+'px');
    layout.style.setProperty('--fc-instrument-caption-top',top.toFixed(1)+'px');
    layout.style.setProperty('--fc-instrument-min-height',Math.ceil(Math.max(card.offsetHeight,top+aside.scrollHeight+20))+'px');
  }
  function setupPhotoReadingLayout(){
    if(photoReadingCleanup){photoReadingCleanup();photoReadingCleanup=null;}
    if(!isLive())return;
    var photos=Array.from(scene.querySelectorAll('[data-fc-swap]'));
    var instruments=Array.from(scene.querySelectorAll('.fc-instrument-layout'));
    var images=photos.flatMap(function(root){return Array.from(root.querySelectorAll('.fc-artifact-image img'));});
    var frame=0,disposed=false;
    function update(){
      frame=0;
      if(disposed||!isLive())return;
      photos.forEach(alignPhotoAside);
      instruments.forEach(alignInstrumentAside);
    }
    function schedule(){if(!disposed&&!frame)frame=requestAnimationFrame(update);}
    images.forEach(function(img){img.addEventListener('load',schedule);});
    window.addEventListener('resize',schedule,{passive:true});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(schedule);
    photoReadingCleanup=function(){
      disposed=true;
      if(frame)cancelAnimationFrame(frame);
      images.forEach(function(img){img.removeEventListener('load',schedule);});
      window.removeEventListener('resize',schedule);
    };
    schedule();
  }
  function crossfadeImageCopy(state,next){
    var panels=Array.from(state.root.querySelectorAll('[data-fc-meta-face],[data-fc-aside-face]'));
    clearTimeout(state.copyTimer);
    if(state.copyFrame)cancelAnimationFrame(state.copyFrame);
    state.copyTimer=0;state.copyFrame=0;
    panels.forEach(function(panel){
      panel.classList.remove('is-copy-entering');
      if(!panel.hidden)panel.classList.add('is-copy-leaving');
    });
    state.copyTimer=window.setTimeout(function(){
      state.copyTimer=0;
      panels.forEach(function(panel){
        var selected=Number(panel.dataset.fcMetaFace??panel.dataset.fcAsideFace)===next;
        panel.hidden=!selected;
        panel.classList.remove('is-copy-leaving');
        panel.classList.toggle('is-copy-entering',selected);
      });
      alignPhotoAside(state.root);
      // Force the 0-opacity entry state to be laid out before animating in.
      panels.forEach(function(panel){if(!panel.hidden)void panel.offsetHeight;});
      state.copyFrame=requestAnimationFrame(function(){
        state.copyFrame=0;
        panels.forEach(function(panel){
          if(!panel.hidden)panel.classList.remove('is-copy-entering');
        });
      });
    },window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:330);
  }
  function advanceSwap(state,step){
    if(!state || !state.root.isConnected)return;
    var count=state.root.querySelectorAll('[data-fc-swap-face]').length;
    if(count<2)return;
    var next=((state.active+step)%count+count)%count;
    if(next===state.active){resetSwapTimer(state);return;}
    var oldFace=state.root.querySelector('[data-fc-swap-face="'+state.active+'"]');
    var nextFace=state.root.querySelector('[data-fc-swap-face="'+next+'"]');
    if(!oldFace||!nextFace)return;
    // Hidden lazy images need an explicit request before the crossfade.
    var upcoming=nextFace.querySelector('img');
    if(upcoming){
      upcoming.loading='eager';
      if(upcoming.decode)upcoming.decode().catch(function(){});
    }
    clearTimeout(state.fade);
    [oldFace,nextFace].forEach(function(face){face.classList.remove('is-fading');});
    oldFace.classList.add('is-fading');
    oldFace.classList.remove('is-current');
    oldFace.setAttribute('aria-hidden','true');
    nextFace.classList.add('is-current');
    nextFace.setAttribute('aria-hidden','false');
    state.active=next;
    state.root.dataset.fcActive=String(next);
    state.root.querySelectorAll('.fc-swap-option').forEach(function(dot,index){
      var active=index===next;
      dot.classList.toggle('is-active',active);
      dot.setAttribute('aria-pressed',String(active));
    });
    crossfadeImageCopy(state,next);
    state.fade=window.setTimeout(function(){
      oldFace.classList.remove('is-fading');
      state.fade=0;
    },1650);
    resetSwapTimer(state);
  }
  function setSwapVisible(state,visible){
    if(!state || state.visible===visible)return;
    state.visible=visible;
    if(visible)resetSwapTimer(state);
    else{clearTimeout(state.timer);state.timer=0;}
  }
  function clearImageSwaps(){
    if(imageSwapObserver){imageSwapObserver.disconnect();imageSwapObserver=null;}
    if(imageSwapFallback){
      window.removeEventListener('scroll',imageSwapFallback);
      window.removeEventListener('resize',imageSwapFallback);
      imageSwapFallback=null;
    }
    imageSwapStates.forEach(function(state){
      clearTimeout(state.timer);
      clearTimeout(state.fade);
      clearTimeout(state.copyTimer);
      if(state.copyFrame)cancelAnimationFrame(state.copyFrame);
    });
    imageSwapStates.clear();
    document.removeEventListener('visibilitychange',onImageSwapVisibility);
  }
  function onImageSwapVisibility(){
    if(document.hidden){
      imageSwapStates.forEach(function(state){clearTimeout(state.timer);state.timer=0;});
    }else{
      imageSwapStates.forEach(function(state){if(state.visible)resetSwapTimer(state);});
    }
  }
  function initializeImageSwaps(){
    clearImageSwaps();
    if(!isLive())return;
    var frames=scene.querySelectorAll('[data-fc-swap]');
    frames.forEach(function(el){
      imageSwapStateFor(el);
    });
    if('IntersectionObserver' in window){
      imageSwapObserver=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          var state=imageSwapStateFor(entry.target);
          if(state)setSwapVisible(state,entry.isIntersecting);
        });
      },{root:null,rootMargin:'130px 0px',threshold:[0,.01]});
      frames.forEach(function(el){imageSwapObserver.observe(el);});
    }else{
      var check=function(){
        frames.forEach(function(el){
          var r=el.getBoundingClientRect();
          var area=Math.max(1,r.height);
          var visible=Math.max(0,Math.min(r.bottom,window.innerHeight)-Math.max(r.top,0));
          setSwapVisible(imageSwapStateFor(el),visible/area>=.02);
        });
      };
      imageSwapFallback=check;
      window.addEventListener('scroll',check,{passive:true});
      window.addEventListener('resize',check,{passive:true});
      check();
    }
    document.addEventListener('visibilitychange',onImageSwapVisibility);
  }
  // v27 · A single vertical hand-off, like advancing a short video.
  // Normal scrolling remains native everywhere except the short boundary.
  // The two works stay mounted in ONE document: nothing is replaced.
  // Page shadows follow native scrolling only. There is deliberately NO
  // preventDefault, scrollTo, lock timer, artificial inertia or snap logic.
  var pageShadeCleanup=null;
  function wireChapterShadows(){
    if(pageShadeCleanup){pageShadeCleanup();pageShadeCleanup=null;}
    if(!scene)return;
    var first=scene.querySelector('[data-fc-chapter-page="0"]');
    var second=scene.querySelector('[data-fc-chapter-page="1"]');
    var shadowA=first?.querySelector('[data-fc-page-shadow="0"]');
    var shadowB=second?.querySelector('[data-fc-page-shadow="1"]');
    if(!first||!second||!shadowA||!shadowB)return;
    var frame=0,closed=false;
    function paint(){
      frame=0;
      if(closed||!isLive())return;
      var viewport=window.innerHeight||document.documentElement.clientHeight||1;
      var edge=second.getBoundingClientRect().top;
      // 0 = next page is still below the screen, deep in shadow.
      // 1 = next page has arrived; its shadow leaves it and settles
      // gently onto the preceding page.
      var start=viewport*.94,end=viewport*.08;
      var progress=clamp((start-edge)/Math.max(1,start-end),0,1);
      shadowA.style.opacity=(.37*progress).toFixed(3);
      shadowB.style.opacity=(.46*(1-progress)).toFixed(3);
      scene.style.setProperty('--fc-page-turn-progress',progress.toFixed(4));
      var showing=progress>.5?1:0;
      scene.dataset.fcReadingPage=String(showing);
    }
    function schedule(){if(!closed&&!frame)frame=requestAnimationFrame(paint);}
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    pageShadeCleanup=function(){
      closed=true;
      if(frame)cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
    };
    schedule();
  }
  // A restrained, two-gesture elastic boundary: an inertial first pass
  // cannot silently carry the reader into Folly II. A second intentional
  // gesture, or clicking the invitation, releases the next reading page.
  var chapterThresholdCleanup=null,chapterThresholdRelease=false;
  function enterNextFolly(){
    // A direct chapter jump should not defer Score II's compressed frames.
    warmScoreFrames(1);
    chapterThresholdRelease=true;
    var next=scene?.querySelector('[data-fc-chapter-page="1"]');
    if(next){
      next.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    }
  }
  function wireChapterThreshold(){
    if(chapterThresholdCleanup){chapterThresholdCleanup();chapterThresholdCleanup=null;}
    var gate=scene?.querySelector('[data-fc-chapter-threshold]');
    if(!gate)return;
    // Native page momentum and proximity scroll-snap now provide the pause.
    // No wheel interception, no forced scrollTo, no vertical position reset.
    // The elastic feeling belongs to the invitation only; it never takes
    // ownership of the browser's native scroll position.
    var raf=0,quiet=0,closed=false,wasVisible=false,lastTop=null;
    chapterThresholdRelease=false;
    function paint(){
      raf=0;
      if(closed||!isLive())return;
      var rect=gate.getBoundingClientRect();
      var vh=window.innerHeight||700;
      var visible=rect.bottom>vh*.10&&rect.top<vh*.94;
      if(!visible){
        if(wasVisible){gate.classList.remove('is-pulling');gate.style.setProperty('--fc-gate-pull','0');}
        wasVisible=false;lastTop=null;
        return;
      }
      wasVisible=true;
      // A soft elastic displacement only while the native scroller moves.
      // High-velocity input is capped so the artwork cannot shake or stutter.
      var dy=lastTop===null?0:lastTop-rect.top;
      lastTop=rect.top;
      var progress=clamp((vh*.78-rect.top)/Math.max(1,rect.height-vh*.16),0,1);
      var travel=Math.sin(progress*Math.PI);
      var pull=clamp(travel*.66+Math.abs(dy)*.012,0,.90);
      gate.style.setProperty('--fc-gate-pull',pull.toFixed(3));
      gate.classList.add('is-pulling');
      gate.classList.toggle('is-armed',progress>.55);
      clearTimeout(quiet);
      quiet=window.setTimeout(function(){
        if(closed)return;
        gate.classList.remove('is-pulling');
        gate.style.setProperty('--fc-gate-pull','0');
        lastTop=null;
      },125);
    }
    function schedule(){if(!closed&&!raf)raf=requestAnimationFrame(paint);}
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    chapterThresholdCleanup=function(){
      closed=true;clearTimeout(quiet);if(raf)cancelAnimationFrame(raf);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
    };
    schedule();
  }

  // Folly's vertical reading span uses the native page position as an
  // optional film clock. It never owns scrolling or the existing hover
  // player: user gestures (gallery / range / score / modal) have priority.
  var verticalFilmCleanup=null;
  var verticalFilmLastPageScroll=0;
  var verticalFilmManualUntil=[0,0];
  var verticalFilmRailOrigin=[null,null];
  var verticalFilmScrub={
    video:null,card:null,si:-1,index:-1,version:0,
    wantedFraction:0,frameReady:false
  };
  function markVerticalFilmManual(si){
    if(si!==0&&si!==1)return;
    verticalFilmManualUntil[si]=Date.now()+1350;
    // Release only the vertical guide's origin; a real gallery drag or
    // score slider must never inherit a stale feedback lock.
    verticalFilmRailOrigin[si]=null;
    railOriginLocks[si]=false;
  }
  function isVerticalFilmRailWrite(si){
    var written=verticalFilmRailOrigin[si],rail=railFor(si);
    // A delayed scroll event on iPad can arrive well after 190ms;
    // recognize our own target position until a real gesture claims it.
    return !!(written&&rail&&
      Math.abs(rail.scrollLeft-written.left)<1.8);
  }
  function releaseVerticalFilmFrame(){
    var scrub=verticalFilmScrub,v=scrub.video;
    scrub.version++;
    if(scrub.card){
      scrub.card.classList.remove('is-scroll-scrubbing');
      scrub.card.style.removeProperty('--fc-card-progress');
    }
    scrub.card=null;scrub.si=-1;scrub.index=-1;scrub.frameReady=false;
    if(v){
      v.onloadedmetadata=null;v.onloadeddata=null;v.onseeked=null;v.onerror=null;
      try{v.pause();v.removeAttribute('src');v.load();}catch(_){}
      v.remove();
    }
    scrub.video=null;
  }
  function positionVerticalFilmFrame(si,index,at){
    var scrub=verticalFilmScrub,root=block(si),rail=railFor(si);
    if(!root||!rail||selection.open)return;
    root.dataset.fcScrollVideo='attempt';
    var card=root.querySelector('[data-fc-card="'+index+'"]');
    var frame=card?.querySelector('.fc-frame');
    if(!card||!frame){
      root.dataset.fcScrollVideo='missing-card';
      releaseVerticalFilmFrame();return;
    }
    var bounds=card.getBoundingClientRect(),railBounds=rail.getBoundingClientRect();
    // The gallery is no longer in view while the score below it is still
    // advancing; keep the score animated without decoding an unseen film.
    if(railBounds.bottom<0||railBounds.top>window.innerHeight||
       bounds.right<railBounds.left+2||bounds.left>railBounds.right-2){
      root.dataset.fcScrollVideo='offscreen';
      releaseVerticalFilmFrame();
      return;
    }
    if(hoverFilm.card&&hoverFilm.si===si){
      root.dataset.fcScrollVideo='hover-preview';
      releaseVerticalFilmFrame();return;
    }
    var stage=SERIES[si].stages[index];
    scrub.wantedFraction=clamp((at-stage.start)/Math.max(.001,stage.end-stage.start),0,1);
    // This two-pixel line remains useful even before Safari has decoded the
    // requested paused frame; it is not an extra overlay or a new control.
    card.style.setProperty('--fc-card-progress',Math.round(scrub.wantedFraction*100)+'%');
    if(scrub.card!==card){
      releaseVerticalFilmFrame();
      scrub=verticalFilmScrub;
      var token=++scrub.version;
      var v=document.createElement('video');
      v.className='fc-scroll-video';
      v.muted=true;v.defaultMuted=true;v.playsInline=true;
      v.setAttribute('playsinline','');
      v.setAttribute('webkit-playsinline','');
      v.setAttribute('muted','');
      v.setAttribute('aria-hidden','true');
      v.setAttribute('tabindex','-1');
      // Safari often does not decode paused seeks when only metadata is
      // available. Request actual video data for this ONE visible card.
      v.preload='auto';v.controls=false;
      v.loop=false;
      scrub.video=v;scrub.card=card;scrub.si=si;scrub.index=index;
      scrub.wantedFraction=clamp((at-stage.start)/Math.max(.001,stage.end-stage.start),0,1);
      scrub.frameReady=false;
      function seek(){
        if(scrub.version!==token||scrub.video!==v||selection.open)return;
        if(v.seeking||!Number.isFinite(v.duration)||v.duration<=0)return;
        var target=Math.min(Math.max(0,v.duration-.06),v.duration*scrub.wantedFraction);
        if(Math.abs(v.currentTime-target)<.075){
          if(v.readyState>=2){scrub.frameReady=true;card.classList.add('is-scroll-scrubbing');}
          return;
        }
        try{v.currentTime=Math.max(0,target);}catch(_){}
      }
      v.onloadedmetadata=seek;
      v.onloadeddata=function(){
        if(scrub.version!==token||scrub.video!==v)return;
        if(!v.seeking)seek();
        if(!v.seeking&&Math.abs(v.currentTime-v.duration*scrub.wantedFraction)<.1){
          scrub.frameReady=true;card.classList.add('is-scroll-scrubbing');
        }
      };
      v.onseeked=function(){
        if(scrub.version!==token||scrub.video!==v)return;
        scrub.frameReady=true;card.classList.add('is-scroll-scrubbing');
        root.dataset.fcScrollVideo='ready';
        // A rapid swipe may have advanced while Safari was decoding.
        seek();
      };
      v.onerror=function(){
        if(scrub.version!==token||scrub.video!==v)return;
        root.dataset.fcScrollVideo='media-error-'+(v.error?.code||'unknown');
        // Mobile browsers may reject seek-only media. Retain the existing
        // artwork thumbnail and the genuine time line instead of clearing
        // all visual progress. Other cards and the full viewer are untouched.
        v.onerror=null;
        try{v.pause();v.removeAttribute('src');v.load();}catch(_){}
        v.remove();
        scrub.video=null;
        scrub.frameReady=false;
      };
      frame.appendChild(v);
      root.dataset.fcScrollVideo='attached';
      v.src=source(SERIES[si],index);
      try{v.load();}catch(_){}
    }
    var video=scrub.video;
    if(!video||video.seeking||!Number.isFinite(video.duration)||video.duration<=0)return;
    var desired=Math.min(Math.max(0,video.duration-.06),video.duration*scrub.wantedFraction);
    if(Math.abs(video.currentTime-desired)>=.075){
      try{video.currentTime=Math.max(0,desired);}catch(_){}
    }
  }

  function wireVerticalFilmTimeline(){
    if(verticalFilmCleanup){verticalFilmCleanup();verticalFilmCleanup=null;}
    releaseVerticalFilmFrame();
    if(!isLive())return;
    var entries=SERIES.map(function(_,si){
      var root=block(si);
      return {
        si:si,root:root,rail:railFor(si),
        score:root?.querySelector('.fc-inline-score-device'),
        slider:root?.querySelector('[data-fc-slider]')
      };
    }).filter(function(e){return e.root&&e.rail&&e.score;});
    var frame=0,disposed=false;
    function pageTop(){
      var value=window.scrollY;
      if(!Number.isFinite(value))value=window.pageYOffset;
      if(!Number.isFinite(value))value=document.scrollingElement?.scrollTop||0;
      return value;
    }
    var lastPageTop=pageTop();
    function paint(){
      frame=0;
      if(disposed||!isLive())return;
      if(selection.open||expandedScore!==-1||document.hidden){
        releaseVerticalFilmFrame();return;
      }
      var vh=window.innerHeight||document.documentElement.clientHeight||1;
      var activeVideoSeries=-1;
      entries.forEach(function(e){
        var si=e.si,rail=e.rail.getBoundingClientRect();
        var score=e.score.getBoundingClientRect();
        if(Date.now()<verticalFilmManualUntil[si]||
           (hoverFilm.si===si&&hoverFilm.card)||
           (si===0&&score1PointerRewind.raf)||
           (si===1&&score2PointerRewind.raf))return;

        // Include BOTH boundaries. Older versions skipped the very last
        // scroll event when the score left view, and failed to rewind to 0
        // when the card rail had gone below the screen.
        var before=rail.top>=vh,after=score.bottom<=0;
        var denominator=Math.max(1,score.bottom-rail.top+vh);
        var ratio=before?0:after?1:clamp((vh-rail.top)/denominator,0,1);
        var rounded=Math.round(ratio*1000);
        if((before||after)&&e.root.dataset.fcScrollGuide===String(rounded))return;

        // This is a read-only debug trace in the DOM: 0..1000.
        e.root.dataset.fcScrollGuide=String(rounded);
        var s=SERIES[si],absolute=s.endTime*ratio;

        // The horizontal rail is only a visual echo. Its synthetic scroll
        // event never becomes a new input or steals manual gestures.
        // Align the REAL current stage card instead of distributing all
        // card positions uniformly across unequal stage durations. On small
        // screens the previous maxScroll*ratio often moved the active card
        // completely outside the viewport, so no moving image appeared.
        var stage=stageByTime(s,absolute);
        var max=Math.max(0,e.rail.scrollWidth-e.rail.clientWidth);
        function cardCenter(index){
          var card=e.root.querySelector('[data-fc-card="'+index+'"]');
          if(!card)return max*ratio;
          var r=card.getBoundingClientRect();
          return clamp(e.rail.scrollLeft+
            (r.left+r.width/2)-(rail.left+rail.width/2),0,max);
        }
        var currentStage=s.stages[stage];
        var through=clamp((absolute-currentStage.start)/
          Math.max(.001,currentStage.end-currentStage.start),0,1);
        var nextStage=Math.min(s.stages.length-1,stage+1);
        // Travel mostly across the playing card; during the final quarter
        // gently move toward the next. There is no abrupt stage jump.
        var blend=clamp((through-.75)/.25,0,1);
        var startLeft=cardCenter(stage),nextLeft=cardCenter(nextStage);
        var left=ratio>=.999?max:startLeft+(nextLeft-startLeft)*blend;
        e.root.dataset.fcScrollActiveCard=String(stage);
        if(Math.abs(e.rail.scrollLeft-left)>1){
          var origin={at:Date.now(),left:left};
          verticalFilmRailOrigin[si]=origin;
          railOriginLocks[si]=true;
          e.rail.scrollLeft=left;
          requestAnimationFrame(function(){
            requestAnimationFrame(function(){
              if(verticalFilmRailOrigin[si]===origin)railOriginLocks[si]=false;
            });
          });
        }
        if(selection.focus[si]!==stage)focusCard(si,stage,false);
        // focusCard tracks the horizontal gallery; set the TRUE vertical
        // time last so that its own slider value cannot overwrite it.
        if(e.slider&&document.activeElement!==e.slider){
          e.slider.value=String(rounded);
          e.slider.style.setProperty('--fc-preview-progress',(ratio*100).toFixed(2)+'%');
        }
        updateInlineScore(si,absolute);
        if(!before&&!after&&rail.bottom>0&&rail.top<vh){
          activeVideoSeries=si;
          positionVerticalFilmFrame(si,stage,absolute);
        }
      });
      if(verticalFilmScrub.si!==-1&&verticalFilmScrub.si!==activeVideoSeries)
        releaseVerticalFilmFrame();
    }
    function schedule(){if(!disposed&&!frame)frame=requestAnimationFrame(paint);}
    function onPageScroll(){
      var top=pageTop();
      if(Math.abs(top-lastPageTop)>.75){
        verticalFilmLastPageScroll=Date.now();
        if(hoverFilm.card&&!hoverFilm.scrubbing&&!hoverFilm.sliderHover)
          stopHoverFilm();
      }
      lastPageTop=top;
      schedule();
    }
    window.addEventListener('scroll',onPageScroll,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    verticalFilmCleanup=function(){
      disposed=true;
      if(frame)cancelAnimationFrame(frame);
      window.removeEventListener('scroll',onPageScroll);
      window.removeEventListener('resize',schedule);
      releaseVerticalFilmFrame();
      verticalFilmRailOrigin=[null,null];
    };
    schedule();
  }

  var filmHintCleanup=null;
  function wireFilmHints(){
    if(filmHintCleanup){filmHintCleanup();filmHintCleanup=null;}
    if(!isLive())return;
    var entries=SERIES.map(function(_,si){
      return {rail:railFor(si),hint:block(si)?.querySelector('[data-fc-gallery-hint]'),seen:false,timer:0};
    }).filter(function(a){return a.rail&&a.hint;});
    var frame=0,disposed=false;
    function test(){
      frame=0;
      if(disposed||!isLive())return;
      entries.forEach(function(x){
        if(x.seen)return;
        var r=x.rail.getBoundingClientRect(),vh=window.innerHeight||700;
        if(r.top<vh*.73 && r.bottom>vh*.34){
          x.seen=true;x.hint.classList.add('is-introduced');
          x.timer=window.setTimeout(function(){x.hint.classList.remove('is-introduced');},2600);
        }
      });
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(test);}
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    filmHintCleanup=function(){
      disposed=true;if(frame)cancelAnimationFrame(frame);
      entries.forEach(function(x){clearTimeout(x.timer);});
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
    };
    schedule();
  }
  function setupFollyChapters(){
    // Mount independent photo controls first. Previously they were mounted
    // last; a score/video setup error could leave ALL images hard-locked to
    // their initial phase, including the manual text tabs.
    initializeImageSwaps();
    SERIES.forEach(function(_,si){
      wireRail(si);
      wireInstrument(si);
      wireInlineScore(si);
      wireOverlay(si);
      focusCard(si,0,false);
      updateInlineScore(si,0);
    });
    wireChapterShadows();
    wireFilmHints();
    wireVerticalFilmTimeline();
    wireChapterThreshold();
    setupPhotoReadingLayout();
    watchMechanicalScoreSizes();
    watchSafariScoreImageErrors();
    wireCompiledScoreFallback();
    // Begin both decoded score sequences immediately on Folly entry.
    // The score remains covered until all its optimized frames are ready.
    warmScoreFrames(0);
    warmScoreFrames(1);
    // Existing MP4 stills and instrument videos remain deferred;
    // no new HTTP request is issued until a particular chapter is nearby.
    if('IntersectionObserver' in window){
      io=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(!entry.isIntersecting)return;
          var si=Number(entry.target.dataset.fcSeriesBlock);
          prioritizePreviews(si,selection.focus[si]);
          if(si===0)ensureMechanicalFrames();
          if(si===1)warmScoreFrames(1);
        });
      },{rootMargin:'320px 0px'});
      SERIES.forEach(function(_,si){
        var el=block(si);
        if(el)io.observe(el);
      });
    }else{
      prioritizePreviews(0,0);
      ensureMechanicalFrames();
      warmScoreFrames(1);
    }
  }
  function wireEvents(){
    if(!isLive())return;
    // Individual chapter nodes are wired by setupFollyChapter() after mount.
    scene.addEventListener('click',function(event){
      var chapterLink=event.target.closest('[data-fc-chapter-link]');
      if(chapterLink){
        event.preventDefault();
        var wanted=Number(chapterLink.dataset.fcChapterLink);
        if(wanted===1)enterNextFolly();
        else block(0)?.scrollIntoView({behavior:'smooth',block:'start'});
        return;
      }
      // The image itself is the only visible playback surface. A tap or
      // click toggles motion; the empty black surround closes the viewer.
      if(selection.open&&event.target.matches('[data-fc-film]')&&player){
        if(player.paused){
          var attempt=player.play();
          if(attempt?.catch)attempt.catch(function(){});
          selection.paused=false;
        }else{
          player.pause();
          selection.paused=true;
        }
        syncPlayButton();
        return;
      }
      var node=event.target.closest('[data-fc-action]');
      if(!node)return;
      var action=node.dataset.fcAction;
      var si=Number(node.dataset.fcSeries);
      if(action==='chapter-next'){
        enterNextFolly();return;
      }
      if(action==='select'){
        select(Number(node.dataset.fcSeries),Number(node.dataset.fcIndex));return;
      }
      if(action==='instrument'){
        select(Number(node.dataset.fcSeries),0,true);return;
      }
      if(action==='swap-option'){
        var frame=node.closest('[data-fc-swap]');
        var controller=imageSwapStateFor(frame);
        if(controller){
          // The selected phase is derived from the clicked word, never from
          // a fixed three-frame array (Folly II has four structure images).
          var wanted=Number(node.dataset.fcIndex);
          if(Number.isInteger(wanted))advanceSwap(controller,wanted-controller.active);
        }
        event.preventDefault();
        return;
      }
      if(action==='close'){closeProjection();return;}
      if(action==='inspect'){
        var inline=node.closest('[data-fc-inline-score]');
        if(inline){setScoreExpanded(Number(inline.dataset.fcInlineScore),true);return;}
        setInspect(true);return;
      }
      if(action==='score-expand'){
        var which=Number(node.dataset.fcSeries);
        setScoreExpanded(which,expandedScore!==which);return;
      }
      if(action==='score-pointer'){
        var which=Number(node.dataset.fcSeries);
        var score=block(which)?.querySelector('[data-fc-inline-score]');
        if(!score)return;
        var on=score.dataset.fcPointers!=='on';
        score.dataset.fcPointers=on?'on':'off';
        if(which===1){
          if(on)beginScore2PointerRewind(score);
          else{
            cancelScore2PointerRewind();
            score.dataset.fcCompiledActive='off';
          }
        }else{
          if(on)beginScore1PointerRewind(score);
          else{
            cancelScore1PointerRewind();
            score.dataset.fcRewindReady='off';
            updateInlineScore(0,inlineTime[0]);
          }
        }
        node.setAttribute('aria-checked',String(on));
        var caption=node.querySelector('.fc-pointer-switch-text');
        if(caption)caption.textContent=node.getAttribute(on?'data-fc-label-on':'data-fc-label-off');
        return;
      }
      if(action==='score-fold'){foldInlineScore(Number(node.dataset.fcSeries));return;}
      if(action==='score-zoom-in'||action==='score-zoom-out'){
        var si=Number(node.dataset.fcSeries);
        scoreScale[si]=clamp(scoreScale[si]*(action==='score-zoom-in'?1.20:1/1.20),.72,3.6);
        updateInlineScore(si,inlineTime[si]);return;
      }
      if(action==='score-reset'){
        var which=Number(node.dataset.fcSeries);
        manualWings[which]=null;
        if(which===1)folly2ScoreControllers.get(block(which)?.querySelector('[data-fc-inline-score]'))?.unfold();
        scoreScale[which]=1;scorePan[which]=[0,0];
        scoreFromRail(which);
        return;
      }
      if(action==='stop-inspect'){setInspect(false);return;}
      if(action==='previous'||action==='next'){
        var dir=action==='next'?1:-1;
        if(selection.open)nextStage(dir);
        else focusCard(Number.isInteger(si)?si:selection.series,selection.focus[Number.isInteger(si)?si:selection.series]+dir,true);
        return;
      }
      if(action==='sound'){
        selection.muted=!selection.muted;
        if(player){
          player.muted=selection.muted;
          if(!selection.muted){
            try{player.volume=1;}catch(_){}
            // Safari may have paused an audible stream after a muted preview.
            // Restart within this same user activation only if needed.
            if(player.paused&&selection.open){
              var audioPlay=player.play();
              if(audioPlay&&audioPlay.catch)audioPlay.catch(function(){});
            }
          }
        }
        syncSoundButton();
        return;
      }
      if(action==='play'&&player){
        if(player.paused){
          var p=player.play();if(p&&p.catch)p.catch(function(){});
          selection.paused=false;
        }else{player.pause();selection.paused=true;}
        syncPlayButton();return;
      }
      if(action==='wing'){
        var wi=Number(node.dataset.fcWingIndex);
        selection.folds[wi]=selection.folds[wi]>=90?0:180;updateInspect();return;
      }
      if(action==='zoom-in'||action==='zoom-out'){
        selection.scoreZoom=clamp(selection.scoreZoom*(action==='zoom-in'?1.19:1/1.19),.7,3);updateInspect();return;
      }
      if(action==='reset-score'){
        selection.folds=[0,0,0];selection.manualFrame=null;
        selection.scoreZoom=1;selection.scorePanX=0;selection.scorePanY=0;
        updateInspect();return;
      }
    });
  }
  function mount(){
    var next=document.querySelector('[data-fc-scene]');
    if(scene===next)return;
    if(pageShadeCleanup){pageShadeCleanup();pageShadeCleanup=null;}
    if(filmHintCleanup){filmHintCleanup();filmHintCleanup=null;}
    if(verticalFilmCleanup){verticalFilmCleanup();verticalFilmCleanup=null;}
    if(chapterThresholdCleanup){chapterThresholdCleanup();chapterThresholdCleanup=null;}
    if(photoReadingCleanup){photoReadingCleanup();photoReadingCleanup=null;}
    if(folly2ScoreCleanup){folly2ScoreCleanup();folly2ScoreCleanup=null;}
    if(scene){clearImageSwaps();clearPreviews();stopMedia();releaseMechanicalScoreAssets();}
    releaseUpcoming();
    document.body.classList.remove('fc-modal-open','fc-score-expanded');
    scene=next;player=null;
    chapterChanging=false;activeChapter=0;
    if(!scene)return;
    selection.open=false;selection.instrument=false;selection.scoreInspect=false;
    selection.series=0;selection.index=0;selection.focus=[0,0];
    manualWings=[null,null];inlineTime=[0,0];expandedScore=-1;
    scoreScale=[1,1];scorePan=[[0,0],[0,0]];railOriginLocks=[false,false];
    // A stable two-chapter document: no node replacement during scrolling.
    // The delegated action listener survives all intra-page movement.
    wireEvents();
    wirePosters();
    setupFollyChapters();
  }
  var app=document.getElementById('app');
  if(app&&'MutationObserver' in window){new MutationObserver(mount).observe(app,{childList:true,subtree:false});}
  document.addEventListener('keydown',function(event){
    if(!isLive())return;
    if(event.key==='Escape'){
      if(expandedScore!==-1){setScoreExpanded(expandedScore,false);event.preventDefault();event.stopImmediatePropagation();return;}
      if(selection.scoreInspect){setInspect(false);event.preventDefault();event.stopImmediatePropagation();return;}
      if(selection.open){closeProjection();event.preventDefault();event.stopImmediatePropagation();return;}
    }
    if(!selection.open || event.altKey||event.ctrlKey||event.metaKey)return;
    if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;
    if(event.key==='ArrowRight'){nextStage(1);event.preventDefault();}
    if(event.key==='ArrowLeft'){nextStage(-1);event.preventDefault();}
  },true);
  render();
  mount();
})();
