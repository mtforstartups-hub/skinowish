import type { ConcernSlug, FaqItem } from "./concerns";

export interface Treatment {
  slug: string;
  title: string;
  patientConcern: string;
  shortSummary: string;
  overview: string;
  concernSlugs: ConcernSlug[];
  suitedFor: string[];
  whatToExpect: {
    consultation: string;
    session: string;
    aftercare: string;
  };
  image: string;
  imageAlt: string;
  faqs: FaqItem[];
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "skin-treatments",
    title: "Skin Treatments",
    patientConcern: "Dullness, sensitivity, acne & barrier health",
    shortSummary:
      "Tailored clinical skin protocols built around your unique skin type, concerns, and daily routine.",
    overview:
      "Healthy skin starts with accurate diagnosis and steady barrier support. At Skin O' Wish, our skin treatments address everyday concerns—from recurring breakouts and rough texture to dehydration and sensitivity—using measured clinical protocols rather than guesswork.",
    concernSlugs: ["skin-rejuvenation", "acne-and-marks", "ageing-gracefully"],
    suitedFor: [
      "Persistent dullness, dryness, or uneven texture",
      "Breakout-prone or congested skin needing guided care",
      "Sensitive skin barriers recovering from harsh home products",
      "Ongoing maintenance for balanced, healthy-looking skin",
    ],
    whatToExpect: {
      consultation:
        "We review your skin history, current skincare routine, sun exposure, and main concerns before selecting gentle, appropriate steps.",
      session:
        "Each visit is conducted calmly in our Meerut Cantt clinic with clear explanation of what is being applied and why.",
      aftercare:
        "You leave with simple home-care guidance focused on gentle cleansing, hydration, and daily broad-spectrum sun protection.",
    },
    image: "/images/stock/skin-treatments.webp",
    imageAlt: "Patient receiving a gentle clinical facial skin treatment",
    faqs: [
      {
        question: "Do I need to stop my regular skincare before a consultation?",
        answer:
          "Simply bring a list or photos of the products you currently use. Avoid trying brand-new harsh exfoliants right before your visit.",
      },
      {
        question: "Can men also book clinical skin treatments?",
        answer:
          "Yes, our skin treatments and consultations are suited for adults of all genders seeking clear, healthy, well-cared-for skin.",
      },
      {
        question: "How many visits will I need?",
        answer:
          "That depends on your concern and skin response. Some concerns respond nicely to periodic care, while others benefit from a spaced series.",
      },
    ],
  },
  {
    slug: "laser-treatments",
    title: "Laser Treatments",
    patientConcern: "Precision hair reduction & targeted skin renewal",
    shortSummary:
      "Clinic-supervised laser care thoughtfully calibrated for safety, comfort, and gradual progress.",
    overview:
      "Laser treatments use targeted light energy to address specific concerns such as unwanted hair, surface pigment irregularities, or uneven tone. Careful pre-assessment of skin tone, hair thickness, and recent sun exposure is central to safe, comfortable care at Skin O' Wish.",
    concernSlugs: ["laser-and-light", "skin-rejuvenation"],
    suitedFor: [
      "Long-term reduction of unwanted facial or body hair",
      "Frequent razor bumps or recurring ingrown hairs",
      "Selected pigment or texture concerns suited to laser care",
      "Patients seeking structured, medically supervised sessions",
    ],
    whatToExpect: {
      consultation:
        "Dr. Vanita Panwar assesses skin tone, medical history, and sun exposure habits, and discusses whether a patch test or preparation window is advisable.",
      session:
        "Protective eyewear and cooling measures are used throughout. Most patients describe quick warming or snapping sensations across the treated zone.",
      aftercare:
        "Temporary mild redness settles gently with soothing care. Strict sun avoidance and daily sunscreen are essential between visits.",
    },
    image: "/images/stock/laser-light.webp",
    imageAlt: "Dermatology clinic laser and light skin care session",
    faqs: [
      {
        question: "Is laser care safe for Indian skin tones?",
        answer:
          "Yes, when properly assessed and configured for your skin type. Following pre- and post-care sun guidance is equally important for safe outcomes.",
      },
      {
        question: "Why do I need multiple laser sessions?",
        answer:
          "For hair reduction, laser energy works best on follicles in their active growth phase, so sessions are spaced across several weeks to target new growth cycles.",
      },
      {
        question: "Should I wax or thread before a laser hair session?",
        answer:
          "No, avoid waxing or plucking before laser sessions because the root needs to remain present. We provide exact prep instructions at booking.",
      },
    ],
  },
  {
    slug: "weight-loss",
    title: "Weight Loss",
    patientConcern: "Structured, sustainable weight management",
    shortSummary:
      "Guided, realistic weight management plans centred on safe progress and everyday habits.",
    overview:
      "Effective weight management respects your metabolism, daily schedule, and long-term wellbeing. Our clinic-guided weight loss consultations help you build structured, realistic steps instead of relying on unsustainable crash routines.",
    concernSlugs: ["body-and-wellness"],
    suitedFor: [
      "Adults seeking medically guided weight management support",
      "Busy professionals needing practical, sustainable plans",
      "Individuals wanting structured progress check-ins",
      "Patients pairing body wellness goals with broader skin care",
    ],
    whatToExpect: {
      consultation:
        "We discuss your lifestyle, sleep, dietary habits, activity levels, and health history to understand what has or has not worked previously.",
      session:
        "Ongoing visits review progress comfortably, troubleshoot plateaus, and adjust guidance at a steady, safe pace.",
      aftercare:
        "Emphasis stays on sustainable daily habits and periodic follow-up so changes are realistic to maintain.",
    },
    image: "/images/stock/weight-loss.webp",
    imageAlt: "Calm wellness movement and balanced lifestyle photography",
    faqs: [
      {
        question: "Do you offer extreme or crash diets?",
        answer:
          "No. Our focus is on steady, safe, and sustainable progress adapted to your health background and everyday routine.",
      },
      {
        question: "How do I get started with a weight loss consultation?",
        answer:
          "Book an appointment by phone, WhatsApp, or our booking form. Bringing any recent routine health reports can help make your first session more thorough.",
      },
      {
        question: "Can weight management vary between individuals?",
        answer:
          "Yes, every person's pace differs based on metabolism, consistency, sleep, stress, and medical history. We avoid promising fixed numbers.",
      },
    ],
  },
  {
    slug: "medi-facials",
    title: "Medi Facials",
    patientConcern: "Deep hydration, gentle exfoliation & luminosity",
    shortSummary:
      "Clinically designed facial treatments that cleanse, hydrate, and refresh tired skin comfortably.",
    overview:
      "Unlike standard salon facials that rely solely on surface massage and fragranced packs, medi facials use clinical-grade formulations chosen specifically for your skin condition—ideal for brightening dullness, unclogging pores, and restoring comfortable hydration.",
    concernSlugs: ["skin-rejuvenation", "acne-and-marks", "ageing-gracefully"],
    suitedFor: [
      "Dull, travel-weary, or dehydrated skin",
      "Mild pore congestion and uneven surface feel",
      "Routine monthly skin health maintenance",
      "Gentle glow preparation ahead of weddings or celebrations",
    ],
    whatToExpect: {
      consultation:
        "A quick skin check confirms your current sensitivity, hydration level, and any active breakouts so formulations are tailored safely.",
      session:
        "A relaxed, hygienic clinical session combining thorough cleansing, mild exfoliation, targeted hydration, and calming finishing care.",
      aftercare:
        "Most patients resume normal daily routines right away with simple moisturiser and daily sunscreen guidance.",
    },
    image: "/images/stock/medi-facials.webp",
    imageAlt: "Woman enjoying a calm medi facial mask treatment in a clinic",
    faqs: [
      {
        question: "How is a medi facial different from a regular salon facial?",
        answer:
          "Medi facials are selected around your skin biology and use targeted, clinic-grade ingredients applied hygienically to support real skin health rather than temporary fragrance or scrub.",
      },
      {
        question: "Is there any downtime after a medi facial?",
        answer:
          "Most medi facials are designed with minimal to no downtime, making them easy to schedule around work or social commitments.",
      },
      {
        question: "How often can I schedule a medi facial?",
        answer:
          "Spacing depends on your skin type and goals—many people choose a monthly rhythm or schedule thoughtfully ahead of special events.",
      },
    ],
  },
  {
    slug: "botox-fillers-threads",
    title: "Botox / Fillers / Threads",
    patientConcern: "Fine lines, facial balance & subtle lift",
    shortSummary:
      "Conservative injectable and thread treatments tailored to natural expression and facial harmony.",
    overview:
      "When fine lines, volume shifts, or mild skin laxity begin to bother you, thoughtful aesthetic interventions can offer quiet, balanced refinement. At Skin O' Wish, every Botox, dermal filler, or thread consultation focuses on anatomy, proportion, and natural-looking movement.",
    concernSlugs: ["ageing-gracefully", "skin-rejuvenation"],
    suitedFor: [
      "Dynamic expression lines across the forehead or eye area",
      "Subtle volume loss or softened facial contours",
      "Mild skin laxity suited to non-surgical thread support",
      "Patients seeking natural, understated aesthetic care",
    ],
    whatToExpect: {
      consultation:
        "We discuss your goals in detail, evaluate facial movement at rest and in expression, and explain benefits, limitations, and possible temporary side effects clearly.",
      session:
        "Performed cleanly in-clinic with comfort measures in place and measured placement tailored to your unique features.",
      aftercare:
        "Mild swelling, tenderness, or small bruises can occur briefly. Simple activity and positioning precautions are provided before you head home.",
    },
    image: "/images/stock/botox-fillers.webp",
    imageAlt: "Precision clinical aesthetic injectable treatment in calm lighting",
    faqs: [
      {
        question: "How do Botox, fillers, and threads differ?",
        answer:
          "Broadly, Botox relaxes targeted muscle movement behind expression lines, fillers restore subtle volume or contour, and threads provide gentle structural skin support. During consultation we clarify what fits your goal.",
      },
      {
        question: "Will people notice I had something done?",
        answer:
          "Our philosophy prioritises understated, balanced enhancement so you look refreshed and naturally like yourself.",
      },
      {
        question: "Are results permanent?",
        answer:
          "No, these treatments are temporary and gradually wear off over months depending on the option used and individual metabolism.",
      },
    ],
  },
  {
    slug: "hair-transplant",
    title: "Hair Transplant",
    patientConcern: "Hairline restoration & thinning coverage",
    shortSummary:
      "Careful, transparent evaluation and surgical planning for natural-looking hair restoration.",
    overview:
      "Deciding on a hair transplant is a meaningful step that deserves clear, realistic information. At Skin O' Wish, we assess your hair loss pattern, donor area quality, scalp health, and long-term expectations before discussing restoration planning.",
    concernSlugs: ["hair-and-scalp"],
    suitedFor: [
      "Receding hairlines or persistent thinning areas",
      "Patients looking for an honest candidacy evaluation",
      "Individuals with healthy donor density seeking fuller framing",
      "Questions regarding recovery timelines and realistic outcomes",
    ],
    whatToExpect: {
      consultation:
        "A dedicated assessment of your scalp, pattern of loss, donor area, and goals so you have an accurate view of what a transplant can and cannot achieve.",
      session:
        "When scheduled, restoration is carefully planned around natural hairline direction, graft handling, and patient comfort.",
      aftercare:
        "Detailed scalp-washing instructions, sun precautions, and scheduled follow-ups support smooth healing as growth progresses gradually over months.",
    },
    image: "/images/stock/hair-transplant.webp",
    imageAlt: "Healthy hair and scalp care evaluation editorial photograph",
    faqs: [
      {
        question: "How soon after a hair transplant will hair grow?",
        answer:
          "Transplanted hair typically goes through a normal resting and shedding phase before gradual new growth emerges over the following months.",
      },
      {
        question: "Is a hair transplant right for everyone experiencing hair fall?",
        answer:
          "Not always. Active diffuse shedding or certain scalp conditions often benefit from medical assessment first. An in-person review clarifies your best path.",
      },
      {
        question: "What happens during the first consultation?",
        answer:
          "We examine your scalp and donor zone, review your medical history, and explain options transparently with no pressure to rush a decision.",
      },
    ],
  },
  {
    slug: "chemical-peels",
    title: "Chemical Peels",
    patientConcern: "Uneven tone, acne marks & texture refinement",
    shortSummary:
      "Controlled clinical exfoliation matched carefully to your skin tone, sensitivity, and concern.",
    overview:
      "Medical-grade chemical peels gently accelerate surface cell turnover to help clarify congested pores, smooth dull texture, and soften lingering marks. Strength and formulation are always selected conservatively to respect Indian skin tones and minimise unnecessary irritation.",
    concernSlugs: ["acne-and-marks", "skin-rejuvenation", "ageing-gracefully"],
    suitedFor: [
      "Post-acne marks and mild surface discolouration",
      "Congested pores and recurring mild breakouts",
      "Dull, sun-tired skin needing smoother clarity",
      "Uneven tone managed alongside daily sunscreen",
    ],
    whatToExpect: {
      consultation:
        "We check skin tone, recent sun exposure, active skin products, and sensitivity to choose a gentle, suitable peel depth.",
      session:
        "A short clinical session where mild tingling or warmth is normal while the peel acts briefly before neutralisation and soothing care.",
      aftercare:
        "Depending on the peel type, you may notice light dryness or subtle flaking for a few days. Gentle moisturising and strict sun protection are key.",
    },
    image: "/images/stock/chemical-peels.webp",
    imageAlt: "Gentle clinical peel application using a soft facial brush",
    faqs: [
      {
        question: "Will my skin visibly peel off in sheets?",
        answer:
          "Not necessarily. Many modern superficial peels produce little to no dramatic peeling while still supporting brighter, clearer surface renewal.",
      },
      {
        question: "Can I use active retinoids or scrubs right after a peel?",
        answer:
          "No, pause exfoliating actives and scrubs as advised until your skin barrier settles comfortably back to baseline.",
      },
      {
        question: "Why do peels work best in a short series?",
        answer:
          "Multiple gentle, well-spaced peels support steadier improvement with far lower irritation risk than a single aggressive treatment.",
      },
    ],
  },
  {
    slug: "iv-drips",
    title: "IV Drips",
    patientConcern: "Hydration, fatigue & micronutrient wellness",
    shortSummary:
      "Clinic-screened hydration and wellness infusions delivered calmly under medical supervision.",
    overview:
      "IV drips offer an efficient, clinically monitored way to support hydration and targeted wellness needs when oral routines fall short or recovery demands are high. Every infusion at Skin O' Wish begins with a careful screening to ensure suitability and safety.",
    concernSlugs: ["body-and-wellness", "hair-and-scalp", "skin-rejuvenation"],
    suitedFor: [
      "Periods of demanding travel, work schedules, or fatigue",
      "Dehydration recovery and general wellness support",
      "Patients seeking clinic-supervised micronutrient care",
      "Those curious about wellness support alongside skin or hair care",
    ],
    whatToExpect: {
      consultation:
        "We review your medical history, allergies, medications, and wellness goals before confirming whether an IV drip is appropriate for you.",
      session:
        "Relax comfortably in a clean clinic setting while the supervised infusion runs steadily at a monitored pace.",
      aftercare:
        "Most visitors return to normal activities promptly. Stay hydrated and let our team know if you have any questions afterwards.",
    },
    image: "/images/stock/iv-drips.webp",
    imageAlt: "Clean clinical infusion bottles prepared in a wellness environment",
    faqs: [
      {
        question: "Is screening required before an IV drip?",
        answer:
          "Yes, every patient is screened beforehand to check medical history and confirm safety before any infusion is administered.",
      },
      {
        question: "How long does an IV drip visit typically take?",
        answer:
          "Timing depends on the chosen formulation and consultation needs, so please allow a relaxed clinic window when booking.",
      },
      {
        question: "Can IV drips replace balanced meals or medical care?",
        answer:
          "No, wellness infusions complement a healthy diet, hydration, sleep, and routine medical care—they do not replace them.",
      },
    ],
  },
  {
    slug: "pigmentation",
    title: "Pigmentation",
    patientConcern: "Dark spots, tanning, melasma & uneven patches",
    shortSummary:
      "Patient, skin-tone-safe care plans addressing uneven patches, sun spots, and lingering discolouration.",
    overview:
      "Pigmentation is one of the most common concerns for Indian skin and requires patience rather than quick harsh bleaching. We identify whether discolouration is superficial sun tanning, post-acne marks, or deeper stubborn patches so care stays gentle and effective.",
    concernSlugs: ["skin-rejuvenation", "acne-and-marks", "laser-and-light"],
    suitedFor: [
      "Stubborn dark patches across the cheeks, forehead, or upper lip",
      "Lingering tan and uneven tone from daily sun exposure",
      "Dark marks left behind after acne or minor irritation",
      "Patients looking for safe, long-term pigment maintenance",
    ],
    whatToExpect: {
      consultation:
        "We examine pigment depth, triggers, prior creams, and sun habits before planning a gradual combination of home care, peels, or targeted clinic treatments.",
      session:
        "Selected sessions focus on evening tone gently without inflaming sensitive melanocytes.",
      aftercare:
        "Consistent broad-spectrum sunscreen, gentle cleansing, and avoiding harsh scrubbing help protect your progress against recurrence.",
    },
    image: "/images/stock/pigmentation.webp",
    imageAlt: "Indian woman with natural even-toned skin in warm daylight",
    faqs: [
      {
        question: "Why does pigmentation return easily without sunscreen?",
        answer:
          "UV light and visible heat stimulate pigment-producing cells even through brief everyday exposure, so regular sun protection is essential to keep tone even.",
      },
      {
        question: "Do strong over-the-counter lightening creams help?",
        answer:
          "Unsupervised harsh creams can sometimes irritate the skin and worsen stubborn pigmentation. A guided plan is far safer over the long term.",
      },
      {
        question: "How long does it take to see steadier skin tone?",
        answer:
          "Pigment responds gradually over weeks to months depending on depth and triggers. Steady care and sun protection give the most reliable results.",
      },
    ],
  },
  {
    slug: "tattoo-removal",
    title: "Tattoo Removal",
    patientConcern: "Gradual fading of unwanted or older ink",
    shortSummary:
      "Precision laser tattoo fading planned patiently across spaced sessions for skin safety.",
    overview:
      "Whether a tattoo no longer reflects your style or you want it faded neatly, clinic-supervised laser tattoo removal breaks down pigment gradually so your body can clear it over time. Patience, proper spacing, and attentive aftercare protect the surrounding skin.",
    concernSlugs: ["laser-and-light"],
    suitedFor: [
      "Unwanted black or coloured tattoos of varying sizes",
      "Older ink that has blurred or faded unevenly",
      "Partial lightening before a professional cover-up tattoo",
      "Patients seeking hygienic, doctor-guided laser sessions",
    ],
    whatToExpect: {
      consultation:
        "We assess tattoo ink colour, depth, age, location, and your skin tone to outline realistic expectations and safe session spacing.",
      session:
        "Quick targeted laser pulses paired with protective eyewear and cooling measures keep visits focused and manageable.",
      aftercare:
        "Mild swelling or frosting can appear briefly after a visit. Keeping the area clean, protected from friction, and shielded from sun helps calm healing.",
    },
    image: "/images/stock/tattoo-removal.webp",
    imageAlt: "Close-up of smooth clean skin representing laser tattoo care",
    faqs: [
      {
        question: "Can every tattoo be removed in a single session?",
        answer:
          "No, tattoo ink sits deep within the skin and fades progressively over a spaced series of sessions so the skin heals calmly between visits.",
      },
      {
        question: "Do all ink colours fade at the same pace?",
        answer:
          "Dark black ink generally responds most readily, while certain lighter or vibrant colours may fade more slowly. We review your specific tattoo during consultation.",
      },
      {
        question: "How far apart are tattoo removal appointments spaced?",
        answer:
          "Adequate healing time between sessions allows your skin to recover and naturally clear fragmented ink particles safely.",
      },
    ],
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}

export function getTreatmentsBySlugs(slugs: string[]): Treatment[] {
  return TREATMENTS.filter((t) => slugs.includes(t.slug));
}

export function getTreatmentsByConcern(concernSlug: ConcernSlug): Treatment[] {
  return TREATMENTS.filter((t) => t.concernSlugs.includes(concernSlug));
}
