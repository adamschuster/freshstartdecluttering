/**
 * BEFORE & AFTER PROJECTS
 * -----------------------
 * Each project expects two files in public/images/results/:
 *   <id>-before.avif  and  <id>-after.avif
 * To add a project: drop the two photos in that folder and add a line below.
 * The first project is the one shown large in the interactive slider.
 */

export type Result = { id: string; label: string; before: string; after: string };

const project = (id: string, label: string, before: string, after: string): Result => ({
  id,
  label,
  before,
  after,
});

export const results: Result[] = [
  project(
    "sunroom",
    "Sunroom",
    "Before: a cluttered sunroom filled with boxes and stored items",
    "After: the same sunroom with the floor cleared and items organized",
  ),
  project(
    "bedroom",
    "Bedroom",
    "Before: a bed buried under piles of clothing and boxes",
    "After: the same bedroom with the bed cleared and pillows arranged",
  ),
  project(
    "garage",
    "Garage",
    "Before: a garage corner crowded with coolers and boxes",
    "After: the same garage with items stored on labeled shelving",
  ),
  project(
    "walk-in-closet",
    "Walk-in Closet",
    "Before: a closet doorway blocked by piled clothing and bags",
    "After: the same walk-in closet with clothes neatly hung",
  ),
  project(
    "kids-room",
    "Kids’ Room",
    "Before: a bedroom floor covered in boxes and belongings",
    "After: the same bedroom with a clear floor and made bunk beds",
  ),
  project(
    "moving-room",
    "Living Space",
    "Before: a room crowded with moving boxes and stacked items",
    "After: the same room with a tidy dresser and bookshelf",
  ),
  project(
    "entry-closet",
    "Entry Closet",
    "Before: an overstuffed entry closet with a stroller in front",
    "After: the same closet with coats hung and shoes on a rack",
  ),
  project(
    "guest-bedroom",
    "Guest Bedroom",
    "Before: a bedroom piled high with clothing and bags",
    "After: the same bedroom cleared down to the bed and floor",
  ),
  project(
    "closet-floor",
    "Closet",
    "Before: a closet floor piled with bags and clothing",
    "After: the same closet with bins on the shelf and a clear floor",
  ),
];

export const getResult = (id: string) => results.find((r) => r.id === id)!;
