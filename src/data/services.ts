/**
 * SERVICES
 * --------
 * Everything shown on the home page service cards AND on each service's own page.
 * All copy comes from the original freshstartdecluttering.net.
 */

export type Faq = { q: string; a: string };

export type Service = {
  /** URL slug — kept identical to the old Webflow URLs so Google links keep working. */
  slug: string;
  icon: "home" | "office" | "move";
  /** Short name used on cards and in menus. */
  name: string;
  /** Home page card text. */
  summary: string;
  /** Before/after pair (from data/results.ts) shown in the slider on this service's page. */
  photo: string;
  /** Optional card photo for the home page (file in public/images/). Defaults to the "after" photo. */
  cover?: { src: string; alt: string };
  page: {
    seoTitle: string;
    seoDescription: string;
    heading: string;
    intro: string[];
    /** Optional block of "pain points" or reasons, rendered as cards. */
    highlights: { title: string; heading?: string; items: { title: string; text: string }[] };
    /** Optional numbered list. Write "Title — text" to show the title in bold. */
    focus?: { title: string; items: string[]; closing?: { title: string; text: string } };
    pricingTitle: string;
    pricingText: string;
    detailsTitle?: string;
    /** `photo` = a project id from data/results.ts (its "after" photo is shown). */
    details?: { title: string; text: string; photo: string }[];
    faqTitle?: string;
    faqs?: Faq[];
    closing?: { title: string; text: string };
  };
};

export const services: Service[] = [
  {
    slug: "home-decluttering-services-in-charlottesville-va",
    icon: "home",
    name: "Home Decluttering",
    summary:
      "Transform your home into a serene oasis by removing the excess and organizing what’s essential. My home decluttering service helps you create a peaceful, functional living space that reduces stress and increases comfort.",
    photo: "kids-room",
    page: {
      seoTitle: "Home Decluttering Services in Charlottesville, VA | Fresh Start Decluttering",
      seoDescription:
        "Personalized home decluttering and organizing in Charlottesville, VA. Fresh Start Decluttering helps you sort, simplify, and create systems that are easy to maintain.",
      heading: "Home Decluttering Services in Charlottesville, VA",
      intro: [
        "Fresh Start Decluttering offers personalized home organization services in Charlottesville, VA, designed to reduce stress, save time, and create functional spaces you can enjoy. Whether you need to tackle one room or your entire home, I help sort through items, decide what to keep, and thoughtfully organize what stays.",
        "Donations (excluding large furniture) are delivered to local non-profits, with priority given to organizations that actively contribute to their local community. Trash removal is not included, but I can help arrange large item or waste pick-up at the client’s expense.",
      ],
      highlights: {
        title: "What’s Getting in the Way?",
        items: [
          {
            title: "You don’t know where to start.",
            text: "Every time you try, you get overwhelmed and walk away. I’ll break it down and handle the hard parts. You don’t have to do this alone.",
          },
          {
            title: "You don’t have time.",
            text: "Between work, school, and family, this just keeps falling off the list. Let me take it off your plate. I’ll keep things moving so you don’t have to.",
          },
          {
            title: "You’ve tried—but it doesn’t stick.",
            text: "You clean up, and it gets messy again. Nothing stays organized. That’s a systems problem. I’ll help fix it with solutions you can keep up with.",
          },
        ],
      },
      pricingTitle: "Home Organization Pricing",
      pricingText:
        "Home organization services are billed at $95 per hour with a 4-hour minimum. Time varies based on the size of the space, amount of items, and how quickly decisions are made.",
      detailsTitle: "Bringing Clarity Back into Your Home",
      details: [
        {
          title: "Pantries & Closets",
          photo: "walk-in-closet",
          text: "Clear out the expired snacks, the “just in case” jackets, and the chaos behind every closed door. I’ll help you sort, simplify, and set up systems that make it easy to stay organized.",
        },
        {
          title: "Bedrooms",
          photo: "bedroom",
          text: "Clothes on the chair, things that never got unpacked, and a space that doesn’t feel restful anymore—we’ll sort through it all. I’ll help you create a room that’s easier to keep up!",
        },
        {
          title: "Living Spaces",
          photo: "garage",
          text: "From garages full of boxes to attics packed with who-knows-what, these are the spots that tend to collect everything. I’ll help sort it, simplify it, and give each space a clear purpose again.",
        },
      ],
    },
  },
  {
    slug: "office-organization-services-charlottesville-va",
    icon: "office",
    name: "Office Organization",
    summary:
      "Boost productivity with a well-organized office. I streamline your workspace, from filing systems to desk setup, ensuring everything is at your fingertips. Enjoy a clutter-free environment that enhances focus and efficiency.",
    photo: "moving-room",
    cover: {
      src: "spaces/living-room-organized.jpeg",
      alt: "An organized room with a desk, shelving and a clear floor",
    },
    page: {
      seoTitle: "Office Organization Services in Charlottesville, VA | Fresh Start Decluttering",
      seoDescription:
        "Transform your workspace with professional office organization in Charlottesville, VA. Fresh Start Decluttering helps create calm, efficient offices that work for you.",
      heading: "Office Organization Services in Charlottesville, VA",
      intro: [
        "Your office should feel like a space where you can focus, think clearly, and work without distraction. If instead it feels crowded, cluttered, or chaotic, Fresh Start Decluttering can help. Whether you work from home or in a dedicated office, I help sort through the papers, supplies, and “I’ll deal with it later” piles that have taken over. Together, we’ll create a workspace that supports your productivity and your peace of mind.",
      ],
      highlights: {
        title: "Why Organize Your Office?",
        heading:
          "An organized office isn’t just about how everything looks. A truly functional office can change how you work!",
        items: [
          { title: "Less Stress", text: "A clear desk makes it easier to think." },
          { title: "Better Productivity", text: "Everything you need is easy to find." },
          { title: "More Space", text: "When clutter is gone, you get room to actually work." },
        ],
      },
      focus: {
        title: "How It Works",
        items: [
          "Consultation — We’ll discuss your space, goals, and challenges.",
          "Organizing Session — I’ll work with you to sort, declutter, and reorganize your office.",
          "Systems Setup — I’ll create practical systems so your space stays organized long after I leave.",
        ],
      },
      pricingTitle: "Office Organization Pricing",
      pricingText:
        "Office organization services are billed at $95 per hour with a 4-hour minimum. Time varies based on the size of the space, amount of items, and how quickly decisions are made.",
      faqTitle: "Office Organization FAQ",
      faqs: [
        {
          q: "Do you organize home offices or business offices?",
          a: "Both! I work with home offices, small business offices, and professional workspaces in Charlottesville, VA. Whether it’s just your desk or an entire office, I can help create a functional, organized space.",
        },
        {
          q: "How long does office organization take?",
          a: "A single desk area may take 4–6 hours, while a larger office with cabinets and storage can take 8+ hours.",
        },
        {
          q: "What if I’m embarrassed about the state of my office?",
          a: "There’s no judgment here. Clutter happens—especially in busy workspaces. My role is to make the process comfortable and help you feel good about your space again.",
        },
        {
          q: "Do I need to be present during the organization process?",
          a: "For most projects, yes—especially when we’re making decisions about what to keep, donate, or discard. Once systems are set up, I can work independently for final organizing and setup.",
        },
        {
          q: "What do you do with the items I don’t want to keep?",
          a: "I can take smaller donations (excluding large furniture) to local non-profits in the Charlottesville area. I prioritize organizations that benefit the local community. If you have large items, I can help arrange a pickup service.",
        },
        {
          q: "How much does office organization cost?",
          a: "My rate is $95 per hour with a 4-hour minimum.",
        },
      ],
      closing: {
        title: "Ready to create a workspace you’ll actually enjoy?",
        text: "An organized office can change how you work and how you feel at work. Let’s make your workspace calm, functional, and easy to maintain.",
      },
    },
  },
  {
    slug: "moving-management-services-charlottesville-va",
    icon: "move",
    name: "Move Management",
    summary:
      "Moving can be overwhelming, but it doesn’t have to be. I offer assistance in securing storage solutions and organizational tools that resonate with your vision. Expert packing and unpacking services to facilitate your move seamlessly.",
    photo: "garage",
    page: {
      seoTitle: "Move Management in Charlottesville, VA | Fresh Start Decluttering",
      seoDescription:
        "Fresh Start Decluttering provides moving management services in Charlottesville, VA. Declutter, pack, and unpack with ease for a smooth, organized move.",
      heading: "Moving Management in Charlottesville, VA",
      intro: [
        "Moving is the perfect time to let go of what you don’t need and start fresh in your new space. Fresh Start Decluttering helps you prepare for your move by decluttering and downsizing, packing with intention, and unpacking in an organized way so your home feels put together from day one.",
      ],
      focus: {
        title: "I focus on three core areas:",
        items: [
          "Decluttering before the move to lighten the load and make packing easier",
          "Organized packing so unpacking is quick and straightforward",
          "Unpacking and organizing so your new home starts off functional and clutter-free",
        ],
        closing: {
          title: "Why Hire a Professional Organizer for Your Move?",
          text: "A move is more than just transporting boxes. It is a chance to create order from the start. Decluttering before packing saves time and energy. Packing in an organized way makes the move less stressful. Organizing as you unpack helps you settle in quickly and enjoy your new home right away.",
        },
      },
      highlights: {
        title: "How I Can Help (Pick One or All Three!)",
        items: [
          {
            title: "Decluttering and Downsizing",
            text: "Before packing begins, we go room by room to sort through your belongings. Together we decide what to keep, what to donate, and what to let go of. This makes the move lighter, faster, and easier.",
          },
          {
            title: "Organized Packing",
            text: "Everything you are taking is packed carefully and labeled clearly. Boxes are organized by room and contents so unpacking is smooth. Moving supplies can be provided at the client’s expense.",
          },
          {
            title: "Unpacking and Organizing",
            text: "When you arrive at your new home, I help unpack in a thoughtful way. Items are placed intentionally so your space feels complete and functional from day one.",
          },
        ],
      },
      pricingTitle: "Move Management Pricing",
      pricingText:
        "Move management services are billed at $95 per hour with a 4-hour minimum. Timing depends on the size of the home, the volume of belongings, and the level of support needed.",
      faqTitle: "Moving Management FAQ",
      faqs: [
        {
          q: "Do you help with both packing and unpacking?",
          a: "Yes. I assist with decluttering before the move, packing your belongings, and unpacking with an organized approach.",
        },
        {
          q: "Can you help me downsize before I move?",
          a: "Absolutely. Decluttering before a move saves time, space, and money. We work together to decide what is worth bringing and what can be donated or sold.",
        },
        {
          q: "Do you provide packing supplies?",
          a: "If needed, I can provide boxes, packing materials, and tape at the client’s expense. We can discuss this during our first consultation.",
        },
        {
          q: "Do I need to be present during the organization process?",
          a: "For most projects, yes - especially when we’re making decisions about what to keep, donate, or discard. Once systems are set up, I can work independently for final organizing and setup.",
        },
        {
          q: "How do you unpack in my new home?",
          a: "When I unpack, I organize as I go. Items are placed with intention so your new home feels ready to live in right away.",
        },
      ],
      closing: {
        title: "Moving does not have to mean weeks of living out of boxes.",
        text: "I help you simplify before the move, pack with intention, and settle in quickly.",
      },
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
