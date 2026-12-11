/* ===========================================================================
   showcase.js — "Hospital, jabatan dan kemudahan", the photograph carousel
   at the foot of the home screen.

   NOTHING RENDERS UNTIL THIS FILE HAS ENTRIES.
   SHOWCASE is empty, so the band returns null and the home screen is exactly
   as it was. That is deliberate: patients are using this app, and a row of
   grey boxes would be the app showing something it does not have. Fill the
   array and the band appears.

   WHAT A GOOD PHOTOGRAPH IS HERE
   The card is a 3:4 upright rectangle and the image is cropped to fill it,
   so a wide landscape shot loses its left and right edges. Frame the subject
   centrally, or supply the crop you want. 1200 x 1600 is ample; anything
   larger is weight a patient pays for on mobile data.
   Put the files in public/showcase/.

   WHAT EACH ENTRY NEEDS
   - `photo`  the file, e.g. 'showcase/kecemasan.jpg'.
   - `name`   what the place is called, through L() — a department name IS
              translated in this app, unlike a person's name.
   - `line`   one short sentence on what a patient does there. Optional: the
              card shows the name alone rather than invented prose.
   - `tab`    the short word on the glass tab bar. Two or three syllables.
   - `theme`  `base` colours the band and the title, `deep` the bottom of the
              gradient. The strip beneath is mixed from `base` at render, so
              it is light in daylight and dark at night without a second
              value. Give each entry its own `base`.
   - `goTo`   OPTIONAL, and what stops this band being decoration: the id of
              the tab the centred card opens when tapped — 'wayfinding',
              'iqms', 'myubat', 'record', 'appointments', 'feedback',
              'rakyat'. Leave it off and the card is a photograph only, which
              is honest but does less. The engine check rejects an id that is
              not a real tab.

   ORDER IS THE ORDER ON SCREEN, and the band OPENS ON THE MIDDLE entry, so
   put the one you most want seen in the centre of the array rather than
   first.

   WORKED EXAMPLE, for when the photographs arrive:

     {
       id: 'kecemasan',
       photo: 'showcase/kecemasan.jpg',
       name: { en: 'Emergency & Trauma Department', ms: 'Jabatan Kecemasan & Trauma' },
       line: { en: 'Open at all hours, for emergencies only',
               ms: 'Dibuka 24 jam, untuk kecemasan sahaja' },
       tab: { en: 'Emergency', ms: 'Kecemasan' },
       theme: { base: '#B33A62', deep: '#7A2240' },
       goTo: 'wayfinding'
     }

   A SUGGESTED PALETTE, so the cards do not clash. Each `base` was checked
   for white text on it:
     purple #5B2D8E deep #331657    blue  #2563A8 deep #17406E
     teal   #17796B deep #0C4C43    rose  #B33A62 deep #7A2240
     amber  #B06A12 deep #7A4708    slate #44527A deep #27304B
   ========================================================================= */

export const SHOWCASE = [
  /* The order is the TAB ORDER, as the hub grid's is, so the two can never
     disagree about what this app contains. The band opens on the MIDDLE
     entry, which once all seven are supplied is "1 Patient 1 Record" — the
     line the header already carries. */

  /* Hospital Kajang from the air, the Emergency ramp on the left and the
     signboard on the front of the Main Building. Supplied by HTPN from
     databook.com.my. The signboard is why this one is the wayfinding card:
     it is the thing a patient matches against what they can see from the
     road. */
  { id: 'wayfinding',
    photo: 'showcase/wayfinding.jpg',
    name: { en: 'Finding your way in HTPN', ms: 'Mencari arah di HTPN' },
    line: { en: 'Two sites, forty locations, each with its own pin',
            ms: 'Dua lokasi utama, empat puluh tempat, setiap satu dengan pinnya' },
    tab: { en: 'Your way', ms: 'Arah' },
    theme: { base: '#5B2D8E', deep: '#331657' },
    goTo: 'wayfinding' },

  /* Raja Permaisuri Agong on the ward, at the renaming of Hospital Kajang
     to Hospital Tengku Permaisuri Norashikin. Supplied by HTPN from Berita
     Harian, Feb 2025 — SEE THE NOTE ON PERMISSION AT THE FOOT OF THIS FILE
     before this one is published. */
  { id: 'feedback',
    photo: 'showcase/feedback.jpg',
    name: { en: 'Feedback & appreciation', ms: 'Maklum balas & penghargaan' },
    line: { en: 'Thank the team, or tell us what to fix',
            ms: 'Hargai pasukan kami, atau beritahu apa perlu diperbaiki' },
    tab: { en: 'Feedback', ms: 'Balas' },
    theme: { base: '#B33A62', deep: '#7A2240' },
    goTo: 'feedback' },

  /* The Minister of Health at a national fitness campaign. Supplied by HTPN
     from the Ministry's own account on X. */
  { id: 'rakyat',
    photo: 'showcase/rakyat.jpg',
    name: { en: "The public's role", ms: 'Peranan rakyat' },
    line: { en: 'Towards a healthier nation, and a less crowded hospital',
            ms: 'Ke arah negara sihat, dan hospital yang kurang sesak' },
    tab: { en: 'The public', ms: 'Rakyat' },
    theme: { base: '#17796B', deep: '#0C4C43' },
    goTo: 'rakyat' },

  /* The head of HTPN's own iQMS poster — the crest, the name and the two
     screens a patient will recognise. Cropped from public/posters, which is
     where the full poster already lives. */
  { id: 'iqms',
    photo: 'showcase/iqms.jpg',
    name: { en: 'iQMS — the queue', ms: 'iQMS — giliran' },
    line: { en: 'Check your number before you set off',
            ms: 'Semak nombor giliran anda sebelum bertolak' },
    tab: { en: 'Queue', ms: 'Giliran' },
    theme: { base: '#7B3FB5', deep: '#44206A' },
    goTo: 'iqms' }

  /* STILL TO COME, and each will slot into its place in the tab order:
       record        — no photograph yet; see the note below
       appointments  — awaiting a photograph from HTPN
       myubat        — awaiting the MyUBAT logo as a file, with fit: 'contain'
  */
]

/* ---------------------------------------------------------------------------
   TWO THINGS TO SETTLE BEFORE THIS GOES TO PATIENTS

   1. PERMISSION. The wayfinding and feedback photographs came from a
      commercial directory and a newspaper, and a news photograph is usually
      the agency's copyright rather than the hospital's, whoever appears in
      it. The Ministry's own photograph is a different matter. Written
      permission, or a replacement taken by HTPN, belongs in place before
      publication; a credit line can be added to each card if the licence
      asks for one.

   2. THE RECORD CARD HAS NO PHOTOGRAPH, and it should not have a generated
      one. A synthetic picture of a medical record, in an app whose whole
      claim is that it keeps the patient's own record honest, is the one
      place a decorative invention would undercut the thing it decorates.
      A drawn card — the app's own icon on its own colour, made as artwork
      rather than a photograph — says the same thing and claims nothing.
   ------------------------------------------------------------------------ */

/* The band's own wording. Shown only when SHOWCASE has entries. */
export const SHOWCASE_SECTION = {
  eyebrow: {
    en: 'Hospital Tengku Permaisuri Norashikin',
    ms: 'Hospital Tengku Permaisuri Norashikin'
  },
  title: {
    en: 'The hospital, its departments and facilities',
    ms: 'Hospital, jabatan dan kemudahan'
  },
  open: { en: 'Open this', ms: 'Buka ini' },
  prev: { en: 'Previous', ms: 'Sebelumnya' },
  next: { en: 'Next', ms: 'Seterusnya' }
}

/* The entry the band opens on: the middle of the row, so the card that
   matters most sits centre-stage without the array being reordered on
   render. An even number of entries opens on the earlier of the two. */
export function openingIndex (list = SHOWCASE) {
  return list.length ? Math.floor((list.length - 1) / 2) : 0
}

/* Which slot a card is in, relative to the centred one. Beyond two either
   side a card is off-stage: it stays in the DOM, because removing it would
   restart its transition, but it is not drawn and cannot be tapped. */
export function slotOf (index, centred) {
  const off = index - centred
  return Math.abs(off) > 2 ? 'far' : String(off)
}
