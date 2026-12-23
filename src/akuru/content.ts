export interface Specimen {
  text: string;
  /** Sinhala script, set in a Sinhala font. Otherwise it is shown as typed: mono Latin. */
  sinhala?: boolean;
}

export interface Fix {
  title: string;
  plan: "Free" | "Pro";
  body: string;
  before: Specimen;
  after: Specimen;
  /** The "before" is broken text rather than an input, so it is marked like a spelling error. */
  broken?: boolean;
}

export const FIXES: Fix[] = [
  {
    title: "Type a message",
    plan: "Free",
    body: "Choose Singlish in the editor and type the words as they sound. If you prefer Wijesekara, you can type the kombuva before or after the letter.",
    before: { text: "mama gedhara yanavaa" },
    after: { text: "මම ගෙදර යනවා", sinhala: true },
  },
  {
    title: "Reuse an old FM notice",
    plan: "Free",
    body: "Seeing English letters and symbols when you paste? Choose FM → Unicode in Converter. Check names and numbers before copying. Convert back for an FM Abhaya template.",
    before: { text: "m%dfoaYSh iNdj" },
    after: { text: "ප්‍රාදේශීය සභාව", sinhala: true },
  },
  {
    title: "Fix letters that won’t join",
    plan: "Free",
    body: "Paste the line into Doctor to find missing joiners and stray characters. Review the suggested changes before copying the corrected text.",
    before: { text: "ප්රශ්නය", sinhala: true },
    after: { text: "ප්‍රශ්නය", sinhala: true },
    broken: true,
  },
  {
    title: "Convert a Word document",
    plan: "Pro",
    body: "In Word files, choose a .docx file or a folder. Akuru saves converted copies and leaves the originals alone. Check fonts and page breaks in Word before printing.",
    before: { text: "notice.docx" },
    after: { text: "notice (Unicode).docx" },
  },
];

export interface Step {
  title: string;
  body: string;
}

export const steps = (setupName: string): Step[] => [
  {
    title: "Download the installer",
    body: `Choose Download for Windows. Look for ${setupName} in your browser’s downloads.`,
  },
  {
    title: "Install for your Windows account",
    body: "Open the setup file. If Windows shows a security warning, stop and ask your administrator or Glaux support for help.",
  },
  {
    title: "Try a line of text",
    body: "Open Glaux Akuru from Start. Choose Sinhala or English, then type “mama” in Singlish or “uu” in Wijesekara. Press F1 for the guide.",
  },
];

export interface Plan {
  name: string;
  /** LKR. The app's prices live in glaux-akuru's config/sales.json; keep the two the same. */
  month: number;
  year: number;
  pcs: string;
  features: string[];
}

export const TRIAL_DAYS = 14;
export const WHATSAPP = "+94 72 439 6242";

export const FREE_FEATURES = [
  "Singlish and Wijesekara in the editor",
  "FM Abhaya ↔ Unicode text conversion",
  "Text repair with Unicode Doctor",
  "Typing charts and a bilingual guide",
];

export const PLANS: Plan[] = [
  {
    name: "Pro",
    month: 250,
    year: 2500,
    pcs: "1 PC",
    features: [
      "Everything in Free",
      "Type directly in compatible Windows apps",
      "Convert Word files (.docx) or whole folders",
      "Clipboard shortcuts and Quick type",
    ],
  },
  {
    name: "Shop",
    month: 600,
    year: 6000,
    pcs: "Up to 3 PCs",
    features: [
      "Everything in Pro, on up to 3 PCs",
      "One renewal for all covered PCs",
      "20% less than three separate Pro licences",
    ],
  },
];

export interface Question {
  question: string;
  answer: string;
}

export const QUESTIONS: Question[] = [
  {
    question: "Does my text go online?",
    answer:
      "Akuru processes your text and documents on your PC. It checks for updates online by default. The installed app downloads updates in the background; the portable app offers a link. You can turn off automatic checks in Settings → Updates. Support and payment messages go online only when you send them.",
  },
  {
    question: "Can I type directly into another app?",
    answer:
      "Try Type anywhere during the Pro trial with the programs and fonts you use. Ctrl+Alt+A toggles it by default. It can’t type into apps running as administrator. Turn it off before entering passwords. You can always copy from the free editor instead.",
  },
  {
    question: "Does it come with FM Abhaya?",
    answer:
      "No. You can convert FM text to Unicode without installing FM Abhaya. To display FM output as Sinhala, use your own licensed copy of the matching font.",
  },
  {
    question: "Can I convert an old .doc file or a scan?",
    answer:
      "Pro converts editable text in .docx documents. Save an old .doc as .docx first. A scanned page is an image, so you’ll need to extract the text separately.",
  },
  {
    question: "Which plan should I buy for two or three PCs?",
    answer:
      "If you need Pro on two PCs, two separate Pro licences cost less. For three PCs, Shop costs 20% less than three Pro licences and has one renewal date. PCs that only need Free don’t need a key.",
  },
  {
    question: "What happens after the trial or a paid key expires?",
    answer:
      "You can keep using the editor, Converter, Doctor and Guide. Type anywhere, Word files and the clipboard shortcuts need an active Pro or Shop key after the trial.",
  },
  {
    question: "How do I renew?",
    answer:
      "Check the end date on the Pro page. Choose your plan and term, make a new bank transfer and send the receipt and PC code on WhatsApp. Say it’s a renewal. Paste the new key into the Pro page and choose Activate.",
  },
  {
    question: "What if I replace the PC or reinstall Windows?",
    answer:
      "Keys are tied to PC codes. If your code changes, contact support with the new code from the Pro page and your previous purchase details. Ask about a replacement key before paying again.",
  },
  {
    question: "How do I remove it?",
    answer:
      "Open Windows Settings → Apps, find Glaux Akuru and choose Uninstall. Back up your editor text and settings before deleting any remaining app data in %APPDATA%\\Glaux Akuru.",
  },
];
