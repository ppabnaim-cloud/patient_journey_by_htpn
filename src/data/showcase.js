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

export const SHOWCASE = []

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
