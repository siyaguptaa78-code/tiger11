import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SportsSidebar from "@/components/SportsSidebar";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "Grand Slam Differences: Wimbledon, US, French, Australian",
  description: "Grand Slam differences made simple: compare surfaces, months, balls, line calls and roofs at all four majors, and see how each one plays.",
  alternates: {
    canonical: "/grand-slam-differences/",
  },
  openGraph: {
    title: "Grand Slam Differences: Wimbledon, US, French, Australian",
    description: "Grand Slam differences made simple: compare surfaces, months, balls, line calls and roofs at all four majors, and see how each one plays.",
    url: "https://tiger365play.com/grand-slam-differences/",
    siteName: "Tiger365 Play",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grand Slam Differences: Wimbledon, US, French, Australian",
    description: "Grand Slam differences made simple: compare surfaces, months, balls, line calls and roofs at all four majors, and see how each one plays.",
  },
};

const faqs = [
  {
    q: "Which Grand Slam is the oldest?",
    a: "Wimbledon is the oldest Grand Slam. It was first held in 1877, four years before the first US championships.",
  },
  {
    q: "Which Grand Slam is the hardest to win?",
    a: "No official measure exists. The answer depends on a player's style: a big server may find clay hardest, while a baseline grinder may struggle more on grass.",
  },
  {
    q: "What is a Calendar Grand Slam?",
    a: "A Calendar Grand Slam means winning all four majors in the same year. In singles, Don Budge, Maureen Connolly, Rod Laver, Margaret Court and Steffi Graf have done it.",
  },
  {
    q: "What is a Career Grand Slam?",
    a: "A Career Grand Slam means winning each of the four majors at least once, in any years. It is different from holding all four in one season.",
  },
  {
    q: "Why is the French Open also called Roland-Garros?",
    a: "The tournament takes the name of its venue, Stade Roland-Garros. The stadium honours Roland Garros, a French aviator.",
  },
];

export default function GrandSlamDifferencesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Grand Slam Differences: Wimbledon vs US Open vs French Open vs Australian Open",
    description: "Grand Slam differences made simple: compare surfaces, months, balls, line calls and roofs at all four majors, and see how each one plays.",
    author: {
      "@type": "Organization",
      name: "Tiger365 Play Sports Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Tiger365 Play",
      logo: {
        "@type": "ImageObject",
        url: "https://tiger-exchange247.com/wp-content/uploads/2022/11/logo-text-1024x179.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://tiger365play.com/grand-slam-differences/",
    },
  };

  return (
    <div className="main-wrapper">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Navbar />
      <WhatsAppFloat />

      <div className="layout-body-wrapper">
        <SportsSidebar />

        <div className="layout-content-area">
          <div className="live-ticker-banner">
            <span className="ticker-badge">TENNIS MAJORS</span>
            <span className="ticker-text">
              Grand Slam Differences: Wimbledon vs US Open vs French Open vs Australian Open Compared
            </span>
          </div>

          <article className={styles.articleWrapper}>
            <div className={styles.articleBody}>
              <h1 className={styles.h1}>
                Grand Slam Differences: Wimbledon vs US Open vs French Open vs Australian Open
              </h1>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Key Takeaways</div>
                <ul className={styles.ruleList} style={{ marginBottom: 0 }}>
                  <li>
                    The main Grand Slam differences are surface and season: Australian Open (hard, January), French Open (clay, May to June), Wimbledon (grass, June to July) and US Open (hard, August to September).
                  </li>
                  <li>
                    Clay generally slows the ball and grass keeps it low. Hard courts usually sit between the two.
                  </li>
                  <li>
                    In 2026, the French Open was the only major that still used human line judges.
                  </li>
                  <li>
                    All four use a 10-point tie-break at 6–6 in the deciding set.
                  </li>
                  <li>
                    Wimbledon is the oldest and has an all-white clothing rule.
                  </li>
                </ul>
              </div>

              <p className={styles.paragraph}>
                The biggest Grand Slam differences are the court surface, the time of year and the host city. The Australian Open and US Open are played on hard courts, the French Open on red clay and Wimbledon on grass. Those surfaces change how high the ball bounces, how long rallies last and which players thrive.
              </p>

              <p className={styles.paragraph}>
                The match format is largely shared: men&apos;s singles is best of five sets and women&apos;s singles is best of three. If games, sets or deuce are new to you, start with{" "}
                <Link
                  href="/tennis-scoring-system-explained-points-games-sets-tiebreak/"
                  className={styles.linkText}
                >
                  how tennis points, games and sets are scored
                </Link>.
              </p>

              <h2 className={styles.h2}>What are the main Grand Slam differences at a glance?</h2>
              <p className={styles.paragraph}>
                The Australian Open, French Open, Wimbledon and US Open differ most in surface, month and city. The calendar runs Melbourne, Paris, London, then New York.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Tournament</th>
                      <th>City and surface</th>
                      <th>2027 dates</th>
                      <th>First held</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Australian Open</strong></td>
                      <td>Melbourne, hard</td>
                      <td>17 to 31 January</td>
                      <td>1905</td>
                    </tr>
                    <tr>
                      <td><strong>French Open</strong></td>
                      <td>Paris, clay</td>
                      <td>23 May to 6 June</td>
                      <td>1891</td>
                    </tr>
                    <tr>
                      <td><strong>Wimbledon</strong></td>
                      <td>London, grass</td>
                      <td>28 June to 11 July</td>
                      <td>1877</td>
                    </tr>
                    <tr>
                      <td><strong>US Open</strong></td>
                      <td>New York, hard</td>
                      <td>29 August to 12 September</td>
                      <td>1881</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                <em>Dates are for the main draw, as of December 2026.</em>
              </p>

              <h2 className={styles.h2}>How does each court surface change the game?</h2>
              <p className={styles.paragraph}>
                Clay at the French Open generally gives slower play and a higher bounce, while grass at Wimbledon gives a lower, skidding bounce. The hard courts at the Australian Open and US Open usually play between those two. Speed also shifts with weather, balls and court preparation.
              </p>

              {/* Four Surfaces Infographic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/grand-slam-surfaces-comparison.jpg"
                  alt="Tennis Courts at the Four Grand Slams infographic comparing Hard, Clay, and Grass surfaces"
                  width={1252}
                  height={1017}
                  className={styles.articleImage}
                  priority
                />
                <p className={styles.imageCaption}>
                  Court surface overview across the four majors: bounce profile, pace of play, and dominant tactical traits.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>French Open: clay</div>
                <p style={{ margin: 0 }}>
                  Roland-Garros rewards patience, fitness and heavy topspin. Players slide into shots, and the ball leaves a mark that officials can check.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Wimbledon: grass</div>
                <p style={{ margin: 0 }}>
                  Grass favours a strong serve, quick reactions and comfort at the net. Long baseline rallies still happen, so serve-and-volley is no longer the only way to win.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Australian Open and US Open: hard courts</div>
                <p style={{ margin: 0 }}>
                  Hard courts give a more predictable bounce and suit all-round players. The two events are not identical: they use different court suppliers, balls and conditions.
                </p>
              </div>

              <h2 className={styles.h2}>Which balls, line calls and roofs does each major use?</h2>
              <p className={styles.paragraph}>
                The four majors do not share one ball supplier, and the French Open handled line calls differently from the other three in 2026. All four have at least two main courts with retractable roofs.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Tournament</th>
                      <th>Ball brand</th>
                      <th>Line calls (2026)</th>
                      <th>Roofed show courts</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Australian Open</strong></td>
                      <td>Dunlop</td>
                      <td>Electronic</td>
                      <td>3</td>
                    </tr>
                    <tr>
                      <td><strong>French Open</strong></td>
                      <td>Wilson</td>
                      <td>Line judges</td>
                      <td>2</td>
                    </tr>
                    <tr>
                      <td><strong>Wimbledon</strong></td>
                      <td>Slazenger</td>
                      <td>Electronic</td>
                      <td>2</td>
                    </tr>
                    <tr>
                      <td><strong>US Open</strong></td>
                      <td>Wilson</td>
                      <td>Electronic</td>
                      <td>2</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                French Open director Amélie Mauresmo said in June 2026 that electronic calling was not fully reliable on clay, and{" "}
                <a
                  href="https://www.espn.com/tennis/story/_/id/48937610/french-open-backs-human-calls-ruud-line-controversy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkText}
                >
                  left 2027 open
                </a>
                . Football fans will know a similar argument from{" "}
                <Link
                  href="/var-in-football-how-it-works-controversies/"
                  className={styles.linkText}
                >
                  how VAR decisions cause controversy
                </Link>.
              </p>

              {/* Clay Ball Mark Diagram */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/clay-court-ball-mark.jpg"
                  alt="Ball Mark on a Red Clay Tennis Court diagram showing indentation next to the white baseline"
                  width={1263}
                  height={1020}
                  className={styles.articleImage}
                />
                <p className={styles.imageCaption}>
                  Why clay calls work differently: the tennis ball leaves a physical indentation beside the line for officials to inspect.
                </p>
              </div>

              <h2 className={styles.h2}>Are the match rules the same at all four Grand Slams?</h2>
              <p className={styles.paragraph}>
                The Australian Open, French Open, Wimbledon and US Open share the core singles format. Since 2022,{" "}
                <a
                  href="https://ausopen.com/articles/news/grand-slams-jointly-adopt-10-point-final-set-tiebreak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkText}
                >
                  a deciding set at 6–6 goes to a 10-point tie-break
                </a>{" "}
                at every major. The winner needs at least 10 points and a two-point lead.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Rule</th>
                      <th>At all four majors</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Men&apos;s singles</strong></td>
                      <td>Best of five sets</td>
                    </tr>
                    <tr>
                      <td><strong>Women&apos;s singles</strong></td>
                      <td>Best of three sets</td>
                    </tr>
                    <tr>
                      <td><strong>Singles draw</strong></td>
                      <td>128 players</td>
                    </tr>
                    <tr>
                      <td><strong>Deciding set at 6–6</strong></td>
                      <td>10-point tie-break</td>
                    </tr>
                    <tr>
                      <td><strong>Champion&apos;s ranking points</strong></td>
                      <td>2,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                Every round is knockout, so one defeat ends a singles run. That is different from{" "}
                <Link
                  href="/champions-league-format-explained-league-phase-knockouts/"
                  className={styles.linkText}
                >
                  the Champions League league phase and knockouts
                </Link>
                , where a team can lose early and still advance.
              </p>

              <h2 className={styles.h2}>What makes the atmosphere different at each tournament?</h2>
              <p className={styles.paragraph}>
                Wimbledon is the most formal of the four majors, with an all-white clothing rule for players. The US Open is known for loud crowds and late night sessions in New York. The Australian Open is played in the southern summer, where heat can affect matches, and the French Open is closely tied to its red clay and Parisian crowds.
              </p>

              <h2 className={styles.h2}>Who won the four Grand Slams in 2026?</h2>
              <p className={styles.paragraph}>
                Alexander Zverev and Elena Rybakina each won two Grand Slam singles titles in 2026. Zverev took the French Open and US Open, while Rybakina took the Australian Open and US Open.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Tournament</th>
                      <th>Men&apos;s champion</th>
                      <th>Women&apos;s champion</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Australian Open</strong></td>
                      <td>Carlos Alcaraz</td>
                      <td>Elena Rybakina</td>
                    </tr>
                    <tr>
                      <td><strong>French Open</strong></td>
                      <td>Alexander Zverev</td>
                      <td>Mirra Andreeva</td>
                    </tr>
                    <tr>
                      <td><strong>Wimbledon</strong></td>
                      <td>Jannik Sinner</td>
                      <td>Linda Nosková</td>
                    </tr>
                    <tr>
                      <td><strong>US Open</strong></td>
                      <td>Alexander Zverev</td>
                      <td>Elena Rybakina</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                <em>As of December 2026.</em>
              </p>

              <h2 className={styles.h2}>What do fans often get wrong about the majors?</h2>
              <p className={styles.paragraph}>
                While comparing tournament conditions and match formats, some fans also explore an{" "}
                <Link href="/" className={styles.linkText}>
                  Online betting id
                </Link>{" "}
                to follow tennis matches and betting-related updates. Fans often assume that the four Grand Slams are identical apart from the city. These are the usual mix-ups:
              </p>

              <ul className={styles.ruleList}>
                <li>
                  <strong>&ldquo;Both hard-court majors play the same.&rdquo;</strong> The Australian Open and US Open differ in balls, court supplier and weather.
                </li>
                <li>
                  <strong>&ldquo;Deciding sets can go on forever.&rdquo;</strong> All four majors now end them with a 10-point tie-break.
                </li>
                <li>
                  <strong>&ldquo;Hawk-Eye decides every call everywhere.&rdquo;</strong> The French Open still used line judges and ball marks in 2026.
                </li>
                <li>
                  <strong>&ldquo;The US Open is the last major because it is the newest.&rdquo;</strong> It is last in the calendar, but it is older than the French and Australian events.
                </li>
              </ul>

              {/* FAQs Section */}
              <div className={styles.faqSection}>
                <h2 className={styles.h2}>Frequently Asked Questions</h2>
                {faqs.map((faq, index) => (
                  <div key={index} className={styles.faqItem}>
                    <div className={styles.faqQuestion}>{faq.q}</div>
                    <div className={styles.faqAnswer}>{faq.a}</div>
                  </div>
                ))}
              </div>

              <h2 className={styles.h2}>Sources</h2>
              <ul className={styles.ruleList}>
                <li>
                  Australian Open,{" "}
                  <a
                    href="https://ausopen.com/articles/news/grand-slams-jointly-adopt-10-point-final-set-tiebreak"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    Grand Slams adopt 10-point final-set tie-break
                  </a>
                  , accessed December 2026.
                </li>
                <li>
                  ESPN, French Open line-calling decision, June 2026, accessed December 2026.
                </li>
                <li>
                  Tennis Majors, ATP and WTA 2027 calendars, accessed December 2026.
                </li>
                <li>
                  Wikipedia, 2026 ATP Tour and French Open pages, accessed December 2026.
                </li>
                <li>
                  Sports Foundation, Grand Slam winners list, accessed December 2026.
                </li>
                <li>
                  Global Tennis News, balls used at major tournaments, accessed December 2026.
                </li>
              </ul>
            </div>
          </article>

          <Footer />
        </div>
      </div>
    </div>
  );
}
