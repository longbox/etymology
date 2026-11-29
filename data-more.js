// Bank extension 1 of 3 — extra Greek pieces, appended to the base arrays.
window.PREFIXES = (window.PREFIXES || []).concat([
{id:"cata", f:"cata- / kat-", t:"prefix", l:"Greek", g:"down, against, thoroughly",
 s:`Greek kata "down, downwards" — and in compounds also "against" and, by extension, "thoroughly". Before a rough breathing it turns into kath- (katharsis, katholikos), which is why the same prefix appears as cata- in catastrophe and cath- in catholic.`,
 kin:["kat-, kath-", "ana-"], ex:["catastrophe","cataclysm","catalog","catatonic"]},

{id:"apo", f:"apo-", t:"prefix", l:"Greek", g:"away from",
 s:`Greek apo "away from, off". Apostrophe is "a turning away"; apology is "a speaking off" (a defence); apocalypse is "an uncovering" — a revelation, not a disaster.`,
 kin:["ab-", "ex-"], ex:["apostrophe","apology","apocalypse"]},

{id:"holo", f:"holo-", t:"prefix", l:"Greek", g:"whole, entire",
 s:`Greek holos "whole, entire". A hologram records the whole image in every part; a holocaust is "burnt whole". Catholic is kata + holos — "on the whole", universal — and has nothing to do with Rome.`,
 kin:["hol-"], ex:["hologram","holistic","catholic"]},

{id:"mega", f:"mega-", t:"prefix", l:"Greek", g:"great, large",
 s:`Greek megas, megalou "great". Megaphone = "great voice"; megalith = "great stone"; megalopolis = "great city". Megalomania is "great-madness" — the delusion of grandeur.`,
 kin:["macro-", "magn-"], ex:["megaphone","megalith","megalomania"]},

{id:"macro", f:"macro-", t:"prefix", l:"Greek", g:"long, large",
 s:`Greek makros "long, large". Macrocosm is the "great world" — the universe, as opposed to the microcosm, the little world of a person. Macro- and micro- are a matched pair.`,
 kin:["micro-", "mega-"], ex:["macrocosm","macroeconomics","macroscopic"]},

{id:"neo", f:"neo-", t:"prefix", l:"Greek", g:"new",
 s:`Greek neos "new, young". Neolithic is "new stone" (age); a neologism is a "new word"; a neophyte is a "newly planted" convert.`,
 kin:["nov-", "paleo-"], ex:["neolithic","neologism","neophyte"]},

{id:"paleo", f:"paleo-", t:"prefix", l:"Greek", g:"ancient",
 s:`Greek palaios "old, ancient", from palai "long ago". Paleontology is "the account of ancient things"; the Paleolithic is the "old stone" age.`,
 kin:["neo-", "arch-"], ex:["paleontology","paleolithic","paleography"]},

{id:"proto", f:"proto-", t:"prefix", l:"Greek", g:"first",
 s:`Greek prōtos "first". A prototype is the "first impression" (typos, a stamp); a protagonist is the "first competitor"; protocol was the first leaf glued onto a manuscript to certify it.`,
 kin:["prot-"], ex:["prototype","protagonist","protocol"]},

{id:"iso", f:"iso-", t:"prefix", l:"Greek", g:"equal, same",
 s:`Greek isos "equal, alike". An isosceles triangle has "equal legs"; an isotope sits in the "same place" in the table of elements; an isobar has the same pressure.`,
 kin:["homo-", "equ-"], ex:["isosceles","isotope","isometric"]},

{id:"idio", f:"idio-", t:"prefix", l:"Greek", g:"own, private",
 s:`Greek idios "one's own, private". An idiom is a form "of one's own"; an idiosyncrasy is one's "own mixture" of humours. "Idiot" began as "a private person" — one who took no part in public life.`,
 kin:["idi-"], ex:["idiom","idiosyncrasy","idiomatic"]},

{id:"the", f:"theo-", t:"prefix", l:"Greek", g:"god",
 s:`Greek theos "god". Theology = "the account of god"; an atheist is "without god"; a pantheon is "all gods". Apotheosis is "making into a god".`,
 kin:["the-"], ex:["theology","atheist","pantheon"]},

{id:"biblio", f:"biblio-", t:"prefix", l:"Greek", g:"book",
 s:`Greek biblion "book, scroll" — from Byblos, the Phoenician port that shipped papyrus. Bibliography = "book-writing"; a bibliophile is a book-lover; the Bible takes its name from the same word, meaning simply "the books".`,
 kin:["-biblio"], ex:["bibliography","bibliophile","bible"]},

{id:"cyclo", f:"cyclo-", t:"prefix", l:"Greek", g:"circle, wheel",
 s:`Greek kyklos "circle, wheel". A bicycle has "two wheels"; a cyclone is a "circling" storm; an encyclopedia was "the circle of learning" — the full round of a liberal education.`,
 kin:["cycl-"], ex:["bicycle","cyclone","encyclopedia"]},

{id:"astro", f:"astro- / aster-", t:"prefix", l:"Greek", g:"star",
 s:`Greek astron "star" — the same word gives aster, a star-shaped flower. Astronomy = "star-law"; an astronaut is a "star sailor"; a disaster is dis + astrum, "ill-starred", from reading misfortune in the heavens.`,
 kin:["aster-"], ex:["astronomy","astronaut","asteroid"]},

// ---------- suffixes ----------
{id:"itis", f:"-itis", t:"suffix", l:"Greek", g:"inflammation of",
 s:`Greek -itis, a feminine adjective ending used with nosos "disease" — so arthritis was "the joint disease". The -itis alone came to mean the inflammation: appendicitis, bronchitis, hepatitis.`,
 kin:["-osis"], ex:["arthritis","bronchitis","hepatitis"]},

{id:"osis", f:"-osis", t:"suffix", l:"Greek", g:"condition, process",
 s:`Greek -ōsis, the noun ending of verbs in -oun — it names a state or a process, not a thing. Neurosis, osmosis, psychosis, sclerosis. In medicine it marks a condition: thrombosis, necrosis.`,
 kin:["-sis", "-itis"], ex:["neurosis","osmosis","psychosis"]},

{id:"ectomy", f:"-ectomy", t:"suffix", l:"Greek", g:"cutting out",
 s:`Greek ektomē "a cutting out" (ek "out" + temnein "to cut"). An appendectomy removes the appendix. Contrast -tomy, which is any cutting: anatomy is a cutting up, not a removal.`,
 kin:["-tomy", "tom-"], ex:["appendectomy","tonsillectomy","hysterectomy"]},

{id:"tomy", f:"-tomy", t:"suffix", l:"Greek", g:"cutting",
 s:`Greek -tomia "a cutting". Anatomy is "a cutting up"; a tracheotomy cuts into the windpipe. The -ectomy form adds ek- "out", so it means cutting out rather than into.`,
 kin:["-ectomy", "tom-"], ex:["anatomy","tracheotomy","laparotomy"]},

{id:"philia", f:"-philia", t:"suffix", l:"Greek", g:"love of",
 s:`Greek philia "friendship, affection". Bibliophilia is the love of books; hemophilia was named for the old idea that the blood "loved" to flow. The opposite is -phobia.`,
 kin:["-phobia", "phil-"], ex:["hemophilia","bibliophilia","necrophilia"]},

{id:"escent", f:"-escent", t:"suffix", l:"Latin", g:"becoming",
 s:`Latin -escere, the ending of verbs meaning "to begin to be". Adolescent is "becoming adult"; convalescent is "growing strong"; incandescent is "becoming hot"; fluorescent is "flowing".`,
 kin:["-esce", "-escence"], ex:["adolescent","convalescent","incandescent"]},

// ---------- roots ----------
{id:"stroph", f:"stroph-", t:"root", l:"Greek", g:"turn",
 s:`Greek strophē "a turning", from strephein "to turn". A catastrophe is kata + strophē — "an overturning", the turn that ends a play. An apostrophe is "a turning away" from the audience.`,
 kin:["-strophe"], ex:["catastrophe","apostrophe","strophe"]},

{id:"ton", f:"ton-", t:"root", l:"Greek", g:"stretch, tension",
 s:`Greek tonos "a stretching, a pitch" — a string tensed to a note. Tone, tonic, monotone ("one pitch"), tonometer. Catatonic is kata + tonos: held in a tension downward, unresponsive.`,
 kin:["-tonic"], ex:["tone","monotone","catatonic"]},

{id:"kathar", f:"kathar-", t:"root", l:"Greek", g:"pure, clean",
 s:`Greek katharos "pure, clean". Catharsis is "a cleansing" — Aristotle's word for the purging of pity and fear at the theatre. Careful: catholic is not this word; it is kata + holos, "on the whole".`,
 kin:["cathar-"], ex:["catharsis","cathartic"]},

{id:"stasis", f:"stasis / sta-", t:"root", l:"Greek", g:"standing",
 s:`Greek stasis "a standing, a standing still" — and so a faction, a party that stands together. Static, statue, status, ecstasy ("standing outside oneself"), homeostasis ("standing the same"). Latin stare, "to stand", is the same ancient root.`,
 kin:["stat-", "sist-"], ex:["static","ecstasy","homeostasis"]},

{id:"klysm", f:"clysm-", t:"root", l:"Greek", g:"flood, washing",
 s:`Greek klyzein "to wash, drench", and klysmos "a flood". A cataclysm is kata + klysmos — a washing down, a deluge. The word is rare outside that one compound, which is why it feels opaque.`,
 kin:["-clysm"], ex:["cataclysm","cataclysmic"]},

{id:"nom", f:"nom-", t:"root", l:"Greek", g:"law, custom",
 s:`Greek nomos "law, custom, that which is assigned". Autonomy is "self-law"; economy is "household-law"; astronomy is "star-law"; taxonomy is the law of arrangement. Nomos is also where "number" and "nome" come from in some dialects.`,
 kin:["-nomy"], ex:["autonomy","economy","astronomy"]},

{id:"lith", f:"lith-", t:"root", l:"Greek", g:"stone",
 s:`Greek lithos "stone". A monolith is a single stone; a lithograph is drawn on stone; the Neolithic is the new stone age. Lithium was named from lithos because it was found in stone, not in plant ash.`,
 kin:["-lith"], ex:["monolith","lithograph","neolithic"]},

{id:"necr", f:"necr-", t:"root", l:"Greek", g:"dead body",
 s:`Greek nekros "corpse". A necropolis is a "city of the dead"; necrosis is the death of tissue; necromancy is divination by consulting the dead.`,
 kin:["necro-"], ex:["necropolis","necrosis","necromancy"]},

{id:"cosm", f:"cosm-", t:"root", l:"Greek", g:"world, order",
 s:`Greek kosmos meant "order, ornament" before it meant "world" — the universe as a well-arranged thing. Cosmos, cosmic, microcosm, and cosmopolitan, "citizen of the world".`,
 kin:["cosmo-"], ex:["cosmos","microcosm","cosmopolitan"]},

{id:"kin", f:"kin-", t:"root", l:"Greek", g:"movement",
 s:`Greek kinein "to move". Kinetic is "of movement"; cinema is short for cinématographe, the "movement-writer"; telekinesis is moving things at a distance.`,
 kin:["cin-", "kines-"], ex:["kinetic","cinema","telekinesis"]},

{id:"hem", f:"hem- / haem-", t:"root", l:"Greek", g:"blood",
 s:`Greek haima "blood". Anemia is "without blood"; a hemorrhage is a "bursting of blood"; hemoglobin is the "blood-globule". British spelling keeps the a: anaemia, haemorrhage.`,
 kin:["hemo-", "-emia"], ex:["anemia","hemorrhage","hemoglobin"]},

{id:"typ", f:"typ-", t:"root", l:"Greek", g:"impression, stamp",
 s:`Greek typos "a blow, an impression" — the mark a stamp leaves. Type was the printed impression; a prototype is the "first impression"; atypical is "without a type".`,
 kin:["-type"], ex:["type","prototype","atypical"]},

{id:"naut", f:"naut-", t:"root", l:"Greek", g:"sailor",
 s:`Greek nautēs "sailor", from naus "ship" — the same naus as in "navy" and "nautical". An astronaut is a "star sailor"; the Argonauts sailed the Argo.`,
 kin:["nav-"], ex:["astronaut","nautical","argonaut"]},

{id:"homeo", f:"homeo-", t:"root", l:"Greek", g:"same, like",
 s:`Greek homoios "like, similar". Homeostasis is "standing the same" — the body holding its conditions steady. Keep it apart from Latin homo "human" (homicide) and from homos "same" in homosexual: three different words in English.`,
 kin:["homo-", "iso-"], ex:["homeostasis","homeopathy","homeomorphic"]}
]);
