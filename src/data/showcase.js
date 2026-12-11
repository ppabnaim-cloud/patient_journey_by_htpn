/* ===========================================================================
   showcase.js — "Hospital, jabatan dan kemudahan", the photograph carousel
   at the foot of the home screen.

   ONE CARD PER TAB, SEVEN OF THEM, IN TAB ORDER. The engine check fails the
   build if a tab has no card, because a row of six beside a grid of seven is
   the app quietly dropping something. An empty array is also a valid state:
   the band returns null and the home screen is exactly as it was, which is
   what shipped while the photographs were being gathered.

   A CARD IS A PHOTOGRAPH OR IT IS DRAWN. Four are photographs HTPN supplied.
   Three are SVG artwork in public/showcase/ — the app's own icon, at size,
   on the card's own colour. Drawn is not a placeholder: it claims nothing
   about a place or a person, which for the record card is the whole reason
   it is drawn rather than photographed.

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
   - `tab`    the short word on the glass tab bar. ONE OR TWO SYLLABLES, AND
              CHECK IT IN ENGLISH TOO: seven English labels at the length the
              Malay ones can carry put the row 58px past the bar on a 390px
              phone and clipped the last one. Where the bottom tab bar
              already has a plain short word for the same place, use that
              word — Map, Public, Record, Queue, Medicine all match it, so a
              patient does not learn two names for one destination. Where
              the bottom bar abbreviates for want of room (Appt, Say), this
              row has the space to say Dates and Feedback, and does.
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

   WORKED EXAMPLE:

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
     disagree about what this app contains. All seven tabs are here, and the
     engine check fails the build if one goes missing: a row of six beside a
     grid of seven is the app quietly dropping something.

     The band opens on the MIDDLE entry, which with seven is "1 Patient 1
     Record" — the line the header already carries.

     FOUR ARE PHOTOGRAPHS AND THREE ARE DRAWN. A drawn card is not a
     placeholder graphic: it is the app's own icon, at size, on the card's
     own colour, and it claims nothing about a place or a person. Where HTPN
     later supplies a photograph, swap `photo` and delete the SVG. */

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
    tab: { en: 'Map', ms: 'Arah' },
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
    tab: { en: 'Public', ms: 'Rakyat' },
    theme: { base: '#146B5F', deep: '#09423A' },
    goTo: 'rakyat' },

  /* DRAWN, and deliberately not photographed. A synthetic picture of a
     medical record, in the one part of this app whose claim is that it keeps
     the patient's own record honest, is the single place a decorative
     invention would undercut the thing it decorates. Four hospital marks
     feeding one sheet is the tab itself, drawn. It sits in the centre of the
     row, so it is the card the band opens on. */
  { id: 'record',
    photo: 'showcase/record.svg',
    name: { en: '1 Patient 1 Record', ms: '1 Pesakit 1 Rekod' },
    line: { en: 'Every hospital you attend, in one record you hold',
            ms: 'Setiap hospital anda hadiri, dalam satu rekod milik anda' },
    tab: { en: 'Record', ms: 'Rekod' },
    theme: { base: '#2563A8', deep: '#17406E' },
    goTo: 'record' },

  /* DRAWN, for want of a photograph rather than on principle: replace it the
     moment HTPN supplies one. Three marked days and one carrying two is the
     point of the tab — two clinics at two hospitals do not know about each
     other, and the patient is the only person who can see both. */
  { id: 'appointments',
    photo: 'showcase/appointments.svg',
    name: { en: 'Your appointments', ms: 'Temujanji anda' },
    line: { en: 'Several hospitals on one calendar, and the clashes marked',
            ms: 'Beberapa hospital dalam satu kalendar, pertembungan ditanda' },
    tab: { en: 'Dates', ms: 'Temujanji' },
    theme: { base: '#8C4A0A', deep: '#5A2F05' },
    goTo: 'appointments' },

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
    goTo: 'iqms' },

  /* DRAWN, and NOT the MyUBAT logo. myubat.pharmacy.gov.my is outside this
     session's allowed hosts, and drawing something that merely resembles
     another service's mark would be worse than drawing nothing. This is the
     app's own medicines icon — HTPN's artwork, making no claim to be the
     Pharmaceutical Services Programme's. When the real logo is supplied, set
     `photo` to it and add `fit: 'contain'` so the wordmark is shown whole
     rather than cropped. */
  { id: 'myubat',
    photo: 'showcase/myubat.svg',
    name: { en: 'MyUBAT', ms: 'MyUBAT' },
    line: { en: 'Your medicines, and where to collect them',
            ms: 'Ubat anda, dan di mana hendak mengambilnya' },
    tab: { en: 'Medicine', ms: 'Ubat' },
    theme: { base: '#9C2F76', deep: '#5E1A46' },
    goTo: 'myubat' }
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

   2. TWO OF THE THREE DRAWN CARDS ARE STANDING IN FOR SOMETHING BETTER.
      `appointments` wants a photograph of HTPN's own, and `myubat` wants the
      real MyUBAT logo as a file. Neither is urgent and neither is dishonest
      as it stands — each is the app's own icon on its own colour — but both
      should be replaced rather than left indefinitely. The `record` card is
      different: it is drawn on purpose and should stay drawn.
   ------------------------------------------------------------------------ */

/* The band's own wording. Shown only when SHOWCASE has entries. */
export const SHOWCASE_SECTION = {
  eyebrow: {
    en: 'Hospital Tengku Permaisuri Norashikin',
    ms: 'Hospital Tengku Permaisuri Norashikin'
  },
  title: {
    /* Shorter than the obvious translation of the Malay: "The hospital, its
       departments and facilities" wrapped to two lines at every phone width
       while the Malay sat on one. */
    en: 'Hospital, departments and facilities',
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
