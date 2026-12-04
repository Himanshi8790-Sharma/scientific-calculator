import { BlogPostItem } from "../types";

export interface BlogArticleSection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
  callout?: {
    title: string;
    text: string;
  };
  mathExample?: {
    calculation: string;
    result: string;
    explanation: string;
  };
}

export interface BlogArticleContent {
  lead: string;
  sections: BlogArticleSection[];
}

export const blogCategories: string[] = [
  "All",
  "Significant Figures",
  "Rounding",
  "Arithmetic Operations",
  "Scientific Notation",
  "Common Mistakes",
  "Lab Skills",
];

export const posts: BlogPostItem[] = [
  {
    tag: "Significant Figures",
    time: "6 min read",
    title: "Why significant figures matter in real-world science",
    desc: "How honest precision prevents overstated confidence in laboratory reporting, clinical dosing, and engineering tolerances.",
    image: "/images/mass-measurement.jpg",
    author: "Dr. Elena Rostova",
    authorRole: "Analytical Chemistry Educator",
    date: "Nov 12, 2026",
    updatedDate: "Dec 01, 2026",
    featured: true,
  },
  {
    tag: "Rounding",
    time: "5 min read",
    title: "A practical guide to rounding significant figures",
    desc: "Learn when to round up, when to keep digits unchanged, and how to handle trailing zeros cleanly in rounded values.",
    image: "/images/about-who-we-are.jpg",
    author: "Marcus Vance",
    authorRole: "Physics Curriculum Specialist",
    date: "Nov 18, 2026",
    updatedDate: "Dec 02, 2026",
  },
  {
    tag: "Arithmetic Operations",
    time: "7 min read",
    title: "Sig figs in addition, subtraction, multiplication, and division",
    desc: "Understand the difference between decimal-place rules and significant-figure rules across multi-step calculations.",
    image: "/images/length-measurement.jpg",
    author: "Dr. Elena Rostova",
    authorRole: "Analytical Chemistry Educator",
    date: "Nov 22, 2026",
    updatedDate: "Dec 03, 2026",
  },
  {
    tag: "Common Mistakes",
    time: "5 min read",
    title: "Five significant-figure errors to avoid",
    desc: "Spot the subtle rounding, zero-counting, and premature truncation habits that silently distort lab and exam answers.",
    image: "/images/about-contact.jpg",
    author: "Sophia Williams",
    authorRole: "Science Pedagogy Advisor",
    date: "Nov 25, 2026",
    updatedDate: "Dec 03, 2026",
  },
  {
    tag: "Scientific Notation",
    time: "6 min read",
    title: "Scientific notation made intuitive",
    desc: "Normalize very large and very small numbers cleanly while eliminating ambiguity around trailing zeros.",
    image: "/images/scientific-notation-cover.svg",
    author: "Marcus Vance",
    authorRole: "Physics Curriculum Specialist",
    date: "Nov 28, 2026",
    updatedDate: "Dec 04, 2026",
  },
  {
    tag: "Lab Skills",
    time: "5 min read",
    title: "Reporting measurements with honest precision",
    desc: "Read analog scales, digital balances, and volumetric glassware correctly so every recorded digit reflects real certainty.",
    image: "/images/volume-measurement.jpg",
    author: "Dr. Elena Rostova",
    authorRole: "Analytical Chemistry Educator",
    date: "Dec 01, 2026",
    updatedDate: "Dec 04, 2026",
  },
];

export const blogArticleData: Record<string, BlogArticleContent> = {
  "Why significant figures matter in real-world science": {
    lead: "Every number recorded in a laboratory or engineering report carries a hidden claim about how carefully it was measured. Significant figures keep that claim honest.",
    sections: [
      {
        id: "precision-as-communication",
        heading: "Precision Is a Language Between Scientists",
        body: [
          "When you write 12.40 g instead of 12.4 g, both numbers have the same mathematical value, yet they communicate two different instruments. The extra trailing zero tells another scientist that your balance resolved hundredths of a gram.",
          "Without significant-figure conventions, every calculation involving division or square roots would invite people to copy eight or ten digits from a calculator screen, implying accuracy that never existed in the raw data.",
        ],
        bullets: [
          "12.4 g implies uncertainty around ±0.1 g (measured to tenths).",
          "12.40 g implies uncertainty around ±0.01 g (measured to hundredths).",
          "Copying extra calculator digits creates false confidence in downstream models.",
        ],
        callout: {
          title: "Pro Tip",
          text: "Treat the last retained digit as your estimated digit. Never record digits beyond what your instrument and propagation rules can defend.",
        },
      },
      {
        id: "chain-weakest-link",
        heading: "Calculations Cannot Invent Accuracy",
        body: [
          "A multi-step formula is only as reliable as its least precise measurement. If you measure a rectangular sample with a rough ruler (2.4 cm) and a micrometer (1.842 cm), multiplying them gives 4.4208 cm² on a calculator.",
          "Reporting 4.4208 cm² claims ten-thousandths of a square centimeter of certainty, even though the ruler could easily vary by a millimeter.",
        ],
        mathExample: {
          calculation: "2.4 cm × 1.842 cm = 4.4208 cm²",
          result: "4.4 cm² (2 significant figures)",
          explanation:
            "Because 2.4 has only 2 significant figures, the final area must be rounded to 2 significant figures.",
        },
      },
      {
        id: "clinical-and-engineering-impact",
        heading: "Real Stakes Outside the Classroom",
        body: [
          "In pharmaceutical compounding, aerospace machining, and civil engineering tolerances, under-rounding risks losing safety margins, while over-specifying decimal digits drives up manufacturing cost unnecessarily.",
          "Using consistent significant-figure rules aligns lab logs, CAD tolerances, and quality assurance teams around shared uncertainty boundaries.",
        ],
        bullets: [
          "Keep full unrounded values during intermediate calculations.",
          "Apply significant-figure rounding only at the final reported output.",
          "Verify edge cases with scientific notation when trailing zeros matter.",
        ],
      },
    ],
  },

  "A practical guide to rounding significant figures": {
    lead: "Rounding to a target significant-figure count follows a repeatable four-step rhythm once you learn how to locate the first nonzero digit.",
    sections: [
      {
        id: "counting-from-first-nonzero",
        heading: "Always Start Counting at the First Nonzero Digit",
        body: [
          "Leading zeros never count as significant figures; they simply position the decimal point. Whether you are rounding 48,372 or 0.0048372 to three significant figures, the counting starts at the digit 4.",
          "Once you count n digits to the right, inspect the very next digit—often called the deciding digit—to decide whether the last kept digit stays unchanged or rounds up by one.",
        ],
        bullets: [
          "Ignore all leading zeros to the left of the first nonzero digit.",
          "Count left to right until you reach your target significant-figure count.",
          "Look only at the single immediate neighbor digit to decide rounding.",
        ],
      },
      {
        id: "round-half-up-vs-placeholders",
        heading: "Keeping Magnitude Intact With Placeholders",
        body: [
          "When rounding large whole numbers such as 48,372 to 2 significant figures, you cannot simply drop digits—48 is a thousand times smaller than 48,372. Replaced trailing digits before the decimal point become placeholder zeros.",
          "In contrast, digits dropped after the decimal point disappear completely unless trailing precision is required.",
        ],
        mathExample: {
          calculation: "Round 48,372 to 2 significant figures",
          result: "48,000 (or 4.8 × 10⁴)",
          explanation:
            "Keep 4 and 8, check the next digit (3 < 5, so keep 8), and replace 3, 7, 2 with placeholder zeros.",
        },
      },
      {
        id: "handling-carry-overs-and-nines",
        heading: "Watch Out for Carry-Over Nines",
        body: [
          "Rounding up a 9 cascades left just like regular addition. For example, rounding 0.0998 to 2 significant figures requires keeping the first two nonzero digits (9 and 9) while checking the deciding digit 8.",
          "Because 8 ≥ 5, the hundredths digit increases by one and carries over, yielding 0.10—making sure to keep the trailing zero so two significant figures remain visible.",
        ],
        callout: {
          title: "Useful Tip",
          text: "If rounding produces an ambiguous trailing zero in a whole number (like 200 to 2 sig figs), express the answer in scientific notation (2.0 × 10²) so every retained digit is unmistakable.",
        },
      },
    ],
  },

  "Sig figs in addition, subtraction, multiplication, and division": {
    lead: "The single biggest source of confusion in stoichiometry and physics homework is mixing up the two arithmetic precision rules.",
    sections: [
      {
        id: "addition-subtraction-decimal-rule",
        heading: "Addition and Subtraction Track Decimal Places",
        body: [
          "When adding or subtracting measurements, total significant-figure counts do NOT control the answer. Instead, align the numbers by their decimal points and round to the fewest decimal places (largest place value of uncertainty).",
          "Imagine adding 12.11 g to 0.3 g. Even though 0.3 has only 1 significant figure while 12.11 has 4, the result 12.4 g has 3 significant figures—limited to the tenths column.",
        ],
        mathExample: {
          calculation: "12.11 + 18.0 + 1.013 = 31.123",
          result: "31.1 (rounded to 1 decimal place)",
          explanation:
            "18.0 stops at the tenths place (1 decimal place), which is less precise than hundredths or thousandths.",
        },
      },
      {
        id: "multiplication-division-sigfig-rule",
        heading: "Multiplication and Division Track Total Sig Figs",
        body: [
          "For multiplication and division, relative uncertainty governs the result. Count the significant figures in every measured factor, and round the product or quotient to match the factor with the smallest significant-figure count.",
          "Exact definitions—such as 60 seconds per minute or counting 3 trials—have infinite precision and never restrict your final significant figures.",
        ],
        bullets: [
          "Addition / Subtraction → fewest decimal places (or least precise place column).",
          "Multiplication / Division → fewest total significant figures.",
          "Exact constants (e.g., 1000 m/km, π in calculators) → never limit sig figs.",
        ],
      },
      {
        id: "mixed-multi-step-order",
        heading: "Handling Mixed Operations Without Intermediate Rounding",
        body: [
          "In formulas like (14.25 − 12.1) × 3.468, evaluate the subtraction first to find how many sig figs survive the intermediate step—without rounding away extra digits on your calculator yet.",
          "Here 14.25 − 12.1 = 2.15, which is valid only to the tenths place (2.2 → 2 sig figs). Keeping 2.15 in memory and multiplying by 3.468 gives 7.4562, which you finally round to 2 sig figs: 7.5.",
        ],
        callout: {
          title: "Workflow Rule",
          text: "Track precision step-by-step using underlines or notes, carry at least 2 guard digits during intermediate math, and round once at the very end.",
        },
      },
    ],
  },

  "Five significant-figure errors to avoid": {
    lead: "Even experienced students lose points on predictable edge cases. Eliminate these five habits and your precision reporting becomes automatic.",
    sections: [
      {
        id: "error-1-leading-zeros",
        heading: "1. Counting Leading Zeros in Small Decimals",
        body: [
          "In 0.00052, all four zeros before the 5 merely convert units (for example, expressing 0.52 mg in grams). Converting units never creates extra precision, so 0.00052 still has only 2 significant figures.",
        ],
      },
      {
        id: "error-2-dropping-trailing-decimal-zeros",
        heading: "2. Deleting Trailing Zeros After a Decimal Point",
        body: [
          "Calculators automatically strip trailing zeros, turning 4.50 into 4.5. In scientific reporting, however, 4.50 indicates hundredths-place precision (3 sig figs) whereas 4.5 indicates tenths-place precision (2 sig figs).",
        ],
        mathExample: {
          calculation: "Round 3.996 to 3 significant figures",
          result: "4.00 (not 4)",
          explanation:
            "Keep both trailing zeros after the decimal point so the reported value preserves 3 significant figures.",
        },
      },
      {
        id: "error-3-and-4-rounding-and-exact-numbers",
        heading: "3. Premature Rounding & Limiting by Exact Numbers",
        body: [
          "Rounding intermediate results too early causes cumulative drift across multi-step equations. Likewise, treating an exact conversion factor such as 2.54 cm/in or 12 items as a limiting measurement artificially destroys valid digits.",
        ],
        bullets: [
          "Do not round after every button press on a calculator; carry guard digits.",
          "Do not let exact definitions (e.g., 100 cm = 1 m) restrict significant figures.",
          "Do not apply the multiplication rule to addition or subtraction problems.",
        ],
        callout: {
          title: "Quick Check",
          text: "Before finalizing any answer, ask two questions: Is it an exact count/conversion? Did the last step involve adding/subtracting or multiplying/dividing?",
        },
      },
    ],
  },

  "Scientific notation made intuitive": {
    lead: "Scientific notation splits every measurement into two clean parts: what the digits are (significand) and how big the number is (power of ten).",
    sections: [
      {
        id: "anatomy-of-scientific-notation",
        heading: "The Two Parts: Coefficient and Exponent",
        body: [
          "Normalized scientific notation always writes a single nonzero digit before the decimal point: a × 10ⁿ where 1 ≤ |a| < 10 and n is an integer.",
          "Every digit written inside the coefficient a is automatically significant. Placeholder zeros vanish into the exponent 10ⁿ, ending all ambiguity once and for all.",
        ],
        bullets: [
          "Move decimal left → positive exponent (numbers ≥ 10).",
          "Move decimal right → negative exponent (numbers between 0 and 1).",
          "Every digit inside the coefficient is significant—including trailing zeros.",
        ],
      },
      {
        id: "solving-ambiguous-trailing-zeros",
        heading: "Why Scientists Prefer 4.50 × 10³ Over 4,500",
        body: [
          "Look at the whole number 4,500. Without context, a reader cannot tell whether it was measured to the nearest thousand, hundred (2 sig figs), ten (3 sig figs), or one (4 sig figs).",
          "Scientific notation settles the question immediately: 4.5 × 10³ has 2 sig figs, 4.50 × 10³ has 3 sig figs, and 4.500 × 10³ has 4 sig figs.",
        ],
        mathExample: {
          calculation: "Convert 0.0007820 to scientific notation",
          result: "7.820 × 10⁻⁴ (4 significant figures)",
          explanation:
            "Shift the decimal 4 places right past the 7. Drop the 4 leading placeholder zeros and keep the trailing zero because it was measured.",
        },
      },
      {
        id: "e-notation-in-computing",
        heading: "From Scientific Notation to E-Notation",
        body: [
          "Spreadsheets, programming languages, and scientific calculators replace '× 10^' with the letter E (for exponent). Thus 7.820 × 10⁻⁴ becomes 7.820e-4.",
          "Both formats represent the exact same number and preserve the exact same significant-figure count.",
        ],
        callout: {
          title: "Notation Tip",
          text: "Whenever a standard whole number ends in zeros and you must preserve an exact sig-fig count, convert to scientific notation before submitting your work.",
        },
      },
    ],
  },

  "Reporting measurements with honest precision": {
    lead: "Good significant-figure habits begin at the lab bench—reading instruments properly ensures the digits entering your notebook are trustworthy.",
    sections: [
      {
        id: "analog-scale-estimation",
        heading: "Reading Analog Glassware and Rulers",
        body: [
          "On any analog instrument—such as a graduated cylinder, burette, or metric ruler—record all digits marked by the graduation lines PLUS one estimated digit between the smallest divisions.",
          "If a 50 mL graduated cylinder has 1 mL tick marks and the bottom of the meniscus sits slightly above 24 mL, you can legitimately estimate 24.3 mL (3 significant figures).",
        ],
        bullets: [
          "Read eye-level at the bottom of a concave aqueous meniscus.",
          "Always include exactly one estimated digit beyond the finest tick mark.",
          "If the meniscus lands squarely on 24 mL, record 24.0 mL—not 24 mL.",
        ],
      },
      {
        id: "digital-display-precision",
        heading: "Reading Digital Balances and Meters",
        body: [
          "Digital instruments perform the final-digit estimation internally. Record every digit shown on the display—including trailing zeros—because the instrument hardware has already accounted for its resolution.",
          "If an analytical balance reads 5.200 g, dropping the zeros to write 5.2 g discards valuable instrumental certainty.",
        ],
        mathExample: {
          calculation: "Density = 24.30 g ÷ 12.5 mL",
          result: "1.94 g/mL (3 significant figures)",
          explanation:
            "The analytical balance gives 4 sig figs (24.30 g), while the graduated cylinder gives 3 sig figs (12.5 mL), limiting density to 3 sig figs.",
        },
        callout: {
          title: "Lab Notebook Habit",
          text: "Write raw instrument readings with their full decimal precision and unit before performing any rounding or unit conversions.",
        },
      },
    ],
  },
};
