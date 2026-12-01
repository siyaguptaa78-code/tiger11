import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SportsSidebar from "@/components/SportsSidebar";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "Indian Super League (ISL) Guide: Teams, Format and Complete Winners History",
  description: "Complete guide to the Indian Super League (ISL): League Winners' Shield vs. ISL Cup playoff format, all 13 teams and stadiums, 2014–2025 winners history, and foreigner rules.",
  alternates: {
    canonical: "/indian-super-league-isl-guide-teams-format-winners/",
  },
  openGraph: {
    title: "Indian Super League (ISL) Guide: Teams, Format and Complete Winners History",
    description: "Complete guide to the Indian Super League (ISL): League Winners' Shield vs. ISL Cup playoff format, all 13 teams and stadiums, 2014–2025 winners history, and foreigner rules.",
    url: "https://tiger365play.com/indian-super-league-isl-guide-teams-format-winners/",
    siteName: "Tiger365 Play",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian Super League (ISL) Guide: Teams, Format and Complete Winners History",
    description: "Complete guide to the Indian Super League (ISL): League Winners' Shield vs. ISL Cup playoff format, all 13 teams and stadiums, 2014–2025 winners history, and foreigner rules.",
  },
};

const faqs = [
  {
    q: "Which team has the most number of titles in ISL?",
    a: "Mohun Bagan Super Giant holds the strongest record in ISL history with consecutive League Shield triumphs (2023-24 and 2024-25) and two ISL Cup titles (2022-23 as ATK Mohun Bagan and 2024-25). Additionally, its predecessor club ATK captured three ISL Cups. Among standalone identities, Mumbai City FC has won two League Shields and two ISL Cups.",
  },
  {
    q: "What is the difference between the ISL Shield and the ISL Cup?",
    a: "The ISL League Winners' Shield is awarded to the top-placed club at the conclusion of the double round-robin regular season, while the ISL Cup is awarded to the champion of the post-season six-team knockout playoffs.",
  },
  {
    q: "Do ISL clubs qualify for the AFC Champions League?",
    a: "Yes, subject to the Asian Football Confederation's domestic club competition rankings. Under the current continental cycle, the ISL League Shield winner earns direct entry into the AFC Champions League Two group stage, provided the club satisfies AFC licensing criteria.",
  },
  {
    q: "Does the Indian Super League have a relegation system?",
    a: "Not yet. While merit-based promotion from the I-League into the ISL began in the 2023-24 season, the AIFF roadmap allows an initial stabilization phase for newly promoted sides and existing clubs before full relegation takes effect.",
  },
  {
    q: "How many Indian players must be on the pitch during an ISL match?",
    a: "Because a maximum of four foreign players are permitted on the pitch at any moment in an eleven-a-side fixture, every ISL side must field at least seven Indian players on the field throughout the match.",
  },
  {
    q: "Why is an Online ID Betting account popular during the ISL knockout stage?",
    a: "Single-legged eliminators and two-legged semi-finals foster distinctive tactical dynamics—from cautious first-leg setups to relentless late pressing in return fixtures. Fans using an Online ID Betting account on Tiger365 analyze player availability, yellow card accumulations, and home-ground advantage before every kickoff.",
  },
];

export default function IslGuidePage() {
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
    headline: "Indian Super League (ISL) Guide: Teams, Format and Complete Winners History",
    description: "Everything about the Indian Super League (ISL): League Winners' Shield vs. ISL Cup format, I-League promotion, all 13 teams, 2014-2025 champions list, and foreign player rules.",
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
      "@id": "https://tiger365play.com/indian-super-league-isl-guide-teams-format-winners/",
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
            <span className="ticker-badge">INDIAN FOOTBALL</span>
            <span className="ticker-text">
              Indian Super League (ISL) Guide: 13 Clubs, League Shield vs. ISL Cup Playoffs &amp; Full Winners List (2014–2025)
            </span>
          </div>

          <article className={styles.articleWrapper}>
            <div className={styles.articleBody}>
              <h1 className={styles.h1}>
                Indian Super League (ISL) Guide: Teams, Format and Complete Winners History
              </h1>

              <p className={styles.paragraph}>
                Before the introduction of a merit-based promotion system from the I-League by the All India Football Federation (AIFF) ahead of the 2023-24 season, the ISL had operated as a franchise-based closed league without promotion or relegation since its inception in 2014.
              </p>

              <p className={styles.paragraph}>
                If you want to understand every dimension of India&apos;s premier football competition, you need to look beyond ninety-minute match results. The ISL combines a dual-trophy structure, high-stakes knockout playoffs, and continental qualification berths—rewarding both season-long consistency and knockout nerve. Whether you follow Indian football tactics, build fantasy lineups, or explore{" "}
                <Link href="/" className={styles.linkText}>
                  online id betting
                </Link>
                , grasping the league&apos;s structure adds context to every matchday.
              </p>

              {/* Infographic Banner */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/indian-super-league-isl-guide.jpg"
                  alt="Indian Super League (ISL) Guide Infographic showing trophy and club badges"
                  width={1024}
                  height={708}
                  className={styles.articleImage}
                  priority
                />
                <p className={styles.imageCaption}>
                  Indian Super League (ISL): Dual-trophy format, 13 participating clubs, champions history, and squad regulations.
                </p>
              </div>

              <h2 className={styles.h2}>Format of the Indian Super League</h2>
              <p className={styles.paragraph}>
                Unlike European leagues such as the{" "}
                <Link href="/how-premier-league-points-relegation-tie-breakers-work/" className={styles.linkText}>
                  Premier League
                </Link>
                , where finishing top on points crowns the sole national champion, the ISL awards major silverware across two distinct phases.
              </p>

              <h3 className={styles.h3}>1. The Regular League Stage (ISL League Winners&apos; Shield)</h3>
              <p className={styles.paragraph}>
                Every club faces every other opponent twice in a standard double round-robin format—once at home and once away. A win awards three points, a draw earns one point, and a defeat yields zero points.
              </p>
              <p className={styles.paragraph}>
                The club finishing first in the regular-season standings claims the <strong>ISL League Winners&apos; Shield</strong>, which was introduced in the 2019-20 season. It is India&apos;s premier league honour, guaranteeing top continental status in Asian club football and direct entry into the AFC Champions League Two group stage (subject to fulfilling AFC club licensing requirements).
              </p>
              <p className={styles.paragraph}>
                When clubs finish level on points, the League Winners&apos; Shield tiebreakers apply head-to-head points first, followed by head-to-head goal difference, head-to-head goals scored, overall{" "}
                <Link href="/goal-difference-and-league-table-calculator/" className={styles.linkText}>
                  goal difference
                </Link>
                , and total goals scored.
              </p>

              <h3 className={styles.h3}>2. The Knockout Playoffs (ISL Cup)</h3>
              <p className={styles.paragraph}>
                Alongside the regular-season race, the top six clubs advance to post-season playoffs for the prestigious <strong>ISL Cup</strong>:
              </p>
              <ul className={styles.ruleList}>
                <li>
                  <strong>Direct Semi-Final Qualifiers:</strong> The top two teams in the final regular-season standings bypass the opening knockout round and progress straight to the two-legged semi-finals.
                </li>
                <li>
                  <strong>Eliminator Round:</strong> Clubs finishing third through sixth contest single-legged knockouts—3rd hosts 6th while 4th hosts 5th.
                </li>
                <li>
                  <strong>Semi-Finals and Final:</strong> The two Eliminator winners face the top two seeds in two-legged semi-finals, with the aggregate winners meeting in the single-legged ISL Cup Final.
                </li>
              </ul>

              <p className={styles.paragraph}>
                This dual structure creates a fascinating tactical dilemma for managers: balancing squad rotation to chase the League Shield while peaking physically for spring knockout ties. Fans tracking matches on{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365
                </Link>{" "}
                frequently notice how clubs locked into third or fourth place shift focus toward resting starters for the single-leg Eliminators.
              </p>

              <h3 className={styles.h3}>3. Promotion from the I-League</h3>
              <p className={styles.paragraph}>
                Under the AIFF&apos;s national football roadmap, the I-League serves as India&apos;s second division. The I-League champion earns merit-based promotion into the ISL for the following season, provided the club passes AIFF and AFC Premier 1 licensing criteria. Through this pathway, Punjab FC entered the top flight in 2023-24, followed by Kolkata powerhouse Mohammedan Sporting Club in 2024-25.
              </p>

              <h2 className={styles.h2}>Teams Participating in the Indian Super League</h2>
              <p className={styles.paragraph}>
                The ISL unites modern corporate-backed clubs with century-old institutions deeply rooted in Indian football heritage. Altogether, 13 clubs compete across India&apos;s expanded top division:
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Club Name</th>
                      <th>Home City / State</th>
                      <th>Primary Home Stadium</th>
                      <th>Joined ISL</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Mohun Bagan Super Giant</strong></td>
                      <td>Kolkata, West Bengal</td>
                      <td>Vivekananda Yuba Bharati Krirangan</td>
                      <td>2020 (as ATK Mohun Bagan)</td>
                    </tr>
                    <tr>
                      <td><strong>East Bengal FC</strong></td>
                      <td>Kolkata, West Bengal</td>
                      <td>Vivekananda Yuba Bharati Krirangan</td>
                      <td>2020</td>
                    </tr>
                    <tr>
                      <td><strong>Mohammedan SC</strong></td>
                      <td>Kolkata, West Bengal</td>
                      <td>Kishore Bharati Krirangan</td>
                      <td>2024 (Promoted)</td>
                    </tr>
                    <tr>
                      <td><strong>Mumbai City FC</strong></td>
                      <td>Mumbai, Maharashtra</td>
                      <td>Mumbai Football Arena</td>
                      <td>2014</td>
                    </tr>
                    <tr>
                      <td><strong>FC Goa</strong></td>
                      <td>Margao, Goa</td>
                      <td>Pandit Jawaharlal Nehru Stadium</td>
                      <td>2014</td>
                    </tr>
                    <tr>
                      <td><strong>Kerala Blasters FC</strong></td>
                      <td>Kochi, Kerala</td>
                      <td>Jawaharlal Nehru Stadium</td>
                      <td>2014</td>
                    </tr>
                    <tr>
                      <td><strong>Bengaluru FC</strong></td>
                      <td>Bengaluru, Karnataka</td>
                      <td>Sree Kanteerava Stadium</td>
                      <td>2017</td>
                    </tr>
                    <tr>
                      <td><strong>Chennaiyin FC</strong></td>
                      <td>Chennai, Tamil Nadu</td>
                      <td>Jawaharlal Nehru Stadium</td>
                      <td>2014</td>
                    </tr>
                    <tr>
                      <td><strong>Odisha FC</strong></td>
                      <td>Bhubaneswar, Odisha</td>
                      <td>Kalinga Stadium</td>
                      <td>2019 (rebranded from Delhi Dynamos)</td>
                    </tr>
                    <tr>
                      <td><strong>NorthEast United FC</strong></td>
                      <td>Guwahati, Assam</td>
                      <td>Indira Gandhi Athletic Stadium</td>
                      <td>2014</td>
                    </tr>
                    <tr>
                      <td><strong>Jamshedpur FC</strong></td>
                      <td>Jamshedpur, Jharkhand</td>
                      <td>JRD Tata Sports Complex</td>
                      <td>2017</td>
                    </tr>
                    <tr>
                      <td><strong>Hyderabad FC</strong></td>
                      <td>Hyderabad, Telangana</td>
                      <td>G.M.C. Balayogi Athletic Stadium</td>
                      <td>2019</td>
                    </tr>
                    <tr>
                      <td><strong>Punjab FC</strong></td>
                      <td>Mohali / New Delhi</td>
                      <td>Jawaharlal Nehru Stadium (Delhi)</td>
                      <td>2023 (Promoted)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                With all three Kolkata giants—Mohun Bagan Super Giant, East Bengal FC, and Mohammedan SC—competing in the same tier, historic local derbies remain marquee highlights every season. Meanwhile, clubs such as Bengaluru FC, FC Goa, and Mumbai City FC have forged distinct tactical identities built on youth academies and structured possession play.
              </p>

              <h2 className={styles.h2}>List of ISL Champions (2014 to 2025)</h2>
              <p className={styles.paragraph}>
                Because the League Winners&apos; Shield was only introduced in 2019–20, earlier campaigns crowned a single champion via the ISL Cup Final. Only two clubs have ever completed the prestigious ISL &ldquo;Double&rdquo; by capturing both the League Shield and the ISL Cup in the same season: <strong>Mumbai City FC (2020-21)</strong> and <strong>Mohun Bagan Super Giant (2024-25)</strong>.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Season</th>
                      <th>ISL Cup Winner (Playoffs)</th>
                      <th>ISL Cup Runner-Up</th>
                      <th>League Shield Winner (Regular Season)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>2014</strong></td>
                      <td>Atlético de Kolkata (ATK)</td>
                      <td>Kerala Blasters FC</td>
                      <td>Not awarded</td>
                    </tr>
                    <tr>
                      <td><strong>2015</strong></td>
                      <td>Chennaiyin FC</td>
                      <td>FC Goa</td>
                      <td>Not awarded</td>
                    </tr>
                    <tr>
                      <td><strong>2016</strong></td>
                      <td>Atlético de Kolkata (ATK)</td>
                      <td>Kerala Blasters FC</td>
                      <td>Not awarded</td>
                    </tr>
                    <tr>
                      <td><strong>2017–18</strong></td>
                      <td>Chennaiyin FC</td>
                      <td>Bengaluru FC</td>
                      <td>Not awarded</td>
                    </tr>
                    <tr>
                      <td><strong>2018–19</strong></td>
                      <td>Bengaluru FC</td>
                      <td>FC Goa</td>
                      <td>Not awarded</td>
                    </tr>
                    <tr>
                      <td><strong>2019–20</strong></td>
                      <td>ATK</td>
                      <td>Chennaiyin FC</td>
                      <td>FC Goa</td>
                    </tr>
                    <tr>
                      <td><strong>2020–21</strong></td>
                      <td>Mumbai City FC</td>
                      <td>ATK Mohun Bagan</td>
                      <td>Mumbai City FC</td>
                    </tr>
                    <tr>
                      <td><strong>2021–22</strong></td>
                      <td>Hyderabad FC</td>
                      <td>Kerala Blasters FC</td>
                      <td>Jamshedpur FC</td>
                    </tr>
                    <tr>
                      <td><strong>2022–23</strong></td>
                      <td>ATK Mohun Bagan</td>
                      <td>Bengaluru FC</td>
                      <td>Mumbai City FC</td>
                    </tr>
                    <tr>
                      <td><strong>2023–24</strong></td>
                      <td>Mumbai City FC</td>
                      <td>Mohun Bagan Super Giant</td>
                      <td>Mohun Bagan Super Giant</td>
                    </tr>
                    <tr>
                      <td><strong>2024–25</strong></td>
                      <td>Mohun Bagan Super Giant</td>
                      <td>Bengaluru FC</td>
                      <td>Mohun Bagan Super Giant</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Club Lineage Note</div>
                <p style={{ margin: 0 }}>
                  <em>Note:</em> ATK merged with Mohun Bagan&apos;s football division in 2020 to form ATK Mohun Bagan, which was officially renamed <strong>Mohun Bagan Super Giant</strong> ahead of the 2023–24 season.
                </p>
              </div>

              <h2 className={styles.h2}>Main Rules Regulating ISL Matches</h2>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Limitation on Foreign Players</div>
                <p style={{ margin: 0 }}>
                  To ensure consistent playing minutes for India&apos;s international prospects, strict quotas govern overseas signings. A club may register up to six foreign players (including at least one from an AFC member association in recent cycles), while a maximum of <strong>four foreign players</strong> are allowed on the pitch at any one time.
                </p>
              </div>

              <p className={styles.paragraph}>
                This four-foreigner ceiling compels coaches to build structural balance around domestic talent. If an overseas center-back or holding midfielder picks up an injury or suspension, a manager cannot simply replace them like-for-like with another foreign bench option without withdrawing an overseas attacker elsewhere. Supporters checking pre-match lineups via a{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365 ID
                </Link>{" "}
                know that the starting quartet of foreigners often provides the clearest blueprint for how a side intends to press or defend.
              </p>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Salary Cap and Domestic Development</div>
                <p style={{ margin: 0 }}>
                  The ISL enforces a centralized squad salary cap alongside specific exemptions for marquee names and young Indian developmental players under set age thresholds. Combined with mandatory youth development partnerships, this parity framework prevents any single owner from hoarding the entire national squad, keeping mid-table battles fiercely competitive until the closing matchweeks.
                </p>
              </div>

              {/* FAQs Section */}
              <div className={styles.faqSection}>
                <h2 className={styles.h2}>Frequently Asked Questions (FAQs)</h2>
                {faqs.map((faq, index) => (
                  <div key={index} className={styles.faqItem}>
                    <div className={styles.faqQuestion}>{faq.q}</div>
                    <div className={styles.faqAnswer}>
                      {index === 5 ? (
                        <>
                          One-legged knock-out games and two-legged semi-finals produce distinct tactical shifts such as late pressing in second-leg ties or cautious first-half setups, attracting huge fan engagement. Users with an{" "}
                          <Link href="/" className={styles.linkText}>
                            Online ID Betting
                          </Link>{" "}
                          account who analyze match stats on the{" "}
                          <Link href="/" className={styles.linkText}>
                            Tiger365
                          </Link>{" "}
                          website track player availability, yellow card accumulations, and home-ground form closely.
                        </>
                      ) : (
                        faq.a
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <h2 className={styles.h2}>Conclusion</h2>
              <p className={styles.paragraph}>
                The Indian Super League has matured from a compact eight-team autumn tournament into a structured 13-club national top division carrying continental stakes and open promotion from the I-League. Pairing the League Shield with the knockout ISL Cup—and mandating seven Indian players on the pitch at all times—ensures the competition remains an authentic test of squad depth and coaching adaptability across Indian football.
              </p>
            </div>
          </article>

          <Footer />
        </div>
      </div>
    </div>
  );
}
