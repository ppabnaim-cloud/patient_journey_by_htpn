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

  /* HTPN ITSELF from the air, the entrance front with its signboard, the
     new tower and its fire lane. Supplied by Dr Naim on 12 Dec 2026, from
     a Facebook post, REPLACING the Hospital Kajang aerial that stood here
     before — see the note at the foot of this file on what that swap does
     and does not settle.
     The change is not cosmetic. The card is called Finding your way in
     HTPN and it was showing the wrong hospital: the Kajang colonial block
     is the old site, and a patient arriving at HTPN and matching the card
     against what they can see from the road would have been looking for a
     building that is not there. The signboard on this frame reads
     HOSPITAL TENGKU PERMAISURI NORASHIKIN, which is the thing to match. */
  { id: 'wayfinding',
    photo: 'showcase/wayfinding.jpg',
    /* The photograph stays on the card, blurred and dimmed, and the
       building is cut out of the SAME frame and laid over it sharp. That
       is why there is no duplicate to see: the copy underneath is out of
       focus, so the two read as one photograph with depth rather than as
       the same building printed twice.
       Cut by hand along the roofline. A flood fill from the top of the
       frame stops at the hazy sunrise horizon rather than at the roof, and
       the distant tower behind the hospital would have come with it. */
    pop: { src: 'showcase/pop-wayfinding.webp', width: '158%', bottom: '26%' },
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

  /* THE CAMPAIGN ITSELF, not a photograph of a minister at it. On Dr Naim's
     instruction of 12 Dec 2026 this card stopped being a picture of one
     person and became the lockup of the inter-state-health-department
     walking challenge: CABARAN LANGKAH SIHAT ITU SAYA. The subject lifted
     off this card is therefore type, and a wordmark is the one subject on
     the band that MUST break the oval on both sides - a 2.4 : 1 lockup
     contained inside a 3 : 4 oval would be too small to read.

     The lift was not a luminance key. LANGKAH's dark blue letters measure
     L = 0.26 against a red ground that runs to L = 0.43, so they are darker
     than what is behind them; the navy at the top of the banner shares its
     hue with them. What separates type from ground here is four colour
     families plus one topological step - a flood fill inwards from the
     frame's edge, so that anything the background cannot reach is inside a
     letter and is kept. scratchpad/lkkey.py carries the measurements. */
  { id: 'rakyat',
    photo: 'showcase/rakyat.jpg',
    ground: '#146B5F',
    /* 136%, not the 158% the building and the officers use. The lockup is
       nearly two and a half times as wide as it is tall, so a few per cent
       of width costs a lot of overhang; at 136 the oval still reads as a
       frame above and below the type. */
    pop: { src: 'showcase/pop-rakyat.webp', width: '136%', bottom: '26%' },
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
    /* Drawn in two files: record.svg is the ground, pop-record.svg the
       sheet and its four hospitals. Split rather than scaled, so nothing
       is ever drawn twice. */
    pop: { src: 'showcase/pop-record.svg', width: '84%', bottom: '22%' },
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
    pop: { src: 'showcase/pop-appointments.svg', width: '80%', bottom: '22%' },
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
    photo: 'showcase/iqms.jpg', ground: '#1F5E7A',
    /* This card was a crop of HTPN's own poster, whose ground is a bright
       purple that ran straight into the MyUBAT card beside it. The
       near-twin check never saw it, because it compares the cards' own
       colours and cannot see inside a photograph. Rebuilt on this card's
       own teal, carrying the Jata Negara and the two ministry lines keyed
       off the poster's flat purple, with the screens lifted in front.
       The black iQMS wordmark was dropped rather than recoloured: it is
       unreadable on teal, and both screens in the cut-out carry it. */
    pop: { src: 'showcase/pop-iqms.webp', width: '140%', bottom: '6%' },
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
    photo: 'showcase/myubat.jpg', ground: '#5E308D',
    /* The mark comes off its supplied ground by luminance for the white
       type, and by a rounded rectangle for the icon tile, whose dark
       outline no luminance test would ever keep. The drop shadow baked
       into the file is left behind on the card, which is the only reason
       this works at all: lifted onto anything but purple it would fringe.
       A clean mark on transparency would still be worth having. */
    pop: { src: 'showcase/pop-myubat.webp', width: '165%', bottom: '30%' },
    name: { en: 'MyUBAT', ms: 'MyUBAT' },
    line: { en: 'Your medicines, and where to collect them',
            ms: 'Ubat anda, dan di mana hendak mengambilnya' },
    tab: { en: 'Medicine', ms: 'Ubat' },
    theme: { base: '#5E308D', deep: '#331A4E' },
    goTo: 'myubat' }
]

/* ---------------------------------------------------------------------------
   TWO THINGS TO SETTLE BEFORE THIS GOES TO PATIENTS

   1. PERMISSION, still one photograph, and the swap did not close it.
      The feedback card's Berita Harian frame was replaced on 12 Dec 2026
      by HTPN's own video still, so that question is closed.

      The rakyat card no longer carries the Ministry's photograph of the
      Minister. On 12 Dec 2026 Dr Naim replaced it with the campaign
      lockup of CABARAN LANGKAH SIHAT ITU SAYA, supplied as a 596 x 335
      banner from an Instagram post. That removes an identifiable person
      from the card, which is a gain, but it raises a question of its own
      and an honest reading is that it is OPEN, not closed. The lockup is
      a campaign mark, not a photograph: the Agenda Nasional Malaysia
      Sihat logo and BookDoc's sit at the foot of the banner it came from,
      and BookDoc is a private company. Reproducing a government
      campaign's own mark to point patients at that campaign is a normal
      and friendly use, and no part of this app sells anything, but the
      hospital should confirm with the campaign's owner before
      publication, and should ask whether the lockup may be shown without
      the two foot logos, which is how it is shown here. The source is
      also only 596 px wide, so the type is soft on a high-density
      screen; a vector or a large original from the campaign's own
      organisers would fix both questions at once.

      What remains is the WAYFINDING photograph. It was an aerial of
      Hospital Kajang from a commercial directory (databook.com.my); on
      12 Dec 2026 Dr Naim replaced it with an aerial of HTPN itself, taken
      from a Facebook post. That fixes the wrong building, which was the
      larger problem, but it does NOT fix the permission: a Facebook post
      celebrating the hospital is not the same as the hospital owning the
      photograph, and the photographer is not named on the card or known
      here. Before publication, either confirm HTPN holds or is licensed
      for this frame, name the photographer if the licence asks for a
      credit, or replace it with a drone shot of HTPN's own. The hospital
      almost certainly has one, which would settle this outright.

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

   4. DEPTH. Dr Naim asked for the carousel to read as 3D and for the
      subjects to come alive on 12 Dec 2026, and on seeing it done for two
      cards asked for the remaining five. Two separate mechanisms.

      The TILT is on all seven and is pure CSS. The stage is a real 3D
      space (1100px of perspective), so the cards either side turn away
      from the viewer instead of merely shrinking. Nothing here is
      per-card and nothing can fall out of step with the data.

      The CUT-OUT is now on all seven too. Each card is a ground plus a
      subject drawn in front of it, free of the frame. Only the CENTRED
      card lets its subject out; every other card clips, because seven
      subjects loose on one stage is noise, not depth. How each subject
      was lifted, and what it cost:

        wayfinding   The entrance porch, cut by hand along a polygon: the
                     building is architecture in an aerial, and the
                     salient-object segmenter finds nothing in that. The
                     aerial STAYS on the card, blurred and dimmed, and the
                     sharp porch is laid over its own blurred self, so the
                     two read as one photograph with depth rather than as
                     the same building printed twice.
        feedback     The two officers, segmented, the gap between them
                     closed, and feathered away at the waist.
        rakyat       The campaign lockup, which is type rather than a
                     person and so could not be segmented at all. Four
                     colour families measured off the banner, then a
                     flood fill inwards from the frame's edge to keep
                     what the background cannot reach - which is what
                     rescues LANGKAH's dark blue letters, who are darker
                     than the red behind them. The banner's field of
                     small red dots threw specks that cleared the
                     brightest threshold, so connected components under
                     18 quarter-scale pixels are dropped; the thinnest
                     real stroke, the I of NEGERI, is about 27. Alpha is
                     stored at quality 50 rather than lossless: thirty
                     glyph outlines cost more bytes than their colour
                     does, and the largest error that introduces is 12
                     of 255, which no eye finds.
        record       Redrawn as two files, ground and motif. The four
                     hospital marks were spread across 102..798 while the
                     motif was painted flat on the card; lifted, that put
                     the outer two over the cards either side, so they
                     were pulled in to 190..710. The motif is now taller
                     than it is wide, which is what lets it break the top
                     edge without breaking the sides.
        appointments Same split, same reason. Still a drawn stand-in
                     waiting on a photograph of HTPN's own.
        iqms        The screens. This card was a crop of HTPN's own
                     poster, whose ground is a bright purple that ran
                     straight into the MyUBAT card beside it — the
                     near-twin check never saw it, because it compares the
                     cards' own colours and cannot see inside a
                     photograph. Rebuilt on this card's own teal with the
                     Jata Negara keyed off the poster's flat purple. The
                     black iQMS wordmark was dropped rather than
                     recoloured: it is unreadable on teal, and both
                     screens in the cut-out already carry it.
        myubat       The mark, by luminance for the white type and by a
                     rounded rectangle for the icon tile. Its drop shadow
                     is baked onto purple and is left behind on the card.
                     This works only because the card is purple too; a
                     clean mark on transparency is still worth asking the
                     pharmacy for.

      Three of the seven grounds are now generated colour plates rather
      than photographs (feedback, rakyat, myubat) and two more are
      generated from a photograph (wayfinding blurred, iqms rebuilt). The
      recipe is one function: the same gradient the band's own header
      uses, 88% base + 12% white at the top, base at 34%, deep at the
      foot, with one soft white glow high and centred. A card generated
      that way is indistinguishable from the CSS behind it.
   ------------------------------------------------------------------------ */

/* The band's own wording. Shown only when SHOWCASE has entries. */
export const SHOWCASE_SECTION = {
  eyebrow: {
    en: 'Hospital Tengku Permaisuri Norashikin',
    ms: 'Hospital Tengku Permaisuri Norashikin'
  },
  /* NOT SHOWN ANY MORE. The heading was deleted from the band on
     12 Dec 2026; this is now the band's accessible name only, carried on
     the section's aria-label, so that a landmark holding seven tab stops
     can be announced as something rather than as "group". It is kept in
     both languages for the same reason every other string here is. */
  title: {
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
