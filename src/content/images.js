/**
 * Local image registry (files live in public/images/).
 * Use these instead of writing src/alt by hand so alt text stays consistent.
 * `hero` is the Hayes & Hare brand illustration. The rest are Relume stock
 * placeholders: swap in real project and team photos before launch, and
 * update the alt text to match.
 */
const img = (file, alt) => ({ src: `/images/${file}`, alt });

export const images = {
  /**
   * Brand illustration (original PNG in reference/brand/). 900w copy for phones.
   * Its sky matches the `sage` token, so it sits seamlessly on scheme-2.
   */
  hero: {
    src: "/images/hero-hare-whale.jpg",
    srcSet: "/images/hero-hare-whale-900.jpg 900w, /images/hero-hare-whale.jpg 1678w",
    width: 1678,
    height: 937,
    alt: "Illustration of a hare in a striped sweater riding a raven over the sea, as a whale surfaces below",
    /**
     * Three clouds lifted out of the painting (the base image has clean sky
     * where they were) so they can drift with scroll. x/y/w are % of the
     * painting; `drift` is how far each moves, as % of its own height, over
     * the hero's scroll (negative = rises). The big right-hand cluster is
     * tangled with the raven's wing, so it stays painted into the base.
     */
    clouds: [
      { src: "/images/hero-cloud-left.webp", width: 708, height: 316, x: 0, y: 28.495, w: 42.193, drift: -8 },
      { src: "/images/hero-cloud-mid.webp", width: 473, height: 129, x: 34.267, y: 34.685, w: 28.188, drift: 24 },
      { src: "/images/hero-cloud-right.webp", width: 262, height: 121, x: 84.386, y: 49.093, w: 15.614, drift: 14 },
    ],
    /**
     * The hare's head and ears, lifted out so it can look up (tilt about the
     * neck) and blink when the navbar is hovered. Base image has sky behind it
     * and keeps the neck fur as a backing. `origin` is the neck pivot and
     * `eye` the eyelid box, both in % of this layer.
     */
    hareHead: {
      src: "/images/hero-hare-head.webp",
      width: 194,
      height: 130,
      x: 62.157,
      y: 3.095,
      w: 11.561,
      origin: "40.2% 91.5%",
      eye: { left: 31.4, top: 63.4, width: 9.8, height: 8.6 },
    },
  },
  /** Brand illustration: swallow in flight, transparent background (original in reference/brand/). */
  swallow: {
    src: "/images/swallow.webp",
    srcSet: "/images/swallow-700.webp 700w, /images/swallow.webp 1058w",
    width: 1058,
    height: 1024,
    alt: "Illustration of a swallow in flight, with slate and gold feathers",
  },
  /** Brand illustration: twisting tree with lanterns, transparent background (original in reference/brand/). */
  lanternTree: {
    src: "/images/lantern-tree.webp",
    srcSet: "/images/lantern-tree-600.webp 600w, /images/lantern-tree.webp 1024w",
    width: 1024,
    height: 1536,
    alt: "Illustration of a twisting tree with gold and slate leaves and two glowing lanterns hanging from its branches",
  },
  /** Brand illustration: the hare studying a website design (16:9). `focus` keeps hare + site + swatches when cropped. */
  jaclynMacy: {
    src: "/images/about-jaclyn-macy.jpg",
    width: 1000,
    height: 1000,
    alt: "Jaclyn in a black cap giving her fluffy white dog, Macy, a kiss on the cheek",
  },
  /**
   * About page: the identity illustration with the swallow lifted out so it
   * can flap. `base` has clean sky where the bird was; `swallow` is a
   * 19-frame strip of one full wingbeat, top to bottom (frame 0 = the painted pose), placed at its
   * painted spot (left/top/width in % of the illustration).
   */
  identityFlying: {
    base: {
      src: "/images/identity-hare-nobird.jpg",
      srcSet: "/images/identity-hare-nobird-900.jpg 900w, /images/identity-hare-nobird.jpg 1672w",
      width: 1672,
      height: 941,
      alt: "Illustration of a hare in a striped sweater studying a website design floating in the clouds, with a swallow flying overhead, colour swatches, a type sample and a fountain pen",
    },
    swallow: { src: "/images/identity-swallow-flap.webp", frames: 19, left: 5.084, top: 1.382, width: 19.737 },
  },
  identity: {
    src: "/images/identity-hare.jpg",
    srcSet: "/images/identity-hare-900.jpg 900w, /images/identity-hare.jpg 1672w",
    width: 1672,
    height: 941,
    focus: "object-[72%_50%]",
    alt: "Illustration of a hare in a striped sweater studying a website design floating in the clouds, with colour swatches, a type sample and a fountain pen",
  },
  workshop: img("home-early-access-section.jpg", "A team sketching ideas together around a table"),
  review: img("home-feature-section-0.jpg", "Two designers reviewing a printed layout with a client"),
  conversation: img("home-feature-section-1.jpg", "Two people laughing together on a sofa"),
  focus: img("home-feature-section-2.jpg", "A designer working on a laptop in a bright studio"),
  skyline: img("home-feature-section-3.jpg", "White modern building against a clear blue sky"),
  wall: img("home-feature-section-4.jpg", "A person sitting on a brick wall by a blue door"),
  laptopChat: img("home-feature-section-5.jpg", "Two colleagues talking over a laptop on a pink sofa"),
  pairing: img("home-hero-header-section.jpg", "Two people working side by side on a laptop"),
  plants: img("home-how-it-works-section-0.jpg", "Someone working on a laptop in a plant-filled room"),
  coffee: img("home-how-it-works-section-1.jpg", "A woman holding a coffee and looking out a window"),
  desk: img("home-how-it-works-section-2.jpg", "Two women planning a project at a desk with laptops"),
  project1: img("home-portfolio-list-section-0.jpg", "Terracotta building with stacked balconies against a blue sky"),
  project2: img("home-portfolio-list-section-1.jpg", "Close-up of terracotta rooflines against a blue sky"),
  project3: img("home-portfolio-list-section-2.jpg", "Angular terracotta facade seen from below"),
  project4: img("home-portfolio-list-section-3.jpg", "Geometric terracotta wall meeting a blue sky"),
  project5: img("home-portfolio-list-section-4.jpg", "Soft terracotta walls and shadows"),
  project6: img("home-portfolio-list-section-5.jpg", "Stepped terracotta architecture under a blue sky"),
  portrait1: img("home-testimonial-section-0.jpg", "Portrait of a team member"),
  portrait2: img("home-testimonial-section-1.jpg", "Portrait of a team member"),
  portrait3: img("home-testimonial-section-2.jpg", "Portrait of a team member"),
};
