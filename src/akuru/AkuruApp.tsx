import { useState } from "react";
import Footer from "../components/Footer";
import SiteHeader from "../components/SiteHeader";
import type { HeaderAction, HeaderLink } from "../components/SiteHeader";
import { AKURU_PATH, CONTACT_EMAIL } from "../lib/brand";
import { useSmoothAnchors } from "../lib/scrollTo";
import {
  FIXES,
  FREE_FEATURES,
  PLANS,
  QUESTIONS,
  TRIAL_DAYS,
  WHATSAPP,
  steps,
  type Specimen,
} from "./content";
import { downloadUrl, fileSize, releaseDate, useRelease } from "./release";

const onWindows = /Windows/i.test(navigator.userAgent);
const lkr = (amount: number) => `LKR ${amount.toLocaleString("en-US")}`;

const LINKS: readonly HeaderLink[] = [
  { href: "#fixes", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#install", label: "Install" },
  { href: "#questions", label: "FAQ" },
  { href: "#support", label: "Support" },
];
const ACTION: HeaderAction = { href: "/#products", label: "All products" };
const whatsappUrl = `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;

function DownloadIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 2.5v8m0 0-3.2-3.2M8 10.5l3.2-3.2M3 13.5h10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WindowsNote() {
  const [status, setStatus] = useState("");
  const address = `useglaux.com${AKURU_PATH}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`https://${address}`);
      setStatus("Link copied.");
    } catch {
      setStatus("Select and copy the address above.");
    }
  }

  return (
    <div className="akuru-download__note">
      <p>
        This download is for Windows PCs. Open <strong>{address}</strong> on your PC.
      </p>
      {navigator.clipboard && (
        <button type="button" onClick={() => void copyLink()}>
          Copy page link
        </button>
      )}
      <span role="status">{status}</span>
    </div>
  );
}

function Sample({ specimen, wrong }: { specimen: Specimen; wrong?: boolean }) {
  const className = `akuru-sample${wrong ? " akuru-sample--wrong" : ""}`;
  return specimen.sinhala ? (
    <span className={`${className} akuru-si`} lang="si">
      {specimen.text}
    </span>
  ) : (
    <code className={className}>{specimen.text}</code>
  );
}

function SinhalaDemo({ onError }: { onError: () => void }) {
  return (
    <figure className="akuru-demo akuru-si" id="demo" lang="si">
      <figcaption id="demo-title">Glaux Akuru භාවිත කරන හැටි සිංහලෙන් බලන්න</figcaption>
      <video
        aria-labelledby="demo-title"
        aria-describedby="demo-steps"
        src="/akuru/demo.mp4"
        controls
        playsInline
        muted
        preload="metadata"
        width={1280}
        height={720}
        onError={onError}
      >
        වීඩියෝව වෙනුවට පහත උදාහරණ කියවන්න.
      </video>
      <p id="demo-steps">
        Converter වෙත FM අකුරු පිටපත් කර Unicode වලට හරවන්න. අකුරු නිවැරදිව බැඳී නැත්නම් Doctor
        පෙන්වන වෙනස්කම් පරීක්ෂා කරන්න. අලුතින් ටයිප් කිරීමට Singlish හෝ විජේසේකර තෝරන්න.
      </p>
    </figure>
  );
}

function SectionHead({
  id,
  eyebrow,
  title,
  lead,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="section__head section__head--split">
      <p className="eyebrow">
        <span className="dot" aria-hidden="true" />
        {eyebrow}
      </p>
      <div className="section__intro">
        <h2 id={id} className="section__title">
          {title}
        </h2>
        {lead && <p className="section__lead">{lead}</p>}
      </div>
    </div>
  );
}

export default function AkuruApp() {
  useSmoothAnchors();
  const release = useRelease();
  const { setup, portable } = release.files;
  const [showDemo, setShowDemo] = useState(import.meta.env.AKURU_DEMO);

  return (
    <>
      <a className="skip-link" href="#akuru-content">
        Skip to content
      </a>
      <SiteHeader brandHref="/" links={LINKS} action={ACTION} />

      <main id="akuru-content" tabIndex={-1}>
        <section className="akuru-hero shell" aria-labelledby="akuru-title">
          <div className="akuru-hero__copy">
            <p className="akuru-hero__product">
              <img src="/akuru/icon.svg" alt="" width={44} height={44} />
              <span>
                Glaux Akuru
                <small>Free editor · {TRIAL_DAYS}-day Pro trial</small>
              </span>
            </p>
            <h1 id="akuru-title" className="akuru-hero__title">
              Sinhala, typed right.
            </h1>
            <p className="akuru-hero__si akuru-si" lang="si">
              සිංහල, නිවැරදිව.
            </p>
            <p className="akuru-hero__lead">
              Type in Singlish or Wijesekara, fix broken Sinhala text and convert between FM Abhaya
              and Unicode. All three work offline for free.
            </p>
          </div>

          <div className="akuru-download">
            <a className="btn" href={downloadUrl(setup)} aria-describedby="installer-spec">
              <DownloadIcon />
              Download for Windows
            </a>
            <p className="akuru-download__spec" id="installer-spec">
              <span>Version {release.version}</span> · {fileSize(setup)}
              <br />
              Windows 10 or 11 · 64-bit
            </p>
            <div className="akuru-links">
              <a className="link-arrow link-arrow--lead" href={showDemo ? "#demo" : "#fixes"}>
                {showDemo ? (
                  <>
                    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
                      <path d="M1 1L11 7 1 13Z" fill="currentColor" />
                    </svg>
                    Watch demo
                  </>
                ) : (
                  "See examples"
                )}
              </a>
              <a className="link-arrow" href="#install">
                Install guide
              </a>
              <a className="link-arrow" href={downloadUrl(portable)}>
                Portable app
              </a>
            </div>
            {!onWindows && <WindowsNote />}
          </div>

          <figure className="akuru-shot">
            <div className="akuru-shot__frame">
              <div className="akuru-shot__bar" aria-hidden="true">
                <img src="/akuru/icon.svg" alt="" width={14} height={14} />
                Glaux Akuru
                <svg
                  className="akuru-shot__controls"
                  width="96"
                  height="10"
                  viewBox="0 0 96 10"
                  fill="none"
                >
                  <path
                    d="M4 5h10M41 1h8v8h-8zM82 1l8 8m0-8-8 8"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
              </div>
              <img
                src="/akuru/editor.webp"
                width={1600}
                height={1013}
                fetchPriority="high"
                alt="The Glaux Akuru editor with a shop notice typed in Sinhala from Singlish, and word suggestions above the text."
              />
            </div>
            <figcaption>
              <code>heta udhei 8 ta kadei arinavaa</code>
              <span className="akuru-shot__result">
                <span aria-hidden="true">→</span>
                <span className="sr-only">becomes</span>
                <span className="akuru-si" lang="si">
                  හෙට උදේ 8 ට කඩේ අරිනවා
                </span>
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="section shell" id="fixes" aria-labelledby="fixes-title">
          <SectionHead
            id="fixes-title"
            eyebrow="How it works"
            title="From a message to a whole document."
          />
          <div className="akuru-walkthrough">
            {showDemo && <SinhalaDemo onError={() => setShowDemo(false)} />}
            <ol className="akuru-fixes">
              {FIXES.map((fix) => (
                <li className="akuru-fix" key={fix.title}>
                  <h3 className="akuru-fix__title">
                    {fix.title} <span>{fix.plan}</span>
                  </h3>
                  <p className="akuru-fix__specimen">
                    <span className="sr-only">Before: </span>
                    <Sample specimen={fix.before} wrong={fix.broken} />
                    <span className="akuru-fix__after">
                      <span className="akuru-fix__arrow" aria-hidden="true">
                        →
                      </span>
                      <span className="sr-only">After: </span>
                      <Sample specimen={fix.after} />
                    </span>
                  </p>
                  <p className="akuru-fix__body">{fix.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section shell" id="pricing" aria-labelledby="pricing-title">
          <SectionHead
            id="pricing-title"
            eyebrow="Pricing"
            title="Free for typing, text repair and conversion."
            lead={`Your first ${TRIAL_DAYS} days include Pro at no charge. After that, keep using the free tools or get a key for Word files, clipboard shortcuts and direct typing in compatible apps.`}
          />
          <ul className="akuru-plans">
            <li className="akuru-plan">
              <h3>
                Free <span className="akuru-plan__pcs">No key needed</span>
              </h3>
              <p className="akuru-plan__price">LKR 0</p>
              <p className="akuru-plan__note">Also available after the trial</p>
              <ul>
                {FREE_FEATURES.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </li>
            {PLANS.map((plan) => (
              <li className="akuru-plan" key={plan.name}>
                <h3>
                  {plan.name} <span className="akuru-plan__pcs">{plan.pcs}</span>
                </h3>
                <p className="akuru-plan__price">
                  {lkr(plan.month)}
                  <small> a month</small>
                </p>
                <p className="akuru-plan__note">or {lkr(plan.year)} a year</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="akuru-extras">
            <div className="akuru-info">
              <h3>Buying Pro or Shop</h3>
              <p>
                These prices apply to new purchases and renewals. If your app shows a different
                amount, update Akuru before paying. Your current key keeps its expiry date.
              </p>
              <p>
                Bank transfer only. Open Glaux Akuru Pro, choose a plan and term, and use the bank
                details shown there. Select Send on WhatsApp to open a draft. Check the PC code,
                manually attach your receipt and send the message. For Shop, include each PC’s code.
              </p>
              <p>When you receive a key, paste it into the Pro page and choose Activate.</p>
              <a className="link-arrow" href={whatsappUrl}>
                WhatsApp {WHATSAPP}
              </a>
            </div>
            <div className="akuru-info akuru-si" lang="si">
              <h3>Pro හෝ Shop මිලදී ගන්නේ කොහොමද?</h3>
              <p>
                දින {TRIAL_DAYS}ක් නොමිලේ Pro අත්හදා බලන්න. ඉන් පසුවත් සිංහල ටයිප් කරන්නත් FM අකුරු
                Unicode වලට හරවන්නත් නොමිලේ පුළුවන්.
              </p>
              <p>
                මේ මිල ගණන් අලුතින් මිලදී ගැනීමටත් බලපත්‍ර අලුත් කිරීමටත් අදාළයි. වෙනත් මුදලක්
                පෙන්වනවා නම් ගෙවීමට පෙර Akuru යාවත්කාලීන කරන්න. දැනට ඇති බලපත්‍රයේ අවසන් දිනය වෙනස්
                වෙන්නේ නැහැ.
              </p>
              <p>
                ගෙවීම් බැංකු හුවමාරුවෙන් පමණයි. Pro පිටුවේ පෙන්වන ගිණුමට මුදල් යවන්න. WhatsApp
                පණිවිඩයේ PC කේතය පරීක්ෂා කර රිසිට්පතේ ඡායාරූපයක් ඔබම අමුණා යවන්න. ලැබෙන යතුර Pro
                පිටුවට ඇතුළත් කර Activate ඔබන්න.
              </p>
            </div>
          </div>
        </section>

        <section className="section shell" id="install" aria-labelledby="install-title">
          <SectionHead
            id="install-title"
            eyebrow="Install"
            title="Install Akuru on a Windows PC."
            lead="Choose the installer for Start menu and desktop shortcuts. To run Akuru from a folder or a USB stick without installing it, choose the portable version."
          />
          <ol className="akuru-steps">
            {steps(setup.name).map((step, index) => (
              <li className="akuru-step" key={step.title}>
                <span className="akuru-step__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="akuru-extras">
            <div className="akuru-info">
              <h3 className="akuru-si" lang="si">
                ස්ථාපනය කරන හැටි
              </h3>
              <p className="akuru-si" lang="si">
                Windows පරිගණකයෙන් Download for Windows ඔබන්න. ලැබෙන Setup ගොනුව විවෘත කරන්න. ආරක්ෂක
                අනතුරු ඇඟවීමක් පෙන්වුවහොත් නවතා සහාය ලබාගන්න. ස්ථාපනය කළ පසු Start මෙනුවෙන් Glaux
                Akuru විවෘත කර සිංහල තෝරන්න.
              </p>
              <a className="link-arrow" href={downloadUrl(setup)}>
                Download installer · {fileSize(setup)}
              </a>
              <a className="link-arrow" href={downloadUrl(portable)}>
                Download portable · {fileSize(portable)}
              </a>
            </div>
            <dl className="akuru-specs">
              <div>
                <dt>Windows</dt>
                <dd>10 or 11, 64-bit</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>
                  English or{" "}
                  <span className="akuru-si" lang="si">
                    සිංහල
                  </span>
                </dd>
              </div>
              <div>
                <dt>Updates</dt>
                <dd>Automatic by default. Change in Settings → Updates.</dd>
              </div>
              <div>
                <dt>Version</dt>
                <dd>
                  {release.version}, {releaseDate(release)}
                </dd>
              </div>
            </dl>
          </div>

          <details className="akuru-checksums">
            <summary>Check the files (SHA-256)</summary>
            <p>
              In PowerShell, run <code>Get-FileHash .\{setup.name}</code> in the download folder.
              For the portable app, substitute its file name. If the hash differs from the one
              below, don’t open the file. <a href="#support">Contact support</a>.
            </p>
            <dl>
              {[setup, portable].map((file) => (
                <div key={file.name}>
                  <dt>{file.name}</dt>
                  <dd>
                    <code>{file.sha256.toUpperCase()}</code>
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        </section>

        <section className="section shell" id="questions" aria-labelledby="faq-title">
          <SectionHead id="faq-title" eyebrow="FAQ" title="Common questions." />
          <div className="akuru-faq">
            {QUESTIONS.map((item) => (
              <details className="akuru-faq__item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section shell" id="support" aria-labelledby="support-title">
          <SectionHead
            id="support-title"
            eyebrow="Support"
            title="Need help with Akuru?"
            lead="Press F1 for the guide in Sinhala or English. For help with an error, send your Akuru version, Windows version and what happened. Leave out customer documents and private text."
          />
          <div className="akuru-extras">
            <p className="akuru-si" lang="si">
              සිංහලෙන් උපදෙස් බලන්න F1 ඔබන්න. උදව් අවශ්‍ය නම් ගැටලුව WhatsApp හෝ ඊමේල් මගින්
              දන්වන්න. ගනුදෙනුකරුවන්ගේ පෞද්ගලික තොරතුරු එවන්න එපා.
            </p>
            <div className="akuru-links">
              <a className="link-arrow link-arrow--lead" href={whatsappUrl}>
                WhatsApp {WHATSAPP}
              </a>
              <a className="link-arrow" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="compact" />
    </>
  );
}
