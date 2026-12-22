export interface Specimen {
  text: string;
  /** Sinhala script, set in a Sinhala font. Otherwise it is shown as typed: mono Latin. */
  sinhala?: boolean;
}

export interface Fix {
  title: string;
  body: string;
  before: Specimen;
  after: Specimen;
  /** The "before" is broken text rather than an input, so it is marked like a spelling error. */
  broken?: boolean;
}

export const FIXES: Fix[] = [
  {
    title: "A notice turns into English letters when pasted",
    body: "FM Abhaya uses Latin letters and symbols to draw Sinhala. Paste the text into Converter and choose FM to Unicode before you copy it into a message or form. Convert back for a template that uses FM Abhaya.",
    before: { text: "m%dfoaYSh iNdj" },
    after: { text: "ප්‍රාදේශීය සභාව", sinhala: true },
    broken: true,
  },
  {
    title: "Letters that should join appear separately",
    body: "A missing invisible character can split a letter combination. Paste the Unicode text into Doctor, review the suggested repairs and copy the corrected line.",
    before: { text: "ශ්රී ලංකා", sinhala: true },
    after: { text: "ශ්‍රී ලංකා", sinhala: true },
    broken: true,
  },
  {
    title: "Start a new line in Sinhala",
    body: "Choose Singlish in the editor and type the words as they sound. If you learned the Wijesekara layout, switch to it and type the kombuva before or after the letter.",
    before: { text: "mama gedhara yanavaa" },
    after: { text: "මම ගෙදර යනවා", sinhala: true },
  },
  {
    title: "Reuse an old Word document with Pro",
    body: "In Word files, choose a .docx file or a folder to convert. Akuru creates a copy. Check the converted text, fonts and layout before you print.",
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
    body: "Open Glaux Akuru from Start. Choose Sinhala or English, then select Singlish in the editor. Type “mama” and press Space. Press F1 for the guide.",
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
  "FM Abhaya text to Unicode and back",
  "The Doctor for broken Sinhala",
  "Typing charts and help",
];

export const PLANS: Plan[] = [
  {
    name: "Pro",
    month: 250,
    year: 2500,
    pcs: "1 PC",
    features: [
      "Everything in Free",
      "Type anywhere in compatible Windows apps",
      "Word (.docx) file and folder conversion",
      "Clipboard hotkeys and Quick type",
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
    question: "Does my text go online?",
    answer:
      "Typing, text repair, document conversion and key checks work offline on your PC. Akuru doesn’t upload your documents for processing. By default it checks for updates automatically. The installed app downloads new versions in the background; the portable app shows a link. Turn off automatic checks in Settings → Updates. Sending a support or payment message is a separate online step.",
  },
  {
    question: "Can I type directly into another app?",
    answer:
      "Try Type anywhere during the trial with the programs and fonts you use. Ctrl+Alt+A toggles it by default. It can’t type into apps running as administrator. Turn it off before entering passwords. If direct typing doesn’t work, try copying from the editor.",
  },
  {
    question: "Does it come with FM Abhaya?",
    answer:
      "No. You can convert FM text to Unicode without installing FM Abhaya. To display FM output as Sinhala, use your own licensed copy of the matching font.",
  },
  {
    question: "Can I convert an old .doc file or a scan?",
    answer:
      "Akuru converts editable text in .docx documents. Save an old .doc as .docx first. A scanned page is an image, so you’ll need to extract the text separately.",
  },
  {
    question: "How do I remove it?",
    answer:
      "Open Windows Settings → Apps, find Glaux Akuru and choose Uninstall. Back up your editor text and settings before deleting any remaining app data in %APPDATA%\\Glaux Akuru.",
  },
];
