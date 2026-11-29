// Word bank. seg = [form, gloss, morphemeId?]; g = the word's meaning; n = a note; x = two plausible misreadings (distractors).
window.WORDS = [
// ---------- Greek-built ----------
{w:"telephone", seg:[["tele","far","tele"],["phone","voice","phon"]],
 g:"a device that carries a voice from far away", n:`Built in the 1870s from two Greek pieces — the word did not exist in ancient Greek.`,
 x:["a device that records a voice for later","a device that makes a voice louder"]},

{w:"photograph", seg:[["photo","light","phot"],["graph","write","graph"]],
 g:"an image made by writing with light", n:`"Light-writing" was the literal claim: the image was fixed by light falling on chemicals.`,
 x:["a picture drawn by hand in bright conditions","a device that measures the brightness of light"]},

{w:"biology", seg:[["bio","life","bio"],["logy","study of","logy"]],
 g:"the study of living things",
 x:["the study of the body's organs","the written history of a life"]},

{w:"chronology", seg:[["chron","time","chron"],["logy","study of","logy"]],
 g:"the arrangement of events in the order they happened", n:`"-logy" is "the account of", so chronology is literally "the account of time".`,
 x:["the study of clocks and timekeeping devices","a record of how long something took"]},

{w:"psychology", seg:[["psych","mind","psych"],["logy","study of","logy"]],
 g:"the study of the mind and behaviour",
 x:["the study of the brain's physical structure","the treatment of mental illness with drugs"]},

{w:"geology", seg:[["geo","earth","geo"],["logy","study of","logy"]],
 g:"the study of the earth's structure",
 x:["the study of maps and land measurement","the study of the earth's motion around the sun"]},

{w:"democracy", seg:[["demo","the people","demo"],["cracy","rule by","cracy"]],
 g:"a system in which the people hold the power", n:`The Greek original was dēmokratia, coined in Athens around the 5th century BC.`,
 x:["a system in which a single leader holds power","a system in which experts hold power"]},

{w:"autograph", seg:[["auto","self","auto"],["graph","write","graph"]],
 g:"a person's own handwritten signature",
 x:["a signature written by a machine","a written account of a person's life"]},

{w:"sympathy", seg:[["sym","together","syn"],["pathy","feeling","pathy"]],
 g:"feeling together with someone else's suffering", n:`Greek sympatheia — "community of feeling". The prefix assimilated: syn + pathos → sympatheia.`,
 x:["feeling nothing for someone else's suffering","feeling that someone else is to blame"]},

{w:"apathy", seg:[["a","not","a"],["pathy","feeling","pathy"]],
 g:"a lack of feeling or interest",
 x:["an excess of feeling about everything","a feeling of sympathy for everyone"]},

{w:"telepathy", seg:[["tele","far","tele"],["pathy","feeling","pathy"]],
 g:"the supposed communication of feeling or thought at a distance",
 x:["communication by telephone","the feeling of being far from home"]},

{w:"antibiotic", seg:[["anti","against","anti"],["bio","life","bio"],["tic","pertaining to","ic"]],
 g:"a substance that works against living bacteria", n:`Literally "against life" — a slight embarrassment, since the drug is against the bacteria, not life in general.`,
 x:["a substance that supports the growth of living cells","a substance that is produced by a living body"]},

{w:"hyperbole", seg:[["hyper","beyond","hyper"],["bol","throw","bol"],["e","(noun ending)"]],
 g:"exaggeration so strong it goes past the truth", n:`Greek hyperbolē was a technical term in rhetoric and geometry: "a throwing beyond".`,
 x:["a statement that is literally true but unusual","an understatement that softens a blow"]},

{w:"hypothesis", seg:[["hypo","under","hypo"],["thesis","placing","thesis"]],
 g:"a proposed explanation placed under an argument as its foundation", n:`Greek hypothesis was literally "a placing under" — the ground you build on, before you have proof.`,
 x:["a conclusion placed on top of the evidence","a question raised against an argument"]},

{w:"synthesis", seg:[["syn","together","syn"],["thesis","placing","thesis"]],
 g:"the combining of parts into a whole", n:`Its counterpart is analysis, "a loosening up" — taking apart. Synthesis puts together.`,
 x:["the separating of a whole into its parts","a claim placed against an accepted idea"]},

{w:"metabolism", seg:[["meta","change","meta"],["bol","throw","bol"],["ism","process","ism"]],
 g:"the chemical changes that keep a body going", n:`Greek metabolē, "a change" — literally a "throwing into a different state".`,
 x:["the process of breaking food into identical parts","the process of measuring energy in the blood"]},

{w:"perimeter", seg:[["peri","around","peri"],["meter","measure","metr"]],
 g:"the distance measured around a shape",
 x:["the distance measured across a shape","the distance measured between two shapes"]},

{w:"symmetry", seg:[["sym","together","syn"],["metr","measure","metr"],["y","state of","ity"]],
 g:"a balanced arrangement in which both sides measure alike", n:`Greek symmetria: "measured together". The ancient sense was proportion, not mirror-image.`,
 x:["a shape whose sides are made of different materials","the measurement of a single straight line"]},

{w:"thermometer", seg:[["thermo","heat","therm"],["meter","measure","metr"]],
 g:"an instrument for measuring heat",
 x:["an instrument for producing heat","an instrument for measuring air pressure"]},

{w:"monologue", seg:[["mono","one","mono"],["logue","speech","log"]],
 g:"a speech given by one person alone", n:`In a play, a monologue is one voice; a dialogue is two. The -logue is logos, "speech".`,
 x:["a conversation between two people","a speech that is written but never spoken"]},

{w:"dialogue", seg:[["dia","across","dia"],["logue","speech","log"]],
 g:"speech exchanged between two or more people",
 x:["a speech delivered by a single person","a written record of a single person's thoughts"]},

{w:"philosophy", seg:[["philo","loving","phil"],["soph","wisdom","soph"],["y","state of","ity"]],
 g:"the love of wisdom; the study of fundamental questions", n:`Pythagoras is said to have called himself a philosophos — a lover of wisdom, not a possessor of it.`,
 x:["the study of religious practice","the teaching of wisdom to students"]},

{w:"philanthropy", seg:[["phil","loving","phil"],["anthrop","human being","anthrop"],["y","state of","ity"]],
 g:"the giving of money or help out of love for other people",
 x:["the study of human origins","the love of one's own family"]},

{w:"misanthrope", seg:[["miso","hatred","miso"],["anthrope","human being","anthrop"]],
 g:"a person who hates other people",
 x:["a person who studies human behaviour","a person who is misunderstood by others"]},

{w:"hypodermic", seg:[["hypo","under","hypo"],["derm","skin","derm"],["ic","pertaining to","ic"]],
 g:"situated or injected under the skin",
 x:["situated on the surface of the skin","pertaining to the muscles beneath the skin"]},

{w:"paradox", seg:[["para","beyond","para"],["dox","opinion","dox"]],
 g:"a statement that goes against what one would expect, yet may be true", n:`Greek paradoxos, "beyond opinion" — the bystanders' opinion, not yours.`,
 x:["an opinion held by everyone at once","a statement that is simply false"]},

{w:"euphony", seg:[["eu","good","eu"],["phon","sound","phon"],["y","state of","ity"]],
 g:"a pleasantness of sound, especially in speech",
 x:["a harsh, grating sound in speech","a sound that is too quiet to hear"]},

{w:"dystopia", seg:[["dys","bad","dys"],["top","place","top"],["ia","state of","ity"]],
 g:"an imagined society that is bad to live in", n:`Coined as the opposite of utopia, and built as if "bad-place" mirrored "no-place".`,
 x:["an imagined society with no government","a place that no longer exists"]},

{w:"utopia", seg:[["u","not","(none)"],["top","place","top"],["ia","state of","ity"]],
 g:"an imagined perfect society that does not exist anywhere", n:`Thomas More's coinage in 1516: ou-topos, "no place" — with a pun on eu-topos, "good place".`,
 x:["a society ruled by a single perfect leader","a place that has already been discovered"]},

{w:"pandemic", seg:[["pan","all","pan"],["dem","the people","demo"],["ic","pertaining to","ic"]],
 g:"a disease affecting people across a whole region or the world", n:`Greek pandēmos, "of all the people". An epidemic is "on the people"; a pandemic is over all of them.`,
 x:["a disease that affects only one community","a disease that spreads only among animals"]},

{w:"microscope", seg:[["micro","small","micro"],["scope","look at","scop"]],
 g:"an instrument for looking at very small things",
 x:["an instrument for looking at very distant things","an instrument for measuring very small things"]},

{w:"telescope", seg:[["tele","far","tele"],["scope","look at","scop"]],
 g:"an instrument for looking at very distant things",
 x:["an instrument for looking at very small things","an instrument for measuring distance by sound"]},

{w:"periscope", seg:[["peri","around","peri"],["scope","look at","scop"]],
 g:"an instrument for looking around from a hidden position", n:`A submarine's periscope looks around it precisely because it cannot look directly out.`,
 x:["an instrument for looking straight ahead","an instrument for looking deep underwater"]},

{w:"anonymous", seg:[["an","not","a"],["onym","name","onym"],["ous","full of","ous"]],
 g:"having no name attached",
 x:["having a false name attached","having many names attached"]},

{w:"synonym", seg:[["syn","together","syn"],["onym","name","onym"]],
 g:"a word whose name is shared in meaning with another",
 x:["a word opposite in meaning to another","a word that sounds like another but is spelled differently"]},

{w:"pseudonym", seg:[["pseud","false","pseud"],["onym","name","onym"]],
 g:"a false name used by an author",
 x:["a name shared by two authors","a name taken from a place"]},

{w:"symphony", seg:[["sym","together","syn"],["phon","sound","phon"],["y","state of","ity"]],
 g:"a piece in which many instruments sound together",
 x:["a piece written for a single instrument","a piece of music without any sound"]},

{w:"biography", seg:[["bio","life","bio"],["graph","write","graph"],["y","state of","ity"]],
 g:"a written account of a person's life",
 x:["a written account of a person's death","a list of a person's written works"]},

{w:"geography", seg:[["geo","earth","geo"],["graphy","writing","graphy"]],
 g:"the written, mapped account of the earth's surface",
 x:["the measurement of the earth's distance from the sun","the study of the earth's inner heat"]},

{w:"geometry", seg:[["geo","earth","geo"],["metr","measure","metr"],["y","state of","ity"]],
 g:"the measuring of shapes and space", n:`It began as land-measuring — literally "earth-measure" — and became abstract only later.`,
 x:["the study of the earth's rocks","the measuring of time by the earth's rotation"]},

{w:"anatomy", seg:[["ana","up","ana"],["tom","cut","tom"],["y","state of","ity"]],
 g:"the structure of a body, studied by cutting it up", n:`Greek anatomia, "a cutting up". The word describes the method, not the subject.`,
 x:["the study of the body's chemical processes","the structure of a body studied without cutting"]},

{w:"atom", seg:[["a","not","a"],["tom","cut","tom"]],
 g:"the smallest particle of an element, once thought uncuttable", n:`Greek atomos, "not cuttable". Physics later cut it.`,
 x:["a particle that cuts other particles","the smallest living unit of a body"]},

{w:"metropolis", seg:[["metro","mother","(none)"],["polis","city","polis"]],
 g:"a large city that other places depend on, as on a mother city", n:`Careful: this metro- is Greek mētēr "mother", not metron "measure" — the same trap that hides in "metropolitan".`,
 x:["a city that measures and maps other cities","a city with no surrounding settlements"]},

{w:"politics", seg:[["polit","citizen","polis"],["ics","the affairs of","ic"]],
 g:"the affairs of the city and its citizens",
 x:["the study of government buildings","the rules of a single family"]},

{w:"neurology", seg:[["neur","nerve","neur"],["logy","study of","logy"]],
 g:"the study of the nerves and nervous system",
 x:["the study of the brain's blood supply","the treatment of nerve damage by surgery"]},

{w:"telegram", seg:[["tele","far","tele"],["gram","written thing","graph"]],
 g:"a message written down and sent from far away",
 x:["a message spoken by telephone","a message written by hand"]},

// ---------- Latin-built ----------
{w:"circumference", seg:[["circum","around","circum"],["fer","carry","fer"],["ence","state of","ance"]],
 g:"the line that carries around a circle",
 x:["the line that cuts across a circle","the space enclosed inside a circle"]},

{w:"circumlocution", seg:[["circum","around","circum"],["locut","speak","loqu"],["ion","act of","tion"]],
 g:"a way of speaking that goes round the point instead of at it", n:`The word performs its own meaning: it takes the long way round to say "talking round the point".`,
 x:["a way of speaking that offends the listener","a way of speaking that repeats the same idea"]},

{w:"circumspect", seg:[["circum","around","circum"],["spect","look at","spec"]],
 g:"careful, because one looks around before acting",
 x:["careless, because one looks straight ahead","suspicious of everyone nearby"]},

{w:"incredible", seg:[["in","not","in_neg"],["cred","believe","cred"],["ible","able to be","able"]],
 g:"not able to be believed",
 x:["able to be believed only with difficulty","full of unbelievable claims"]},

{w:"contradict", seg:[["contra","against","contra"],["dict","say","dic"]],
 g:"to say something against what was said",
 x:["to say the same thing twice","to say something without evidence"]},

{w:"predict", seg:[["pre","before","pre"],["dict","say","dic"]],
 g:"to say what will happen before it does",
 x:["to say what has already happened","to say something with great certainty"]},

{w:"verdict", seg:[["ver","true","ver"],["dict","say","dic"]],
 g:"a true saying — the formal finding of a jury", n:`From Old French ver + dit, "true saying". The jury says what it holds to be true.`,
 x:["a decision made without any evidence","a statement made by the accused"]},

{w:"dictionary", seg:[["dict","say","dic"],["ion","act of","tion"],["ary","place for","ary"]],
 g:"a place for the sayings of a language",
 x:["a place for the rules of a language","a collection of true statements"]},

{w:"benefactor", seg:[["bene","well","bene"],["fact","do, make","fac"],["or","one who","ant"]],
 g:"one who does well to another — a giver of help or money",
 x:["one who receives help from another","one who manufactures good things"]},

{w:"malefactor", seg:[["mal","ill","mal"],["fact","do, make","fac"],["or","one who","ant"]],
 g:"one who does ill — a criminal",
 x:["one who is treated badly by others","one who works with dangerous materials"]},

{w:"benevolent", seg:[["bene","well","bene"],["vol","wish","vol"],["ent","performing","ant"]],
 g:"well-wishing; disposed to do good",
 x:["wishing to be well liked","full of good intentions that never become action"]},

{w:"malevolent", seg:[["mal","ill","mal"],["vol","wish","vol"],["ent","performing","ant"]],
 g:"ill-wishing; disposed to do harm",
 x:["harmed by someone else's wishes","full of ill health"]},

{w:"manufacture", seg:[["manu","hand","man"],["fact","make","fac"],["ure","act of","tion"]],
 g:"to make by hand — now, to make by machine", n:`The hand dropped out of the meaning; the word kept the shape.`,
 x:["to make something by growing it","to make something in order to sell it"]},

{w:"manuscript", seg:[["manu","hand","man"],["script","write","scrib"]],
 g:"a text written by hand", n:`Before printing, every book was a manuscript — the word only came to mean "an author's draft" afterwards.`,
 x:["a text written by a scribe for money","a text that has not yet been published"]},

{w:"manual", seg:[["manu","hand","man"],["al","relating to","al"]],
 g:"relating to the hands; done with the hands",
 x:["relating to the mind; done by thinking","relating to a machine's parts"]},

{w:"portable", seg:[["port","carry","port"],["able","able to be","able"]],
 g:"able to be carried",
 x:["able to carry something else","able to be stored away"]},

{w:"transport", seg:[["trans","across","trans"],["port","carry","port"]],
 g:"to carry something across from one place to another",
 x:["to carry something up and down","to send something without carrying it"]},

{w:"report", seg:[["re","back","re"],["port","carry","port"]],
 g:"to carry news back from where it happened",
 x:["to carry news forward to a new place","to write down something already known"]},

{w:"export", seg:[["ex","out of","ex"],["port","carry","port"]],
 g:"to carry goods out of a country",
 x:["to carry goods into a country","to carry goods between two countries"]},

{w:"inject", seg:[["in","into","in_into"],["ject","throw","ject"]],
 g:"to throw or drive something into",
 x:["to throw something back out","to throw something between two things"]},

{w:"project", seg:[["pro","forward","pro"],["ject","throw","ject"]],
 g:"to throw something forward — a plan cast ahead", n:`Latin proicere, "to throw forth". A projector throws light forward; a project throws a plan forward in time.`,
 x:["to throw something back to where it started","to throw something together quickly"]},

{w:"reject", seg:[["re","back","re"],["ject","throw","ject"]],
 g:"to throw something back, refuse it",
 x:["to throw something forward again","to throw something away for good"]},

{w:"subject", seg:[["sub","under","sub"],["ject","throw","ject"]],
 g:"thrown under — a person under a ruler, or a topic placed under discussion", n:`One word, two branches: the political subject (under authority) and the grammatical subject (what is placed under discussion).`,
 x:["thrown forward into a new position","thrown between two opposing sides"]},

{w:"interrupt", seg:[["inter","between","inter"],["rupt","break","rupt"]],
 g:"to break in between",
 x:["to break something completely apart","to break out of a place"]},

{w:"bankrupt", seg:[["bank","bench","(none)"],["rupt","broken","rupt"]],
 g:"financially broken", n:`From Italian banca rotta, "broken bench": a moneylender's bench in the market was smashed when he could not pay.`,
 x:["a bank that has closed its doors","a person who has broken the bank's rules"]},

{w:"describe", seg:[["de","down","de"],["scribe","write","scrib"]],
 g:"to write something down, setting it out in words",
 x:["to write something under a heading","to write something out again"]},

{w:"prescription", seg:[["pre","before","pre"],["script","write","scrib"],["ion","act of","tion"]],
 g:"a writing made before the medicine is given",
 x:["a writing made after the medicine is taken","a writing that forbids a medicine"]},

{w:"subscribe", seg:[["sub","under","sub"],["scribe","write","scrib"]],
 g:"to write one's name underneath a document",
 x:["to write one's name at the top of a document","to write a document out in full"]},

{w:"inspect", seg:[["in","into","in_into"],["spect","look at","spec"]],
 g:"to look into something closely",
 x:["to look past something without noticing","to look at something from a distance"]},

{w:"retrospect", seg:[["retro","backward","retro"],["spect","look at","spec"]],
 g:"a looking back at what happened",
 x:["a looking forward to what may happen","a look at something from above"]},

{w:"spectator", seg:[["spect","look at","spec"],["ator","one who","ant"]],
 g:"one who looks on",
 x:["one who takes part in the event","one who writes about the event"]},

{w:"evident", seg:[["e","out","ex"],["vid","see","vid"],["ent","performing","ant"]],
 g:"seen out in the open; plainly visible or clear",
 x:["hidden from sight","seen only by a few"]},

{w:"provide", seg:[["pro","ahead","pro"],["vide","see","vid"]],
 g:"to see ahead and so make ready — to supply what will be needed", n:`Latin providere, "to foresee". The noun is providence: foresight.`,
 x:["to see something after it has happened","to see something for someone else"]},

{w:"supervise", seg:[["super","over","super"],["vise","see","vid"]],
 g:"to look over the work of others",
 x:["to look under the work of others","to look away from what others do"]},

{w:"revive", seg:[["re","again","re"],["vive","live","viv"]],
 g:"to bring back to life",
 x:["to live through something difficult","to live somewhere again"]},

{w:"survive", seg:[["sur","beyond","super"],["vive","live","viv"]],
 g:"to live beyond an event that could have killed you", n:`Latin supervivere came through French, which wore super- down to sur-.`,
 x:["to live through an event unharmed","to live after everyone else has left"]},

{w:"evoke", seg:[["e","out","ex"],["voke","call","voc"]],
 g:"to call something out — a memory, a feeling",
 x:["to call something in from elsewhere","to call something back to where it was"]},

{w:"provoke", seg:[["pro","forth","pro"],["voke","call","voc"]],
 g:"to call something forth — to stir up a reaction",
 x:["to call something off at the last moment","to call something by the wrong name"]},

{w:"invoke", seg:[["in","in","in_into"],["voke","call","voc"]],
 g:"to call something in — a law, a god, an authority",
 x:["to call something out into the open","to call something back from the past"]},

{w:"conduct", seg:[["con","together","con"],["duct","lead","duc"]],
 g:"to lead or guide along with — and the way something is led",
 x:["to lead something away from others","to lead something to a complete stop"]},

{w:"produce", seg:[["pro","forward","pro"],["duce","lead","duc"]],
 g:"to lead something forward into existence — to bring it out",
 x:["to lead something back to its source","to lead something under cover"]},

{w:"reduce", seg:[["re","back","re"],["duce","lead","duc"]],
 g:"to lead something back — to bring it down in size",
 x:["to lead something forward into the open","to lead something completely away"]},

{w:"abduct", seg:[["ab","away","ab"],["duct","lead","duc"]],
 g:"to lead someone away by force",
 x:["to lead someone toward safety","to lead someone into a trap"]},

{w:"transmit", seg:[["trans","across","trans"],["mit","send","mit"]],
 g:"to send something across",
 x:["to send something back","to send something without a message"]},

{w:"dismiss", seg:[["dis","apart","dis"],["miss","send","mit"]],
 g:"to send someone apart from you — to let them go",
 x:["to send someone toward you","to send someone a message"]},

{w:"promise", seg:[["pro","forth","pro"],["mise","send","mit"]],
 g:"a statement sent forth about what you will do",
 x:["a statement sent back about what you did","a statement kept to yourself"]},

{w:"compose", seg:[["com","together","con"],["pose","place","pos"]],
 g:"to place things together — to make a whole",
 x:["to place things one after another in a line","to place things out in the open"]},

{w:"expose", seg:[["ex","out","ex"],["pose","place","pos"]],
 g:"to place something out where it can be seen",
 x:["to place something under cover","to place something between two things"]},

{w:"postpone", seg:[["post","after","post"],["pone","place","pos"]],
 g:"to place something after its proper time — to defer it",
 x:["to place something before its proper time","to place something in writing"]},

{w:"extract", seg:[["ex","out","ex"],["tract","pull","tract"]],
 g:"to pull something out",
 x:["to pull something together into one place","to pull something across a surface"]},

{w:"attract", seg:[["at","toward","ad"],["tract","pull","tract"]],
 g:"to pull something toward you", n:`That "at-" is ad-, worn down to fit the t: ad + tractum.`,
 x:["to pull something away from you","to pull something apart"]},

{w:"distract", seg:[["dis","apart","dis"],["tract","pull","tract"]],
 g:"to pull someone's attention apart from what they were doing",
 x:["to pull someone's attention back to the task","to pull someone toward a decision"]},

{w:"contract", seg:[["con","together","con"],["tract","pull","tract"]],
 g:"to pull together — and the document that binds two parties together", n:`The noun and the verb are the same image: two parties drawn into one agreement.`,
 x:["to pull something apart into sections","to pull something out of an agreement"]},

{w:"progress", seg:[["pro","forward","pro"],["gress","step","grad"]],
 g:"a stepping forward",
 x:["a stepping back to the start","a stepping between two stages"]},

{w:"congress", seg:[["con","together","con"],["gress","step","grad"]],
 g:"a stepping together — an assembly of representatives",
 x:["a stepping apart into separate groups","a stepping out of public life"]},

{w:"regress", seg:[["re","back","re"],["gress","step","grad"]],
 g:"to step back to an earlier state",
 x:["to step forward into a new state","to step aside from a conflict"]},

{w:"convert", seg:[["con","completely","con"],["vert","turn","vert"]],
 g:"to turn something completely — to change its form",
 x:["to turn something back to its old form","to turn something away from you"]},

{w:"reverse", seg:[["re","back","re"],["verse","turn","vert"]],
 g:"to turn something back the other way",
 x:["to turn something forward at speed","to turn something inside out"]},

{w:"adverse", seg:[["ad","against","ad"],["verse","turned","vert"]],
 g:"turned against you — unfavourable",
 x:["turned in your favour","turned away from everyone"]},

{w:"universe", seg:[["uni","one","uni"],["verse","turned","vert"]],
 g:"all things turned into one", n:`Latin universum: "turned into one". The same idea of unity sits inside "university" — a group turned into one body.`,
 x:["all things turned away from each other","all things turning in a circle"]},

{w:"sequence", seg:[["sequ","follow","sequ"],["ence","state of","ance"]],
 g:"a set of things following one after another",
 x:["a set of things that happen at the same time","a set of things that never repeat"]},

{w:"consecutive", seg:[["con","together","con"],["secut","follow","sequ"],["ive","tending to","ive"]],
 g:"following one another without a break",
 x:["following one another at long intervals","breaking the order of what came before"]},

{w:"contact", seg:[["con","together","con"],["tact","touch","tang"]],
 g:"a touching together",
 x:["a pulling apart","a looking over"]},

{w:"retain", seg:[["re","back","re"],["tain","hold","ten"]],
 g:"to hold something back, keep it",
 x:["to hold something out to others","to hold something up high"]},

{w:"contain", seg:[["con","together","con"],["tain","hold","ten"]],
 g:"to hold something together inside",
 x:["to hold something back from others","to hold something out of reach"]},

{w:"maintain", seg:[["main","hand","man"],["tain","hold","ten"]],
 g:"to hold in the hand — to keep something up over time", n:`The "main" is manus, hand. Maintaining something is holding on to it.`,
 x:["to hold something in the mind","to hold something above the head"]},

{w:"subterranean", seg:[["sub","under","sub"],["terr","earth","terr"],["anean","belonging to","al"]],
 g:"belonging to what is under the earth",
 x:["belonging to what is above the earth","belonging to the earth's surface only"]},

{w:"audience", seg:[["aud","hear","aud"],["ience","state of","ance"]],
 g:"the state of hearing — and those who hear", n:`One of the words that shifted from the act to the people doing it: an audience was first "a hearing".`,
 x:["those who speak to a group","the place where a performance happens"]},

{w:"audible", seg:[["aud","hear","aud"],["ible","able to be","able"]],
 g:"able to be heard",
 x:["able to hear well","able to be understood"]},

{w:"fracture", seg:[["fract","break","fract"],["ure","act of","tion"]],
 g:"a breaking, especially of bone",
 x:["a joining of two broken parts","a bending without breaking"]},

{w:"fragile", seg:[["frag","break","fract"],["ile","able to be","able"]],
 g:"easily broken",
 x:["difficult to break","already broken"]},

{w:"gratitude", seg:[["grat","thanks","grat"],["itude","state of","tude"]],
 g:"the state of being thankful",
 x:["the state of feeling pleased with oneself","the state of owing a favour"]},

{w:"congratulate", seg:[["con","together","con"],["grat","rejoice","grat"],["ulate","to make","ate"]],
 g:"to rejoice together with someone over their good fortune",
 x:["to give someone a gift in public","to praise someone behind their back"]},

{w:"mortuary", seg:[["mort","death","mort"],["uary","place for","ary"]],
 g:"a place for the dead",
 x:["a place for the dying to recover","a place where death is recorded"]},

{w:"mortgage", seg:[["mort","death","mort"],["gage","pledge","(none)"]],
 g:"a pledge that dies with the debt — or with the land", n:`From Old French, "dead pledge": the agreement dies when the debt is paid, or when the property is lost.`,
 x:["a pledge made to a dead person","a debt that can never be paid off"]},

{w:"immortal", seg:[["im","not","in_neg"],["mort","death","mort"],["al","relating to","al"]],
 g:"not subject to death",
 x:["living a very long time but still dying","having already died"]},

{w:"effort", seg:[["ef","out","ex"],["fort","strength","fort"]],
 g:"strength put out — exertion",
 x:["strength held back","strength shared with others"]},

{w:"comfort", seg:[["com","together","con"],["fort","strength","fort"]],
 g:"strengthening together — originally, to give someone strength", n:`The modern "soothe" sense is a softening of the original: comfort was what you gave a person who needed to be made strong.`,
 x:["sitting together in silence","being made to feel weak"]},

{w:"inspire", seg:[["in","in","in_into"],["spire","breathe","spir"]],
 g:"to breathe something in — and so to fill someone with a feeling", n:`The old sense was literal: a god breathed spirit into a person.`,
 x:["to breathe out and let something go","to breathe together with others"]},

{w:"expire", seg:[["ex","out","ex"],["pire","breathe","spir"]],
 g:"to breathe out one's last — to come to an end",
 x:["to breathe in deeply","to run out of air but recover"]},

{w:"conspire", seg:[["con","together","con"],["spire","breathe","spir"]],
 g:"to breathe together — to plot in whispers with others",
 x:["to plot alone against everyone","to speak openly about a plan"]},

{w:"education", seg:[["e","out","ex"],["duc","lead","duc"],["ation","act of","tion"]],
 g:"the leading out of a person's capacities", n:`Latin educare, "to lead out" — though the Romans also used it simply for "to rear, bring up".`,
 x:["the putting in of facts","the training of a person by punishment"]}
];
