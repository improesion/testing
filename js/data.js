/**
 * Single source of truth for GG Beauty brand metadata, official channels,
 * and uniform 1:1 product catalogue assets.
 */
window.GG_BEAUTY_DATA = {
  brand: {
    name: "GG Beauty",
    manufacturer: "Impression Packing Udhyog",
    logoPath: "gg_beauty_logo.jpeg",
    whatsappNumber: "9779705119396",
    phoneDisplay: "+977 9705119396",
    email: "impressionmpb@gmail.com",
    address: "Nepal",
    hours: "Sunday – Friday, 10:00 AM – 6:00 PM",
    facebookUrl: "https://www.facebook.com/share/1CkKhJdqwe/",
    socials: [
      { label: "Facebook", href: "https://www.facebook.com/share/1CkKhJdqwe/" },
      { label: "WhatsApp", href: "https://wa.me/9779705119396" }
    ]
  },

  categories: [
    {
      id: "waxing",
      code: "01",
      name: "Wax Gold & Strips",
      tagline: "Hot/cold Honey Wax Gold and hygienic body & leg wax strips for home or salon use."
    },
    {
      id: "hydration",
      code: "02",
      name: "Skin Hydration",
      tagline: "Ready-to-use USP 99.5% glycerin blended with lemon and rose water."
    },
    {
      id: "toners",
      code: "03",
      name: "Toners & Mists",
      tagline: "Alcohol-free pore-tightening rose water toner for all skin types."
    }
  ],

  products: [
    {
      slug: "honey-wax",
      name: "GG Beauty Honey Wax Gold",
      subtitle: "Professional Hot / Cold Wax · With Pure Honey Extract",
      categoryId: "waxing",
      categoryLabel: "Wax Gold",
      format: "Metal Tin Pack",
      badge: "Signature Gold",
      badgeTone: "gold",
      shortDesc: "Professional hot/cold depilatory wax with pure honey extract for soft, smooth skin in minutes.",
      fullDesc:
        "GG Beauty Honey Wax Gold is our flagship hot/cold depilatory formula enriched with pure honey extract. Engineered for fast, clean hair removal in 5 minutes while leaving skin soft, smooth, and comfortable—trusted for both personal home care and professional salons.",
      primaryMedia: {
        type: "image",
        src: "assets/products/honey-wax-lifestyle.jpg",
        alt: "GG Beauty Honey Wax Gold tin on marble with natural honeycomb"
      },
      gallery: [
        { type: "image", src: "assets/products/honey-wax-lifestyle.jpg", alt: "GG Beauty Honey Wax Gold on natural stone" },
        { type: "image", src: "assets/products/honey-wax.jpg", alt: "GG Beauty Honey Wax Gold clean studio tin" },
        { type: "image", src: "Wax/honey_wax.png", alt: "GG Beauty Honey Wax Gold key benefits poster" },
        { type: "image", src: "Wax/combined.png", alt: "GG Beauty Honey Wax Gold and Wax Strips routine" }
      ],
      variants: ["Standard Retail Tin", "Salon / Bulk Supply"],
      benefits: [
        "Fast, effective hair removal in 5 minutes",
        "Enriched with pure honey extract for skin comfort",
        "Leaves skin soft, smooth, and glowing",
        "Dual hot/cold formulation for home or salon use"
      ],
      usage:
        "Ensure skin is clean and dry. Warm the wax gently if using warm application, spread a thin even layer in the direction of hair growth, press a wax strip firmly over the area, and pull swiftly against the direction of hair growth.",
      packagingNote: "Manufactured and marketed by Impression Packing Udhyog. Hygienic sealed tin container."
    },
    {
      slug: "body-leg-wax-strips",
      name: "Body & Leg Wax Strips",
      subtitle: "Quick, Clean & Easy · For All Skin Types",
      categoryId: "waxing",
      categoryLabel: "Wax Gold",
      format: "Sealed Foil Pouch",
      badge: "Hygienic",
      badgeTone: "stone",
      shortDesc: "Soft, gentle hair removal wax strips designed for hygienic, painless-feeling use at home and in salons.",
      fullDesc:
        "GG Beauty Body & Leg Wax Strips are soft and gentle on the skin, engineered for quick, clean, and convenient body and leg waxing at home or in professional salons.",
      primaryMedia: {
        type: "image",
        src: "assets/products/wax-strips.jpg",
        alt: "GG Beauty Body & Leg Wax Strips sealed pouch"
      },
      gallery: [
        { type: "image", src: "assets/products/wax-strips.jpg", alt: "GG Beauty Body & Leg Wax Strips pouch" },
        { type: "image", src: "Wax/wax_paper.png", alt: "GG Beauty Body & Leg Wax Strips overview" },
        { type: "image", src: "Wax/combined.png", alt: "GG Beauty Honey Wax Gold paired with Wax Strips" }
      ],
      variants: ["Standard Pouch (Batch No. 002)", "Salon Bulk Carton"],
      benefits: [
        "Hygienic and gentle on all skin types",
        "Convenient, quick, clean, and easy hair removal",
        "Designed specifically for body and leg waxing",
        "Ideal companion for Honey Wax Gold at home or in salons"
      ],
      usage:
        "Warm strip briefly between your palms if needed, separate slowly, apply smoothly over clean dry skin in the direction of hair growth, press evenly, and pull back briskly in the opposite direction.",
      packagingNote: "Sealed hygienic foil pouch (Batch No. 002) by Impression Packing Udhyog."
    },
    {
      slug: "glycerin-lemon-rose-water",
      name: "GG Beauty Glycerin",
      subtitle: "Ready to Use · USP 99.5% With Lemon & Rose Water",
      categoryId: "hydration",
      categoryLabel: "Skin Hydration",
      format: "Clear Bottle",
      badge: "Seasonal Pick",
      badgeTone: "red",
      shortDesc: "Ready-to-use USP 99.5% glycerin enriched with lemon and rose water to lock in daily moisture.",
      fullDesc:
        "An everyday skincare essential formulated with USP 99.5% glycerin, lemon, and rose water. Ready to apply without dilution to help lock in moisture, reduce dryness, and leave skin soft and smooth.",
      primaryMedia: {
        type: "image",
        src: "assets/products/glycerin.jpg",
        alt: "GG Beauty Glycerin with Lemon and Rose Water"
      },
      gallery: [
        { type: "image", src: "assets/products/glycerin.jpg", alt: "GG Beauty Glycerin with Lemon & Rose Water" }
      ],
      variants: ["Standard Flip-Top Bottle", "Wholesale Case Enquiry"],
      benefits: [
        "Helps lock in skin moisture throughout the day",
        "Helps reduce seasonal and everyday dryness",
        "Leaves skin feeling soft, smooth, and nourished",
        "Ready-to-use USP 99.5% blend with lemon & rose water"
      ],
      usage:
        "Apply a few drops onto clean, slightly damp skin on hands, face, or dry areas as part of your morning or evening routine. Gently massage until absorbed.",
      packagingNote: "Clear bottle with flip-top cap by Impression Packing Udhyog."
    },
    {
      slug: "rose-water-toner",
      name: "Rose Water Toner",
      subtitle: "Skin Pore Tightening · 100% Alcohol Free · All Skin Types",
      categoryId: "toners",
      categoryLabel: "Toners & Mists",
      format: "Spray Mist Bottle",
      badge: "Alcohol Free",
      badgeTone: "stone",
      shortDesc: "Refreshing 100% alcohol-free rose water spray mist formulated for pore-tightening daily toning.",
      fullDesc:
        "A lightweight, 100% alcohol-free rose water facial toner mist designed for all skin types to refresh, hydrate, and help tighten the appearance of pores after cleansing.",
      primaryMedia: {
        type: "image",
        src: "assets/products/rosewater-studio.jpg",
        alt: "Rose Water Toner spray bottle surrounded by rose petals"
      },
      gallery: [
        { type: "image", src: "assets/products/rosewater-studio.jpg", alt: "Rose Water Toner studio bottle" },
        { type: "image", src: "assets/products/rosewater-trio.jpg", alt: "Rose Water Toner three-bottle showcase" },
        { type: "image", src: "assets/products/rosewater-closeup.jpg", alt: "Rose Water Toner macro droplet bottle view" },
        { type: "video", src: "Rosewater/rosewater_video.mp4", alt: "Rose Water Toner showcase video" }
      ],
      variants: ["Spray Mist Bottle", "Bulk / Salon Supply"],
      benefits: [
        "100% alcohol-free gentle formula for all skin types",
        "Helps tone skin and tighten the look of pores",
        "Fine spray mist for effortless daily refreshment"
      ],
      usage:
        "After cleansing, hold the spray bottle a few inches from your face with eyes closed and mist evenly, or spritz onto a cotton pad and sweep gently across skin.",
      packagingNote: "Fine-mist clear spray bottle formulated for daily facial toning."
    }
  ]
};

window.ggBuildWhatsAppUrl = function (message) {
  const num = window.GG_BEAUTY_DATA.brand.whatsappNumber;
  return "https://wa.me/" + num + "?text=" + encodeURIComponent(message);
};
