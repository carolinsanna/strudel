// Burning Up - Madonna (Demo em Si Menor - 138 BPM)
// PRODUCTION STUDY - @carolinsanna
setcpm(138/4)

// ============
// 1. TIMBRES
// ============

// TODO: testar gm_electric_bass_pick
const timbreBaixo = (padrao) => stack(
  // Camada principal: baixo eletrico
  padrao
    .s("gm_electric_bass_finger")
    .lpf(1850)                        // Corta o som metalico artificial do sample GM
    .shape(0.18)                      // Leve drive de amplificador Ampeg
    .gain("[0.95 0.78 0.88 0.76]*2")  // Simula dinamica humana de palhetada (forte/fraco)
    .room(0.12),
  // Camada sub-grave suave de estudio
  padrao
    .s("square")                      //triangle ???
    .lpf(220)
    .gain(0.32)
)

// Guitarra Base overdrive - esquerda
const timbreGtrBase = (padrao) => padrao
  .s("gm_overdriven_guitar")
  .lpf(3200)
  .shape(0.28)
  .room(0.25)
  .pan(0.35)
  .gain(0.62)

// Guitarra Solo Lead overdrive - direita
const timbreGtrLead = (padrao) => padrao
  .s("gm_distortion_guitar")
  .lpf(3600)
  .shape(0.32)
  .delay(0.22)
  .delaytime(0.125)
  .room(0.3)
  .pan(0.65)
  .gain(0.65)

//compassos vazios
const silencio = silence

// ============
// 2. BATERIA
// ============

// A (compassos impares: 1, 3, 5...): bumbo nos tempos 1 e 3
const batidaImpar = stack(
  s("bd ~ ~ ~ bd ~ ~ ~"),
  s("~ ~ sd ~ ~ ~ sd ~").room(0.28),
  s("hh*8").gain("[0.55 0.82]*4")
).bank("LinnDrum")

// B (compassos pares: 2, 4, 6...): bumbo sincopado no "e" do 2 e fim do 4
const batidaPar = stack(
  s("bd ~ ~ bd ~ bd ~ bd"),
  s("~ ~ sd ~ ~ ~ sd ~").room(0.28),
  s("hh*8").gain("[0.55 0.82]*4")
).bank("LinnDrum")

//TODO refinar chimbal aberto - descompasso com as guitarras
// C (finais de verso do refrao/Verso 3 com chimbal aberto no final)
const batidaOpenHH = stack(
  s("bd ~ ~ ~ bd ~ ~ bd"),
  s("~ ~ sd ~ ~ ~ sd ~").room(0.28),
  s("hh*7 oh").gain("[0.55 0.82]*4")
).bank("LinnDrum")

// Pequena variacao de bumbo duplo dos compassos 18, 42, 46
const batidaViradaCurta = stack(
  s("bd ~ ~ bd ~ bd ~ [bd bd]"),
  s("~ ~ sd ~ ~ ~ sd ~").room(0.28),
  s("hh*8").gain("[0.55 0.82]*4")
).bank("LinnDrum")

const bateraVerso2Comp = cat(batidaImpar, batidaPar)
const bateraVerso4Comp = cat(batidaImpar, batidaPar, batidaImpar, batidaViradaCurta)
const bateraRefrao2Comp = cat(batidaImpar, batidaOpenHH)

// ==========
// 3. BAIXO
// ==========

// Riff / Verso 1 e 2 (4 compassos: Bm -> D/E -> A->Bm -> D/A) - ex: Comp. 5 a 8
const baixoRiff4 = timbreBaixo(cat(
  note("[b1 b1] [b1 ~] [~ b1] [b1 b1]"),       // Comp 5: casa 2 corda A
  note("[d2 d2] [~ e2] [~ e2] [~ e2]"),       // Comp 6: casas 5 e 7 corda A
  note("[a1 b1] [b1 ~] [~ b1] [b1 b1]"),       // Comp 7: 0 -> 2 corda A
  note("[d2 d2] [~ a1] [~ a1] [~ a1]")        // Comp 8: 5 corda A -> 5 corda E
))

// Variacao sutil do Comp. 10 (3 notas na casa 7 no final)
const baixoRiff4Var = timbreBaixo(cat(
  note("[b1 b1] [b1 ~] [~ b1] [b1 b1]"),
  note("[d2 d2] [~ e2] [e2 e2] [~ e2]"),
  note("[a1 b1] [b1 ~] [~ b1] [b1 b1]"),
  note("[d2 d2] [~ a1] [~ a1] [~ a1]")
))

// Pre-Refrao (Comp. 29-30 / 55-56 / 83-84): subida tensa em Si (casa 2)
const baixoPreRefrao = timbreBaixo(cat(
  note("b1*8"),
  note("[b1 b1] [~ b1] [~ b1] [~ b1]")
))

// Refrao 1 (Comp. 31-38: 8 compassos -> 3x [G-D -> E] + 2 compassos em F#)
const baixoRefrao1 = timbreBaixo(cat(
  note("[g1 ~] [g2 b1] [d2 a2] [d2 e1]"),      // Comp 31
  note("[~ e2] [~ e1] [e1 e2] [e1 d2]"),       // Comp 32
  note("[g1 ~] [g2 b1] [d2 a2] [d2 e1]"),      // Comp 33
  note("[~ e2] [~ e1] [e1 e2] [e1 d2]"),       // Comp 34
  note("[g1 ~] [g2 b1] [d2 d2] [b1 e1]"),      // Comp 35
  note("[~ e2] [~ e1] [e1 e2] [e1 e2]"),       // Comp 36
  note("[f#1 ~] [f#1 f#1] [f#1 f#2] [f#1 f#1]"), // Comp 37
  note("[~ f#2] [e1 d2] [~ b1] [f#1 ~]")       // Comp 38
))

// Refrao 2 (Comp. 57-64: fechamento melodico em F# no comp. 64)
const baixoRefrao2 = timbreBaixo(cat(
  note("[g1 ~] [~ g1] [d2 d2] [a1 e1]"),       // Comp 57
  note("[~ e2] [~ e1] [e1 e2] [e1 d2]"),       // Comp 58
  note("[g1 ~] [g2 b1] [d2 d2] [e2 e2]"),      // Comp 59
  note("[e1 e2] [~ e1] [e1 e2] [e1 d2]"),      // Comp 60
  note("[g1 ~] [g2 b1] [d2 a2] [d2 e1]"),      // Comp 61
  note("[~ e2] [~ e1] [e1 e2] [e1 d2]"),       // Comp 62
  note("[f#1 ~] [f#1 f#1] [f#1 f#2] [f#1 f#1]"), // Comp 63
  note("[~ f#2] [b1 d2] [a1 a2] [f#1 g#2]")    // Comp 64
))

// Verso 3 / Interludio Oitavado (Comp. 65-72: groove disco-rock em oitavas!)
const baixoVerse3 = timbreBaixo(cat(
  note("[b1 ~] [b2 b1] [b1 b2] [b1 d2]"),      // Comp 65
  note("[~ d2] [~ d2] [d2 d2] [d2 d2]"),       // Comp 66
  note("[b1 ~] [b2 b1] [b1 b2] [b1 g1]"),      // Comp 67
  note("[d2 a2] [~ d2] [d2 a2] [~ d2]"),       // Comp 68
  note("[b1 ~] [~ b1] [b1 b2] [b1 d2]"),       // Comp 69
  note("[d2 a2] [d2 a2] [d2 a2] [d2 a2]"),     // Comp 70
  note("[g1 g1] [g1 g1] [g1 g2] [g1 f#1]"),    // Comp 71
  note("[~ f#2] [f#2 f#1] [f#1 f#2] [f#1 f#2]") // Comp 72
))

// Solo / ponte Parte 1 (Comp. 73-74: 2 compassos curtos antes de retomar o riff)
const baixoBridgeCurto = timbreBaixo(cat(
  note("[b1 b1] [b1 ~] [~ b1] [b1 b1]"),       // Comp 73
  note("[d2 d2] [~ a1] [~ a1] [~ a1]")        // Comp 74
))

// Verse 4 (Comp. 93-100: retorno das oitavas)
const baixoVerse4 = timbreBaixo(cat(
  note("[b1 ~] [b2 b1] [b1 b2] [b1 d2]"),      // Comp 93
  note("[~ d2] [~ d2] [d2 d2] [d2 d2]"),       // Comp 94
  note("[b1 ~] [b2 b1] [b1 b2] [b1 d2]"),      // Comp 95
  note("[~ a2] [d2 a2] [d2 a2] [d2 a2]"),      // Comp 96
  note("[b1 ~] [b2 b1] [b1 b2] [b1 d2]"),      // Comp 97
  note("[~ d2] [d2 d2] [d2 d2] [d2 d2]"),      // Comp 98
  note("[g1 ~] [g2 g1] [g1 g2] [g1 f#1]"),     // Comp 99
  note("[~ f#2] [~ f#1] [f#1 f#2] [f#1 f#2]")  // Comp 100
))

// Refrao 3 Duplo + Fade Out (Loop de 2 compassos G -> E dos comp. 101 a 126)
const baixoRefraoFinalLoop = timbreBaixo(cat(
  note("[g1 ~] [g2 b1] [d2 d2] [d2 e1]"),
  note("[~ e2] [~ e1] [e1 e2] [e1 d2]")
))

// ===========================
// 4. GUITARRAS DISTORCIDAS
// ===========================

//TODO: refinar comp 11

// Intro Comp. 1-4 (Ataque isolado de A5 no comp. 3)
const gtrIntro = timbreGtrBase(cat(
  silencio,
  silencio,
  note("[a2,e3,a3] ~ ~ ~"),
  silencio
))

// Riff Inicial Comp. 5-12
const gtrRiff = timbreGtrBase(cat(
  note("[a2,e3,a3] [a2,e3,a3] ~ ~"),                    // Comp 5
  silencio,                                             // Comp 6
  note("[e3,a3] [e3,a3] [e3,a3] [e3,a3] ~ ~ ~ [e3,a3]"),// Comp 7
  silencio,                                             // Comp 8
  note("[a2,e3,a3]*8"),                                 // Comp 9
  note("[e3,a3,e4] ~ ~ ~"),                             // Comp 10
  note("[e3,a3]*5 [d3,g3] ~ ~"),                        // Comp 11
  silencio                                              // Comp 12
))

// Pre-Refrao Comp. 29-30 (Nota E4 sustentada abrindo para acorde no 30)
const gtrPreRefrao1 = timbreGtrBase(cat(
  note("~ e4 ~ ~"),
  note("[e2,b2,e3,g#3,b3,e4] ~ ~ ~")
))

// Refrao 1 Comp. 31-38 (Power chords e triades G/D -> E -> F#)
const gtrRefrao1Base = timbreGtrBase(cat(
  note("[a3,d4,f#4]*4 [a3,c#4,e4]*4"),                  // Comp 31
  note("~ [e2,b2,e3,g#3,b3,e4]*3 ~ [e2,b2,e3,g#3,b3,e4]*2 ~"), // Comp 32
  note("[a3,d4,f#4]*4 [a3,c#4,e4]*4"),                  // Comp 33
  note("~ [e2,b2,e3,g#3,b3,e4]*7"),                     // Comp 34
  note("[e3,a3,c#4,f#4] ~ [e3,a3,c#4,f#4]*2 [d3,a3,d4,f#4]*4"), // Comp 35
  note("[~ b3] [g#3 e3] [~ b3] [g#3 e3]"),              // Comp 36 (arpejo!)
  note("[f#2,c#3,f#3,a#3,c#4,f#4] ~ ~ [f#2,c#3,f#3,a#3] ~ [f#2,c#3,f#3,a#3] ~ ~"), // Comp 37
  note("~ [f#3,a3,d4] ~ ~ [f#3,a3,d4] ~ [a3,e4] ~")     // Comp 38
))

// Dobra da Gtr Lead no Comp. 36 e vibrato no Comp. 39
const gtrRefrao1Lead = timbreGtrLead(cat(
  silencio, silencio, silencio, silencio, silencio,
  note("[g#3 b3] [g#3 e3] [~ b3] [g#3 e3]"),            // Comp 36
  silencio, silencio
))

// Refrao 2 Comp. 57-64 (Acordes G -> D -> E abertos)
const gtrRefrao2Base = timbreGtrBase(cat(
  note("[g2,b2,d3,g3,d4,g4] ~ [g2,b2,d3,g3]*2 [d3,a3,d4,f#4]*4"), // Comp 57
  note("~ [e2,b2,e3,g#3,b3,e4]*5 ~ ~"),                           // Comp 58
  note("[g2,d3,g3,b3,d4,g4] ~ [g2,d3,g3]*2 [d3,a3,d4,f#4]*3 [e2,b2,e3,g#3]"), // Comp 59
  note("~ [e2,b2,e3,g#3,b3,e4]*5 ~ ~"),                           // Comp 60
  note("[g2,d3,g3,b3,d4,g4] ~ ~ ~ [d3,a3,d4,f#4] ~ ~ [e2,b2,e3,g#3]"), // Comp 61
  note("~ [e2,b2,e3,g#3]*7"),                                     // Comp 62
  note("[f#2,c#3,f#3,a#3,c#4,f#4] ~ ~ [f#2,c#3,f#3,a#3] ~ [f#2,c#3,f#3,a#3] ~ ~"), // Comp 63
  note("~ [a3,d4] ~ [a3,d4] [a3,d4,f#4] ~ [a3,e4] ~")             // Comp 64
))

// Verso 3 Riffs de Guitarra Comp. 65-72
const gtrVerse3Base = timbreGtrBase(cat(
  note("[e3,a3] ~ ~ ~"),                                // Comp 65
  note("~ [a3,d4,f#4] ~ [a3,d4,f#4] ~ [a3,d4,f#4] ~ [a3,d4,f#4]"), // Comp 66
  note("[~ a3] [d4 g4] [~ f#4] [g4 d4]"),               // Comp 67
  note("~ a3*7"),                                       // Comp 68
  note("[~ a3] [d4 g4] [~ f#4] [d4 a3]"),               // Comp 69
  note("~ g3 ~ g3 ~ g3 ~ g3"),                          // Comp 70
  note("~ [g4,b4,e5] ~ [g4,b4,e5] ~ [g4,b4,e5] ~ [g4,b4,e5]"), // Comp 71 (casa 12!)
  silencio                                              // Comp 72
))

// Solo / Ponte Comp. 73-92 
const gtrSoloBridge = stack(
  timbreGtrBase(cat(
    note("[e3,a3] ~ ~ ~"), silencio,                    // Comp 73-74
    note("~ ~ a3 b3"), silencio,                        // Comp 75-76
    silencio, silencio, silencio, silencio,             // Comp 77-80
    silencio, note("[b2,f#3,b3,d4,f#4,b4] ~ ~ ~"),      // Comp 81-82
    note("~ ~ e4 ~"), note("d4 ~ ~ c4"),                // Comp 83-84
    note("[g2,d3,g3,b3] ~ ~ ~ [f#2,c#3,f#3,a3] ~ ~ ~"), // Comp 85
    note("[b3 b3] [e4 b3] [b3 e4] [b3 e4]"),            // Comp 86
    note("[e3,b3,d#4] ~ ~ [d3,a3,c#4]*2 ~ ~ [e3,b3,e4]"),// Comp 87
    note("~ e4 e4 ~ ~ ~ ~ e4"),                         // Comp 88
    note("[a3,d4,f#4] ~ ~ ~ [a3,c#4,e4] ~ ~ ~"),        // Comp 89
    silencio,                                           // Comp 90
    note("[a2,e3,a3] ~ ~ [a2,e3,a3] ~ [a2,e3,a3] ~ ~"), // Comp 91
    silencio                                            // Comp 92
  )),
  timbreGtrLead(cat(
    silencio, silencio, silencio, silencio,
    note("e4 ~ ~ f#4"), silencio,                       // Comp 77-78 (casas 9->10)
    silencio, silencio, silencio, silencio,
    note("~ ~ e4 ~"), note("d4 ~ ~ c4"),                // Comp 83-84 (dobra!)
    silencio,
    note("[b3 b3] [e4 b3] [b3 e4] [b3 e4]"),            // Comp 86
    note("[e3,b3,d#4] ~ ~ [d3,a3,c#4]*2 ~ ~ [e3,b3,e4]"),// Comp 87
    note("~ e4 e4 ~ ~ ~ ~ e4"),                         // Comp 88
    silencio,
    note("b3 ~ ~ ~"),                                   // Comp 90
    silencio,
    note("[a3 b3] ~ ~ e4 ~ f#4 ~")                      // Comp 92
  ))
)

// Refrao 3 Comp. 101-120 (Base G -> D -> E com fills melodicos)
const gtrRefrao3Loop = timbreGtrBase(cat(
  note("[g2,d3,g3,b3,d4,g4] ~ ~ ~ [d3,a3,d4,f#4] ~ ~ ~"),
  note("~ [e2,b2,e3,g#3,b3,e4]*5 ~ [d3,a3,d4,f#4]")
))

// Solo Final / Fade Out (Comp. 121-126: Lick agudo nas casas 10, 12, 14, 15!)
const gtrFadeOutSolo = stack(
  timbreGtrBase(cat(
    note("~ [b3,d4,g4] ~ [b3,d4,g4] ~ [a3,d4,f#4] ~ [a3,d4,f#4]"), // Comp 121
    note("~ [e2,b2,e3,g#3,b3,e4]*7"),                              // Comp 122
    note("[e2,b2,e3,g#3,b3,e4]*8"),                                // Comp 123
    note("[a4 f#4] [a4 f#4] [a4 f#4] [a4 f#4]"),                   // Comp 124 (dobra!)
    note("[e2,b2,e3,g#3,b3,e4] ~ ~ ~"),                            // Comp 125
    note("[a2,e3,a3]*8")                                           // Comp 126
  )),
  timbreGtrLead(cat(
    note("[~ d5] [e5 d5] [~ d5] [~ a4]"),               // Comp 121: 15-12-15-14
    note("[g4 g4] [f#4 e5] [~ e5] [f#4 e5]"),           // Comp 122: 12-10-12
    note("[~ g4] [f#4 g4] [~ f#4] [g4 f#4]"),           // Comp 123
    note("[a4 f#4] [a4 f#4] [a4 f#4] [a4 f#4]"),        // Comp 124: 10-12-10-12
    note("[b3 f#4] [g#4 f4] [~ f4] [f4 f4]"),           // Comp 125
    note("[~ f4] [e4 e4] [f4 f4] [e4 e4]")              // Comp 126: fade out!
  )).gain("<0.7 0.68 0.62 0.55 0.45 0.35>")             // Volume caindo no Fade Out!
)

// ========================
// 5. MONTA AS SECOES
// ========================

const secaoIntro = stack(bateraVerso2Comp, gtrIntro)                                // Comp 1-4 (4c)
const secaoRiff = stack(bateraVerso2Comp, cat(baixoRiff4, baixoRiff4Var), gtrRiff)  // Comp 5-12 (8c)

const secaoVerse1 = stack(                                                          // Comp 13-30 (18c)
  bateraVerso4Comp,
  arrange([16, baixoRiff4], [2, baixoPreRefrao]),
  arrange([16, silencio], [2, gtrPreRefrao1])
)

const secaoChorus1 = stack(bateraRefrao2Comp, baixoRefrao1, gtrRefrao1Base, gtrRefrao1Lead) // Comp 31-38 (8c)

const secaoVerse2 = stack(                                                          // Comp 39-56 (18c)
  bateraVerso4Comp,
  arrange([16, baixoRiff4], [2, baixoPreRefrao]),
  arrange([1, timbreGtrLead(note("d4 ~ ~ ~"))], [16, silencio], [1, timbreGtrBase(note("[f#2,c#3,f#3,a#3,b4] ~ ~ ~"))])
)

const secaoChorus2 = stack(bateraRefrao2Comp, baixoRefrao2, gtrRefrao2Base)         // Comp 57-64 (8c)
const secaoVerse3 = stack(bateraRefrao2Comp, baixoVerse3, gtrVerse3Base)            // Comp 65-72 (8c)

const secaoSoloBridge = stack(                                                      // Comp 73-92 (20c)
  bateraRefrao2Comp,
  arrange([2, baixoBridgeCurto], [8, baixoRiff4], [2, baixoPreRefrao], [8, baixoRefrao1]),
  gtrSoloBridge
)

const secaoVerse4 = stack(                                                          // Comp 93-100 (8c)
  bateraRefrao2Comp,
  baixoVerse4,
  arrange([1, timbreGtrBase(note("[e3,a3] ~ ~ ~"))], [5, silencio], [2, timbreGtrBase(note("[a3,d4,b4] ~ ~ ~"))])
)

const secaoChorus3 = stack(bateraRefrao2Comp, baixoRefraoFinalLoop, gtrRefrao3Loop) // Comp 101-120 (20c)
const secaoFadeOut = stack(bateraRefrao2Comp, baixoRefraoFinalLoop, gtrFadeOutSolo) // Comp 121-126 (6c)

// ============
// 6. ARRANJO
// ============

arrange(
  [4,  secaoIntro],       // Comp. 1–4
  [8,  secaoRiff],        // Comp. 5–12
  [18, secaoVerse1],      // Comp. 13–30
  [8,  secaoChorus1],     // Comp. 31–38
  [18, secaoVerse2],      // Comp. 39–56
  [8,  secaoChorus2],     // Comp. 57–64
  [8,  secaoVerse3],      // Comp. 65–72
  [20, secaoSoloBridge],  // Comp. 73–92
  [8,  secaoVerse4],      // Comp. 93–100
  [20, secaoChorus3],     // Comp. 101–120
  [6,  secaoFadeOut]      // Comp. 121–126
)