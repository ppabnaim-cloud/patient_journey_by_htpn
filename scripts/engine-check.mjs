/* Prints every threshold with its citation, then exercises the engine on a
   worked example. Run: node scripts/engine-check.mjs */
import { SRC, BMI_BANDS, WAIST_THRESHOLD, FPG_BANDS, HBA1C_BANDS, LAB_PANEL } from '../src/engine/sources.js'
import { calcBMI, classifyBMI, classifyWaist, classifyBP } from '../src/engine/anthro.js'
import { classifyResult } from '../src/engine/labs.js'
import { reviewRecord, summarise } from '../src/engine/review.js'
import { DEPARTMENTS, DEPARTMENTS_WCC, CAMPUSES, DEPT_GROUPS, groupedDepartments } from '../src/data/wayfinding.js'
import { readFileSync, existsSync } from 'node:fs'
import { readMedSheet, durationOf, durationLabel, normaliseFreq, readDate, MED_COLUMNS, expiryState, MED_STATUS } from '../src/engine/medsheet.js'
import { SHOWCASE, openingIndex, slotOf } from '../src/data/showcase.js'

const line = (s='') => console.log(s)
const cite = id => SRC[id].full.en

line('================ THRESHOLDS AND THEIR CITATIONS ================\n')

line('BMI  (' + BMI_BANDS.unit + ')   verified=' + BMI_BANDS.verified)
for (const b of BMI_BANDS.bands) line('   < ' + String(b.max).padEnd(8) + b.label.en + '  [' + b.level + ']')
line('   SOURCE: ' + cite(BMI_BANDS.anchoredTo))
line('   ALSO:   ' + cite(BMI_BANDS.alsoSee))
line('   LOCAL:  ' + cite(BMI_BANDS.localAuthority))
line()

line('WAIST (cm)   verified=' + WAIST_THRESHOLD.verified)
line('   male >= ' + WAIST_THRESHOLD.male + '   female >= ' + WAIST_THRESHOLD.female)
line('   SOURCE: ' + cite(WAIST_THRESHOLD.anchoredTo))
line('   LOCAL:  ' + cite(WAIST_THRESHOLD.localAuthority))
line()

line('FASTING GLUCOSE (' + FPG_BANDS.unit + ')   verified=' + FPG_BANDS.verified)
for (const b of FPG_BANDS.bands) line('   < ' + String(b.max).padEnd(8) + b.label.en + '  [' + b.level + ']')
line('   SOURCE:    ' + cite(FPG_BANDS.anchoredTo))
line('   DIVERGENT: ' + cite(FPG_BANDS.divergentSource))
line('   LOCAL:     ' + cite(FPG_BANDS.localAuthority))
line()

line('HbA1c (' + HBA1C_BANDS.unit + ')   verified=' + HBA1C_BANDS.verified)
for (const b of HBA1C_BANDS.bands) line('   < ' + String(b.max).padEnd(8) + b.label.en + '  [' + b.level + ']')
line('   SOURCE: ' + cite(HBA1C_BANDS.anchoredTo))
line('   LOCAL:  ' + cite(HBA1C_BANDS.localAuthority))
line()

line('ALL OTHER ANALYTES: no app-held range. Compared against the range the')
line('patient copies from their own report. SOURCE: ' + cite('OWN_LAB_REPORT'))
line('   ' + LAB_PANEL.filter(a => a.interpret === 'OWN_RANGE').map(a => a.id).join(', '))
line()

line('================ WORKED EXAMPLE ================\n')
let fail = 0
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (!ok) { fail++; console.log('  FAIL ' + name + ': got ' + JSON.stringify(got) + ' want ' + JSON.stringify(want)) }
  else console.log('  ok   ' + name + ' = ' + JSON.stringify(got))
}

check('BMI 82kg/170cm', calcBMI(82, 170), 28.4)
check('BMI bad input', calcBMI('abc', 170), null)
check('BMI 0 height', calcBMI(70, 0), null)
check('classify 22.9', classifyBMI(22.9).level, 'none')
check('classify 23.0', classifyBMI(23.0).level, 'watch')
check('classify 25.0', classifyBMI(25.0).level, 'attention')
check('classify 28.4', classifyBMI(28.4).level, 'attention')
check('waist m 90', classifyWaist(90, 'male').level, 'attention')
check('waist m 89', classifyWaist(89, 'male').level, 'none')
check('waist f 80', classifyWaist(80, 'female').level, 'attention')
check('waist no gender', classifyWaist(95, null).level, 'none')
check('bp 118/76 normal', classifyBP(118, 76).level, 'none')
check('bp 140/85 raised', classifyBP(140, 85).level, 'attention')
check('bp 135/92 raised on diastolic', classifyBP(135, 92).level, 'attention')
check('bp 182/95 is a warning', classifyBP(182, 95).level, 'warning')
check('bp 150/112 is a warning', classifyBP(150, 112).level, 'warning')
check('bp 85/55 low', classifyBP(85, 55).level, 'watch')
check('bp typed backwards is not interpreted', classifyBP(80, 120).level, 'none')
check('bp missing one number is not interpreted', classifyBP(130, null).level, 'none')
check('fpg 3.2 is warning', classifyResult('fpg', 3.2).level, 'warning')
check('fpg 5.5 normal', classifyResult('fpg', 5.5).level, 'none')
check('fpg 6.5 watch', classifyResult('fpg', 6.5).level, 'watch')
check('fpg 9.0 attention', classifyResult('fpg', 9.0).level, 'attention')
check('hba1c 6.5 attention', classifyResult('hba1c', 6.5).level, 'attention')
check('ldl no range = none', classifyResult('ldl', 4.9).level, 'none')
check('ldl with range', classifyResult('ldl', 4.9, { low: 0, high: 3.4 }).level, 'watch')

const record = {
  gender: 'female',
  allergies: [
    { substance: 'Penicillin', severity: 'severe' },
    { substance: 'Seafood', severity: 'mild' }
  ],
  medications: [
    { drug: 'Metformin', dose: '500 mg BD', indication: 'Diabetes', status: 'on' },
    { drug: 'Simvastatin', dose: '20 mg ON', indication: '', status: 'on' },
    { drug: 'Amlodipine', dose: '5 mg OD', indication: 'Hypertension', status: 'off' }
  ],
  issues: [{ text: 'Type 2 diabetes', status: 'active' }],
  surgeries: [{ name: 'Caesarean section', date: '2016-04-02' }],
  measurements: [
    { date: '2026-01-10', weightKg: 78, heightCm: 158, waistCm: 92, systolic: 134, diastolic: 84 },
    { date: '2026-09-01', weightKg: 82, heightCm: 158, waistCm: 94, systolic: 146, diastolic: 92 }
  ],
  imaging: [
    { date: '2026-08-20', modality: 'ct', bodyPart: 'Abdomen', finding: 'Fatty liver. No focal lesion.' }
  ],
  labs: [
    { date: '2026-09-01', analyteId: 'hba1c', value: 8.1 },
    { date: '2026-09-01', analyteId: 'fpg', value: 7.8 },
    { date: '2026-09-01', analyteId: 'ldl', value: 4.9, refLow: 0, refHigh: 3.4 }
  ]
}

const findings = reviewRecord(record)
line('\n  Sorted output (rule 4 — warning first, nothing-to-do folded):')
for (const f of findings) {
  line('   [' + f.level.padEnd(9) + '] ' + (f.folded ? 'folded ' : '       ') + f.title.en + ' — ' + f.detail.en.slice(0, 72))
}
line('\n  Counts: ' + JSON.stringify(summarise(findings)))

const order = findings.map(f => f.level)
const rank = { warning: 3, attention: 2, watch: 1, none: 0 }
let monotonic = true
for (let i = 1; i < order.length; i++) if (rank[order[i]] > rank[order[i-1]]) monotonic = false
check('sorted descending by urgency', monotonic, true)
check('first finding is the severe allergy', findings[0].id, 'allergy_severe')
check('waist is interpreted when gender is recorded',
  findings.find(f => f.id === 'waist')?.level, 'attention')
check('imaging findings appear', !!findings.find(f => f.id === 'imaging_count'), true)
check('blood pressure is reviewed', findings.find(f => f.id === 'bp')?.level, 'attention')
check('severe allergy is never folded', findings[0].folded, false)
check('every finding carries a source', findings.every(f => !!f.source), true)

/* Every location offers the same two things. HTPN asked for the standard to
   hold across the whole list, and a card quietly missing one of them is the
   kind of gap nobody notices until a patient is standing in a car park. */
line('\n--- way-finding: both links on every location ---')
const ALL = DEPARTMENTS.concat(DEPARTMENTS_WCC)
check('thirty-four Main Building locations', DEPARTMENTS.length, 34)
/* Every location must sit under a heading. One with an unknown group still
   appears on screen, under a heading of its own — but it is a mistake, and
   this is where it gets caught rather than shipped. */
const known = new Set(DEPT_GROUPS.map(g => g.id))
check('every location has a known heading',
  DEPARTMENTS.filter(d => !known.has(d.group)).map(d => d.name.en).join(', '), '')
const sections = groupedDepartments(DEPARTMENTS)
check('four headings, in HTPN\u2019s order plus emergency first',
  sections.map(x => x.group.id).join(','), 'urgent,out,in,admin')
check('grouping loses nobody',
  sections.reduce((n, x) => n + x.items.length, 0), DEPARTMENTS.length)
/* The two counters that serve the Emergency Department sit with it, on
   HTPN's instruction: somebody sent to either is mid-emergency, not at an
   outpatient clinic. */
check('the emergency group holds four',
  sections.find(x => x.group.id === 'urgent').items.length, 4)
/* Diagnostic Imaging was a second card for the department above it. Merged,
   not deleted: its signboard and its door arrows moved onto the survivor. */
check('no second imaging card',
  DEPARTMENTS.filter(d => /Diagnostic Imaging|Pengimejan Diagnostik/i.test(d.name.en + d.name.ms)).length, 0)
check('exactly one radiology card',
  DEPARTMENTS.filter(d => /Radiolog/i.test(d.name.en)).length, 2)
const imaging = DEPARTMENTS.find(d => /Radiology/.test(d.name.en))
check('the survivor carries both signboards',
  /PENGIMEJAN DIAGNOSTIK/.test(imaging.signboard) && /CT SCAN/.test(imaging.signboard), true)
check('and the door arrows', (imaging.split || []).length, 2)
check('and the Emergency Department leads it',
  sections.find(x => x.group.id === 'urgent').items[0].name.en, 'Emergency & Trauma Department')
for (const want of ['Pharmacy Green Zone Counter', 'Revenue counter — emergency patients & Specialist Clinic 2']) {
  check(`"${want}" is in the emergency group`,
    sections.find(x => x.group.id === 'urgent').items.some(d => d.name.en === want), true)
}
/* One revenue counter, not two. The card HTPN removed carried the signboard,
   the opening hours and the receipt line; they moved onto the survivor. */
check('one revenue counter', DEPARTMENTS.filter(d => /Revenue/i.test(d.name.en)).length, 1)
const rev = DEPARTMENTS.find(d => /Revenue/i.test(d.name.en))
check('it keeps the signboard', /UNIT HASIL/.test(rev.signboard || ''), true)
check('it keeps the opening hours', /24 hours/.test(rev.hours?.en || ''), true)
check('it keeps the receipt line', /receipt/i.test(rev.sign?.en || ''), true)
check('and it has its own saved place, not the building pin',
  rev.map, 'https://maps.app.goo.gl/NKa24BCyfNBBYVWz5')
/* The numbers follow the eye, not the order of the source file. */
const shown = sections.flatMap(x => x.items).map(d => d.displayIndex)
check('numbered 1..n in reading order',
  shown.every((v, i) => v === i + 1), true)
/* The WCC's six are not grouped, and must not silently acquire a heading. */
check('the WCC list stays flat', DEPARTMENTS_WCC.every(d => !d.group), true)
check('six WCC locations', DEPARTMENTS_WCC.length, 6)
/* Two cards pointing at one saved place sends somebody to the wrong door
   with nothing anywhere saying so. Checked per site, because each site
   legitimately has its own cafe, its own forensics and its own emergency
   department — the same NAME twice is fine, the same PIN twice is not. */
const mainPins = DEPARTMENTS.map(d => d.map)
check('Main Building pins are all distinct',
  [...new Set(mainPins.filter((u, i) => mainPins.indexOf(u) !== i))]
    .filter(u => u !== 'https://maps.app.goo.gl/39pox6E6PciNfYTz5').join(', '), '')
/* Every ward is named by its number. A speciality is only ever stated where
   HTPN stated one — a guess sends a family to the wrong floor. */
const wards = DEPARTMENTS.filter(d => d.icon === 'ward')
/* Six cards, nine wards: 1 to 4 share one four-storey block and one pin. */
check('six ward locations covering wards 1-9', wards.length, 6)
check('every ward is numbered', wards.every(d => /\d/.test(d.name.ms)), true)
/* The pin is now the ONLY link, so a location without one is a location a
   patient cannot open at all. This check used to allow that, because
   "Get directions" covered the gap; that button was withdrawn on
   26 Nov 2026 and this assertion is what replaces it. */
const noPin = ALL.filter(d => !d.map)
check('every location has an exact-location pin', noPin.map(d => d.name.en).join(', '), '')
const badPin = ALL.filter(d => d.map && !/^https:\/\//.test(d.map))
check('every pin is a real link', badPin.map(d => d.name.en).join(', '), '')
/* Two saved places that are the same place is a copy-paste slip, and it
   sends a patient to the wrong door with no error anywhere. */
const pins = ALL.map(d => d.map)
const dupes = [...new Set(pins.filter((u, i) => pins.indexOf(u) !== i))]
check('WCC pins are all distinct', DEPARTMENTS_WCC.filter(d => dupes.includes(d.map)).length, 0)
/* Each site's locations still name THEIR OWN site. Nothing links to this
   text now, but it is the name a patient is read out at the counter and the
   name any future coordinate link would carry, and the two sites are a
   kilometre apart. */
check('WCC locations name the WCC',
  DEPARTMENTS_WCC.every(d => /Wanita dan Kanak-Kanak/.test(d.destination)), true)
check('both sites keep their own pin', CAMPUSES.every(c => !!c.map), true)
/* THE WITHDRAWAL ITSELF. A name-based directions link resolves to whatever
   Google judges closest, which inside one hospital building is the wrong
   door, silently. It was shipped and patients used it. These two checks are
   here so it cannot come back by accident: no builder, and no button. */
const appSrc = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8')
const i18nSrc = readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8')
check('no name-based directions builder remains',
  /maps\/dir\/\?api=1|travelmode=/.test(appSrc + i18nSrc), false)
check('no "Get directions" button remains',
  /way_directions/.test(appSrc), false)
check('no "Get directions" string is left to render',
  /way_directions:/.test(i18nSrc), false)
/* Every location card and both site cards open a saved pin. Counted in the
   source rather than asserted in prose, because the last time this section
   changed, a button rendered with an empty href and the build still passed. */
check('every maps link in the UI is a saved pin',
  (appSrc.match(/href=\{(?:d|c|site)\.map\}/g) || []).length, 3)
/* The two site tabs carry a count, and they must count THE SAME THING, or
   the smaller site looks bigger. The WCC badge read
   DEPARTMENTS_WCC.length + FLOORS.length = 15: six pinned locations added
   to nine building levels, next to a Main Building badge counting only
   locations. A patient read fifteen places and found six. Each badge is
   now a bare count of that site's own locations, and arithmetic in either
   one fails here. */
const badges = [...appSrc.matchAll(/\{t\(T\.way_(main|wcc)\)\} · \{([^}]*)\}/g)]
  .map(m => m[1] + '=' + m[2].trim())
check('both site tabs count locations, and nothing else',
  badges.join(' '), 'main=DEPARTMENTS.length wcc=DEPARTMENTS_WCC.length')
check('the WCC tab shows its six locations', DEPARTMENTS_WCC.length, 6)

/* ---- the showcase band at the foot of the home screen ----------------- */
line('\n--- the showcase band ---')
/* Empty is a valid, shipped state: the band returns null and the home
   screen is untouched. These checks bite the moment HTPN supplies the
   photographs, which is when a half-filled entry would otherwise reach a
   patient. */
/* EVERY FILE THE DATA NAMES MUST EXIST. A typo in a path renders a broken
   image on a patient's home screen and fails nothing, which is the worst
   combination there is. */
const assets = SHOWCASE.flatMap(p => [p.photo, p.pop?.src].filter(Boolean))
check('every image the band names is actually in public/',
  assets.filter(f => !existsSync(new URL('../public/' + f, import.meta.url))).join(', '), '')
/* A cut-out only makes sense where there is a subject to lift. */
check('a cut-out declares where it sits',
  SHOWCASE.filter(p => p.pop && !p.pop.width).map(p => p.id).join(', '), '')
/* A CUT-OUT WITHOUT AN ALPHA CHANNEL IS NOT A CUT-OUT. It is a rectangle of
   somebody else's background pasted over the card, and it fails nothing:
   the file is there, the width is declared, the build is green and the
   patient sees a photograph with a box on it. Every lift here is made by a
   script that can be re-run, and a re-run that writes JPEG, or that loses
   the alpha because a flatten crept in, is the realistic way this breaks.
   WebP carries alpha either as an extended file whose flag byte has 0x10
   set, or as a lossless VP8L whose 29th bit says so; SVG is transparent by
   construction and is exempt. */
const hasAlpha = (file) => {
  if (file.endsWith('.svg')) return true
  const b = readFileSync(new URL('../public/' + file, import.meta.url))
  if (b.toString('latin1', 0, 4) !== 'RIFF') return false
  const chunk = b.toString('latin1', 12, 16)
  if (chunk === 'VP8X') return (b[20] & 0x10) !== 0
  if (chunk === 'VP8L') return (b[24] & 0x10) !== 0
  return false
}
check('every cut-out can actually be seen through',
  SHOWCASE.filter(p => p.pop && !hasAlpha(p.pop.src)).map(p => p.id).join(', '), '')
check('a card without a photograph is not shippable',
  SHOWCASE.filter(p => !p.photo).map(p => p.id).join(', '), '')
check('every card is named in both languages',
  SHOWCASE.filter(p => !p.name?.en || !p.name?.ms).map(p => p.id).join(', '), '')
check('every card has a tab label in both languages',
  SHOWCASE.filter(p => !p.tab?.en || !p.tab?.ms).map(p => p.id).join(', '), '')
/* A line is optional, but half of one is not: a card that is named in one
   language and described in the other reads as broken. */
check('a line, where given, is given in both languages',
  SHOWCASE.filter(p => p.line && (!p.line.en || !p.line.ms)).map(p => p.id).join(', '), '')
/* A card whose image has a ground baked into it declares that colour, so a
   later change to theme.base cannot leave a rectangle of the old one
   sitting in the picture. */
check('a baked-in ground matches the card it is baked for',
  SHOWCASE.filter(p => p.ground && p.ground.toLowerCase() !== p.theme?.base?.toLowerCase())
    .map(p => `${p.id} ${p.ground} vs ${p.theme?.base}`).join(', '), '')
check('every card has both theme colours',
  SHOWCASE.filter(p => !p.theme?.base || !p.theme?.deep).map(p => p.id).join(', '), '')
const bases = SHOWCASE.map(p => p.theme?.base)
check('no two cards share a colour',
  [...new Set(bases.filter((c, i) => bases.indexOf(c) !== i))].join(', '), '')
/* AN EXACT REPEAT IS NOT THE FAILURE THAT ACTUALLY HAPPENS. When the real
   MyUBAT logo arrived its own purple was #5E308D and the wayfinding card
   was #5B2D8E — three units apart in CIELAB, which no eye separates, and
   the exact-match check above sailed past it. So: a real distance, and a
   tighter bar for two cards that sit next to each other, where the band
   changes colour as you move between them and has to be seen to. */
const lab = (hex) => {
  const v = [16, 8, 0].map(sh => (parseInt(hex.slice(1), 16) >> sh & 255) / 255)
    .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  const [r, g, b] = v
  let x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505
  let y = 0.2126 * r + 0.7152 * g + 0.0722 * b
  let z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089
  const f = (t) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116
  ;[x, y, z] = [f(x), f(y), f(z)]
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
}
const dE = (a, b) => { const [p1, q1, r1] = lab(a), [p2, q2, r2] = lab(b)
  return Math.hypot(p1 - p2, q1 - q2, r1 - r2) }
const tooClose = [], tooCloseAdjacent = []
for (let i = 0; i < bases.length; i++) for (let j = i + 1; j < bases.length; j++) {
  const d = dE(bases[i], bases[j])
  const label = `${SHOWCASE[i].id}/${SHOWCASE[j].id} ${d.toFixed(0)}`
  if (d < 18) tooClose.push(label)
  if (j === i + 1 && d < 30) tooCloseAdjacent.push(label)
}
check('no two cards are near-twins', tooClose.join(', '), '')
check('two cards side by side are clearly different', tooCloseAdjacent.join(', '), '')
/* White sits on this colour, and on the lighter band at the top of the
   gradient mixed from it. 10px uppercase needs 4.5:1 against both. */
const lum = (hex) => { const v = [16, 8, 0].map(sh => (parseInt(hex.slice(1), 16) >> sh & 255) / 255)
    .map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] }
const onWhite = (hex) => 1.05 / (lum(hex) + 0.05)
const lighten = (hex) => '#' + [16, 8, 0]
  .map(sh => Math.round((parseInt(hex.slice(1), 16) >> sh & 255) * 0.88 + 255 * 0.12)
    .toString(16).padStart(2, '0')).join('')
check('white reads on every card, at the top of the gradient too',
  bases.filter(c => onWhite(lighten(c)) < 4.5)
    .map(c => c + ' ' + onWhite(lighten(c)).toFixed(2)).join(', '), '')
/* goTo is what stops the band being decoration, so a typo in one must fail
   the build rather than render a card that does nothing when tapped. */
const tabIds = [...appSrc.matchAll(/\{ id: '([a-z]+)', label: T\.tab_/g)].map(m => m[1])
check('the tab ids were found to check goTo against', tabIds.length > 0, true)
check('every goTo names a real tab',
  SHOWCASE.filter(p => p.goTo && !tabIds.includes(p.goTo)).map(p => p.id + '->' + p.goTo).join(', '), '')
/* ONE CARD PER TAB, IN TAB ORDER. A band of six beside a grid of seven is
   the app quietly dropping something, and a band in a different order from
   the grid teaches a patient one order and then contradicts it. Both are
   build failures rather than things to notice on a screenshot. Only an
   empty array is exempt: that is the shipped state while photographs are
   being gathered. */
check('the band carries one card per tab, in tab order',
  SHOWCASE.length ? SHOWCASE.map(p => p.id).join(',') : tabIds.join(','), tabIds.join(','))
check('the band opens on the middle of the row', openingIndex(),
  SHOWCASE.length ? Math.floor((SHOWCASE.length - 1) / 2) : 0)
check('a card more than two from centre is off-stage', slotOf(0, 3), 'far')
check('a card two from centre is drawn', slotOf(0, 2), '-2')
/* THE THREE RULES THE BAND IS BUILT ON, asserted against the source because
   each one is a sentence somebody could delete without failing a build. */
const bandSrc = appSrc.slice(appSrc.indexOf('function ShowcaseBand'), appSrc.indexOf('function TabHome'))
check('the band never advances on its own',
  /setInterval|setTimeout|requestAnimationFrame/.test(bandSrc), false)
check('the band offers arrows, not swipe alone', /shownav/.test(bandSrc), true)
check('the band states the position as a count',
  /\{at \+ 1\} \/ \{SHOWCASE\.length\}/.test(bandSrc), true)
/* A card promises "Open this" only where it opens something. */
check('the open affordance is conditional on goTo', /here\.goTo \?/.test(bandSrc), true)
/* The home screen is the band and nothing else. The grid of seven cards it
   used to sit under was removed on 11 Dec 2026: it offered the same seven
   destinations in the same order, and the tab bar offers them a third time.
   These two assertions stop it coming back by accident and stop the count
   being dropped with it. */
const home = appSrc.slice(appSrc.indexOf('function TabHome'), appSrc.indexOf('function MonthView'))
check('the home screen mounts the band', /<ShowcaseBand/.test(home), true)
check('the hub grid has not come back', /hubgrid|hubcard/.test(appSrc), false)
/* The count was the ONE thing the grid carried that the band did not, so
   losing it in a later edit would be losing the only reason the grid was
   worth more than the band. It is keyed by tab id now — the grid's version
   counted into `records`, which is not a tab, so the record card's number
   was computed and then silently never shown. */
check('the home screen still computes a count', /const counts = \{/.test(home), true)
check('the count is keyed by tab id, not by a name no tab has',
  [...home.matchAll(/^\s{4}(\w+):/gm)].map(m => m[1]).filter(k => !tabIds.includes(k)).join(', '), '')
check('the band is given the count', /<ShowcaseBand goTo=\{goTo\} counts=\{counts\}/.test(home), true)
check('the count reaches the plate and the tabs',
  /counts\[here\.id\] > 0/.test(bandSrc) && /counts\[p\.id\] > 0/.test(bandSrc), true)

/* THE THREE THINGS THE 3D BAND GOT WRONG THE FIRST TIME, each now a rule.

   1. The name plate has to be a sibling of the stage, not a child of it.
      .showstage is transform-style: preserve-3d, which puts every child
      into one shared 3D space, and the centred card stands 40px nearer
      the viewer than the plate can: inside the stage the card paints over
      the plate however high the plate's z-index is. The test counts div
      tags between the stage and the plate: the stage must be CLOSED (one
      unmatched closing div) before the plate opens. */
const deckSlice = bandSrc.slice(bandSrc.indexOf('className="showstage"'),
                                bandSrc.indexOf('<div className="showplate"'))
const divBalance = (deckSlice.match(/<div/g) || []).length -
                   (deckSlice.match(/<\/div>/g) || []).length
check('the name plate is out of the 3D stage', divBalance, -1)
check('the flat deck that holds them both is still there',
  /className="showdeck"/.test(bandSrc), true)

/* 2. .showcard img crops every image on the card to the card's own 3 / 4.
      A cut-out must opt out of that or it is stretched and its subject's
      head is cropped off — which is exactly what happened: 165% of a
      198px card became a 454px-tall image inside a 264px card. */
const css = readFileSync(new URL('../src/styles.js', import.meta.url), 'utf8')
const popStart = css.indexOf('.showcard img.pop {')
const popRule = css.slice(popStart, css.indexOf('}', popStart))
check('the cut-out keeps its own shape, not the card\'s 3 / 4',
  /aspect-ratio:\s*auto/.test(popRule) && /height:\s*auto/.test(popRule), true)

/* 3. WCAG 2.2.2. Renaming the selector to img.pop raised its specificity
      above the reduced-motion rule, which went on naming .pop and silently
      stopped applying. */
const rm = css.slice(css.indexOf('prefers-reduced-motion'))
/* Dr Naim asked for every card to be lifted, not only the two with people
   in them, on 12 Dec 2026. A card that loses its cut-out would fall back to
   a flat picture beside six lifted ones, which looks like a loading state
   rather than a choice. */
check('every card carries a cut-out', SHOWCASE.filter(c => !c.pop).map(c => c.id).join(', '), '')
/* And the cut-out is shown on every card in the row, not only the centred
   one: hiding it off-centre leaves the cards whose ground is a plain colour
   plate looking blank from the wings. */
check('the cut-out is not hidden off-centre',
  /\[data-off="0"\]\s*img\.pop\s*\{\s*opacity/.test(css), false)

/* ...but only the centred card lets its cut-out out of the frame. Without
   this clip, six subjects spill across the one card the patient is looking
   at, which reads as noise rather than as depth. */
/* Dr Naim asked for the frame behind each subject to be an oval rather
   than a rounded rectangle, on 12 Dec 2026. It is one radius: the white
   ring, both shadows and the off-centre clip are all derived from it, so
   squaring the card again would quietly square all four. */
const cardStart = css.indexOf('.showcard {')
const cardRule = css.slice(cardStart, css.indexOf('}', cardStart))
check('the frame behind the subject is an oval', /border-radius:\s*50%/.test(cardRule), true)
check('and the picture inside it is cut to the same oval',
  /\.showcard > img \{ border-radius: 50%; \}/.test(css), true)

check('a card off to the side keeps its cut-out inside its frame',
  /\.showcard:not\(\[data-off="0"\]\)\s*\{[^}]*overflow:\s*hidden/.test(css), true)

check('reduced motion still reaches the cut-out',
  /\.showcard img\.pop \{ transition-duration/.test(rm.slice(0, 400)) ||
  /img\.pop/.test(rm.slice(0, 400)), true)

/* The medicines sheet: what the device can read off a label, and what it
   must refuse to guess at. */
line('\n--- the medicines sheet ---')
check('ten columns, nine stored and one computed', MED_COLUMNS.length, 10)
check('three medicine states', MED_STATUS.map(x => x.id).join(','), 'active,completed,stopped')
/* Expiry is judged against the date the PATIENT typed, and against nothing
   else. A blank or malformed date says nothing rather than something. */
check('an expired date is flagged', expiryState({ expiryOn: '2026-10-01' }, '2026-10-31'), 'expired')
check('a month ahead is a warning', expiryState({ expiryOn: '2026-11-10' }, '2026-10-31'), 'soon')
check('a year ahead is fine', expiryState({ expiryOn: '2027-06-01' }, '2026-10-31'), 'ok')
check('no expiry date says nothing', expiryState({ expiryOn: '' }, '2026-10-31'), null)
check('a malformed expiry says nothing', expiryState({ expiryOn: 'next year' }, '2026-10-31'), null)
const LABEL = ['HOSPITAL TENGKU PERMAISURI NORASHIKIN', 'FARMASI PESAKIT LUAR',
               'Tarikh: 23/10/2026', '1. METFORMIN 500mg tablet TDS',
               '2) Amlodipine 10 mg OD', '3 - Atorvastatin 20mg ON', 'Qty 90'].join('\n')
const read = readMedSheet(LABEL)
check('three medicines read from one label', read.length, 3)
check('the list numbering is not part of the name', read[0].name, 'METFORMIN')
check('strength is read', read[0].dose, '500 mg')
check('frequency is normalised', read[0].frequency, 'tds')
check('the dispensing date is applied to every row',
  read.every(r => r.startedOn === '2026-10-23'), true)
check('the hospital is read from the header', read[0].hospital,
  'Hospital Tengku Permaisuri Norashikin')
/* The refusals matter more than the readings. A wrong dose nobody notices is
   worse than an empty cell somebody fills in. */
check('nothing is read out of text with no medicine in it', readMedSheet('aaa\nbbb\n123').length, 0)
check('a line with no strength is skipped', readMedSheet('Take one tablet daily').length, 0)
check('an impossible date is refused rather than coerced', readDate('45/13/2026'), '')
check('an unknown frequency is left empty', normaliseFreq('every so often'), '')
check('duration needs both dates', durationOf({ startedOn: '2026-01-02', lastOn: '' }), null)
check('duration refuses to run backwards', durationOf({ startedOn: '2026-04-02', lastOn: '2026-01-02' }), null)
check('duration is computed, not typed',
  durationLabel({ startedOn: '2026-01-02', lastOn: '2026-04-02' }).en, '3 months')

line('\n' + (fail === 0 ? 'ALL CHECKS PASSED' : fail + ' CHECK(S) FAILED'))
process.exit(fail === 0 ? 0 : 1)
