/** Names, destinations and copy shared by the company site. */

export const COMPANY_NAME = "Glaux";
export const WORDMARK = "GLAUX";
export const TAGLINE = "Bookkeeping & Sinhala typing";

export const LEDGER_URL = import.meta.env.VITE_LEDGER_URL ?? "https://ledger.useglaux.com";
export const AKURU_PATH = "/akuru/";
export const CONTACT_EMAIL = "support@useglaux.com";

export const HERO = {
  headline: "Software for everyday work.",
  sub: "Track sales and expenses with Glaux Ledger. Type, fix and convert Sinhala text on Windows with Glaux Akuru.",
  primaryCta: "Open Glaux Ledger",
  secondaryCta: "Download Glaux Akuru",
} as const;

export const WHAT = {
  eyebrow: "What Glaux does",
  title: "Start with the work people do twice.",
  body: [
    "A sale written on a slip at the counter gets copied into a cash book at closing. A page of Sinhala gets typed all over again because it opens in the wrong font.",
    "With Ledger, you record the sale on your phone. At closing, you can check the cash in the drawer against the entries you already made.",
    "With Akuru, you can turn old FM Abhaya text into Unicode, check the result and paste it into the document you’re working on.",
  ],
} as const;

interface ProductDetails {
  id: string;
  name: string;
  tagline: string;
  body: string;
  chips: readonly string[];
}

export type Product = ProductDetails &
  (
    | { status: "live"; statusLabel: string; href: string; cta: string }
    | { status: "development"; statusLabel: string }
  );

export const PRODUCTS: readonly Product[] = [
  {
    id: "ledger",
    name: "Glaux Ledger",
    status: "live",
    statusLabel: "Live",
    tagline: "A cash book in English and Sinhala",
    body: "Record money in and out on your phone. Track unpaid bills, mark them paid when the money arrives and check your daily cash count against the sales and expenses you recorded.",
    chips: ["Sales and expenses", "Unpaid bills", "Daily cash counts"],
    href: LEDGER_URL,
    cta: HERO.primaryCta,
  },
  {
    id: "akuru",
    name: "Glaux Akuru",
    status: "live",
    statusLabel: "Live",
    tagline: "Sinhala typing and text repair for Windows",
    body: "Type in Singlish or Wijesekara, fix broken Sinhala text and convert between FM Abhaya and Unicode for free. Pro adds Word document conversion, clipboard shortcuts and direct typing in compatible apps.",
    chips: ["Singlish and Wijesekara", "FM Abhaya ↔ Unicode", "Offline editing"],
    href: AKURU_PATH,
    cta: HERO.secondaryCta,
  },
  {
    id: "markets",
    name: "Glaux Markets",
    status: "development",
    statusLabel: "Development ongoing",
    tagline: "Understanding market volatility",
    body: "We’re developing a way to estimate how much an asset’s price might move over the next five trading sessions, without predicting which way it will go.",
    chips: ["Volatility estimates", "Changing market conditions"],
  },
] as const;

export const PRINCIPLES = [
  {
    index: "01",
    title: "Familiar",
    body: "Ledger starts with two choices: money in or money out. Choose English or Sinhala and name your own categories.",
  },
  {
    index: "02",
    title: "Flexible",
    body: "Type in Singlish or use the Wijesekara keyboard. Akuru lets you choose the layout you already know.",
  },
  {
    index: "03",
    title: "Portable",
    body: "Send your accountant a PDF cash flow report or export your Ledger entries as a CSV file for a spreadsheet.",
  },
  {
    index: "04",
    title: "Reversible",
    body: "When Akuru Pro converts a Word document, it saves a new copy. You can always go back to the original.",
  },
] as const;

export const CODA = "A good tool saves you a step without taking away a choice.";

export const DISCLAIMER =
  "Information about Glaux Markets is not financial, investment or trading advice, or a recommendation to buy or sell any asset.";
