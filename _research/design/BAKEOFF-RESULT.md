# Design bake-off: the result

**Steady Tire Supply · www.stsorder.com**
**Date:** 2026-07-25
**Decision:** Direction **FABLE** wins, with specific elements transplanted from the other two.
**Full build specification:** `FINAL-DESIGN-SPEC.md` in this folder.

---

## What we did

We commissioned three complete, independent design directions for the home page, the catalog and the
product detail page. Each was built against the real data, all 370 of your part numbers, not a mockup.
Each was then judged on four separate lenses by reviewers who did not see each other's work:

- **Brand craft.** Does it look like Steady, and not like a template?
- **Trade-buyer usability.** Can a shop owner on a phone find a part and price it in seconds?
- **Survives no photography.** Does it look finished today, before your product photos exist?
- **Buildability.** Can we actually ship it, and how much of it survives into the real site?

## Scores

| Direction | Average | Brand | Usability | No photography | Buildability |
|---|---:|---:|---:|---:|---:|
| opendesign | 7.30 | 7.0 | 7.4 | 7.2 | 7.6 |
| **fable (winner)** | **7.25** | **7.2** | **6.5** | **7.5** | **7.8** |
| claude-design | 6.50 | 7.0 | 5.5 | 8.0 | 5.5 |

## Why fable won, when it did not have the highest average

The top two are separated by five hundredths of a point, which is noise. So the decision came down to
which risk we most need to eliminate, and the four lenses are not equally important to this project.

**The biggest risk on this build is not the brand and it is not the filtering. It is that the site
looks unfinished because the product photography does not exist yet.** That is the one failure that
would be visible to every buyer on day one and to you the moment you show it to anyone.

On that measure fable is the stronger of the two contenders, and the gap is wider than the score
suggests:

- **fable's product drawings look finished.** Its product page leads with a proper engineering
  section drawing: the weight, the clip, the rim flange in cross-section, the mass called out in both
  ounces and grams, the coating labelled. It reads as a technical catalog, which is exactly right for
  this buyer. It never apologises for a missing photo.
- **opendesign's drawings are broken on every single one of roughly 270 places they appear.** A
  one-character mistake in the drawing code clips the bottom off every label, so the word "RIM FLANGE"
  renders as "RTM FI ANGF" across the whole site. We reproduced it in a clean browser on two separate
  pages. It is a quick fix, but it was shipped and its own documentation claimed that area had been
  checked.
- **opendesign also prints the words "PHOTO SLOT · EMPTY" four times on its own home page**, and
  stacks three boxes reading "PHOTO PENDING / IN-BOX PENDING / FITTED PENDING" on the product page.
  That is a deliberate choice, defended in its documentation. We disagree with it. A twenty-year
  distributor's home page should not announce what it is missing.

Three further findings decided it, all of which came from reading the code rather than the scores:

1. **fable is the only direction that respects your approved claim rules.** It contains no green
   anywhere. The other two both ship green, which the master brief retired as a leftover from the
   Word template your catalog interior was built in. And fable is the only one that does not invent a
   founding year: opendesign prints "Est. 2005", claude-design prints "Est. 2004". They guessed
   different years, which tells you neither was sourced from anything.
2. **fable has no broken links. opendesign has thirty**, pointing at three of your four product
   ranges from its own main navigation.
3. **fable is the most economical to build.** It renders the same 240 clip-on part numbers in about
   half the code of the runner-up, which means materially less to carry into the finished site.

## What fable does not do well, and what we are doing about it

fable's weakest area is its catalog page. It lists products as a grid of cards with no grouping, so
four cards in a row all show "0.25 oz" and the page becomes repetitive over 240 part numbers.

**opendesign solved that problem better than anyone, and we are taking its solution wholesale.** It
groups the catalog into about twenty tidy size ladders (for example, all twelve sizes of un-coated
lead in the standard profile as one block) with the price range in the header. That is the layout a
purchasing manager actually reorders from, and it is what we will build.

We are also taking, from the two directions that did not win:

- opendesign's **quick-order pad**, where a buyer pastes part numbers straight from a spreadsheet.
- opendesign's **locked trade price panel**, which shows a masked figure and explains that wholesale
  prices are never sent to a browser until you are signed in. That turns a security requirement into
  a trust signal.
- opendesign's **discovery in its price columns**: pack size is not constant within a series, so the
  box price actually *falls* as the weight gets heavier in three of your product groups. That looks
  like a pricing error to a buyer and it is not one. We will flag it on the page.
- claude-design's **mass bar**, a simple bar in each table row whose length is proportional to the
  weight. It turns a 240-row price list into something you can scan by eye.
- claude-design's **shareable filtered links** and its **honest empty-results message** that explains
  which combinations actually exist rather than just saying "no results".

## One thing the bake-off got wrong, and we corrected

All three directions assumed you have no product imagery at all. **That is not true.** Your printed
catalog contains real, usable photography today: a full-bleed shot of adhesive weights seated on a
rim, eight step-by-step fitment photographs, and packaging shots of the rolls, boxes and shelf
displays. We are extracting and cleaning those for launch rather than waiting.

So the finished site uses a four-tier system for every image slot, in order: real photography where
we have it, a generated technical drawing where we do not, a branded placeholder for the handful of
parts we cannot draw, and your new photography dropping straight into the identical frame later
without a single element on the page moving.

**One question for you before we extract:** please confirm Steady owns or is licensed to use every
photograph in the printed catalog. Several of the fitment shots look like they may have come from a
manufacturer's press kit, and we will not use anything whose origin is unconfirmed.

## One problem all three shared

Every direction printed retail prices that were wrong. Not slightly wrong: all 240 clip-on prices
were incorrect in all three, because each one transcribed prices into the page instead of reading
them from your price data. `AW-100-Zn` showed $9.29 where the correct figure is $9.95.

This is the most important detail in the entire project, because for your buyer, price is the one
number that must never be guessed. The finished build therefore forbids a price ever appearing as
typed text anywhere in the site. Every price on every page is read live from your price file through
a single piece of code, and an automated check fails the build if any price-shaped text is ever found
outside that data. The same check confirms no wholesale figure can be recovered from the published
site.

## What happens next

1. We close the four launch-blocking items: correct prices, working part-number search, all four
   product ranges built out rather than just clip-ons, and the proof strip reduced to the three
   claims we can currently stand behind.
2. We build the drawing system and the image frames first, because that is the highest risk on the
   project. It goes first, not last.
3. Catalog, then product page, then the home page, which is the least important surface on a site
   whose buyers arrive already knowing a part number.

**Still waiting on you:** whether Peachtree City is hitting 95% of orders shipped in 72 hours and
whether the 100% fill rate still holds. Until we hear, the site will say
"In stock and shipping from Peachtree City, Georgia" and will print no number, because a buyer told
72 hours who waits nine days does not complain. He simply never comes back, and he tells the other
shops in town.

---

*Three directions built against 370 real part numbers. Nine pages rendered and driven in a real
browser at desktop and phone width before this decision was written. Every colour value sampled from
your artwork; every contrast figure computed, not estimated.*
