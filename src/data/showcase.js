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
   - `pop`    OPTIONAL. A cut-out of the card's subject, lifted off its
              background, drawn ON TOP of the card and free of its edges, so
              a person stands in front of the frame rather than inside it.
              `src` is the file, `width` how wide it is as a percentage of
              the card, `bottom` how far it sits above or below the card's
              foot. Only the CENTRED card shows one: at 32 and 42 degrees of
              rotation a flat cut-out reads as a sticker lying on its side.
              PEOPLE ARE CUT OUT; PLACES ARE PHOTOGRAPHED. A building, a
              poster or a logo has no subject to lift, and faking one would
              be worse than leaving the card as it is.
   - `ground` OPTIONAL. The colour baked into `photo`. It must equal
              `theme.base`, and the engine check fails the build if it does
              not, so a later change of colour cannot leave a rectangle of
              the old one sitting in the picture.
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
    /* Moved off #5B2D8E on 11 Dec 2026: see the note at the foot of this
       file. The two were 3 units apart, which is no distance at all. */
    theme: { base: '#4A4066', deep: '#2A2440' },
    goTo: 'wayfinding' },

  /* Two HTPN officers, hand on heart. A frame from HTPN's own video,
     supplied by Dr Naim on 12 Dec 2026, replacing the Berita Harian
     photograph of the renaming — which removes one of the two copyright
     questions at the foot of this file, since this one is the hospital's.

     CUT OUT, NOT CROPPED, which is what finally lets both officers onto the
     card. No 3:4 crop can hold both — the frame is 16:9, the widest upright
     box it yields is 540 of its 1280 pixels, and the men are about 550
     apart — and a band of the pair on a flat ground could only ever be 44%
     of the card's height. Lifted off their background they are free of that
     arithmetic: they stand ON the card rather than inside it, overflowing
     both of its sides, and `photo` is the ground they stand on.

     The cut-out was made from the band crop, which stops above y=612, so
     the burned-in subtitle "Kami berbangga.." cannot survive into it — it
     would otherwise sit on the card in one language only. */
  { id: 'feedback',
    photo: 'showcase/feedback.jpg',
    ground: '#B33A62',
    /* Wide, because it is two people side by side: it breaks out of the
       card's left and right rather than over the top. */
    /* The cut-out is feathered away over its bottom eighth, so the line
       where the frame cropped them can never show as a hard edge: on a
       phone the name plate covers it, on a tablet the plate is shorter
       and the fade is what the eye gets instead. */
    pop: { src: 'showcase/pop-feedback.webp', width: '165%', bottom: '13%' },
    name: { en: 'Feedback & appreciation', ms: 'Maklum balas & penghargaan' },
    line: { en: 'Thank the team, or tell us what to fix',
            ms: 'Hargai pasukan kami, atau beritahu apa perlu diperbaiki' },
    tab: { en: 'Feedback', ms: 'Balas' },
    theme: { base: '#B33A62', deep: '#7A2240' },
    goTo: 'feedback' },

  /* The Minister of Health at a national fitness campaign. Supplied by HTPN
     from the Ministry's own account on X. Cut out, like the officers: one
     standing figure is tall and narrow, so this one rises over the TOP of
     the card rather than past its sides. */
  { id: 'rakyat',
    photo: 'showcase/rakyat.jpg',
    ground: '#146B5F',
    pop: { src: 'showcase/pop-rakyat.webp', width: '64%', bottom: '0%' },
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
    /* Moved off the violet #7B3FB5 on 11 Dec 2026, for the same reason, and
       more urgently: this card sits NEXT TO MyUBAT in the row. */
    theme: { base: '#1F5E7A', deep: '#123848' },
    goTo: 'iqms' },

  /* THE REAL MyUBAT LOGO, supplied by HTPN on 11 Dec 2026, replacing the
     drawn stand-in. The mark itself is untouched: the file is the logo as
     sent, trimmed of its blank margin and set on a card painted in its OWN
     ground colour, #5E308D, sampled from the file. Nothing is recoloured,
     stretched or cropped — the background is simply extended to 3:4.

     NOT `fit: 'contain'`, which is what the plan was. The wordmark is white,
     so it needs a dark ground; contain would have put it on the near-white
     tint that rule uses and made it invisible. Extending its own ground is
     the way to show a white-on-colour logo whole.

     THE CARD TAKES THE LOGO'S PURPLE, which is why two other cards moved —
     see the note at the foot of this file. */
  { id: 'myubat',
    photo: 'showcase/myubat.jpg',
    name: { en: 'MyUBAT', ms: 'MyUBAT' },
    line: { en: 'Your medicines, and where to collect them',
            ms: 'Ubat anda, dan di mana hendak mengambilnya' },
    tab: { en: 'Medicine', ms: 'Ubat' },
    theme: { base: '#5E308D', deep: '#331A4E' },
    goTo: 'myubat' }
]

/* ---------------------------------------------------------------------------
   TWO THINGS TO SETTLE BEFORE THIS GOES TO PATIENTS

   1. PERMISSION, now one photograph rather than two. The feedback card's
      Berita Harian frame was replaced on 12 Dec 2026 by HTPN's own video
      still, so that question is closed. What remains is the WAYFINDING
      photograph, which came from a commercial directory (databook.com.my)
      and is not the hospital's to publish. The rakyat card is the
      Ministry's own photograph, which is a different matter. Written
      permission, or an aerial shot taken by HTPN, belongs in place before
      publication; a credit line can be added to the card if the licence
      asks for one.

      Note also that the two officers in the feedback photograph are
      identifiable people. The frame is HTPN's, but being filmed for a
      hospital video is not the same as agreeing to appear on the home
      screen of an app, and a word with them costs nothing.

   2. ONE DRAWN CARD IS STILL STANDING IN FOR SOMETHING BETTER.
      `appointments` wants a photograph of HTPN's own. It is not urgent and
      not dishonest as it stands — it is the app's own icon on its own
      colour — but it should be replaced rather than left indefinitely. The
      `record` card is different: it is drawn on purpose and should stay
      drawn. `myubat` now carries the real logo.

   3. WHY TWO CARDS CHANGED COLOUR WHEN THE MyUBAT LOGO ARRIVED.
      The logo's own ground is #5E308D, and the card is painted in it so the
      mark can be shown whole and unaltered. That purple was 3 units from
      the wayfinding card's #5B2D8E — far closer than two cards in one row
      can be and still be told apart — and 16 from the iQMS card's #7B3FB5,
      which sits immediately beside it. Both moved, to a muted indigo and a
      deep steel blue. Searched rather than guessed: of the candidates that
      keep white text above 4.5:1 on the gradient, this pair leaves the
      largest gap between the closest two cards in the row (25 units, and
      48 between any two that are neighbours). The arithmetic is in
      scripts/engine-check.mjs, which now fails the build on a near-twin
      rather than only on an exact repeat.

   4. DEPTH, AND WHAT IT CAN AND CANNOT BE APPLIED TO. Dr Naim asked for
      the carousel to read as 3D, and for the subjects to come alive, on
      12 Dec 2026. Two separate things were built for that.

      The TILT is on all seven. The stage is a real 3D space (1100px of
      perspective), so the cards either side turn away from the viewer
      instead of merely shrinking. Nothing here is per-card and nothing
      can fall out of step with the data.

      The CUT-OUT is on two, and only two: feedback and rakyat. It lifts
      the subject off the photograph so that the person stands in front
      of the card's frame rather than inside it, which is what makes a
      card look alive rather than merely tilted. It needs a subject that
      can be lifted, and five of the seven have none:

        wayfinding   an aerial of the hospital. A building seen from the
                     air has no figure to lift; cutting the roofline out
                     would leave a shape nobody reads as a hospital.
        iqms         a crop of HTPN's own queue poster. The poster IS the
                     picture; there is nothing behind it to stand out of.
        myubat       the real mark, as supplied. It arrived with its drop
                     shadow baked onto a purple ground, so a segmentation
                     of it keeps a purple fringe and eats into the M and
                     the y. It was tried and thrown away rather than
                     shipped. A clean mark on transparency, which HTPN's
                     pharmacy would hold, would make this card work; the
                     ask for one is in note (2) above.
        record       drawn, on purpose, and should stay drawn.
        appointments drawn, and a stand-in until a photograph arrives.
                     Whatever photograph that is will decide whether this
                     card can carry a cut-out.

      So the honest position is: tilt everywhere, cut-outs where there is
      a person. Lifting a motif off the two drawn cards was tried and
      dropped — a drawn icon breaking its own frame reads as a mistake,
      not as depth, and it would have meant redrawing both compositions
      so the lines still reached the part that had moved.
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
