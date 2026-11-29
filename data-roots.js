// Roots (Greek and Latin). Same schema as data-morphs.js.
window.ROOTS = [
// ---------- Greek ----------
{id:"anthrop", f:"anthrop-", t:"root", l:"Greek", g:"human being",
 s:`Greek anthrōpos "human being". Philanthropy = "love of humans"; misanthrope = "hater of humans"; anthropology = "the account of humans". Its deeper origin is disputed — possibly "man-faced", possibly not Greek at all.`,
 kin:["anthropo-"], ex:["anthropology","philanthropy","misanthrope"]},

{id:"arch", f:"arch-", t:"root", l:"Greek", g:"chief / beginning",
 s:`Two Greek sources share this spelling: arkhos "leader" (archangel, monarch, hierarchy) and arkhē "beginning" (archaeology, archaic). So an archbishop is a chief bishop, while archaeology studies beginnings. Only the rest of the word tells you which.`,
 kin:["-archy", "-arch"], ex:["archbishop","archaeology","monarch"]},

{id:"bio", f:"bio-", t:"root", l:"Greek", g:"life",
 s:`Greek bios "life, way of life". Biology, biography ("life-writing"), antibiotic ("against life"), biosphere. Note bios is life-as-lived; zōē was life-as-such — the Greeks kept two words where English has one.`,
 kin:["-biosis"], ex:["biology","biography","antibiotic"]},

{id:"chron", f:"chron-", t:"root", l:"Greek", g:"time",
 s:`Greek khronos "time". Chronology ("the account of time"), chronic ("of long time"), synchronize ("time together"). The Titan Kronos is a different word — the two were already being mixed up in antiquity.`,
 kin:["chrono-"], ex:["chronology","chronic","synchronize"]},

{id:"demo", f:"demo-", t:"root", l:"Greek", g:"the people",
 s:`Greek dēmos "the people, the common people" — the same dēmos in democracy and demagogue. Epidemic is epi + dēmos: "on the people".`,
 kin:["-demos"], ex:["democracy","epidemic","demographic"]},

{id:"derm", f:"derm-", t:"root", l:"Greek", g:"skin",
 s:`Greek derma "skin". Dermatology, hypodermic ("under the skin"), epidermis ("on the skin").`,
 kin:["dermato-"], ex:["dermatology","hypodermic","epidermis"]},

{id:"dox", f:"dox-", t:"root", l:"Greek", g:"opinion",
 s:`Greek doxa "opinion, what seems true". A paradox is "beyond opinion" — contrary to what is expected; orthodox is "straight opinion"; heterodox is "other opinion".`,
 kin:["-doxy"], ex:["paradox","orthodox","heterodox"]},

{id:"geo", f:"geo-", t:"root", l:"Greek", g:"earth",
 s:`Greek gē "earth". Geography ("earth-writing"), geology, geometry ("earth-measuring" — originally land surveying).`,
 kin:["ge-"], ex:["geography","geology","geometry"]},

{id:"graph", f:"graph- / -gram", t:"root", l:"Greek", g:"write, written",
 s:`Greek graphein "to scratch, write". A -gram is the thing written (telegram); -graph is the writer or the instrument (telegraph). The verb explains both: you scratched marks into a surface.`,
 kin:["-graphy", "gram-"], ex:["graphite","telegram","autograph"]},

{id:"hydr", f:"hydr-", t:"root", l:"Greek", g:"water",
 s:`Greek hydra "water" — also the name of the water snake. Hydrant, dehydrate, hydroelectric.`,
 kin:["hydro-"], ex:["dehydrate","hydrant","hydroelectric"]},

{id:"log", f:"log- / -logue", t:"root", l:"Greek", g:"word, speech, reason",
 s:`Greek logos "word, speech, reason, account" — one of the most loaded words in Greek. Monologue is "one speaker"; dialogue is "speaking across"; logic is the reasoning itself.`,
 kin:["-logy", "-logist"], ex:["monologue","dialogue","logic"]},

{id:"metr", f:"metr- / -meter", t:"root", l:"Greek", g:"measure",
 s:`Greek metron "measure". Thermometer ("heat-measure"), symmetry ("measured together"), metronome ("measure-regulator").`,
 kin:["-metry"], ex:["thermometer","symmetry","metronome"]},

{id:"miso", f:"miso-", t:"root", l:"Greek", g:"hatred",
 s:`Greek misos "hatred". Misanthrope = "hater of humans"; misogyny = "hatred of women". Do not confuse it with the English mis- in misunderstand, which is a Germanic negative, not this root.`,
 kin:["mis-"], ex:["misanthrope","misogyny","misogamist"]},

{id:"morph", f:"morph-", t:"root", l:"Greek", g:"form, shape",
 s:`Greek morphē "form". Metamorphosis = "change of form"; amorphous = "without form"; morphology = "the account of forms".`,
 kin:["-morphic"], ex:["metamorphosis","amorphous","morphology"]},

{id:"neur", f:"neur-", t:"root", l:"Greek", g:"nerve",
 s:`Greek neuron "sinew, nerve, string". Neurology, neuron, neurotic (originally simply "of the nerves").`,
 kin:["neuro-"], ex:["neurology","neuron","neurotic"]},

{id:"onym", f:"onym-", t:"root", l:"Greek", g:"name",
 s:`Greek onyma "name". Synonym = "name together" (same meaning); antonym = "name against"; pseudonym = "false name"; anonymous = "without a name".`,
 kin:["-onymy"], ex:["synonym","antonym","pseudonym"]},

{id:"path", f:"path-", t:"root", l:"Greek", g:"feeling, suffering",
 s:`Greek pathos "experience, suffering". The same root as the -pathy suffix: empathy, pathology, pathetic (which originally meant "full of feeling", before it came to mean "arousing pity").`,
 kin:["-pathy"], ex:["empathy","pathology","pathetic"]},

{id:"phon", f:"phon-", t:"root", l:"Greek", g:"sound, voice",
 s:`Greek phōnē "voice, sound". Telephone ("far voice"), phonetics, symphony ("sounding together"), megaphone ("big voice").`,
 kin:["-phone", "-phony"], ex:["telephone","symphony","phonetics"]},

{id:"phot", f:"phot-", t:"root", l:"Greek", g:"light",
 s:`Greek phōs, phōtos "light". Photograph ("light-writing"), photosynthesis ("light-putting-together"), photon.`,
 kin:["photo-"], ex:["photograph","photosynthesis","photon"]},

{id:"polis", f:"polis / polit-", t:"root", l:"Greek", g:"city, citizen",
 s:`Greek polis "city-state". Politics is "the affairs of the polis"; metropolis is "mother city"; police came through French, where "policy" had come to mean the ordering of a city.`,
 kin:["polit-"], ex:["politics","metropolis","cosmopolitan"]},

{id:"psych", f:"psych-", t:"root", l:"Greek", g:"mind, soul",
 s:`Greek psykhē "breath, soul". Psychology, psychiatry ("healing of the soul"). The word began as "breath" — the seat of life, and then of the self.`,
 kin:["psycho-"], ex:["psychology","psychiatry","psyche"]},

{id:"scop", f:"scop-", t:"root", l:"Greek", g:"look at",
 s:`Greek skopein "to look at, examine". Microscope = "small-look"; telescope = "far-look"; periscope = "look around". The -scope is the instrument, -scopy the act of looking.`,
 kin:["-scope", "-scopy"], ex:["microscope","telescope","periscope"]},

{id:"soph", f:"soph-", t:"root", l:"Greek", g:"wisdom",
 s:`Greek sophia "wisdom". Philosophy = "love of wisdom"; a sophomore is probably "a wise fool" (sophos + mōros); "sophisticated" once meant "adulterated", from sophos used in the sense "clever, quibbling".`,
 kin:["-sophy"], ex:["philosophy","sophomore","sophisticated"]},

{id:"therm", f:"therm-", t:"root", l:"Greek", g:"heat",
 s:`Greek thermē "heat". Thermometer, thermal, thermos ("hot" flask — a brand name that became the noun).`,
 kin:["thermo-"], ex:["thermometer","thermal","thermos"]},

{id:"tom", f:"tom-", t:"root", l:"Greek", g:"cut",
 s:`Greek tomē "a cutting", from temnein "to cut". Anatomy = "a cutting up"; atom = "not cuttable", the particle nobody could divide; appendectomy = "cutting out the appendix".`,
 kin:["-tomy"], ex:["anatomy","atom","appendectomy"]},

{id:"top", f:"top-", t:"root", l:"Greek", g:"place",
 s:`Greek topos "place". Topography = "place-writing"; topic was originally "of a place", from Aristotle's book on common places of argument; utopia is ou + topos, "no place", and dystopia is its bad twin.`,
 kin:["-topy"], ex:["topography","topic","utopia"]},

{id:"bol", f:"bol-", t:"root", l:"Greek", g:"throw",
 s:`Greek ballein "to throw". Hyperbole = "a throwing beyond"; symbol = "thrown together" (a token made by matching two broken halves); metabolism = "change-throwing".`,
 kin:["-bole", "-bolic"], ex:["hyperbole","symbol","metabolism"]},

{id:"thesis", f:"thesis / thet-", t:"root", l:"Greek", g:"placing, setting",
 s:`Greek thesis "a placing, a setting down". Hypothesis = "a placing under" (a foundation); synthesis = "a placing together"; antithesis = "a placing against"; prosthesis = "a placing to".`,
 kin:["-thetic"], ex:["hypothesis","synthesis","antithesis"]},

// ---------- Latin ----------
{id:"aud", f:"aud-", t:"root", l:"Latin", g:"hear",
 s:`Latin audire "to hear". Audience = "a hearing"; audible; audit = "a hearing of accounts"; inaudible.`,
 kin:["audio-"], ex:["audience","audible","audit"]},

{id:"bene", f:"bene-", t:"root", l:"Latin", g:"good, well",
 s:`Latin bene "well" — an adverb, which is why it prefers to attach to verbs and to other roots rather than stand alone. Benefit ("well-doing"), benevolent ("well-wishing"), benediction ("well-speaking").`,
 kin:["bon-"], ex:["benefit","benevolent","benediction"]},

{id:"mal", f:"mal-", t:"root", l:"Latin", g:"bad, ill",
 s:`Latin malus "bad". Malpractice, malice, malfunction, malnutrition. The mirror of bene-: beneficial/maleficent, benediction/malediction.`,
 kin:["bene-"], ex:["malpractice","malice","malnutrition"]},

{id:"cap", f:"cap- / capt- / cept-", t:"root", l:"Latin", g:"take, seize",
 s:`Latin capere "to take". Captive, capture, accept ("take toward"), intercept ("take between"), perceive ("take thoroughly" — per + capere), capable ("able to take"). The vowel changes because Latin changed it inside compounds: capere → -cipere → -ceptus.`,
 kin:["cip-", "-cept"], ex:["capture","accept","intercept"]},

{id:"ced", f:"ced- / cess-", t:"root", l:"Latin", g:"go, yield",
 s:`Latin cedere "to go, to yield". Proceed ("go forward"), recede ("go back"), concede ("yield completely"), succession ("a going under"). The same verb gives both meanings: to go, and to give way.`,
 kin:["ceed-", "-cess"], ex:["proceed","recede","concede"]},

{id:"cred", f:"cred-", t:"root", l:"Latin", g:"believe",
 s:`Latin credere "to believe, to entrust". Credo ("I believe"), credible, credit ("belief in someone's ability to pay" — hence money), incredible.`,
 kin:["-credible"], ex:["credible","credit","incredible"]},

{id:"dic", f:"dic- / dict-", t:"root", l:"Latin", g:"say",
 s:`Latin dicere "to say". Dictate, predict ("say beforehand"), contradict ("speak against"), dictionary ("a collection of sayings"), verdict ("a true saying").`,
 kin:["-diction"], ex:["predict","contradict","dictionary"]},

{id:"duc", f:"duc- / duct-", t:"root", l:"Latin", g:"lead",
 s:`Latin ducere "to lead". Conduct ("lead together"), induce ("lead in"), reduce ("lead back"), educate ("lead out" — e + ducare), duct ("something conducted").`,
 kin:["-duce"], ex:["conduct","reduce","induce"]},

{id:"fac", f:"fac- / fect- / fic-", t:"root", l:"Latin", g:"make, do",
 s:`Latin facere "to make, do". Factory, perfect ("done through"), affect ("do to"), efficient ("making out" — ex + ficere), manufacture ("made by hand"). The -fic-/-fect- forms are the same verb inside compounds.`,
 kin:["-fy", "-fic"], ex:["perfect","affect","efficient"]},

{id:"fer", f:"fer-", t:"root", l:"Latin", g:"carry, bear",
 s:`Latin ferre "to bear, carry". Transfer ("carry across"), refer ("carry back"), fertile ("able to bear"), circumference ("carry around").`,
 kin:["-ferous", "lat-"], ex:["transfer","refer","fertile"]},

{id:"fort", f:"fort-", t:"root", l:"Latin", g:"strong",
 s:`Latin fortis "strong". Fortify, fortress, effort ("out-strength"), comfort ("strengthen together"). Comfort originally meant to strengthen someone — the "soothe" sense is a later softening.`,
 kin:["-fort"], ex:["fortify","effort","comfort"]},

{id:"fract", f:"fract- / frag-", t:"root", l:"Latin", g:"break",
 s:`Latin frangere, fractus "to break". Fracture, fraction ("a breaking"), fragile ("easily broken"), refract ("break back" — how light bends).`,
 kin:["frag-", "frang-"], ex:["fracture","fraction","fragile"]},

{id:"grat", f:"grat-", t:"root", l:"Latin", g:"pleasing, thanks",
 s:`Latin gratus "pleasing, thankful". Gratitude, congratulate ("rejoice with"), grateful, grace ("favour"), gratis ("by favour, free").`,
 kin:["-gratulate"], ex:["gratitude","congratulate","grace"]},

{id:"ject", f:"ject-", t:"root", l:"Latin", g:"throw",
 s:`Latin jacere, jactus "to throw". Project ("throw forward"), reject ("throw back"), inject, eject, subject ("thrown under"), object ("thrown against").`,
 kin:["-jection"], ex:["project","reject","inject"]},

{id:"leg", f:"leg- / lect-", t:"root", l:"Latin", g:"read, choose, gather",
 s:`Latin legere "to gather, choose, read" — reading as picking out letters. Legible, lecture, collect ("gather together"), select ("choose apart"), election, diligent ("valuing highly").`,
 kin:["-lect"], ex:["collect","select","legible"]},

{id:"loqu", f:"loqu- / locut-", t:"root", l:"Latin", g:"speak",
 s:`Latin loqui, locutus "to speak". Eloquent ("speaking out"), loquacious, circumlocution ("speaking around"), soliloquy ("speaking alone"), colloquial ("speaking together").`,
 kin:["-loquy"], ex:["eloquent","circumlocution","soliloquy"]},

{id:"man", f:"man-", t:"root", l:"Latin", g:"hand",
 s:`Latin manus "hand". Manual, manufacture ("made by hand"), manipulate ("a handful" — manipulus), manuscript ("written by hand"), emancipate ("out of the hand", a legal hand-grasp that freed a slave).`,
 kin:["manu-"], ex:["manual","manuscript","manipulate"]},

{id:"mit", f:"mit- / miss-", t:"root", l:"Latin", g:"send",
 s:`Latin mittere, missus "to send". Transmit, dismiss ("send apart"), promise ("send forth"), permit ("let through"), mission.`,
 kin:["-mission"], ex:["transmit","dismiss","permit"]},

{id:"mort", f:"mort-", t:"root", l:"Latin", g:"death",
 s:`Latin mors, mortis "death". Mortal, immortal, mortuary, mortgage — a "dead pledge", so called because the pledge dies either when the debt is paid or when the land is lost.`,
 kin:["mori-"], ex:["mortal","immortal","mortuary"]},

{id:"port", f:"port-", t:"root", l:"Latin", g:"carry",
 s:`Latin portare "to carry". Portable, transport, export, import, report ("carry back"), porter ("one who carries").`,
 kin:["-portation"], ex:["transport","export","report"]},

{id:"pos", f:"pos- / pon-", t:"root", l:"Latin", g:"place, put",
 s:`Latin ponere, positus "to place". Position, compose ("place together"), deposit ("place down"), expose ("place out"), postpone ("place after").`,
 kin:["-pose", "-posite"], ex:["compose","expose","deposit"]},

{id:"reg", f:"reg- / rect-", t:"root", l:"Latin", g:"rule, straight",
 s:`Latin regere, rectus "to rule, to keep straight". Regent, regular ("according to rule"), correct ("straightened"), direct ("made straight"), rectangle ("right angle").`,
 kin:["-rect"], ex:["correct","direct","regular"]},

{id:"rupt", f:"rupt-", t:"root", l:"Latin", g:"break, burst",
 s:`Latin rumpere, ruptus "to break". Interrupt ("break between"), erupt ("break out"), bankrupt ("broken bench" — Italian banca rotta, a moneylender's bench smashed in the street), rupture.`,
 kin:["-ruption"], ex:["interrupt","erupt","bankrupt"]},

{id:"scrib", f:"scrib- / script-", t:"root", l:"Latin", g:"write",
 s:`Latin scribere, scriptus "to write". Describe ("write down"), manuscript ("written by hand"), subscribe ("write underneath"), prescribe ("write before").`,
 kin:["-scription"], ex:["describe","prescribe","subscribe"]},

{id:"sequ", f:"sequ- / secut-", t:"root", l:"Latin", g:"follow",
 s:`Latin sequi, secutus "to follow". Sequence, consequence ("follow along with"), consecutive ("following together"), persecute ("follow through").`,
 kin:["-secution"], ex:["sequence","consequence","consecutive"]},

{id:"spec", f:"spec- / spect-", t:"root", l:"Latin", g:"look at",
 s:`Latin specere, spectus "to look". Spectator, inspect ("look into"), retrospect ("look back"), suspect ("look up from below" — sub + specere), spectacular.`,
 kin:["-spect"], ex:["inspect","spectator","retrospect"]},

{id:"tang", f:"tang- / tact-", t:"root", l:"Latin", g:"touch",
 s:`Latin tangere, tactus "to touch". Tactile, contact, contagious ("touching together" — con + tangere, the -g- turning to -g- before -i-), tangent ("touching"), intact ("not touched").`,
 kin:["-tact"], ex:["contact","tactile","intact"]},

{id:"ten", f:"ten- / tain-", t:"root", l:"Latin", g:"hold",
 s:`Latin tenere "to hold". Retain ("hold back"), contain ("hold together"), tenant ("one holding"), tenacious, maintain ("hold by hand" — manu tenere).`,
 kin:["-tent"], ex:["retain","contain","maintain"]},

{id:"terr", f:"terr-", t:"root", l:"Latin", g:"earth, land",
 s:`Latin terra "earth". Terrain, territory, terrace, extraterrestrial ("outside the earth"), subterranean ("under the earth").`,
 kin:["terra-"], ex:["terrain","territory","subterranean"]},

{id:"tract", f:"tract-", t:"root", l:"Latin", g:"pull, drag",
 s:`Latin trahere, tractus "to pull". Attract ("pull toward"), distract ("pull apart"), extract ("pull out"), subtract ("pull from under"), tractor.`,
 kin:["-traction"], ex:["attract","extract","distract"]},

{id:"ven", f:"ven- / vent-", t:"root", l:"Latin", g:"come",
 s:`Latin venire, ventus "to come". Prevent ("come before" — prae + venire), convene ("come together"), invent ("come upon"), avenue ("a coming to").`,
 kin:["-vention"], ex:["prevent","convene","invent"]},

{id:"vert", f:"vert- / vers-", t:"root", l:"Latin", g:"turn",
 s:`Latin vertere, versus "to turn". Reverse ("turn back"), convert ("turn completely"), adverse ("turned against"), universe ("turned into one"), versus ("turned toward").`,
 kin:["-version"], ex:["reverse","convert","universe"]},

{id:"vid", f:"vid- / vis-", t:"root", l:"Latin", g:"see",
 s:`Latin videre, visus "to see". Vision, visible, video ("I see"), evident ("seen out" — e + videre), provide ("see ahead"), supervise ("look over").`,
 kin:["-vision"], ex:["visible","evident","provide"]},

{id:"viv", f:"viv- / vit-", t:"root", l:"Latin", g:"live",
 s:`Latin vivere, victus "to live". Vivid ("full of life"), revive ("live again"), survive ("live beyond" — super + vivere, worn down through French to sur-), vital.`,
 kin:["-vival"], ex:["revive","survive","vivid"]},

{id:"voc", f:"voc-", t:"root", l:"Latin", g:"call, voice",
 s:`Latin vocare "to call", from vox "voice". Vocal, invoke ("call in"), evoke ("call out"), provoke ("call forth"), vocation ("a calling"), vocabulary.`,
 kin:["-vocation"], ex:["invoke","evoke","provoke"]},

{id:"grad", f:"grad- / gress-", t:"root", l:"Latin", g:"step, go",
 s:`Latin gradi, gressus "to step, walk". Grade ("a step"), gradual ("step by step"), progress ("step forward"), congress ("step together" — a coming together), digress ("step aside").`,
 kin:["-gression"], ex:["progress","congress","graduate"]},

{id:"spir", f:"spir-", t:"root", l:"Latin", g:"breathe",
 s:`Latin spirare "to breathe". Respire, inspire ("breathe in"), expire ("breathe out" — and so, to die: the last breath), conspire ("breathe together", i.e. whisper together), spirit.`,
 kin:["-spiration"], ex:["inspire","expire","conspire"]},

{id:"ver", f:"ver-", t:"root", l:"Latin", g:"true",
 s:`Latin verus "true". Verdict ("a true saying"), verify ("make true"), very (through Old French verai, "true"), verdict's cousin veracity.`,
 kin:["veri-"], ex:["verdict","verify","veracity"]},

{id:"vol", f:"vol-", t:"root", l:"Latin", g:"wish, will",
 s:`Latin velle, voluntas "to wish, will". Benevolent ("well-wishing"), malevolent ("ill-wishing"), volunteer ("one who wills"), volition.`,
 kin:["-volent"], ex:["benevolent","malevolent","volunteer"]}
];
