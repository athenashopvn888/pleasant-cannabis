import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import pageStyles from "../resources.module.css";
import styles from "./article.module.css";

const TITLE = "What Is a Sherlock Pipe? The Glass With a Detective's Curve";
const CANONICAL = "https://www.pleasantcannabis.ca/resources/what-is-a-sherlock-pipe";
const DESCRIPTION =
  "The sherlock looks like it was designed by a set dresser: long neck, a deep swoop, a bowl hanging low like a question mark.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Pleasant Cannabis` },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  mainEntityOfPage: CANONICAL,
  url: CANONICAL,
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  author: { "@type": "Organization", name: "Pleasant Cannabis" },
  publisher: { "@type": "Organization", name: "Pleasant Cannabis" },
  description: DESCRIPTION,
};

export default function WhatIsASherlockPipePage() {
  return (
    <main className={pageStyles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <article>
        <header className={pageStyles.hero}>
          <div className={pageStyles.wrap}>
            <h1>{TITLE}</h1>
            <p className={styles.checked}>Last checked: 2026-12-02</p>
          </div>
        </header>
        <div className={pageStyles.body}>
          <div className={styles.prose}>
            <p>
              Some glass pieces look like they were designed by an engineer. The sherlock looks like it was designed by a set dresser. Long neck, a deep swoop, a bowl hanging low like a question mark. It&apos;s the hand pipe people point at on a shelf and ask about. So <strong>what is a sherlock pipe</strong>, where did the name come from, and how is it different from the plain spoon next to it? Pleasant Cannabis reads the fine print with you: shape, name, handling and care. For adults 19+. Hardware only, no claims about what goes in the bowl.
            </p>

            <h2>What is a sherlock pipe?</h2>
            <p>
              A sherlock pipe is a hand pipe with a signature swooping shape, named for the curved pipe a famous fictional detective is shown with. Leafly&apos;s glass pipe guide describes the shape as curving down from the mouthpiece, then up into the base of the bowl.
            </p>
            <p>The parts are the same as any hand pipe:</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Part</th>
                    <th>Where it sits on a sherlock</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Bowl</td>
                    <td>Low on the front, at the bottom of the curve</td>
                  </tr>
                  <tr>
                    <td>Neck (stem)</td>
                    <td>Long and bent, the signature swoop</td>
                  </tr>
                  <tr>
                    <td>Mouthpiece</td>
                    <td>At the top end of the curve</td>
                  </tr>
                  <tr>
                    <td>Carb</td>
                    <td>A small side hole, usually near the bowl</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              That&apos;s the whole anatomy. It&apos;s not a different kind of glass or a different way of using a pipe. A sherlock pipe is a shape.
            </p>

            <h2>Why is it called a sherlock pipe?</h2>
            <p>
              It&apos;s called a sherlock pipe because the shape is based on the curved pipe tied to stage portrayals of Sherlock Holmes. This is where the fine print gets fun.
            </p>
            <p>
              According to Wikipedia&apos;s entry on pipes, Arthur Conan Doyle&apos;s stories describe the detective with several kinds of pipe, and the books&apos; famous illustrator, Sidney Paget, only drew him with straight ones. The curved look grew out of the theatre. Actor William Gillette played Holmes on stage with a curved pipe, and the bend let him hold it without covering his mouth while he delivered his lines. Leafly adds that the glass sherlock is based on the curved calabash style that became popular with actors playing the detective.
            </p>
            <p>
              So the next time somebody tells you the curve is &quot;straight out of the books,&quot; you can politely point at the illustrations: the books&apos; famous artist drew straight pipes.
            </p>

            <h2>Sherlock pipe vs spoon pipe, what&apos;s the difference?</h2>
            <p>
              The difference is the neck: a sherlock pipe has a long, curved neck with the bowl hanging low, while a spoon pipe has a short, fairly straight body with the bowl on top. Everything else (bowl, carb, mouthpiece) works the same way.
            </p>
            <p>Side by side:</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>Sherlock pipe</th>
                    <th>Spoon pipe</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Silhouette</td>
                    <td>Long curve, bowl low at the front</td>
                    <td>Short, flatter, bowl on top</td>
                  </tr>
                  <tr>
                    <td>Length</td>
                    <td>Usually longer</td>
                    <td>Usually more compact</td>
                  </tr>
                  <tr>
                    <td>Bowl size</td>
                    <td>Often not much bigger than a spoon&apos;s</td>
                    <td>Small to medium</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Neither is better. It comes down to how it feels in your hand.</p>

            <h2>What is a sherlock bubbler?</h2>
            <p>
              A sherlock bubbler is the same curved shape with a small water chamber built into the body. The curve stays; the water section is the extra. If water pieces are the part you&apos;re curious about, our explainer on <Link href="/resources/what-is-a-bubbler-pipe">what a bubbler pipe is</Link> covers how they work and how to handle the water. This page sticks to the dry sherlock.
            </p>

            <h2>How do you hold and set down a sherlock pipe?</h2>
            <p>
              You hold a sherlock pipe by the curve of the neck, with the bowl resting in your fingers and your thumb free for the carb. The long neck is actually handy here: there&apos;s more glass to hold that sits away from the bowl.
            </p>
            <p>A short self-check before you set it down:</p>
            <ol>
              <li>
                <strong>Is the bowl empty or cooled?</strong>
                {" Don't put a warm bowl down on anything that can scorch."}
              </li>
              <li>
                <strong>Will it stay put?</strong> Some sherlocks are shaped so the bowl sits flat. Others want to roll. If yours rocks, lay it on its side.
              </li>
              <li>
                <strong>Is the surface soft?</strong> A folded cloth or a silicone mat beats glass on stone.
              </li>
              <li>
                <strong>Is it out of the way?</strong> Not on the edge of a table, not where an elbow or a pet can knock it.
              </li>
            </ol>
            <p>
              The curve that makes a sherlock pipe look good is also the part that sticks out. Treat the neck like the fragile bit it is.
            </p>

            <h2>Sherlock pipe care in five lines</h2>
            <ul>
              <li>
                <strong>Tap ash out gently</strong>, against your palm, never on a hard edge.
              </li>
              <li>
                <strong>Clear the carb</strong> with a pipe cleaner when you see build-up.
              </li>
              <li>
                <strong>Use a flexible cleaner for the curve.</strong>
                {" A straight brush won't follow the bend."}
              </li>
              <li>
                <strong>Let it cool before rinsing.</strong>
                {" Warm glass and cold water don't mix."}
              </li>
              <li>
                <strong>Store it padded</strong>, in a case or pouch, away from children and pets.
              </li>
            </ul>

            <h2>Sherlock pipe: quick answers</h2>
            <ul>
              <li>
                <strong>What is a sherlock pipe, in one line?</strong> A hand pipe with a long, curved neck and a low-hanging bowl.
              </li>
              <li>
                <strong>Is it named after the books?</strong>
                {" It's named for the detective. The curved look is tied to stage portrayals; the books' illustrator drew straight pipes."}
              </li>
              <li>
                <strong>Does a sherlock use water?</strong> Not the standard one. The water version is a sherlock bubbler.
              </li>
              <li>
                <strong>Is it hard to clean?</strong>
                {" The curve takes a flexible cleaner. Otherwise, it's a hand pipe."}
              </li>
            </ul>

            <h2>Bring your glass questions to Mt Pleasant</h2>
            <p>
              Now you know what is a sherlock pipe, where the name comes from, and how to keep one in one piece. Want to talk shapes before you pick one? Stop by Pleasant Cannabis at 758 Mt Pleasant Rd, near Mt Pleasant Rd and Eglinton Ave E, about 750 to 800 m from Eglinton Station. We&apos;ll read the fine print with you. Adults 19+ only.
            </p>
            <p>Bring government-issued photo ID.</p>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
