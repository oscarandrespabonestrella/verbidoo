import { expect, test } from 'vitest'
import type { Variant } from '../data/i18n'
import { verbById, VERBS } from '../data/verbs'
import { NOTES_EXTRA } from '../data/notes-extra'
import {
  conjugate,
  formText,
  infinitive,
  nonFiniteForms,
  noteFor,
  say,
  sentenceFor,
  verbKind,
} from './conjugate'
import { frenchNonFinite, frenchStems, silentTail, stemFamily } from './french'

const table = (id: string, variant: Variant, tense: string, pron = false) =>
  conjugate(verbById(id)!, variant, pron).find((t) => t.tense.id === tense)!
const row = (id: string, variant: Variant, tense: string, pron = false) =>
  table(id, variant, tense, pron)
    .forms.map((f) => (f ? formText(f) : '-'))
    .join(' ')

// Reference forms: RAE/DLE conjugation tables (es), Priberam (pt), standard grammars (en).
test.each([
  ['eat', 'en-US', 'present_simple', 'eat eat eats eat eat eat'],
  ['study', 'en-US', 'present_simple', 'study study studies study study study'],
  ['have', 'en-GB', 'present_simple', 'have have has have have have'],
  [
    'go',
    'en-US',
    'present_perfect_continuous',
    'have been going have been going has been going have been going have been going have been going',
  ],
  ['swim', 'en-US', 'past_perfect', 'had swum had swum had swum had swum had swum had swum'],
  ['eat', 'es-ES', 'pres', 'como comes come comemos coméis comen'],
  ['live', 'es-ES', 'pret', 'viví viviste vivió vivimos vivisteis vivieron'],
  ['play', 'es-ES', 'pret', 'jugué jugaste jugó jugamos jugasteis jugaron'],
  ['hug', 'es-419', 'pret', 'abracé abrazaste abrazó abrazamos abrazasteis abrazaron'],
  ['talk', 'es-ES', 'imperf', 'hablaba hablabas hablaba hablábamos hablabais hablaban'],
  ['have', 'es-ES', 'fut', 'tendré tendrás tendrá tendremos tendréis tendrán'],
  ['make', 'es-ES', 'cond', 'haría harías haría haríamos haríais harían'],
  [
    'write',
    'es-ES',
    'perf',
    'he escrito has escrito ha escrito hemos escrito habéis escrito han escrito',
  ],
  [
    'read',
    'es-ES',
    'prog',
    'estoy leyendo estás leyendo está leyendo estamos leyendo estáis leyendo están leyendo',
  ],
  ['go', 'es-ES', 'imperf', 'iba ibas iba íbamos ibais iban'],
  ['see', 'es-ES', 'fut', 'veré verás verá veremos veréis verán'],
  ['eat', 'pt-BR', 'pres', 'como comes come comemos comeis comem'],
  ['open', 'pt-BR', 'pret', 'abri abriste abriu abrimos abristes abriram'],
  ['talk', 'pt-BR', 'pret', 'falei falaste falou falamos falastes falaram'],
  ['talk', 'pt-PT', 'pret', 'falei falaste falou falámos falastes falaram'],
  ['play', 'pt-BR', 'pret', 'brinquei brincaste brincou brincamos brincastes brincaram'],
  ['dance', 'pt-BR', 'pret', 'dancei dançaste dançou dançamos dançastes dançaram'],
  ['read', 'pt-PT', 'imperf', 'lia lias lia líamos líeis liam'],
  ['go', 'pt-BR', 'imperf', 'ia ias ia íamos íeis iam'],
  ['make', 'pt-BR', 'fut', 'farei farás fará faremos fareis farão'],
  ['have', 'pt-BR', 'cond', 'teria terias teria teríamos teríeis teriam'],
  ['jump', 'pt-PT', 'pres', 'salto saltas salta saltamos saltais saltam'],
  ['jump', 'pt-BR', 'pres', 'pulo pulas pula pulamos pulais pulam'],
  [
    'eat',
    'pt-BR',
    'prog',
    'estou comendo estás comendo está comendo estamos comendo estais comendo estão comendo',
  ],
  [
    'eat',
    'pt-PT',
    'prog',
    'estou a comer estás a comer está a comer estamos a comer estais a comer estão a comer',
  ],
  [
    'write',
    'pt-PT',
    'mqp',
    'tinha escrito tinhas escrito tinha escrito tínhamos escrito tínheis escrito tinham escrito',
  ],
  ['eat', 'fr-FR', 'pres', 'mange manges mange mangeons mangez mangent'],
  ['eat', 'fr-FR', 'imp', 'mangeais mangeais mangeait mangions mangiez mangeaient'],
  ['eat', 'fr-FR', 'pc', 'ai mangé as mangé a mangé avons mangé avez mangé ont mangé'],
  ['study', 'fr-FR', 'imp', 'étudiais étudiais étudiait étudiions étudiiez étudiaient'],
  ['drink', 'fr-FR', 'imp', 'buvais buvais buvait buvions buviez buvaient'],
  ['drink', 'fr-FR', 'fut', 'boirai boiras boira boirons boirez boiront'],
  ['run', 'fr-FR', 'fut', 'courrai courras courra courrons courrez courront'],
  ['sleep', 'fr-FR', 'pc', 'ai dormi as dormi a dormi avons dormi avez dormi ont dormi'],
  ['learn', 'fr-FR', 'pres', 'apprends apprends apprend apprenons apprenez apprennent'],
  ['make', 'fr-FR', 'imp', 'faisais faisais faisait faisions faisiez faisaient'],
  ['make', 'fr-FR', 'cond', 'ferais ferais ferait ferions feriez feraient'],
  ['see', 'fr-FR', 'pc', 'ai vu as vu a vu avons vu avez vu ont vu'],
  ['want', 'fr-FR', 'pc', 'ai voulu as voulu a voulu avons voulu avez voulu ont voulu'],
  ['have', 'fr-FR', 'fut', 'aurai auras aura aurons aurez auront'],
  [
    'go',
    'fr-FR',
    'pc',
    'suis allé(e) es allé(e) est allé(e) sommes allé(e)s êtes allé(e)s sont allé(e)s',
  ],
  [
    'go',
    'fr-FR',
    'pqp',
    'étais allé(e) étais allé(e) était allé(e) étions allé(e)s étiez allé(e)s étaient allé(e)s',
  ],
  [
    'open',
    'fr-CA',
    'condp',
    'aurais ouvert aurais ouvert aurait ouvert aurions ouvert auriez ouvert auraient ouvert',
  ],
  [
    'listen',
    'fr-FR',
    'prog',
    "suis en train d'écouter es en train d'écouter est en train d'écouter sommes en train d'écouter êtes en train d'écouter sont en train d'écouter",
  ],
  [
    'talk',
    'fr-FR',
    'proche',
    'vais parler vas parler va parler allons parler allez parler vont parler',
  ],
  ['eat', 'fr-FR', 'ps', 'mangeai mangeas mangea mangeâmes mangeâtes mangèrent'],
  ['eat', 'fr-FR', 'subjimp', 'mangeasse mangeasses mangeât mangeassions mangeassiez mangeassent'],
  ['drink', 'fr-FR', 'subj', 'boive boives boive buvions buviez boivent'],
  ['drink', 'fr-FR', 'ps', 'bus bus but bûmes bûtes burent'],
  ['have', 'fr-FR', 'subj', 'aie aies ait ayons ayez aient'],
  ['have', 'fr-FR', 'imper', '- aie - ayons ayez -'],
  ['go', 'fr-FR', 'imper', '- va - allons allez -'],
  [
    'go',
    'fr-FR',
    'subjp',
    'sois allé(e) sois allé(e) soit allé(e) soyons allé(e)s soyez allé(e)s soient allé(e)s',
  ],
  ['go', 'fr-FR', 'ps', 'allai allas alla allâmes allâtes allèrent'],
  ['make', 'fr-FR', 'subjimp', 'fisse fisses fît fissions fissiez fissent'],
  ['open', 'fr-FR', 'imper', '- ouvre - ouvrons ouvrez -'],
  ['open', 'fr-FR', 'impneg', "- n'ouvre pas - n'ouvrons pas n'ouvrez pas -"],
  ['see', 'fr-FR', 'subj', 'voie voies voie voyions voyiez voient'],
  ['sleep', 'fr-FR', 'ps', 'dormis dormis dormit dormîmes dormîtes dormirent'],
  ['write', 'fr-FR', 'pa', 'eus écrit eus écrit eut écrit eûmes écrit eûtes écrit eurent écrit'],
  ['want', 'fr-FR', 'imper', '- veuille - veuillons veuillez -'],
  [
    'want',
    'fr-FR',
    'subjpqp',
    'eusse voulu eusses voulu eût voulu eussions voulu eussiez voulu eussent voulu',
  ],
  // Dutch: Wiktionary / Taalunie (woordenlijst.org) tables; 't kofschip for weak verbs.
  ['eat', 'nl-NL', 'ott', 'eet eet eet eten eten eten'],
  ['be', 'nl-NL', 'ott', 'ben bent is zijn zijn zijn'],
  ['have', 'nl-BE', 'ott', 'heb hebt heeft hebben hebben hebben'],
  ['go', 'nl-NL', 'ott', 'ga gaat gaat gaan gaan gaan'],
  ['work', 'nl-NL', 'ovt', 'werkte werkte werkte werkten werkten werkten'],
  ['play', 'nl-NL', 'ovt', 'speelde speelde speelde speelden speelden speelden'],
  ['wait', 'nl-NL', 'ovt', 'wachtte wachtte wachtte wachtten wachtten wachtten'],
  [
    'answer',
    'nl-NL',
    'ovt',
    'antwoordde antwoordde antwoordde antwoordden antwoordden antwoordden',
  ],
  ['believe', 'nl-NL', 'ovt', 'geloofde geloofde geloofde geloofden geloofden geloofden'],
  ['lose', 'nl-NL', 'ovt', 'verloor verloor verloor verloren verloren verloren'],
  [
    'believe',
    'nl-NL',
    'vtt',
    'heb geloofd hebt geloofd heeft geloofd hebben geloofd hebben geloofd hebben geloofd',
  ],
  [
    'understand',
    'nl-NL',
    'vtt',
    'heb begrepen hebt begrepen heeft begrepen hebben begrepen hebben begrepen hebben begrepen',
  ],
  [
    'finish',
    'nl-NL',
    'vtt',
    'ben geëindigd bent geëindigd is geëindigd zijn geëindigd zijn geëindigd zijn geëindigd',
  ],
  ['go', 'nl-NL', 'vtt', 'ben gegaan bent gegaan is gegaan zijn gegaan zijn gegaan zijn gegaan'],
  [
    'eat',
    'nl-NL',
    'vvt',
    'had gegeten had gegeten had gegeten hadden gegeten hadden gegeten hadden gegeten',
  ],
  ['arrive', 'nl-NL', 'ott', 'kom aan komt aan komt aan komen aan komen aan komen aan'],
  ['arrive', 'nl-NL', 'ovt', 'kwam aan kwam aan kwam aan kwamen aan kwamen aan kwamen aan'],
  [
    'arrive',
    'nl-NL',
    'vtt',
    'ben aangekomen bent aangekomen is aangekomen zijn aangekomen zijn aangekomen zijn aangekomen',
  ],
  [
    'open',
    'nl-NL',
    'vtt',
    'heb opengemaakt hebt opengemaakt heeft opengemaakt hebben opengemaakt hebben opengemaakt hebben opengemaakt',
  ],
  [
    'goout',
    'nl-NL',
    'ott',
    'ga naar buiten gaat naar buiten gaat naar buiten gaan naar buiten gaan naar buiten gaan naar buiten',
  ],
  [
    'goout',
    'nl-NL',
    'vtt',
    'ben naar buiten gegaan bent naar buiten gegaan is naar buiten gegaan zijn naar buiten gegaan zijn naar buiten gegaan zijn naar buiten gegaan',
  ],
  ['love', 'nl-NL', 'ott', 'hou van houdt van houdt van houden van houden van houden van'],
  [
    'eat',
    'nl-NL',
    'prog',
    'ben aan het eten bent aan het eten is aan het eten zijn aan het eten zijn aan het eten zijn aan het eten',
  ],
  ['eat', 'nl-NL', 'gaan', 'ga eten gaat eten gaat eten gaan eten gaan eten gaan eten'],
  ['eat', 'nl-NL', 'ottt', 'zal eten zult eten zal eten zullen eten zullen eten zullen eten'],
  ['eat', 'nl-NL', 'ovtt', 'zou eten zou eten zou eten zouden eten zouden eten zouden eten'],
  [
    'eat',
    'nl-NL',
    'vttt',
    'zal gegeten hebben zult gegeten hebben zal gegeten hebben zullen gegeten hebben zullen gegeten hebben zullen gegeten hebben',
  ],
  [
    'come',
    'nl-NL',
    'vvtt',
    'zou gekomen zijn zou gekomen zijn zou gekomen zijn zouden gekomen zijn zouden gekomen zijn zouden gekomen zijn',
  ],
  ['eat', 'nl-NL', 'imper', '- eet - - - -'],
  ['arrive', 'nl-NL', 'imper', '- kom aan - - - -'],
  ['be', 'nl-NL', 'imper', '- wees - - - -'],
  ['can', 'nl-NL', 'imper', '- - - - - -'],
  ['eat', 'nl-NL', 'subj', 'ete ete ete eten eten eten'],
] as [string, Variant, string, string][])('%s %s %s', (id, variant, tense, expected) => {
  expect(row(id, variant, tense)).toBe(expected)
})

test('kinds', () => {
  expect(verbKind(verbById('cook')!, 'es-ES')).toBe('regular')
  expect(verbKind(verbById('play')!, 'pt-BR')).toBe('spelling')
  expect(verbKind(verbById('go')!, 'en-US')).toBe('irregular')
  expect(verbKind(verbById('walk')!, 'en-US')).toBe('regular')
})

test('French elision', () => {
  const pc = (id: string) => table(id, 'fr-FR', 'pc').forms[0]!
  const pres = (id: string) => table(id, 'fr-FR', 'pres').forms[0]!
  expect(say('fr', 0, pc('eat'))).toBe("j'ai mangé")
  expect(say('fr', 0, pres('live'))).toBe("j'habite")
  expect(say('fr', 0, pres('go'))).toBe('je vais')
  expect(verbKind(verbById('dance')!, 'fr-FR')).toBe('regular')
  expect(verbKind(verbById('eat')!, 'fr-FR')).toBe('spelling')
})

test('French subjunctive and imperative subjects', () => {
  expect(
    say('fr', 2, table('eat', 'fr-FR', 'subj').forms[2]!, table('eat', 'fr-FR', 'subj').tense),
  ).toBe("qu'il mange")
  expect(
    say('fr', 0, table('have', 'fr-FR', 'subj').forms[0]!, table('have', 'fr-FR', 'subj').tense),
  ).toBe("que j'aie")
  expect(
    say('fr', 1, table('eat', 'fr-FR', 'imper').forms[1]!, table('eat', 'fr-FR', 'imper').tense),
  ).toBe('mange')
})

test('French pronominal (se laver)', () => {
  expect(row('wash', 'fr-FR', 'pres', true)).toBe(
    'me lave te laves se lave nous lavons vous lavez se lavent',
  )
  expect(row('wash', 'fr-FR', 'pc', true)).toBe(
    "me suis lavé(e) t'es lavé(e) s'est lavé(e) nous sommes lavé(e)s vous êtes lavé(e)s se sont lavé(e)s",
  )
  expect(row('wash', 'fr-FR', 'proche', true)).toBe(
    'vais me laver vas te laver va se laver allons nous laver allez vous laver vont se laver',
  )
  expect(row('wash', 'fr-FR', 'prog', true)).toBe(
    'suis en train de me laver es en train de te laver est en train de se laver sommes en train de nous laver êtes en train de vous laver sont en train de se laver',
  )
  expect(row('wash', 'fr-FR', 'imper', true)).toBe('- lave-toi - lavons-nous lavez-vous -')
  expect(row('wash', 'fr-FR', 'impneg', true)).toBe(
    '- ne te lave pas - ne nous lavons pas ne vous lavez pas -',
  )
  expect(row('wash', 'fr-FR', 'subjp', true)).toBe(
    'me sois lavé(e) te sois lavé(e) se soit lavé(e) nous soyons lavé(e)s vous soyez lavé(e)s se soient lavé(e)s',
  )
  expect(row('wash', 'fr-FR', 'pres', false)).toBe('lave laves lave lavons lavez lavent')
  // only verbs marked pronominal switch
  expect(row('eat', 'fr-FR', 'pres', true)).toBe('mange manges mange mangeons mangez mangent')
})

test('French non-finite forms', () => {
  const nf = (id: string, pron = false) =>
    Object.values(frenchNonFinite(verbById(id)!.fr, pron))
      .map(formText)
      .join(' | ')
  expect(nf('eat')).toBe('manger | avoir mangé | mangeant | mangé | en mangeant')
  expect(nf('have')).toBe('avoir | avoir eu | ayant | eu | en ayant')
  expect(nf('go')).toBe('aller | être allé(e) | allant | allé | en allant')
  expect(nf('wash', true)).toBe("se laver | s'être lavé(e) | se lavant | lavé | en se lavant")
})

test('content is well-formed', () => {
  for (const v of VERBS) {
    for (const l of [v.es, v.pt])
      for (const s of Object.values(l.irr ?? {})) expect(s!.split(' ')).toHaveLength(6)
    for (const t of [...v.ex.flat(), ...v.fr.ex, ...(v.fr.exCA ?? [])])
      if (t) expect(t).toMatch(/\{[^}]+\}/)
    expect(v.fr.inf).toBeTruthy()
    if (v.fr.pres) expect(v.fr.pres.split(' ')).toHaveLength(6)
  }
  expect(new Set(VERBS.map((v) => v.id)).size).toBe(VERBS.length)
  // Games tell verbs apart by picture and by French infinitive, so both must be unique.
  expect(new Set(VERBS.map((v) => v.emoji)).size).toBe(VERBS.length)
  expect(new Set(VERBS.map((v) => v.fr.inf)).size).toBe(VERBS.length)
  expect(VERBS.every((v) => v.fr)).toBe(true)
})

// ── Spoken stems ──
test.each([
  ['dors', 0, 1],
  ['dort', 2, 1],
  ['dorment', 5, 3],
  ['dormons', 3, 1],
  ['peux', 0, 1],
  ['prends', 1, 2],
  ['prend', 2, 1],
  ['mets', 0, 2],
  ['est', 2, 2],
  ['es', 1, 1],
  ['sommes', 3, 2],
  ['mangez', 4, 1],
  ['mange', 0, 1],
  ['manges', 1, 2],
  ['mangeaient', 5, 3],
  ['mangeait', 2, 1],
  ['ont', 5, 1],
  ['mangeront', 5, 1],
  ['mangera', 2, 0],
  ['allé(e)s', 3, 4],
  ['mangé', 0, 0],
  ['connaît', 2, 1],
  ['dites', 4, 2],
  ['bûmes', 3, 2],
  ['a', 2, 0],
])('silentTail(%s, %i) = %i', (word, p, n) =>
  expect(silentTail(word as string, p as number)).toBe(n),
)
test('infinitive: -er and -re lose a letter, -ir and -oir do not', () => {
  expect(['manger', 'prendre', 'finir', 'voir'].map((w) => silentTail(w, 0, true))).toEqual([
    1, 1, 0, 0,
  ])
})

const stemsOf = (id: string, tense = 'pres') => {
  const l = verbById(id)!.fr,
    list = frenchStems(l).list
  return table(id, 'fr-FR', tense)
    .forms.map((f) => f && list[f.stem!].w)
    .join(' ')
}
test.each([
  ['talk', 1, 'parl parl parl parl parl parl'],
  ['sleep', 2, 'dor dor dor dorm dorm dorm'],
  ['call', 2, 'appell appell appell appel appel appell'],
  ['can', 3, 'peu peu peu pouv pouv peuv'],
  ['drink', 3, 'boi boi boi buv buv boiv'],
  ['be', 'special', 'sui e e somm êt son'],
])('%s: family %s, present stems', (id, fam, stems) => {
  expect(stemFamily(verbById(id)!.fr)).toBe(fam)
  expect(stemsOf(id)).toBe(stems)
})
test('stems carry into other tenses', () => {
  expect(stemsOf('can', 'imp')).toBe('pouv pouv pouv pouv pouv pouv')
  expect(stemsOf('can', 'fut')).toBe('pourr pourr pourr pourr pourr pourr')
  expect(stemsOf('drink', 'subj')).toBe('boiv boiv boiv buv buv boiv')
  expect(stemsOf('go', 'subj')).toBe('aill aill aill all all aill')
  expect(stemsOf('make', 'pc')).toBe('fai fai fai fai fai fai') // fait /fɛ/ sounds like (je) fais
})
test('every French form has a stem whose spelling (or sound-alike) starts it', () => {
  for (const v of VERBS) {
    const list = frenchStems(v.fr).list
    expect(
      list.every((s) => s.w && s.ipa),
      v.id,
    ).toBe(true)
    for (const tb of conjugate(v, 'fr-FR')) {
      for (const f of tb.forms) {
        if (!f || ['prog', 'proche'].includes(tb.tense.id)) continue
        const st = list[f.stem!]
        expect(st, `${v.id} ${tb.tense.id} ${f.word}`).toBeDefined()
        // Same length start, letters may differ only by accents/ç (dorm-î-mes, commen-ç-ons, d-û).
        const plainS = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
        if (tb.tense.id === 'pres')
          expect(
            plainS(f.word).startsWith(plainS(st.w).slice(0, -1)),
            `${v.id} ${f.word} ${st.w}`,
          ).toBe(true)
      }
    }
  }
})

test('Dutch reflexive (zich wassen), non-finite forms and subjects', () => {
  expect(row('wash', 'nl-NL', 'ott', true)).toBe(
    'was me wast je wast zich wassen ons wassen je wassen zich',
  )
  expect(row('wash', 'nl-NL', 'vtt', true)).toBe(
    'heb me gewassen hebt je gewassen heeft zich gewassen hebben ons gewassen hebben je gewassen hebben zich gewassen',
  )
  expect(row('wash', 'nl-NL', 'gaan', true)).toBe(
    'ga me wassen gaat je wassen gaat zich wassen gaan ons wassen gaan je wassen gaan zich wassen',
  )
  expect(row('wash', 'nl-NL', 'imper', true)).toBe('- was je - - - -')
  expect(row('wash', 'nl-NL', 'ott', false)).toBe('was wast wast wassen wassen wassen')
  expect(row('eat', 'nl-NL', 'ott', true)).toBe('eet eet eet eten eten eten') // no reflexive use
  const nf = (id: string, pron = false) =>
    nonFiniteForms(verbById(id)!, 'nl-NL', pron)
      .map((x) => formText(x.form))
      .join(' | ')
  expect(nf('arrive')).toBe('aankomen | aan te komen | aankomend | aangekomen')
  expect(nf('wash', true)).toBe('zich wassen | zich te wassen | wassend | gewassen')
  expect(nf('finish')).toBe('eindigen | te eindigen | eindigend | geëindigd')
  expect(say('nl', 1, table('eat', 'nl-NL', 'ott').forms[1]!)).toBe('jij eet')
  expect(say('nl', 2, table('be', 'nl-NL', 'ott').forms[2]!)).toBe('hij is')
  expect(infinitive(verbById('love')!, 'nl-NL')).toBe('houden van')
  expect(verbKind(verbById('work')!, 'nl-NL')).toBe('regular')
  expect(verbKind(verbById('eat')!, 'nl-NL')).toBe('irregular')
})

test('Dutch content is well-formed', () => {
  for (const v of VERBS) {
    expect(v.nl, v.id).toBeTruthy()
    for (const t of [...v.nl.ex, ...(v.nl.exBE ?? [])]) if (t) expect(t, v.id).toMatch(/\{[^}]+\}/)
    if (v.nl.pres) expect(v.nl.pres.split(' ')).toHaveLength(6)
    if (v.nl.past) expect(v.nl.past.split(' ')).toHaveLength(2)
    expect(v.nl.syl.replace(/-/g, ''), v.id).toBe(v.nl.inf.replace(/ /g, ''))
  }
  // Games tell verbs apart by the infinitive, so it must be unique.
  expect(new Set(VERBS.map((v) => v.nl.inf)).size).toBe(VERBS.length)
})

// Italian (base language): reference forms from standard grammars / Wiktionary.
test.each([
  ['eat', 'it-IT', 'pres', 'mangio mangi mangia mangiamo mangiate mangiano'],
  ['play', 'it-IT', 'pres', 'gioco giochi gioca giochiamo giocate giocano'],
  ['understand', 'it-IT', 'pres', 'capisco capisci capisce capiamo capite capiscono'],
  ['go', 'it-IT', 'pres', 'vado vai va andiamo andate vanno'],
  ['be', 'it-IT', 'imperf', 'ero eri era eravamo eravate erano'],
  ['make', 'it-IT', 'imperf', 'facevo facevi faceva facevamo facevate facevano'],
  ['talk', 'it-IT', 'imperf', 'parlavo parlavi parlava parlavamo parlavate parlavano'],
  [
    'eat',
    'it-IT',
    'pc',
    'ho mangiato hai mangiato ha mangiato abbiamo mangiato avete mangiato hanno mangiato',
  ],
  ['go', 'it-IT', 'pc', 'sono andato sei andato è andato siamo andati siete andati sono andati'],
  [
    'write',
    'it-IT',
    'pc',
    'ho scritto hai scritto ha scritto abbiamo scritto avete scritto hanno scritto',
  ],
  ['eat', 'it-IT', 'fut', 'mangerò mangerai mangerà mangeremo mangerete mangeranno'],
  ['search', 'it-IT', 'fut', 'cercherò cercherai cercherà cercheremo cercherete cercheranno'],
  ['study', 'it-IT', 'fut', 'studierò studierai studierà studieremo studierete studieranno'],
  ['have', 'it-IT', 'fut', 'avrò avrai avrà avremo avrete avranno'],
  ['come', 'it-IT', 'fut', 'verrò verrai verrà verremo verrete verranno'],
  ['can', 'it-IT', 'cond', 'potrei potresti potrebbe potremmo potreste potrebbero'],
  [
    'read',
    'it-IT',
    'prog',
    'sto leggendo stai leggendo sta leggendo stiamo leggendo state leggendo stanno leggendo',
  ],
  [
    'drink',
    'it-IT',
    'prog',
    'sto bevendo stai bevendo sta bevendo stiamo bevendo state bevendo stanno bevendo',
  ],
  [
    'leave',
    'it-IT',
    'trap',
    'ero partito eri partito era partito eravamo partiti eravate partiti erano partiti',
  ],
  [
    'see',
    'it-IT',
    'trap',
    'avevo visto avevi visto aveva visto avevamo visto avevate visto avevano visto',
  ],
] as [string, Variant, string, string][])('%s %s %s', (id, variant, tense, expected) => {
  expect(row(id, variant, tense)).toBe(expected)
})

test('Italian kinds and spelling rules', () => {
  expect(verbKind(verbById('cook')!, 'it-IT')).toBe('regular')
  expect(verbKind(verbById('play')!, 'it-IT')).toBe('spelling')
  expect(verbKind(verbById('go')!, 'it-IT')).toBe('irregular')
})

test('Italian: every verb has a lemma, a meaning and sentences whose {form} is a real conjugated form', () => {
  for (const v of VERBS) {
    expect(v.it, v.id).toBeDefined()
    expect(v.mean.it, v.id).toBeTruthy()
    expect(v.mean.fr, v.id).toBeTruthy()
    const forms = new Set(conjugate(v, 'it-IT').flatMap((t) => t.forms.map((f) => formText(f!))))
    for (const s of v.it.ex) {
      const braced = s.match(/\{([^}]+)\}/)
      expect(braced, `${v.id}: ${s}`).not.toBeNull()
      expect(forms, `${v.id}: ${braced![1]}`).toContain(braced![1])
    }
  }
})

test('French and Italian notes exist for every French / Dutch note', () => {
  for (const v of VERBS)
    for (const l of [v.fr, v.nl]) {
      if (!l.note) continue
      expect(NOTES_EXTRA[l.note.en], `${v.id}: ${l.note.en}`).toBeDefined()
      expect(NOTES_EXTRA[l.note.en].fr).toBeTruthy()
      expect(NOTES_EXTRA[l.note.en].it).toBeTruthy()
    }
})

test('French as a base language reuses the French engine and sentences', () => {
  expect(row('eat', 'fr-FR', 'pc')).toBe(
    'ai mangé as mangé a mangé avons mangé avez mangé ont mangé',
  )
  expect(sentenceFor(verbById('eat')!, 0, 'fr-FR')).toBe('Je {mange} une pomme tous les jours.')
  expect(noteFor(verbById('eat')!, 'fr-FR')?.it).toBeTruthy()
})
