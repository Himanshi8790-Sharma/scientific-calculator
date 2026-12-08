import { BlogPostItem, Page } from "../types";

export interface BlogArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface BlogArticleMathExample {
  label?: string;
  calculation: string;
  steps?: string[];
  result: string;
  explanation: string;
}

export interface BlogArticleCallout {
  title: string;
  text: string;
  variant?: "tip" | "note";
}

export interface BlogArticleInternalLink {
  label: string;
  description?: string;
  page: Page;
}

export interface BlogArticleSubsection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
  steps?: string[];
  table?: BlogArticleTable;
  mathExample?: BlogArticleMathExample;
  callout?: BlogArticleCallout;
}

export interface BlogArticleSection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
  steps?: string[];
  table?: BlogArticleTable;
  mathExample?: BlogArticleMathExample;
  callout?: BlogArticleCallout;
  subsections?: BlogArticleSubsection[];
  internalLinks?: BlogArticleInternalLink[];
}

export interface BlogArticleContent {
  lead: string;
  intro: string[];
  sections: BlogArticleSection[];
  conclusion: {
    heading: string;
    summary: string[];
    keyTakeaways: string[];
  };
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
    time: "8 min read",
    title: "Why significant figures matter in real-world science",
    desc: "How honest precision prevents overstated confidence in laboratory reporting, clinical dosing, and engineering tolerances.",
    image: "/images/mass-measurement.jpg",
    imageAlt: "Analytical digital laboratory balance measuring a precise sample mass in grams",
    author: "Dr. Elena Rostova",
    authorRole: "Analytical Chemistry Educator",
    authorBio:
      "Dr. Elena Rostova teaches quantitative analytical chemistry and laboratory metrology, focusing on error propagation, instrument calibration, and reproducible experimental reporting.",
    date: "Nov 12, 2026",
    updatedDate: "Dec 01, 2026",
    tags: [
      "Significant Figures",
      "Measurement Precision",
      "Lab Reporting",
      "Scientific Accuracy",
    ],
    featured: true,
  },
  {
    tag: "Rounding",
    time: "7 min read",
    title: "A practical guide to rounding significant figures",
    desc: "Learn when to round up, when to keep digits unchanged, and how to handle trailing zeros cleanly in rounded values.",
    image: "/images/about-who-we-are.jpg",
    imageAlt: "Student solving scientific rounding and measurement problems at a study desk",
    author: "Marcus Vance",
    authorRole: "Physics Curriculum Specialist",
    authorBio:
      "Marcus Vance develops quantitative physics curricula and interactive laboratory worksheets centered on dimensional analysis, rounding accuracy, and scientific notation.",
    date: "Nov 18, 2026",
    updatedDate: "Dec 02, 2026",
    tags: ["Rounding Rules", "Significant Digits", "Half-Up Rounding", "Placeholder Zeros"],
  },
  {
    tag: "Arithmetic Operations",
    time: "9 min read",
    title: "Sig figs in addition, subtraction, multiplication, and division",
    desc: "Understand the difference between decimal-place rules and significant-figure rules across multi-step calculations.",
    image: "/images/length-measurement.jpg",
    imageAlt: "Science student measuring length carefully with a calibrated ruler in a laboratory",
    author: "Dr. Elena Rostova",
    authorRole: "Analytical Chemistry Educator",
    authorBio:
      "Dr. Elena Rostova teaches quantitative analytical chemistry and laboratory metrology, focusing on error propagation, instrument calibration, and reproducible experimental reporting.",
    date: "Nov 22, 2026",
    updatedDate: "Dec 03, 2026",
    tags: ["Arithmetic Rules", "Decimal Places", "Error Propagation", "Mixed Operations"],
  },
  {
    tag: "Common Mistakes",
    time: "7 min read",
    title: "Five significant-figure errors to avoid",
    desc: "Spot the subtle rounding, zero-counting, and premature truncation habits that silently distort lab and exam answers.",
    image: "/images/about-contact.jpg",
    imageAlt: "Prepared chemistry workspace with glassware and lab notes for checking calculation accuracy",
    author: "Sophia Williams",
    authorRole: "Science Pedagogy Advisor",
    authorBio:
      "Sophia Williams advises STEM educators on common conceptual stumbling blocks in introductory chemistry, physics problem solving, and exam assessment design.",
    date: "Nov 25, 2026",
    updatedDate: "Dec 03, 2026",
    tags: ["Common Mistakes", "Leading Zeros", "Trailing Zeros", "Exam Tips"],
  },
  {
    tag: "Scientific Notation",
    time: "8 min read",
    title: "Scientific notation made intuitive",
    desc: "Normalize very large and very small numbers cleanly while eliminating ambiguity around trailing zeros.",
    image: "/images/scientific-notation-cover.svg",
    imageAlt: "Diagram illustrating scientific notation coefficient, base ten power, and exponent shift for 7.820 times 10 to the minus 4",
    author: "Marcus Vance",
    authorRole: "Physics Curriculum Specialist",
    authorBio:
      "Marcus Vance develops quantitative physics curricula and interactive laboratory worksheets centered on dimensional analysis, rounding accuracy, and scientific notation.",
    date: "Nov 28, 2026",
    updatedDate: "Dec 04, 2026",
    tags: ["Scientific Notation", "E-Notation", "Powers of Ten", "Trailing Zeros"],
  },
  {
    tag: "Lab Skills",
    time: "7 min read",
    title: "Reporting measurements with honest precision",
    desc: "Read analog scales, digital balances, and volumetric glassware correctly so every recorded digit reflects real certainty.",
    image: "/images/volume-measurement.jpg",
    imageAlt: "Scientist reading the liquid meniscus carefully in a laboratory graduated cylinder",
    author: "Dr. Elena Rostova",
    authorRole: "Analytical Chemistry Educator",
    authorBio:
      "Dr. Elena Rostova teaches quantitative analytical chemistry and laboratory metrology, focusing on error propagation, instrument calibration, and reproducible experimental reporting.",
    date: "Dec 01, 2026",
    updatedDate: "Dec 04, 2026",
    tags: ["Lab Skills", "Meniscus Reading", "Instrument Resolution", "Density Calculation"],
  },
];

export const blogArticleData: Record<string, BlogArticleContent> = {
  "Why significant figures matter in real-world science": {
    lead: "Every number recorded in a laboratory or engineering report carries an implicit claim about how carefully it was measured. Significant figures keep that claim transparent and mathematically defensible.",
    intro: [
      "In everyday arithmetic, 12.4 and 12.40 represent the exact same quantity. In experimental science, medicine, and engineering, however, those two strings describe completely different instruments, tolerances, and margins of error.",
      "Whenever you copy all ten digits from a calculator display without checking instrument resolution, you invent precision that never existed in the raw data. Significant figures give scientists a universal shorthand to track which digits come from genuine measurement and which are artifacts of computation.",
    ],
    sections: [
      {
        id: "precision-as-communication",
        heading: "Precision Is a Shared Language Between Scientists",
        body: [
          "Every physical measurement consists of certain digits read directly from a scale plus one estimated digit. Significant figures capture both pieces without requiring a separate uncertainty paragraph on every single number.",
          "When researchers share datasets across laboratories, retaining trailing decimal zeros—or omitting unmeasured ones—lets colleagues immediately infer the class of balance, thermometer, or spectrometer used during collection.",
        ],
        subsections: [
          {
            id: "what-trailing-zeros-signal",
            heading: "What Trailing Decimal Zeros Signal About Instrument Resolution",
            body: [
              "A trailing zero after a decimal point is never decorative; it states explicitly that the instrument measured zero in that place column rather than simply stopping one column earlier.",
            ],
            table: {
              caption: "Comparison of Recorded Mass Values and Implied Balance Resolution",
              headers: ["Recorded Mass", "Significant Figures", "Smallest Scale Division", "Typical Uncertainty"],
              rows: [
                ["12.4 g", "3 sig figs", "1 g (estimated to 0.1 g)", "±0.1 g"],
                ["12.40 g", "4 sig figs", "0.1 g (estimated to 0.01 g)", "±0.01 g"],
                ["12.400 g", "5 sig figs", "0.01 g (analytical balance)", "±0.001 g"],
              ],
            },
          },
          {
            id: "accuracy-vs-precision",
            heading: "Separating Accuracy From Reported Precision",
            body: [
              "High precision (many repeatable digits) does not automatically guarantee accuracy (closeness to the true value) if an instrument is poorly calibrated. Yet reporting honest significant figures ensures that any bias or random scatter remains visible instead of masked by false decimal places.",
            ],
            bullets: [
              "Over-reporting digits exaggerates experimental certainty in published conclusions.",
              "Under-reporting digits throws away valid resolution already captured by calibrated hardware.",
              "Consistent significant-figure tracking bridges raw lab notes and formal error analysis.",
            ],
          },
        ],
        callout: {
          title: "Key Principle",
          text: "Treat the rightmost significant digit as your estimated digit. Never record calculated digits finer than your least precise input measurement can support.",
          variant: "note",
        },
      },
      {
        id: "chain-weakest-link",
        heading: "Calculations Cannot Invent Accuracy Beyond Your Inputs",
        body: [
          "Mathematical operations combine uncertainties from every measurement involved. Even if four quantities are measured to five significant figures, combining them with one rough 2-sig-fig measurement caps the reliability of the final result.",
        ],
        subsections: [
          {
            id: "worked-area-example",
            heading: "Worked Geometry Example: Mixing Coarse and Fine Tools",
            body: [
              "Suppose you measure the width of a machined plate with a millimeter ruler (2.4 cm) and its thickness with a micrometer (1.842 cm). Multiplying them directly produces a deceptively crisp five-digit decimal.",
            ],
            mathExample: {
              label: "Area Calculation With Mixed Precision",
              calculation: "Area = 2.4 cm × 1.842 cm",
              steps: [
                "Multiply exact inputs first: 2.4 × 1.842 = 4.4208 cm².",
                "Count significant figures: 2.4 has 2 sig figs; 1.842 has 4 sig figs.",
                "Limit the product to the smaller count (2 sig figs): check deciding digit 2 (< 5).",
              ],
              result: "4.4 cm² (2 significant figures)",
              explanation:
                "Reporting 4.4208 cm² would falsely claim ten-thousandths accuracy when the ruler uncertainty is roughly a millimeter.",
            },
          },
        ],
      },
      {
        id: "clinical-and-engineering-impact",
        heading: "Real-World Stakes in Clinical Dosing and Engineering",
        body: [
          "Outside classroom worksheets, disciplined precision directly protects safety margins, pharmaceutical dosing, and manufacturing quality control.",
          "In pediatric pharmacology, volumetric concentrations and body-mass conversions rely on clean rounding boundaries so tiny dosage adjustments neither under-treat nor exceed therapeutic limits. Similarly, CAD tolerances tie directly to machining cost: requesting ±0.001 mm where ±0.1 mm suffices multiplies fabrication time needlessly.",
        ],
        steps: [
          "Record raw measurements at the full resolution of each calibrated device.",
          "Retain guard digits throughout intermediate algebraic steps so rounding errors do not compound.",
          "Apply significant-figure or decimal-place limits once at the final reported output.",
          "Express ambiguous whole numbers with scientific notation when trailing zeros matter.",
        ],
        internalLinks: [
          {
            label: "Interactive Significant Figures Calculator",
            description: "Analyze any measurement and see exact sig-fig highlighting.",
            page: "calculator",
          },
          {
            label: "Significant Figures Rules Guide",
            description: "Review all five core digit-counting rules with examples.",
            page: "rules",
          },
        ],
      },
    ],
    conclusion: {
      heading: "Conclusion & Key Takeaways",
      summary: [
        "Significant figures act as an honesty check across every calculation in chemistry, physics, medicine, and engineering. Instead of treating numbers as abstract symbols, they anchor each digit to the physical instrument that produced it.",
      ],
      keyTakeaways: [
        "Trailing decimal zeros convey genuine instrumental certainty and must be preserved.",
        "A final computed result cannot exceed the precision of its least reliable measurement.",
        "Always carry extra digits during intermediate steps and round only at the final step.",
      ],
    },
  },

  "A practical guide to rounding significant figures": {
    lead: "Rounding to a target number of significant figures becomes straightforward once you know where counting starts, which neighbor digit decides, and when placeholder zeros are required.",
    intro: [
      "Students often confuse rounding to decimal places with rounding to significant figures. While decimal-place rounding counts exclusively from the decimal point rightward, significant-figure rounding starts at the first nonzero digit—no matter how large or small the number is.",
      "Mastering this single shift in perspective resolves tricky edge cases such as leading zeros in tiny concentrations, placeholder zeros in large integers, and cascading carry-overs across nines.",
    ],
    sections: [
      {
        id: "step-by-step-rounding-method",
        heading: "The Four-Step Significant-Figure Rounding Workflow",
        body: [
          "Whether you are simplifying 48,372 or 0.0048372 to three significant figures, the scanning and decision procedure follows the exact same sequence.",
        ],
        steps: [
          "Locate the first nonzero digit from the left, skipping all leading zeros.",
          "Count n significant digits from left to right starting at that first nonzero digit.",
          "Inspect the deciding digit immediately to the right of your n-th kept digit (do not look further right).",
          "If the deciding digit is 5 or greater, add 1 to the last kept digit; if it is 4 or less, leave it unchanged.",
        ],
        subsections: [
          {
            id: "leading-zeros-ignored",
            heading: "Why Leading Zeros Are Never Counted",
            body: [
              "Leading zeros in numbers like 0.0048372 only set the scale (milligrams vs. grams). Because changing units cannot increase instrumental certainty, counting for significant figures starts strictly at the 4.",
            ],
            mathExample: {
              label: "Rounding a Small Decimal to 3 Sig Figs",
              calculation: "Round 0.0048372 to 3 significant figures",
              steps: [
                "Skip leading zeros (0.00) and identify the first 3 sig figs: 4, 8, 3.",
                "Inspect the deciding digit immediately after 3, which is 7.",
                "Since 7 ≥ 5, round 3 up to 4 and drop the remaining tail digits.",
              ],
              result: "0.00484",
              explanation:
                "The leading zeros remain in front to preserve magnitude, leaving 4, 8, and 4 as the 3 significant figures.",
            },
          },
        ],
      },
      {
        id: "placeholders-vs-decimal-truncation",
        heading: "Whole Numbers vs. Decimals: When to Use Placeholders",
        body: [
          "Dropping digits after a decimal point never changes the place value of the digits in front of it. Dropping digits before the decimal point, however, shrinks a number by factors of ten unless you substitute placeholder zeros.",
        ],
        table: {
          caption: "Rounding Behavior Across Different Number Formats",
          headers: ["Original Value", "Target Precision", "Rounded Result", "Rule Applied"],
          rows: [
            ["48,372", "2 sig figs", "48,000 (4.8 × 10⁴)", "Replace dropped whole-number digits with placeholder zeros"],
            ["0.0048372", "3 sig figs", "0.00484", "Keep leading zeros; round 3 up because 7 ≥ 5"],
            ["0.0998", "2 sig figs", "0.10", "Carry over across 9 and retain trailing decimal zero"],
            ["3.996", "3 sig figs", "4.00", "Carry over into ones column; keep two trailing zeros"],
          ],
        },
        subsections: [
          {
            id: "carry-over-nines",
            heading: "Handling Carry-Overs and Trailing Precision Zeros",
            body: [
              "When the last kept digit is a 9 and needs to round up, it resets to 0 and carries 1 to the digit on its left. Always keep that resulting trailing zero if it sits after the decimal point—otherwise you lose a significant figure.",
            ],
            mathExample: {
              label: "Carry-Over With Required Trailing Zero",
              calculation: "Round 0.0998 to 2 significant figures",
              steps: [
                "Skip leading 0.0; the first 2 significant digits are 9 and 9.",
                "The deciding digit is 8 (≥ 5), forcing 0.099 to roll up by 0.001.",
                "0.099 + 0.001 = 0.10—retain the trailing zero to show 2 sig figs.",
              ],
              result: "0.10 (2 significant figures)",
              explanation:
                "Writing 0.1 instead of 0.10 would drop the count down to only 1 significant figure.",
            },
          },
        ],
      },
      {
        id: "scientific-notation-disambiguation",
        heading: "Fixing Ambiguous Whole-Number Zeros",
        body: [
          "Rounding 1,996 to 3 significant figures produces 2,000—a standard integer where a reader cannot tell whether 2, 3, or 4 digits are significant. Converting the rounded result to scientific notation (2.00 × 10³) removes all guesswork immediately.",
        ],
        callout: {
          title: "Practical Tip",
          text: "Whenever rounding a whole number produces a zero that is meant to be significant, write the final result in scientific notation so every significant zero appears explicitly.",
          variant: "tip",
        },
        internalLinks: [
          {
            label: "Full Significant Figures Rounding Guide",
            description: "Explore carry-overs, number types, and worked rounding examples.",
            page: "significant-figures-rounding",
          },
          {
            label: "Test in Calculator Rounding Mode",
            description: "Round any value interactively with highlighted kept digits.",
            page: "calculator",
          },
        ],
      },
    ],
    conclusion: {
      heading: "Conclusion & Key Takeaways",
      summary: [
        "Accurate rounding preserves the meaning of measurements without distorting their scale. By anchoring your count at the first nonzero digit and guarding required trailing zeros, every rounded figure remains clear.",
      ],
      keyTakeaways: [
        "Start counting at the first nonzero digit; ignore leading zeros.",
        "Replace dropped whole-number digits with placeholder zeros, but drop trailing decimal excess.",
        "Preserve trailing decimal zeros created by carry-overs (such as 0.10 or 4.00).",
      ],
    },
  },

  "Sig figs in addition, subtraction, multiplication, and division": {
    lead: "The single most frequent source of point deductions in chemistry and physics exams is applying the multiplication rule to addition—or vice versa.",
    intro: [
      "Unlike counting digits in a standalone number, performing arithmetic with significant figures requires choosing between two completely different precision rules depending on the operation.",
      "Addition and subtraction depend on absolute uncertainty (the position of the decimal place), whereas multiplication and division depend on relative uncertainty (the total count of significant figures).",
    ],
    sections: [
      {
        id: "two-arithmetic-rules-compared",
        heading: "Side-by-Side Comparison of Arithmetic Precision Rules",
        body: [
          "Before solving an equation, match each step to its proper limiting rule shown in the comparison below.",
        ],
        table: {
          caption: "Rules Governing Addition/Subtraction vs. Multiplication/Division",
          headers: ["Operation Group", "What Governs Precision", "Limiting Factor", "Rounding Target"],
          rows: [
            ["Addition (+)", "Least precise decimal place", "Input with fewest decimal places", "Match column position"],
            ["Subtraction (−)", "Least precise decimal place", "Input with fewest decimal places", "Match column position"],
            ["Multiplication (×)", "Total significant figures", "Input with fewest sig figs", "Match total sig-fig count"],
            ["Division (÷)", "Total significant figures", "Input with fewest sig figs", "Match total sig-fig count"],
          ],
        },
      },
      {
        id: "addition-and-subtraction-rule",
        heading: "Addition and Subtraction Track Decimal Places",
        body: [
          "When adding or subtracting measurements, align the numbers vertically by their decimal points. Your final answer cannot extend farther right than the column of the least precise input—regardless of how many total significant figures each number happens to have.",
        ],
        subsections: [
          {
            id: "addition-worked-example",
            heading: "Worked Addition Example: Different Decimal Depths",
            body: [
              "Observe how adding 12.11 g (4 sig figs) and 18.0 g (3 sig figs) and 1.013 g (4 sig figs) stops at tenths even though every addend has at least three significant figures.",
            ],
            mathExample: {
              label: "Column-Aligned Addition",
              calculation: "12.11 + 18.0 + 1.013",
              steps: [
                "Compute exact sum: 12.11 + 18.0 + 1.013 = 31.123.",
                "Count decimal places: 12.11 has 2, 18.0 has 1, and 1.013 has 3.",
                "Round 31.123 to the fewest decimal places (1 decimal place): next digit is 2 (< 5).",
              ],
              result: "31.1 (1 decimal place, 3 significant figures)",
              explanation:
                "Because 18.0 is uncertain in the tenths column, any hundredths or thousandths in the sum cannot be trusted.",
            },
          },
        ],
      },
      {
        id: "multiplication-and-division-rule",
        heading: "Multiplication and Division Track Total Significant Figures",
        body: [
          "When multiplying or dividing, small relative uncertainties dominate. Count the significant figures in every measured operand, perform the calculation at full precision, and round the final value to match the operand with the smallest significant-figure count.",
          "Exact numbers—such as counted trials (3 beakers) or defined conversions (1000 mL = 1 L)—have infinite precision and never restrict the significant figures of your answer.",
        ],
        mathExample: {
          label: "Multiplication Limited by Fewest Sig Figs",
          calculation: "4.6 × 2.318",
          steps: [
            "Compute full product: 4.6 × 2.318 = 10.6628.",
            "Count sig figs: 4.6 has 2 sig figs; 2.318 has 4 sig figs.",
            "Round 10.6628 to 2 sig figs: deciding digit is 6 (≥ 5), rounding 10 up to 11.",
          ],
          result: "11 (2 significant figures)",
          explanation: "The answer is capped at 2 significant figures to match the factor 4.6.",
        },
      },
      {
        id: "mixed-multi-step-order",
        heading: "Handling Mixed Multi-Step Operations Without Premature Rounding",
        body: [
          "Equations that combine addition/subtraction inside parentheses with multiplication or division require tracking precision after each sub-expression without discarding intermediate digits on your calculator.",
        ],
        mathExample: {
          label: "Mixed Order of Operations",
          calculation: "(14.25 − 12.1) × 3.468",
          steps: [
            "Evaluate subtraction first: 14.25 − 12.1 = 2.15 (valid only to tenths place → effectively 2 sig figs if stopped here).",
            "Keep full 2.15 in calculator memory and multiply: 2.15 × 3.468 = 7.4562.",
            "Apply the intermediate 2-sig-fig limit vs. 3.468 (4 sig figs): round 7.4562 to 2 sig figs.",
          ],
          result: "7.5 (2 significant figures)",
          explanation:
            "Carrying guard digits avoids double-rounding drift while still honoring the precision lost during subtraction.",
        },
        callout: {
          title: "Golden Workflow Rule",
          text: "Track intermediate precision limits with a quick underline or note, carry full unrounded digits through the calculator, and round once at the final step.",
          variant: "tip",
        },
        internalLinks: [
          {
            label: "Arithmetic Operations Detailed Guide",
            description: "Inspect step-by-step addition, subtraction, multiplication, and mixed examples.",
            page: "arithmetic-operations",
          },
          {
            label: "Try Arithmetic Mode in Calculator",
            description: "Calculate +, −, ×, and ÷ with automatic precision rules.",
            page: "calculator",
          },
        ],
      },
    ],
    conclusion: {
      heading: "Conclusion & Key Takeaways",
      summary: [
        "Separating decimal-place tracking from total significant-figure tracking turns multi-step calculations into a predictable routine.",
      ],
      keyTakeaways: [
        "Addition and subtraction round to match the fewest decimal places (least precise column).",
        "Multiplication and division round to match the fewest total significant figures.",
        "Exact definitions and counted quantities never limit your final significant figures.",
      ],
    },
  },

  "Five significant-figure errors to avoid": {
    lead: "Most points lost on chemistry, physics, and engineering calculations come from five predictable habits rather than difficult math.",
    intro: [
      "Even when formulas are set up properly, tiny misunderstandings about leading zeros, calculator auto-formatting, or premature rounding can invalidate an answer or deduct lab marks.",
      "Reviewing these five recurring errors alongside side-by-side corrections builds reliable numerical instincts before your next lab report or exam.",
    ],
    sections: [
      {
        id: "overview-of-errors",
        heading: "Summary Table of Common Errors vs. Correct Rules",
        body: [
          "Use this reference table as a fast audit checklist whenever your final calculation output feels off.",
        ],
        table: {
          caption: "Five Recurring Significant-Figure Mistakes and Fixes",
          headers: ["Mistake", "Incorrect Example", "Correct Handling"],
          rows: [
            ["Counting leading zeros", "0.00052 → 6 sig figs", "0.00052 → 2 sig figs (ignore 0.000)"],
            ["Dropping trailing decimal zeros", "3.996 to 3 SF → 4", "3.996 to 3 SF → 4.00 (keep precision zeros)"],
            ["Leaving integer zeros ambiguous", "4,500 for 3 SF", "4.50 × 10³ clearly states 3 sig figs"],
            ["Premature intermediate rounding", "Rounding step 1 early", "Carry guard digits; round at the end"],
            ["Limiting by exact numbers", "100 cm/m → 1 sig fig", "Defined conversions have unlimited sig figs"],
          ],
        },
      },
      {
        id: "zero-counting-errors",
        heading: "Mistakes 1 & 2: Misreading Leading and Trailing Zeros",
        body: [
          "Zeros behave differently depending on where they appear relative to nonzero digits and the decimal point.",
        ],
        subsections: [
          {
            id: "error-1-leading-zeros",
            heading: "Mistake 1: Counting Leading Zeros in Small Decimals",
            body: [
              "In 0.00052 g, all four zeros preceding the 5 merely locate the decimal point (expressing 0.52 mg in grams). Changing prefixes never creates extra experimental certainty, so 0.00052 has only 2 significant figures.",
            ],
          },
          {
            id: "error-2-dropping-trailing-decimal-zeros",
            heading: "Mistake 2: Deleting Trailing Zeros After a Decimal Point",
            body: [
              "Digital spreadsheets and basic calculators automatically trim trailing zeros, converting 4.00 into 4. In scientific reporting, removing those zeros turns hundredths precision into integer precision.",
            ],
            mathExample: {
              label: "Preserving Trailing Zeros After Carry-Over",
              calculation: "Round 3.996 to 3 significant figures",
              steps: [
                "Select the first 3 digits: 3, 9, 9.",
                "The deciding digit is 6 (≥ 5), cascading carry-overs into 4.00.",
                "Keep both zeros after the decimal point so 3 sig figs remain visible.",
              ],
              result: "4.00 (not 4)",
              explanation: "Writing 4 leaves only 1 significant figure instead of the requested 3.",
            },
          },
        ],
      },
      {
        id: "workflow-and-exact-errors",
        heading: "Mistakes 3, 4 & 5: Ambiguous Integers, Early Rounding, and Exact Values",
        body: [
          "Beyond zero-counting, rounding habits and misunderstandings around exact numbers frequently distort multi-step scientific work.",
        ],
        subsections: [
          {
            id: "mistake-3-ambiguous-integers",
            heading: "Mistake 3: Leaving Integer Trailing Zeros Ambiguous",
            body: [
              "Writing 4,500 without context leaves readers guessing between 2, 3, or 4 significant figures. Converting to scientific notation (4.50 × 10³) locks in the exact intended precision.",
            ],
          },
          {
            id: "mistake-4-premature-rounding",
            heading: "Mistake 4: Rounding Too Early Between Multi-Step Operations",
            body: [
              "Truncating intermediate numbers compounds rounding drift across sequential steps.",
            ],
            mathExample: {
              label: "Premature Rounding Drift Example",
              calculation: "(12.4 × 1.2) × 3.45",
              steps: [
                "Correct path: 12.4 × 1.2 = 14.88 (track 2 SF limit), then 14.88 × 3.45 = 51.336 → 51.",
                "Error path: rounding 14.88 early to 15 gives 15 × 3.45 = 51.75 → 52 (off by 1).",
              ],
              result: "51 (2 significant figures)",
              explanation: "Carrying at least two guard digits prevents premature rounding from pushing the final answer off.",
            },
          },
          {
            id: "mistake-5-exact-numbers",
            heading: "Mistake 5: Limiting Calculations Using Exact Conversions",
            body: [
              "Defined conversions such as 100 cm = 1 m, 60 s = 1 min, or counted replicates like 5 trials are exact (infinite significant figures). Only measured quantities limit precision.",
            ],
          },
        ],
        callout: {
          title: "Quick Pre-Submission Audit",
          text: "Before submitting any problem, check: (1) Did I ignore leading zeros? (2) Did I preserve required decimal trailing zeros? (3) Did exact constants stay unlimited?",
          variant: "note",
        },
        internalLinks: [
          {
            label: "Worked Significant Figures Examples",
            description: "Practice spotting mistakes across Easy, Medium, and Advanced sets.",
            page: "examples",
          },
          {
            label: "Open Significant Figures Calculator",
            description: "Check any number or multi-step result immediately.",
            page: "calculator",
          },
        ],
      },
    ],
    conclusion: {
      heading: "Conclusion & Key Takeaways",
      summary: [
        "Avoiding these five traps turns significant figures into an automatic safety net across lab notebooks, spreadsheets, and technical exams.",
      ],
      keyTakeaways: [
        "Never count leading zeros; always preserve trailing zeros after a decimal point.",
        "Use scientific notation whenever integer trailing zeros would otherwise look ambiguous.",
        "Keep full intermediate precision and never let exact conversion factors restrict sig figs.",
      ],
    },
  },

  "Scientific notation made intuitive": {
    lead: "Scientific notation cleanly separates what digits you measured from how large or small the scale is, eliminating ambiguity forever.",
    intro: [
      "Working with numbers like 0.00000000006674 or 602,200,000,000,000,000,000,000 quickly becomes error-prone in standard decimal notation. Counting long rows of zeros slows down computation and hides true precision.",
      "Scientific notation expresses every value as a normalized coefficient multiplied by a power of ten, solving scale readability and trailing-zero ambiguity in one step.",
    ],
    sections: [
      {
        id: "anatomy-of-scientific-notation",
        heading: "Anatomy of Scientific Notation: Coefficient and Exponent",
        body: [
          "Standard normalized scientific notation always takes the form a × 10ⁿ, where the coefficient a satisfies 1 ≤ |a| < 10 and the exponent n is an integer.",
          "Every digit displayed inside the coefficient a is automatically significant—whether nonzero or trailing zero—because all placeholder zeros have been absorbed into the power of ten.",
        ],
        bullets: [
          "Moving the decimal point left produces a positive exponent (for values ≥ 10).",
          "Moving the decimal point right produces a negative exponent (for values strictly between 0 and 1).",
          "Every single digit inside the coefficient a counts toward total significant figures.",
        ],
        mathExample: {
          label: "Converting a Small Decimal to Scientific Notation",
          calculation: "Convert 0.0007820 to normalized scientific notation",
          steps: [
            "Locate the first nonzero digit (7) and shift the decimal 4 places right to place it after 7.",
            "Shifting 4 places right gives exponent n = −4.",
            "Preserve the trailing 0 after 2 because it came after the decimal point in the measured value.",
          ],
          result: "7.820 × 10⁻⁴ (4 significant figures)",
          explanation:
            "All four digits in 7.820 remain explicitly visible while the four leading placeholder zeros move into 10⁻⁴.",
        },
      },
      {
        id: "solving-ambiguous-trailing-zeros",
        heading: "Why Scientists Prefer 4.50 × 10³ Over 4,500",
        body: [
          "Consider reporting a volume of 4,500 liters. In ordinary standard notation, nobody can verify whether that reading came from a coarse tank gauge (±100 L) or a high-resolution flow meter (±1 L).",
        ],
        table: {
          caption: "Eliminating Trailing-Zero Ambiguity With Scientific Notation",
          headers: ["Intended Precision", "Scientific Notation", "Significant Figures", "Ambiguity Status"],
          rows: [
            ["Nearest hundred", "4.5 × 10³", "2 sig figs", "Unambiguous"],
            ["Nearest ten", "4.50 × 10³", "3 sig figs", "Unambiguous"],
            ["Nearest one", "4.500 × 10³", "4 sig figs", "Unambiguous"],
          ],
        },
      },
      {
        id: "e-notation-and-arithmetic",
        heading: "E-Notation and Multiplying Powers of Ten",
        body: [
          "Calculators, spreadsheets, and scientific programming languages replace '× 10^' with the letter e or E (for exponent), writing 7.820 × 10⁻⁴ simply as 7.820e-4.",
        ],
        subsections: [
          {
            id: "multiplying-scientific-values",
            heading: "Quick Trick: Multiplying Coefficients and Adding Exponents",
            body: [
              "When multiplying values in scientific notation, multiply the coefficients separately, add the exponents, and then round the resulting coefficient to the fewest significant figures among the measured factors.",
            ],
            mathExample: {
              label: "Scientific Notation Multiplication",
              calculation: "(3.2 × 10⁴) × (2.50 × 10⁻²)",
              steps: [
                "Multiply coefficients: 3.2 × 2.50 = 8.00.",
                "Add exponents: 4 + (−2) = 2 → 8.00 × 10².",
                "Apply significant-figure limit: 3.2 has 2 SF; 2.50 has 3 SF → round to 2 SF.",
              ],
              result: "8.0 × 10² (or 8.0e2)",
              explanation: "The coefficient keeps 8.0 (2 significant figures) to match 3.2.",
            },
          },
        ],
        callout: {
          title: "Formatting Tip",
          text: "Whenever an exam question asks for exact significant figures on a round whole number ending in zeros, convert the answer to scientific notation.",
          variant: "tip",
        },
        internalLinks: [
          {
            label: "Complete Scientific Notation Guide",
            description: "Review positive/negative exponents, standard-form conversion, and examples.",
            page: "scientific-notation",
          },
          {
            label: "Convert in Scientific Calculator Tab",
            description: "Convert any number between decimal, scientific, and E-notation.",
            page: "calculator",
          },
        ],
      },
    ],
    conclusion: {
      heading: "Conclusion & Key Takeaways",
      summary: [
        "Scientific notation is more than a shorthand for huge astronomical or tiny atomic quantities—it is the cleanest tool available for communicating exact measurement certainty.",
      ],
      keyTakeaways: [
        "Write normalized values as a × 10ⁿ with 1 ≤ |a| < 10.",
        "Every digit inside the coefficient a is automatically significant.",
        "E-notation (e.g., 7.820e-4) represents the exact same precision as × 10ⁿ.",
      ],
    },
  },

  "Reporting measurements with honest precision": {
    lead: "Significant-figure discipline starts long before a calculator is touched—it begins the moment you read an instrument in the laboratory.",
    intro: [
      "If digits recorded in a lab notebook do not reflect the physical graduation marks or digital readout of your equipment, even flawless arithmetic afterward cannot produce a valid scientific result.",
      "Understanding how to read analog scales versus digital displays ensures every number entering your data table starts with the right number of significant figures.",
    ],
    sections: [
      {
        id: "analog-scale-estimation",
        heading: "How to Read Analog Glassware, Burettes, and Rulers",
        body: [
          "Every analog scale carries fixed graduation lines. Standard metrology convention requires recording all certain digits marked by the tick lines PLUS exactly one estimated digit between the smallest ticks.",
        ],
        steps: [
          "Inspect the spacing between the smallest printed tick marks (for instance, 1 mL on a 50 mL graduated cylinder).",
          "Bring your eyes level with the bottom of the concave liquid meniscus to prevent parallax error.",
          "Read the last visible graduation mark below the meniscus (e.g., 24 mL).",
          "Estimate one finer decimal digit between ticks (e.g., 24.3 mL, or 24.0 mL if it sits directly on 24).",
        ],
        callout: {
          title: "Common Analog Mistake",
          text: "If the meniscus rests squarely on the 24 mL line of a 1-mL-increment cylinder, write 24.0 mL rather than 24 mL so your estimated tenths digit is preserved.",
          variant: "note",
        },
      },
      {
        id: "digital-display-precision",
        heading: "How to Read Digital Balances, pH Meters, and Calipers",
        body: [
          "Unlike analog scales, digital instruments already include their final estimated digit internally—often flickering by ±1 in the rightmost displayed place. Record every digit shown on the screen, including all trailing zeros.",
        ],
        table: {
          caption: "Recording Readings Across Common Laboratory Instruments",
          headers: ["Instrument Type", "Display / Smallest Mark", "Recorded Value", "Sig Figs"],
          rows: [
            ["Metric Ruler", "1 mm (0.1 cm) marks", "12.35 cm (estimated hundredth)", "4 sig figs"],
            ["50 mL Graduated Cylinder", "1 mL marks", "24.3 mL (estimated tenth)", "3 sig figs"],
            ["50.00 mL Burette", "0.1 mL marks", "18.42 mL (estimated hundredth)", "4 sig figs"],
            ["Analytical Balance", "0.0001 g digital display", "5.2000 g (copy all zeros)", "5 sig figs"],
          ],
        },
        subsections: [
          {
            id: "propagating-lab-density",
            heading: "Propagating Instrument Precision Into Density",
            body: [
              "When combining readings from two instruments of different resolutions, the coarser device limits the final derived quantity.",
            ],
            mathExample: {
              label: "Laboratory Density Calculation",
              calculation: "Density = 24.30 g ÷ 12.5 mL",
              steps: [
                "Divide raw readings: 24.30 ÷ 12.5 = 1.944 g/mL.",
                "Count sig figs: digital balance 24.30 g has 4 SF; cylinder 12.5 mL has 3 SF.",
                "Round to the smaller count (3 sig figs): deciding digit is 4 (< 5).",
              ],
              result: "1.94 g/mL (3 significant figures)",
              explanation:
                "Even though the balance resolved four digits, the three-digit graduated cylinder limits final density certainty to 1.94 g/mL.",
            },
          },
        ],
        internalLinks: [
          {
            label: "How Our Calculator Engine Works",
            description: "See how SigFigLab preserves trailing decimal zeros without float loss.",
            page: "how-it-works",
          },
          {
            label: "Check Lab Values in Calculator",
            description: "Verify sig-fig counts, rounding, and density arithmetic in seconds.",
            page: "calculator",
          },
        ],
      },
    ],
    conclusion: {
      heading: "Conclusion & Key Takeaways",
      summary: [
        "Honest scientific reporting begins at the bench. Recording every calibrated digit cleanly—plus one careful analog estimate—keeps your experimental conclusions credible from raw reading to published table.",
      ],
      keyTakeaways: [
        "On analog scales, record all marked digits plus exactly one estimated digit.",
        "On digital displays, copy every shown digit—never drop trailing zeros.",
        "When combining measurements from multiple instruments, the coarsest precision governs your final result.",
      ],
    },
  },
};
