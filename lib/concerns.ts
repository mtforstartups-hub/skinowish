export type ConcernSlug =
  | "skin-rejuvenation"
  | "acne-and-marks"
  | "ageing-gracefully"
  | "laser-and-light"
  | "hair-and-scalp"
  | "body-and-wellness";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Concern {
  slug: ConcernSlug;
  title: string;
  eyebrow: string;
  shortSummary: string;
  overview: string;
  commonSigns: string[];
  consultationApproach: string;
  relatedTreatmentSlugs: string[];
  image: string;
  imageAlt: string;
  faqs: FaqItem[];
}

export const CONCERNS: Concern[] = [
  {
    slug: "skin-rejuvenation",
    title: "Skin Rejuvenation",
    eyebrow: "Tone, Texture & Radiance",
    shortSummary:
      "Restore clarity, hydration, and smooth surface texture when skin feels dull, tired, or uneven.",
    overview:
      "Environmental exposure, stress, and daily routines can gradually leave skin looking fatigued or dehydrated. At Skin O' Wish, skin rejuvenation starts with understanding your skin barrier, sensitivity, and day-to-day habits so any clinical care feels measured and restorative rather than harsh.",
    commonSigns: [
      "Persistent dullness or lack of natural brightness",
      "Rough, dehydrated, or congested surface texture",
      "Uneven tone caused by everyday sun exposure",
      "Early fatigue around the cheeks and under-eye area",
    ],
    consultationApproach:
      "During your consultation with Dr. Vanita Panwar, we assess hydration levels, texture, and sun history to decide whether gentle medi facials, customised peels, or targeted skin treatments suit your skin best.",
    relatedTreatmentSlugs: [
      "skin-treatments",
      "medi-facials",
      "chemical-peels",
      "pigmentation",
    ],
    image: "/images/stock/skin-rejuvenation.webp",
    imageAlt:
      "Close-up of healthy, naturally luminous skin in soft neutral light",
    faqs: [
      {
        question: "How do I know which rejuvenation option is right for my skin?",
        answer:
          "Your skin type, sensitivity, and schedule determine the safest starting point. We recommend beginning with a one-to-one clinical assessment so your plan is built around your actual skin needs.",
      },
      {
        question: "Are rejuvenation treatments suitable before a family event or wedding?",
        answer:
          "Yes, gentle medi facials and hydration-focused care are often timed thoughtfully around important occasions. Please let us know your event dates during consultation so we can advise safe spacing.",
      },
      {
        question: "Will I need to change my home skincare routine?",
        answer:
          "Often a simple cleanser, moisturiser, and daily sunscreen are all you need alongside clinic care. We review what you currently use so nothing clashes with your treatments.",
      },
    ],
  },
  {
    slug: "acne-and-marks",
    title: "Acne & Marks",
    eyebrow: "Clarity & Barrier Support",
    shortSummary:
      "Thoughtful clinical care for active breakouts, lingering post-acne marks, and uneven skin texture.",
    overview:
      "Breakouts and the marks they leave behind can affect comfort and confidence at any age. Instead of aggressive one-size-fits-all approaches that irritate the barrier, we focus on calming active inflammation and steadily addressing uneven marks and texture.",
    commonSigns: [
      "Recurring breakouts, whiteheads, or congested pores",
      "Dark or reddish marks left behind after blemishes heal",
      "Uneven or rough post-acne texture",
      "Excess oiliness paired with surface sensitivity",
    ],
    consultationApproach:
      "We look closely at your acne pattern, triggers, previous products, and mark depth. Plans commonly combine gentle clinical cleansing, tailored chemical peels, pigmentation protocols, or guided home-care adjustments.",
    relatedTreatmentSlugs: [
      "skin-treatments",
      "chemical-peels",
      "pigmentation",
      "medi-facials",
    ],
    image: "/images/stock/acne-marks.webp",
    imageAlt: "Woman with calm, clear skin resting her hand on her shoulder",
    faqs: [
      {
        question: "Can active acne and old marks be addressed in the same plan?",
        answer:
          "Usually we prioritise calming active breakouts first so fewer new marks appear, then transition carefully to treatments aimed at lingering discolouration and texture.",
      },
      {
        question: "Will acne treatments cause peeling or redness?",
        answer:
          "Some clinical peels involve mild, short-lived flaking or warmth, while others have minimal downtime. We always explain expected recovery clearly before starting any session.",
      },
      {
        question: "How important is sunscreen when treating acne marks?",
        answer:
          "Daily broad-spectrum sun protection is essential because UV light darkens lingering acne marks and slows visible evening of skin tone.",
      },
    ],
  },
  {
    slug: "ageing-gracefully",
    title: "Ageing Gracefully",
    eyebrow: "Soft Support & Refinement",
    shortSummary:
      "Subtle, balanced aesthetic care focused on expression, facial harmony, and long-term skin quality.",
    overview:
      "Ageing gracefully is about looking rested and like yourself — never overdone. Our approach favours conservative, anatomy-respecting options that support skin firmness, fine lines, and natural facial proportions over time.",
    commonSigns: [
      "Fine lines around the forehead, eyes, or smile lines",
      "Subtle loss of firmness or mid-face volume",
      "Tired-looking contours or skin laxity",
      "A desire for preventive skin quality maintenance",
    ],
    consultationApproach:
      "Every consultation starts with listening to what feels bothersome and what you want to keep unchanged. Options such as Botox, fillers, threads, and skin-rejuvenating treatments are discussed transparently with clear expectations.",
    relatedTreatmentSlugs: [
      "botox-fillers-threads",
      "skin-treatments",
      "medi-facials",
      "chemical-peels",
    ],
    image: "/images/stock/ageing-gracefully.webp",
    imageAlt: "Woman with peaceful expression in warm natural light",
    faqs: [
      {
        question: "Will my facial expressions look natural after aesthetic injectables?",
        answer:
          "A conservative, personalised approach aims to soften tension lines while keeping natural movement and harmony intact. Your preferences are always discussed in advance.",
      },
      {
        question: "Do I have to choose injectables right away?",
        answer:
          "Not at all. Many patients begin with foundational skin treatments, medi facials, or peels and decide later whether injectables or threads fit their goals.",
      },
      {
        question: "How is a suitable treatment plan chosen?",
        answer:
          "We assess facial structure, skin elasticity, lifestyle, and comfort with downtime before outlining safe, staged choices during your in-clinic visit.",
      },
    ],
  },
  {
    slug: "laser-and-light",
    title: "Laser & Light",
    eyebrow: "Precision Energy Care",
    shortSummary:
      "Targeted clinical laser protocols for unwanted hair, pigment concerns, and unwanted tattoo ink.",
    overview:
      "Modern aesthetic laser care requires careful assessment of Indian skin tones, hair or pigment depth, and diligent sun protection before and after every visit. At Skin O' Wish, safety settings and skin cooling are reviewed carefully before each session.",
    commonSigns: [
      "Unwanted facial or body hair and recurring ingrown hairs",
      "Stubborn patches of sun-induced or deeper pigmentation",
      "Old or unwanted tattoos you wish to fade gradually",
      "Interest in precision clinic-supervised treatments",
    ],
    consultationApproach:
      "Before any laser session, we examine your skin type, recent sun exposure, medications, and sensitivity, often recommending patch testing and strict pre- and post-session sun care.",
    relatedTreatmentSlugs: [
      "laser-treatments",
      "tattoo-removal",
      "pigmentation",
    ],
    image: "/images/stock/laser-light.webp",
    imageAlt: "Clinician performing a careful facial aesthetic treatment in clinic",
    faqs: [
      {
        question: "Are laser treatments assessed for Indian skin tones?",
        answer:
          "Yes. Skin tone, hair thickness, or ink colour are carefully evaluated beforehand so appropriate parameters and precautions are selected for safety.",
      },
      {
        question: "Why are multiple laser sessions typically needed?",
        answer:
          "Hair grows in cycles and pigment or tattoo ink clears gradually. A staged series of properly spaced sessions supports safer, steadier progress.",
      },
      {
        question: "What precautions should I follow before a laser appointment?",
        answer:
          "Avoid harsh scrubs, recent heavy sun exposure, or active irritation in the treatment area. Specific preparation guidance is shared when you book.",
      },
    ],
  },
  {
    slug: "hair-and-scalp",
    title: "Hair & Scalp",
    eyebrow: "Density & Restoration",
    shortSummary:
      "Structured assessment and restoration planning for hair thinning, scalp health, and hair transplant care.",
    overview:
      "Hair thinning and scalp concerns often have layered causes including genetics, nutrition, stress, or seasonal changes. We approach every hair concern methodically — starting with an honest scalp evaluation before discussing supportive or surgical restoration options.",
    commonSigns: [
      "Gradual thinning along the parting, crown, or hairline",
      "Increased everyday hair shedding",
      "Dry, flaky, or irritated scalp condition",
      "Questions about suitability for hair transplant restoration",
    ],
    consultationApproach:
      "During your consultation, we inspect scalp condition and thinning pattern, talk through medical history, and outline whether scalp care, nutritional support, or hair transplant planning makes sense for you.",
    relatedTreatmentSlugs: ["hair-transplant", "iv-drips"],
    image: "/images/stock/hair-scalp.webp",
    imageAlt: "Hand gently combing through healthy brown hair in soft lighting",
    faqs: [
      {
        question: "How do I know if I am a suitable candidate for a hair transplant?",
        answer:
          "Candidacy depends on donor hair density, the pattern and stability of hair loss, scalp health, and overall expectations. An in-person assessment gives clear, honest guidance.",
      },
      {
        question: "Can nutrition and wellness affect hair quality?",
        answer:
          "Yes, dietary gaps, stress, and sleep patterns can influence shedding. During your visit we discuss holistic factors alongside clinical care options.",
      },
      {
        question: "What should I bring to a hair consultation?",
        answer:
          "A list of any current medications, recent blood work if you have it, and notes on how long you have noticed changes can be very helpful.",
      },
    ],
  },
  {
    slug: "body-and-wellness",
    title: "Body & Wellness",
    eyebrow: "Guided Holistic Support",
    shortSummary:
      "Clinic-supervised weight management and IV drip wellness designed to complement healthy daily routines.",
    overview:
      "How you feel inside often reflects in your energy, skin clarity, and confidence. Our body and wellness offerings provide structured, supervised support tailored to individual health history rather than crash fixes or fads.",
    commonSigns: [
      "Looking for structured, realistic weight loss guidance",
      "Low energy, fatigue, or demanding travel/work schedules",
      "Interest in hydration and micronutrient support via IV drips",
      "Desire to align lifestyle habits with skin and body goals",
    ],
    consultationApproach:
      "We begin with a focused discussion of your health background, routine, and goals. Every wellness or weight management recommendation is screened for safety and reviewed alongside realistic follow-up.",
    relatedTreatmentSlugs: ["weight-loss", "iv-drips"],
    image: "/images/stock/body-wellness.webp",
    imageAlt: "Calm holistic wellness moment representing balanced body care",
    faqs: [
      {
        question: "Is weight loss guidance personalised to my lifestyle?",
        answer:
          "Yes. Sustainable progress relies on realistic routines suited to your daily schedule, food preferences, and medical background rather than extreme restrictions.",
      },
      {
        question: "Who is suitable for IV drip therapy?",
        answer:
          "IV drips are only offered following a clinical screening to review medical history, hydration status, and any contraindications.",
      },
      {
        question: "How often should wellness sessions be reviewed?",
        answer:
          "Follow-up intervals depend on your goals and individual response. We outline clear review points at the start of any programme.",
      },
    ],
  },
];

export function getConcernBySlug(slug: string): Concern | undefined {
  return CONCERNS.find((c) => c.slug === slug);
}

export function getConcernsBySlugs(slugs: string[]): Concern[] {
  return CONCERNS.filter((c) => slugs.includes(c.slug));
}
