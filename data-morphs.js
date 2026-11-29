// Morpheme bank — prefixes, suffixes, roots.
// g = short gloss (used in quiz options), s = context/story, kin = relatives, ex = examples.
window.PREFIXES = [
{id:"ab", f:"ab-", t:"prefix", l:"Latin", g:"away, off",
 s:`Latin ab "away from". The -b drops before most consonants inside Latin compounds — which is why you get "avert" and "abduct" from the same prefix. English "of" and "off" are its Germanic cousins; all three come from the same ancient *apo.`,
 kin:["a- (in avert)", "of, off"], ex:["abduct","absent","abnormal","avert"]},

{id:"ad", f:"ad-", t:"prefix", l:"Latin", g:"to, toward",
 s:`Latin ad "to". It assimilates to whatever consonant follows: ad+fero becomes affero, ad+cipio becomes accipio, ad+tract becomes attract. That is why "ad-" shows up as ac-, af-, ag-, al-, ap-, ar-, as-, at- — one prefix, worn to fit the neck of the word.`,
 kin:["ac-, af-, ag-, al-, ap-, ar-, as-, at-"], ex:["accept","attract","advance","affix"]},

{id:"ante", f:"ante-", t:"prefix", l:"Latin", g:"before (in time)",
 s:`Latin ante "before, in front of". "Ante meridiem" = before midday, which is where a.m. comes from. Keep it apart from anti-: ante- is Latin for "before" (antebellum = before the war), anti- is Greek for "against".`,
 kin:["anti- (different word)", "pre-", "post-"], ex:["antebellum","antecedent","antique"]},

{id:"circum", f:"circum-", t:"prefix", l:"Latin", g:"around",
 s:`The accusative form of Latin circus "ring, circle" — the same circus as the arena. So circumference is literally "carrying around", and a circumspect person "looks around" before acting.`,
 kin:["circus", "circle"], ex:["circumference","circumspect","circumstance"]},

{id:"con", f:"con-", t:"prefix", l:"Latin", g:"together, with",
 s:`Latin cum "with". The -m survives only before b, p, m (combine, compare); before l and r it becomes col-/cor- (collect, correct); everywhere else it is plain con-. English "co-" (cooperate) is the same prefix with the vowel gone.`,
 kin:["com-, col-, cor-, co-", "Greek syn-"], ex:["connect","combine","collect","cooperate"]},

{id:"contra", f:"contra-", t:"prefix", l:"Latin", g:"against",
 s:`Latin contra "against, opposite". Through French it also became "counter-" — so contradict and counterdict are the same word built twice. A contralto is the part "against" (below) the alto.`,
 kin:["counter-"], ex:["contradict","contraband","contrary"]},

{id:"de", f:"de-", t:"prefix", l:"Latin", g:"down, away",
 s:`Latin de "down from". Latin also used it to intensify — "all the way down" — which is why de- sometimes means "completely" rather than "down" (denude = strip bare; declare = make entirely clear).`,
 kin:["dis-"], ex:["descend","deduct","denude","declare"]},

{id:"dis", f:"dis-", t:"prefix", l:"Latin", g:"apart, not",
 s:`Latin dis- "apart, in different directions" (dissent = "feel apart"). The plain negative "not" sense (dishonest, dislike) arrived through Old French des-, which is why dis- never lines up neatly with un-.`,
 kin:["di-, dif-"], ex:["dissent","dismiss","distract","dishonest"]},

{id:"ex", f:"ex-", t:"prefix", l:"Latin", g:"out of",
 s:`Latin ex "out of". Before a consonant it often shrinks to e- (emit, evade); before f it becomes ef- (efface). The "former" sense (ex-wife) is the same idea: the person is now out of the role.`,
 kin:["e-, ef-"], ex:["export","extract","emit","efface"]},

{id:"extra", f:"extra-", t:"prefix", l:"Latin", g:"outside, beyond",
 s:`From Latin exterus "outward", the comparative of ex — so extra- literally means "more outside". Same family as exterior and extreme. Extraordinary is "outside the ordinary order", not "very ordinary".`,
 kin:["exterior", "extreme"], ex:["extraordinary","extraterrestrial","extravagant"]},

{id:"in_neg", f:"in- (not)", t:"prefix", l:"Latin", g:"not",
 s:`The negative in-, from the ancient negating particle that also gives English un- and Greek a-. It assimilates like ad-: impossible, illegal, irregular. Watch the trap: "inflammable" is NOT this prefix — it is in- "into" + flammare "to flame", meaning "able to catch fire", which is exactly why English coined "flammable".`,
 kin:["im-, il-, ir-", "un-", "Greek a-"], ex:["invisible","impossible","illegal","irregular"]},

{id:"in_into", f:"in- (into)", t:"prefix", l:"Latin", g:"into, on",
 s:`Latin in "in, into". Two different prefixes share the spelling and only the word's history tells you which: "inhabit" is in- "in", while "inactive" is in- "not". "Invaluable" means "not able to be valued" — priceless, not worthless.`,
 kin:["im-"], ex:["inhabit","inject","inflame","inland"]},

{id:"inter", f:"inter-", t:"prefix", l:"Latin", g:"between, among",
 s:`Latin inter "between". The internet is inter + net: a network between networks. Its partner is intra- "within" — interstate vs intrastate.`,
 kin:["intra-"], ex:["international","intercept","interrupt"]},

{id:"intra", f:"intra-", t:"prefix", l:"Latin", g:"within",
 s:`Latin intra "inside, within". Learn it as a pair: inter- is between (international), intra- is within (intravenous — inside the vein).`,
 kin:["inter-"], ex:["intravenous","intrastate","intramural"]},

{id:"ob", f:"ob-", t:"prefix", l:"Latin", g:"against, in the way",
 s:`Latin ob "toward, against, in front of". It assimilates too: ob+capio becomes occupy, ob+fero becomes offer, ob+pono becomes oppose. An obstacle is literally something "standing in front of" you.`,
 kin:["oc-, of-, op-"], ex:["obstacle","oppose","occupy","object"]},

{id:"per", f:"per-", t:"prefix", l:"Latin", g:"through, thoroughly",
 s:`Latin per "through". The "thoroughly" sense is the same idea pushed to completion: perfect = per + facere, "done through and through"; perspire = "breathe through".`,
 kin:["Greek dia-"], ex:["perfect","perspire","pervade","permanent"]},

{id:"post", f:"post-", t:"prefix", l:"Latin", g:"after",
 s:`Latin post "after, behind". A postscript is "written after". Its pair is ante- "before"; note that postpone literally means "place after", so it is about order, not time.`,
 kin:["ante-", "pre-"], ex:["postpone","postscript","postwar"]},

{id:"pre", f:"pre-", t:"prefix", l:"Latin", g:"before",
 s:`Latin prae "before, in front of". Pre- and pro- both started as "in front": pre- settled on time (predict = say before), pro- on place and favour (proceed = go forward).`,
 kin:["post-", "pro-"], ex:["predict","prevent","prescribe"]},

{id:"pro", f:"pro-", t:"prefix", l:"Latin", g:"forward, for",
 s:`Latin pro "for, on behalf of, in front of". Greek has its own pro- "before" (problem is proballein, "throw forward"). So pro- can mean motion forward (proceed) or support (pro-government) — one spatial idea, two uses.`,
 kin:["re-", "retro-"], ex:["proceed","project","promote","protest"]},

{id:"re", f:"re-", t:"prefix", l:"Latin", g:"back, again",
 s:`Latin re- "back, backward". The "again" sense grew out of "back to the starting point" — return, then repeat. Latin also used it to intensify, which is why re- sometimes seems to add nothing (redundant, research).`,
 kin:["retro-"], ex:["return","revive","reverse","react"]},

{id:"retro", f:"retro-", t:"prefix", l:"Latin", g:"backward",
 s:`Latin retro "backward, behind". Retrospect = look back; retroactive = acting backward in time. Its opposite number is pro- "forward".`,
 kin:["pro-", "re-"], ex:["retrospect","retroactive","retrofit"]},

{id:"semi", f:"semi-", t:"prefix", l:"Latin", g:"half",
 s:`Latin semi- "half". A semi truck is a "semi-trailer" — the trailer without front wheels. Greek hemi- and French demi- mean the same thing; all three come from one ancient root.`,
 kin:["hemi-", "demi-"], ex:["semicircle","semifinal","semipermeable"]},

{id:"sub", f:"sub-", t:"prefix", l:"Latin", g:"under",
 s:`Latin sub "under". Assimilates to suc-, suf-, sug-, sup-, sus- (support, suggest, suspect). It also weakens to "slightly, almost" — subhuman, subzero, subtropical — because something just under the line is nearly at it.`,
 kin:["suc-, suf-, sug-, sup-, sus-", "Greek hypo-"], ex:["submarine","support","subzero","suggest"]},

{id:"super", f:"super-", t:"prefix", l:"Latin", g:"above, beyond",
 s:`Latin super "above" — the same ancient word as Greek hyper- and English "over". So supernatural and hypernatural are built from twins; English simply borrowed one through Latin and one through Greek.`,
 kin:["hyper-", "over-", "supra-"], ex:["supernatural","supervise","superior"]},

{id:"trans", f:"trans-", t:"prefix", l:"Latin", g:"across",
 s:`Latin trans "across, beyond". Translate is "carried across" (from the participle of transferre). The standalone word "trans" (1990s) is just this prefix clipped.`,
 kin:["intra-", "extra-"], ex:["transport","translate","transmit"]},

{id:"ultra", f:"ultra-", t:"prefix", l:"Latin", g:"beyond",
 s:`Latin ultra "beyond, on the far side". Ultraviolet is "beyond violet" on the spectrum. The political sense (ultra-conservative) is 19th-century French: beyond the normal position.`,
 kin:["extra-", "super-"], ex:["ultraviolet","ultrasonic","ultramodern"]},

{id:"uni", f:"uni-", t:"prefix", l:"Latin", g:"one",
 s:`Latin unus "one". Unicycle, unicorn ("one horn"), universe ("turned into one"). Latin uni- is the twin of Greek mono- — same idea, two languages.`,
 kin:["mono-"], ex:["unicycle","unicorn","uniform","unanimous"]},

{id:"bi", f:"bi-", t:"prefix", l:"Latin", g:"two, twice",
 s:`Latin bi- from bis "twice". The trap worth knowing: biannual = twice a year, biennial = every two years, because -ennial comes from annus "year". A biscuit is bis + coctus, "twice cooked".`,
 kin:["di-", "du-"], ex:["bicycle","bilingual","biscuit","bifocal"]},

{id:"auto", f:"auto-", t:"prefix", l:"Greek", g:"self, same",
 s:`Greek autos "self". Automobile = "self-moving"; autobiography = "self-life-writing". The "automatic" sense follows naturally: something that acts by itself.`,
 kin:["self-"], ex:["automatic","autograph","autonomy"]},

{id:"dia", f:"dia-", t:"prefix", l:"Greek", g:"through, across",
 s:`Greek dia "through, across". Dialogue = "speaking across" to each other; diameter = "measuring through"; diagnosis = "knowing through" the symptoms.`,
 kin:["per-", "trans-"], ex:["dialogue","diameter","diagnosis"]},

{id:"a", f:"a- / an-", t:"prefix", l:"Greek", g:"not, without",
 s:`Greek a- (an- before a vowel), the "alpha privative". It is the same ancient negating particle as English un- and Latin in-. So atypical = not typical; anarchy = an- + arkhē "rule" = without a ruler; anonymous = without a name.`,
 kin:["an-", "un-", "Latin in-"], ex:["atypical","anarchy","anonymous","amoral"]},

{id:"anti", f:"anti-", t:"prefix", l:"Greek", g:"against",
 s:`Greek anti "over against, in exchange for" — originally spatial, "facing". An antibiotic is "against life" (against the bacteria). Do not confuse it with Latin ante- "before", which sounds identical in English.`,
 kin:["ante- (different)", "contra-"], ex:["antibiotic","antidote","antipathy"]},

{id:"hyper", f:"hyper-", t:"prefix", l:"Greek", g:"over, beyond",
 s:`Greek hyper "over, above" — the twin of Latin super. Hyperbole is "a throwing beyond" (hyper + ballein "to throw"); hypertension is pressure beyond normal.`,
 kin:["super-", "hypo-"], ex:["hyperbole","hypertension","hyperactive"]},

{id:"hypo", f:"hypo-", t:"prefix", l:"Greek", g:"under",
 s:`Greek hypo "under, beneath", the twin of Latin sub-. Hypodermic = "under the skin"; hypothesis = "a placing under" (a foundation you build on); hypocrisy = "acting under a mask".`,
 kin:["sub-", "hyper-"], ex:["hypodermic","hypothesis","hypocrisy"]},

{id:"meta", f:"meta-", t:"prefix", l:"Greek", g:"after, beyond, changed",
 s:`Greek meta "in the midst of, after, along with". The "change" sense comes from metaphysics: Aristotle's books on first philosophy were shelved "after the Physics", and the word came to mean the study of what lies beyond physics. Metabolism is "change-throwing".`,
 kin:["trans-"], ex:["metaphor","metabolism","metamorphosis"]},

{id:"mono", f:"mono-", t:"prefix", l:"Greek", g:"one, alone",
 s:`Greek monos "alone, single". Monopoly = "alone-selling"; monologue = "one speaker". Twin of Latin uni-.`,
 kin:["uni-"], ex:["monopoly","monologue","monotonous"]},

{id:"peri", f:"peri-", t:"prefix", l:"Greek", g:"around",
 s:`Greek peri "around, about". Perimeter = "measure around"; periscope = "look around"; peripatetic = "walking around", the nickname for Aristotle's school.`,
 kin:["circum-"], ex:["perimeter","periscope","periphery"]},

{id:"syn", f:"syn-", t:"prefix", l:"Greek", g:"together with",
 s:`Greek syn "with, together". It assimilates exactly like Latin con-: sym- before p, b, m (sympathy); syl- before l (syllable); sys- before s (system). Synthesis is "placing together".`,
 kin:["sym-, syl-, sys-", "Latin con-"], ex:["synthesis","sympathy","syllable","system"]},

{id:"para", f:"para-", t:"prefix", l:"Greek", g:"beside, alongside",
 s:`Greek para "beside, alongside, beyond". Parallel = "beside each other"; paradox = para + doxa "opinion" = beyond what is expected; parasite = "one who eats beside you", at your table.`,
 kin:["peri-"], ex:["parallel","paradox","parasite"]},

{id:"eu", f:"eu-", t:"prefix", l:"Greek", g:"good, well",
 s:`Greek eu "well, good". Eulogy = "good words" (originally any speech of praise, not necessarily a funeral one); euphemism = "speaking well" about something unpleasant; euphony = "good sound".`,
 kin:["dys-"], ex:["eulogy","euphemism","euphoria"]},

{id:"dys", f:"dys-", t:"prefix", l:"Greek", g:"bad, difficult",
 s:`Greek dys "bad, ill, hard" — the mirror of eu-. Dyslexia = dys + lexis "word"; dystopia = "bad place"; dysfunction. Dyspepsia is "bad digestion".`,
 kin:["eu-"], ex:["dyslexia","dystopia","dysfunction"]},

{id:"pan", f:"pan-", t:"prefix", l:"Greek", g:"all",
 s:`Greek pan, the neuter of pas "all". Pandemic = "of all the people" (pan + dēmos); panorama = "all view"; panacea = "all-healing".`,
 kin:["holo-"], ex:["pandemic","panorama","panacea"]},

{id:"tele", f:"tele-", t:"prefix", l:"Greek", g:"far off",
 s:`Greek tēle "far off, at a distance". Telephone, telescope, telegraph — all 19th-century coinages from the same two syllables. Television is a hybrid: Greek tēle + Latin visio, "far seeing", which purists objected to at the time.`,
 kin:["tēle"], ex:["telephone","telescope","telegraph"]},

{id:"micro", f:"micro-", t:"prefix", l:"Greek", g:"small",
 s:`Greek mikros "small". A microscope is a "small-look"; a microphone is a "small sound" — it made faint sounds audible. Macro- is its Greek opposite, makros "long, large".`,
 kin:["macro-"], ex:["microscope","microphone","microcosm"]},

{id:"phil", f:"phil-", t:"prefix", l:"Greek", g:"loving",
 s:`Greek philos "beloved, dear", used as a combining form meaning "lover of". Philosophy = "love of wisdom"; philanthropy = "love of humankind"; bibliophile = "book-lover".`,
 kin:["miso-"], ex:["philosophy","philanthropy","bibliophile"]},

{id:"pseud", f:"pseud-", t:"prefix", l:"Greek", g:"false",
 s:`Greek pseudēs "false". A pseudonym is a "false name"; pseudoscience is imitation science. In English the prefix also turns noun-like: "that's a pseud" — a pretender.`,
 kin:["-onym"], ex:["pseudonym","pseudoscience","pseudopod"]},

{id:"ana", f:"ana-", t:"prefix", l:"Greek", g:"up, back, again",
 s:`Greek ana "up, back, throughout". Anatomy is "a cutting up"; anabasis is a "going up"; anachronism is "back in time" (ana + khronos).`,
 kin:["cata-"], ex:["anatomy","anachronism","analysis"]}
];

window.SUFFIXES = [
{id:"able", f:"-able / -ible", t:"suffix", l:"Latin", g:"able to be",
 s:`Latin -abilis / -ibilis, from habilis "able, handy". The -ible form is the same suffix after Latin's vowel shifts — there is no meaning difference, only which Latin verb it attached to. Incredible = not able to be believed.`,
 kin:["-abilis", "-ible"], ex:["portable","visible","credible"]},

{id:"al", f:"-al", t:"suffix", l:"Latin", g:"relating to",
 s:`Latin -alis "pertaining to", arriving through French unchanged. Attach it to a noun and you get "of or belonging to" that noun: manual (of the hand), verbal (of words), natural (of nature).`,
 kin:["-ar", "-ary"], ex:["manual","verbal","natural"]},

{id:"ance", f:"-ance / -ence", t:"suffix", l:"Latin", g:"state of being",
 s:`Latin -antia / -entia, abstract nouns built on present participles. That is why -ance pairs with -ant (resistant → resistance) and -ence with -ent (different → difference): the noun names the "state of" the participle.`,
 kin:["-ant", "-ent"], ex:["resistance","difference","attendance"]},

{id:"ant", f:"-ant / -ent", t:"suffix", l:"Latin", g:"one who, performing",
 s:`The Latin present participle ending -ans / -ens. A servant is "one serving"; a resident is "one sitting back there" (re + sedere); an agent is "one doing" (agere). Also makes adjectives: different = "carrying apart".`,
 kin:["-ance", "-ence"], ex:["servant","resident","agent"]},

{id:"ary", f:"-ary", t:"suffix", l:"Latin", g:"relating to, place for",
 s:`Latin -arius. It makes adjectives (military, voluntary) and it makes places (library, aviary — "a place for birds"). Which one you have depends on whether the base was a noun of person or of place.`,
 kin:["-arium", "-ory"], ex:["military","library","aviary"]},

{id:"ate", f:"-ate", t:"suffix", l:"Latin", g:"to make, having",
 s:`Latin -atus, the past participle ending. That is why -ate verbs read as "made X" (activate = made active) and -ate adjectives read as "having X" (passionate = having passion).`,
 kin:["-ated"], ex:["activate","passionate","generate"]},

{id:"fy", f:"-fy / -ify", t:"suffix", l:"Latin", g:"to make",
 s:`From Latin facere "to make", through French -fier. Every -fy word hides the verb "make": magnify = magnus "great" + facere = make great; petrify = make stone; pacify = make peace.`,
 kin:["-fic", "fac-"], ex:["magnify","pacify","petrify"]},

{id:"ic", f:"-ic", t:"suffix", l:"Greek", g:"pertaining to",
 s:`Greek -ikos by way of Latin -icus. It makes "belonging to" adjectives: historic, poetic, atomic. The old split between historic (momentous) and historical (relating to history) is a 17th-century accident of usage, not a rule of the suffix.`,
 kin:["-ical"], ex:["atomic","poetic","historic"]},

{id:"ism", f:"-ism", t:"suffix", l:"Greek", g:"practice, doctrine",
 s:`Greek -ismos, the noun formed from verbs in -izein. So -ism and -ize are partners: criticize → criticism, baptize → baptism (through French). It names the system or the habit, not the person.`,
 kin:["-ist", "-ize"], ex:["criticism","realism","baptism"]},

{id:"ist", f:"-ist", t:"suffix", l:"Greek", g:"one who practices",
 s:`Greek -istēs "one who does". It pairs with -ism: a botanist practices botany; a realist holds realism.`,
 kin:["-ism"], ex:["botanist","realist","pianist"]},

{id:"ity", f:"-ity", t:"suffix", l:"Latin", g:"state of being",
 s:`Latin -itas, the Latin version of "-ness". It turns adjectives into abstract nouns: active → activity, real → reality. The adjective's final -e usually drops (pure → purity).`,
 kin:["-ness", "-tude"], ex:["activity","reality","purity"]},

{id:"ive", f:"-ive", t:"suffix", l:"Latin", g:"tending to",
 s:`Latin -ivus: "having a tendency toward". Active, corrosive, persuasive. Compare -ous ("full of") and -al ("relating to") — three shades of the same adjective-making job.`,
 kin:["-ous", "-al"], ex:["active","corrosive","persuasive"]},

{id:"ize", f:"-ize", t:"suffix", l:"Greek", g:"to make, become",
 s:`Greek -izein, passed on through Latin and French. Make or become: modernize, crystallize, realize. British spelling often prefers -ise from the same French source; -ize is closer to the Greek.`,
 kin:["-ise", "-ify"], ex:["modernize","crystallize","realize"]},

{id:"logy", f:"-logy", t:"suffix", l:"Greek", g:"study of",
 s:`Greek -logia, from logos "word, reason, account". So -logy is literally "the account of" something. And "logic" is the same word as the -logy in biology — one is "the reasoning", the other "the reasoned account of".`,
 kin:["-logue", "log-"], ex:["biology","geology","psychology"]},

{id:"ment", f:"-ment", t:"suffix", l:"Latin", g:"result of an action",
 s:`Latin -mentum, a noun ending attached to verbs. Movement is "the result of moving"; an instrument is "the means of instructing". It usually names the product or the tool, not the act itself.`,
 kin:["-tion"], ex:["movement","instrument","argument"]},

{id:"ous", f:"-ous", t:"suffix", l:"Latin", g:"full of",
 s:`Latin -osus "full of". Dangerous = full of danger; porous = full of pores; spacious = full of space. Compare -ive (tending to) and -ate (having).`,
 kin:["-ose", "-ful"], ex:["dangerous","porous","spacious"]},

{id:"tion", f:"-tion / -sion", t:"suffix", l:"Latin", g:"act or result of",
 s:`Latin -tio, built on the past participle. Almost always from a verb: create → creation; decide → decision (the -s- comes from the participle's d/s alternation, visible in decide/decision).`,
 kin:["-ation", "-ition"], ex:["creation","decision","action"]},

{id:"tude", f:"-tude", t:"suffix", l:"Latin", g:"state of being",
 s:`Latin -tudo, the Latin "-ness": solitude ("state of being alone"), gratitude ("state of being thankful"), magnitude ("greatness").`,
 kin:["-ity", "-ness"], ex:["solitude","gratitude","magnitude"]},

{id:"oid", f:"-oid", t:"suffix", l:"Greek", g:"resembling",
 s:`Greek -oeidēs, from eidos "form, shape" — the same eidos that gives English "idea", which originally meant "that which is seen". A humanoid is "form-of-a-human"; an android is "man-shaped" (anēr, "man").`,
 kin:["-form"], ex:["humanoid","android","asteroid"]},

{id:"cracy", f:"-cracy", t:"suffix", l:"Greek", g:"rule by",
 s:`Greek -kratia, from kratos "power, strength". Democracy = "power of the people" (dēmos); bureaucracy = "power of the desk" (bureau is French for desk).`,
 kin:["-crat"], ex:["democracy","bureaucracy","aristocracy"]},

{id:"pathy", f:"-pathy", t:"suffix", l:"Greek", g:"feeling, suffering",
 s:`Greek pathos "suffering, experience". Sympathy = "feeling with"; apathy = "without feeling"; pathology = "the account of suffering". In medicine it names the disease itself: neuropathy = suffering of the nerves.`,
 kin:["path-"], ex:["sympathy","apathy","pathology"]},

{id:"graphy", f:"-graphy", t:"suffix", l:"Greek", g:"writing, recording",
 s:`Greek graphein "to write" — originally "to scratch, carve", because you wrote by scratching clay or wax. Geography is "earth-writing"; photography is "light-writing".`,
 kin:["graph-", "-gram"], ex:["geography","photography","calligraphy"]},

{id:"phobia", f:"-phobia", t:"suffix", l:"Greek", g:"fear of",
 s:`Greek phobos "fear"; it also meant "flight", the reaction of someone frightened. So -phobia names the avoidance as much as the dread.`,
 kin:["-phobe", "-phobic"], ex:["claustrophobia","agoraphobia","xenophobia"]},

{id:"cide", f:"-cide", t:"suffix", l:"Latin", g:"killing of",
 s:`Latin -cidium, from caedere "to cut, strike down". Suicide = killing of oneself (sui); homicide = killing of a person (homo); pesticide = killing of pests. Careful: this homo is "human", not the Greek homo- "same".`,
 kin:["-cidal"], ex:["homicide","pesticide","suicide"]}
];
