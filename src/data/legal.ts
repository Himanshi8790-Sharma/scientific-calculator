import type { LegalDocument, LegalKind } from "../types";

export const legalContent: Record<LegalKind, LegalDocument> = {
  privacy: {
    intro:
      "This policy explains what information SigFig Calculator handles and the privacy protections available to you.",
    sections: [
      {
        title: "Information we collect",
        paragraphs: [
          "Calculator inputs are processed locally in your web browser and are not transmitted to or stored on our servers. We may collect aggregated, non-identifying technical information such as browser type, device category, and screen resolution to optimize performance.",
        ],
        bullets: [
          "Numerical inputs and rounding operations execute strictly client-side in browser memory.",
          "Aggregated device and viewport metrics help ensure responsive performance across screens.",
          "No personally identifiable profiles or calculation histories are sold or shared.",
        ],
      },
      {
        title: "Information you provide",
        paragraphs: [
          "If you reach out via our contact form, we collect the name, email address, and message content you provide solely to respond to your inquiry and provide technical support.",
        ],
      },
      {
        title: "Cookies and analytics",
        paragraphs: [
          "We may use essential session cookies and privacy-conscious analytics to monitor uptime and site performance. These are never used for targeted behavioral advertising.",
        ],
        bullets: [
          "Essential session storage keeps interface state consistent during navigation.",
          "Zero third-party ad-network trackers or behavioral retargeting scripts.",
        ],
      },
      {
        title: "Data security",
        paragraphs: [
          "We employ industry-standard encryption (HTTPS/TLS) and modern infrastructure security practices to protect any correspondence sent to us.",
        ],
      },
      {
        title: "Your choices",
        paragraphs: [
          "You may disable cookies in your browser settings at any time without impacting calculator functionality. You may also request deletion of any support correspondence by contacting us.",
        ],
      },
      {
        title: "Policy updates",
        paragraphs: [
          "We may periodically revise this policy. Any updates will be posted here with an updated revision date.",
        ],
      },
    ],
  },
  terms: {
    intro:
 "These terms explain the rules and conditions that apply when you access or use SigFig Calculator, including its calculation features, educational resources, and other available tools.",
    sections: [
      {
        title: "Using the service",
        paragraphs: [
          "You may freely use SigFig Calculator for personal, educational, research, and professional purposes in accordance with applicable laws. Automated scraping or denial-of-service attempts are strictly prohibited.",
        ],
        bullets: [
          "Permitted for classroom instruction, homework verification, lab prep, and personal reference.",
          "Automated bulk scraping, reverse-engineering traffic floods, or service disruption is prohibited.",
        ],
      },
      {
        title: "Educational purpose",
        paragraphs: [
          "Our calculators and guides are designed to support learning and routine calculations. They are provided as educational aids and do not substitute for formal engineering, medical, or legal verification.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "The web interface, custom visual representations, explanations, algorithms, and documentation are protected by copyright and intellectual property laws.",
        ],
      },
      {
        title: "Service availability",
        paragraphs: [
          "While we aim for 99.9% uptime and consistent reliability, the service is provided on an 'as-is' and 'as-available' basis without warranties of uninterrupted service.",
        ],
      },
      {
        title: "Limitation of liability",
        paragraphs: [
          "Under no circumstances shall SigFig Calculator or its contributors be held liable for indirect, incidental, or consequential damages resulting from calculation results or reliance on site content.",
        ],
      },
      {
        title: "Changes to terms",
        paragraphs: [
          "We reserve the right to amend these terms at any time. Continued use of the website indicates acceptance of the amended terms.",
        ],
      },
    ],
  },
  disclaimer: {
    intro:
      "Please review this scientific and educational disclaimer before relying on calculations or educational material.",
    sections: [
      {
        title: "No professional advice",
        paragraphs: [
          "The tools, formulas, and guides provided on this website are intended strictly for educational and general calculation purposes. They do not constitute formal scientific, medical, financial, or engineering certification.",
        ],
      },
      {
        title: "Accuracy of results",
        paragraphs: [
          "While our calculation engine follows internationally recognized significant figure conventions (including IUPAC and standard STEM curriculum guidelines), users are encouraged to verify critical calculations independently.",
        ],
        bullets: [
          "Standard half-up rounding and decimal-place / sig-fig propagation rules are applied automatically.",
          "Floating-point edge inputs in critical safety or regulated lab workflows should always be cross-checked.",
        ],
      },
      {
        title: "Institutional & regional conventions",
        paragraphs: [
          "Specific academic institutions, scientific journals, or laboratory protocols may adopt specialized rounding rules (e.g., Banker's Rounding vs. standard half-up rounding) or treatment of trailing zeros. Always adhere to your instructor's or publisher's guidelines.",
        ],
      },
      {
        title: "External links",
        paragraphs: [
          "Any links to external references, textbooks, or tools are provided for convenience. We hold no responsibility for external content or privacy policies.",
        ],
      },
      {
        title: "User responsibility",
        paragraphs: [
          "You assume full responsibility for validating all outputs against the requirements of your specific application, exam, or research paper.",
        ],
      },
    ],
  },
  "cookie-policy": {
    intro:
      "This Cookie Policy explains how SigFig Calculator uses cookies and similar browser storage technologies, what information they handle, and how you can control them.",
    sections: [
      {
        title: "What are cookies?",
        paragraphs: [
          "Cookies are small text files stored by your web browser on your computer or mobile device when you visit a website. They help websites remember basic session context, maintain security, and understand aggregate site reliability.",
          "Alongside traditional cookies, modern web applications may use lightweight browser storage (such as sessionStorage or localStorage) to remember non-sensitive interface state within your browser without sending personal data to external servers.",
        ],
      },
      {
        title: "How SigFig Calculator uses browser storage",
        paragraphs: [
          "Our Significant Figures Calculator performs every arithmetic, rounding, and notation conversion directly inside your browser tab. Because calculations never require account sign-in or server-side profiles, our use of cookies and storage is strictly minimal.",
        ],
        bullets: [
          "All entered measurements and calculation outputs stay on your device and are never saved to marketing profiles.",
          "Temporary sessionStorage is used only to keep interface navigation smooth (such as opening a selected learning article).",
          "No third-party advertising networks, cross-site profiling pixels, or behavioral retargeting cookies are placed.",
        ],
      },
      {
        title: "Categories of cookies we may use",
        paragraphs: [
          "Any cookies or equivalent storage mechanisms used on this site fall strictly into the following transparent categories:",
        ],
        bullets: [
          "Strictly Necessary Storage — Supports core page routing, security headers, and basic UI state so calculators and guides work reliably.",
          "Preference Storage — Remembers temporary display or navigation selections during your active visit without tracking you across websites.",
          "Privacy-Conscious Performance Metrics — Helps monitor page load speed, broken routes, and uptime using aggregated, non-identifying signals.",
        ],
      },
      {
        title: "Third-party services and fonts",
        paragraphs: [
          "Certain static assets—such as web typography stylesheets or documentation references—may be served via standard content delivery networks (CDNs). These providers receive standard technical request headers (such as browser type) strictly to deliver requested styling assets.",
          "External educational resources linked from our guides operate under their own respective privacy and cookie policies.",
        ],
      },
      {
        title: "Managing or disabling cookies",
        paragraphs: [
          "You have full control over cookies and browser storage at all times. You can block, inspect, or delete cookies directly through your browser privacy settings without losing access to any SigFig Calculator math features.",
        ],
        bullets: [
          "Google Chrome: Settings → Privacy and security → Third-party cookies / Site data.",
          "Mozilla Firefox: Settings → Privacy & Security → Cookies and Site Data.",
          "Apple Safari: Settings / Preferences → Privacy → Manage Website Data.",
          "Microsoft Edge: Settings → Cookies and site permissions → Manage and delete cookies.",
        ],
      },
      {
        title: "Updates to this Cookie Policy",
        paragraphs: [
          "We may update this Cookie Policy from time to time if browser standards, regulatory requirements, or site capabilities evolve. Any revisions will take effect once published on this page with an updated revision date.",
        ],
      },
    ],
  },
};
