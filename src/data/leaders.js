/* ===========================================================================
   leaders.js — "Barisan Pengurusan", the management row at the foot of the
   home screen.

   NOTHING RENDERS UNTIL THIS FILE HAS ENTRIES.
   LEADERS is empty, so the carousel returns null and the home screen is
   exactly as it was. That is deliberate: this app is in use by patients, and
   a row of grey placeholders labelled "[ Nama ]" would be the app showing
   something it does not have. Fill the array and the band appears.

   WHAT EACH ENTRY NEEDS, AND WHY
   - `photo`   a file in public/leaders/. Cut out, transparent background,
               front-facing, head to about mid-thigh, roughly 1:2 portrait.
               The card draws a white sticker edge around whatever shape the
               transparency gives it, so a rectangular photograph with a
               background will look like a rectangle.
   - `name`    the person's name, one string. A name is not translated, so it
               does not go through L().
   - `role`    their job title, through L(), because the title is.
   - `tab`     the short word on the glass tab bar. Two or three syllables;
               five tabs is what fits a phone before they scroll.
   - `theme`   three colours: `base` for the band and the title, `soft` for
               the strip beneath it, `deep` for the bottom of the gradient.
               Each person gets their own, and the band changes with whoever
               is centred.
   - `portfolio` one line on what the post covers. Optional; the strip is
               left out where it is absent rather than filled with prose.
   - `building` true for exactly one person, the one the hospital's own
               vector artwork sits behind. Leave it off everyone else.

   ORDER IS THE ORDER ON SCREEN, so put the most senior in the MIDDLE of the
   array, not first — the carousel opens on the middle entry, the way the
   school page it is modelled on opens on the Guru Besar.

   WORKED EXAMPLE, for when the photographs arrive:

     {
       id: 'pengarah',
       photo: 'leaders/pengarah.png',
       name: 'Dato’ Dr ...',
       role: { en: 'Hospital Director', ms: 'Pengarah Hospital' },
       tab: { en: 'Director', ms: 'Pengarah' },
       portfolio: { en: 'Chief executive of the hospital',
                    ms: 'Ketua eksekutif hospital' },
       theme: { base: '#5B2D8E', soft: '#F3EDFA', deep: '#331657' },
       building: true
     }

   A SUGGESTED PALETTE, so the five do not clash. Each was checked for white
   text on `base` and dark text on `soft`:
     purple  base #5B2D8E  soft #F3EDFA  deep #331657
     blue    base #2563A8  soft #E8F0F9  deep #17406E
     teal    base #17796B  soft #E4F4F1  deep #0C4C43
     rose    base #B33A62  soft #FBEAF0  deep #7A2240
     amber   base #B06A12  soft #FBF0DF  deep #7A4708
   ========================================================================= */

export const LEADERS = []

/* The band's own wording. Shown only when LEADERS has entries. */
export const LEADER_SECTION = {
  eyebrow: {
    en: 'Hospital Tengku Permaisuri Norashikin',
    ms: 'Hospital Tengku Permaisuri Norashikin'
  },
  title: { en: 'The management team', ms: 'Barisan Pengurusan' },
  portfolioLabel: { en: 'Portfolio', ms: 'Portfolio' },
  prev: { en: 'Previous', ms: 'Sebelumnya' },
  next: { en: 'Next', ms: 'Seterusnya' }
}

/* The entry the band opens on: the middle of the row, so the most senior
   person sits centre-stage without the array having to be reordered on
   render. An even number of entries opens on the earlier of the two. */
export function openingIndex (list = LEADERS) {
  return list.length ? Math.floor((list.length - 1) / 2) : 0
}

/* Which of the five slots a card is in, relative to the centred one. Beyond
   two either side a card is off-stage: it is kept in the DOM, because taking
   it out would restart its transition, but it is not drawn. */
export function slotOf (index, centred) {
  const off = index - centred
  return Math.abs(off) > 2 ? 'far' : String(off)
}
