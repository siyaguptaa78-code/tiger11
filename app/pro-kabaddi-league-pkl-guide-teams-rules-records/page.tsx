import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SportsSidebar from "@/components/SportsSidebar";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "Pro Kabaddi League (PKL) Guide: Teams, Rules, and All-Time Records",
  description: "Complete guide to the Pro Kabaddi League (PKL): all 12 franchises, scoring rules (Do-or-Die raid, Super Tackle, All-Out), Season 1–12 champions, and all-time player records.",
  alternates: {
    canonical: "/pro-kabaddi-league-pkl-guide-teams-rules-records/",
  },
  openGraph: {
    title: "Pro Kabaddi League (PKL) Guide: Teams, Rules, and All-Time Records",
    description: "Complete guide to the Pro Kabaddi League (PKL): all 12 franchises, scoring rules (Do-or-Die raid, Super Tackle, All-Out), Season 1–12 champions, and all-time player records.",
    url: "https://tiger365play.com/pro-kabaddi-league-pkl-guide-teams-rules-records/",
    siteName: "Tiger365 Play",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pro Kabaddi League (PKL) Guide: Teams, Rules, and All-Time Records",
    description: "Complete guide to the Pro Kabaddi League (PKL): all 12 franchises, scoring rules (Do-or-Die raid, Super Tackle, All-Out), Season 1–12 champions, and all-time player records.",
  },
};

const faqs = [
  {
    q: "How does the PKL points table determine league points?",
    a: "The current format awards 2 points for a win and 0 points for a defeat in the PKL league phase. Previously, ties awarded 3 points each and losses by 7 or fewer points earned 1 point. Season 12 updated the system to 2 points per victory, with Score Difference (SD) serving as the primary tiebreaker.",
  },
  {
    q: "How is a Super 10 different from a High 5 in Kabaddi?",
    a: "A Super 10 is awarded to a raider who scores 10 or more raid points (touch plus bonus points) in a single match. Conversely, a High 5 marks a defender earning 5 or more tackle points during a single match.",
  },
  {
    q: "Can a raider earn bonus points when there are five defenders on the mat?",
    a: "No. The bonus line is only active when six or seven defenders are on the mat. Once the defending side drops to five or fewer players, raiders must execute a valid touch on a defender to score.",
  },
  {
    q: "Why are 2 points awarded for a Super Tackle while only 1 player is revived?",
    a: "Under official PKL regulations, revivals correspond strictly to the number of opposing players dismissed in that sequence. Since a Super Tackle eliminates only a single raider, the defending team earns 2 scoreboard points but receives just 1 player revival.",
  },
  {
    q: "Which team has appeared in the most PKL finals?",
    a: "Patna Pirates holds the record with 5 PKL final appearances, lifting the trophy 3 consecutive times (January 2016, July 2016, and 2017) and finishing runners-up twice (2021-22 and 2024).",
  },
  {
    q: "How can fans access official PKL stats and match analysis?",
    a: "Fans can explore official match centers, raid-by-raid logs, and verified seasonal leaderboards at prokabaddi.com, while sports enthusiasts tracking live odds and match insights can consult cricket and kabaddi analysis guides on Tiger365Play.",
  },
];

export default function PklGuidePage() {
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
    headline: "Pro Kabaddi League (PKL) Guide: Teams, Rules, and All-Time Records",
    description: "Everything about the Pro Kabaddi League (PKL): 12 franchises, Do-or-Die and Super Tackle mechanics, Seasons 1 to 12 winners, and verified career player records.",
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
      "@id": "https://tiger365play.com/pro-kabaddi-league-pkl-guide-teams-rules-records/",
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
            <span className="ticker-badge">PRO KABADDI</span>
            <span className="ticker-text">
              Pro Kabaddi League (PKL) Guide: 12 Franchises, Do-or-Die Rules, Season 1–12 Champions &amp; All-Time Records
            </span>
          </div>

          <article className={styles.articleWrapper}>
            <div className={styles.articleBody}>
              <h1 className={styles.h1}>
                Pro Kabaddi League (PKL) Guide: Teams, Rules, and All-Time Records
              </h1>

              <p className={styles.paragraph}>
                Since its launch in 2014 by Mashal Sports, the Pro Kabaddi League (PKL) has transformed a traditional Indian contact sport into one of the country&apos;s biggest televised sporting spectacles. Across the 12 completed seasons through 2025, Patna Pirates stand as the most successful franchise with three consecutive titles, while Dabang Delhi K.C. joined Jaipur Pink Panthers as two-time champions after edging Puneri Paltan 31–28 in the Season 12 final.
              </p>

              <p className={styles.paragraph}>
                For Indian sports followers, fantasy strategists, and fans who use an{" "}
                <Link href="/" className={styles.linkText}>
                  online betting ID
                </Link>{" "}
                platform like{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365Play
                </Link>{" "}
                to track live match momentum, understanding how PKL rules govern mat strategy is essential. Unlike traditional outdoor mud-court kabaddi, PKL takes place indoors on high-grip synthetic mats under rules specifically engineered to punish passive play.
              </p>

              {/* Hero Image */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/pro-kabaddi-league-pkl-guide.jpg"
                  alt="Pro Kabaddi League PKL raider facing defenders on indoor mat"
                  width={1024}
                  height={685}
                  className={styles.articleImage}
                  priority
                />
                <p className={styles.imageCaption}>
                  Pro Kabaddi League (PKL): Fast-paced indoor mat action combining 30-second raids and crescent defensive chains.
                </p>
              </div>

              <h2 className={styles.h2}>How Does the Pro Kabaddi League Work: Format and Franchises</h2>
              <p className={styles.paragraph}>
                The PKL expanded from eight founding franchises in 2014 to twelve teams in Season 5 (2017). Every PKL campaign follows a grueling double round-robin league schedule culminating in high-pressure playoffs and the championship final.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Franchise</th>
                      <th>Home City / Base</th>
                      <th>Primary Home Venue</th>
                      <th>PKL Titles Won</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Patna Pirates</strong></td>
                      <td>Patna, Bihar</td>
                      <td>Patliputra Indoor Stadium</td>
                      <td>3 (2016 Jan, 2016 Jul, 2017)</td>
                    </tr>
                    <tr>
                      <td><strong>Jaipur Pink Panthers</strong></td>
                      <td>Jaipur, Rajasthan</td>
                      <td>Sawai Mansingh Indoor Stadium</td>
                      <td>2 (2014, 2022)</td>
                    </tr>
                    <tr>
                      <td><strong>Dabang Delhi K.C.</strong></td>
                      <td>New Delhi, Delhi</td>
                      <td>Thyagaraj Indoor Stadium</td>
                      <td>2 (2021–22, 2025)</td>
                    </tr>
                    <tr>
                      <td><strong>U Mumba</strong></td>
                      <td>Mumbai, Maharashtra</td>
                      <td>Sardar Vallabhbhai Patel Indoor Stadium</td>
                      <td>1 (2015)</td>
                    </tr>
                    <tr>
                      <td><strong>Bengaluru Bulls</strong></td>
                      <td>Bengaluru, Karnataka</td>
                      <td>Sree Kanteerava Indoor Stadium</td>
                      <td>1 (2018–19)</td>
                    </tr>
                    <tr>
                      <td><strong>Bengal Warriorz</strong></td>
                      <td>Kolkata, West Bengal</td>
                      <td>Netaji Indoor Stadium</td>
                      <td>1 (2019)</td>
                    </tr>
                    <tr>
                      <td><strong>Puneri Paltan</strong></td>
                      <td>Pune, Maharashtra</td>
                      <td>Shree Shiv Chhatrapati Sports Complex</td>
                      <td>1 (2023–24)</td>
                    </tr>
                    <tr>
                      <td><strong>Haryana Steelers</strong></td>
                      <td>Panchkula / Sonipat, Haryana</td>
                      <td>Tau Devi Lal Indoor Stadium</td>
                      <td>1 (2024)</td>
                    </tr>
                    <tr>
                      <td><strong>Gujarat Giants</strong></td>
                      <td>Ahmedabad, Gujarat</td>
                      <td>EKA Arena</td>
                      <td>0 (2-time Runners-up)</td>
                    </tr>
                    <tr>
                      <td><strong>Tamil Thalaivas</strong></td>
                      <td>Chennai, Tamil Nadu</td>
                      <td>SDAT Multi Purpose Indoor Stadium</td>
                      <td>0</td>
                    </tr>
                    <tr>
                      <td><strong>Telugu Titans</strong></td>
                      <td>Hyderabad, Telangana</td>
                      <td>G.M.C. Balayogi Indoor Stadium</td>
                      <td>0</td>
                    </tr>
                    <tr>
                      <td><strong>UP Yoddhas</strong></td>
                      <td>Noida / Lucknow, Uttar Pradesh</td>
                      <td>Shaheed Vijay Singh Pathik Sports Complex</td>
                      <td>0</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Franchise Rebranding Note</div>
                <p style={{ margin: 0 }}>
                  <em>Note:</em> Bengal Warriors officially rebranded to <strong>Bengal Warriorz</strong> ahead of PKL Season 11.
                </p>
              </div>

              <h2 className={styles.h2}>PKL Rules and Scoring Method</h2>
              <p className={styles.paragraph}>
                <strong>Length of Match:</strong> A standard PKL contest runs for 40 minutes, split into two 20-minute halves separated by a 5-minute halftime interval. Seven players per side take the court on an indoor mat measuring 13m &times; 10m (12m &times; 8m for women&apos;s matches), supported by five substitutes. For a visual court breakdown, explore our{" "}
                <Link href="/kabaddi-rules-explained-raid-tackle-bonus-super-tackle/" className={styles.linkText}>
                  Kabaddi Rules Explained guide
                </Link>.
              </p>

              <h3 className={styles.h3}>Raid and Tackle Requirements</h3>
              <ul className={styles.ruleList}>
                <li>
                  <strong>30 Seconds Raiding:</strong> A raider must cross the opponent&apos;s baulk line while continuously chanting &ldquo;kabaddi&rdquo; in a single breath, tag one or more defenders, and cross back over the midline within 30 seconds.
                </li>
                <li>
                  <strong>Touch and Tackle Points:</strong> Each defender tagged before the raider safely returns yields 1 touch point for the attacking team. Conversely, if defenders trap the raider before they reach the midline, the defending side earns 1 tackle point.
                </li>
                <li>
                  <strong>Bonus Line:</strong> Whenever six or seven defenders stand on the mat, the bonus line activates. A raider secures 1 bonus point by planting one foot completely across the bonus line while keeping their trailing foot suspended in the air.
                </li>
                <li>
                  <strong>One-for-One Revival Rule:</strong> PKL enforces a strict one-for-one revival order. Every touch point or tackle point revives one previously eliminated teammate in the exact sequence they were knocked out. Bonus points, Super Tackle extra points, and All-Out bonus points do not trigger revivals.
                </li>
              </ul>

              <h3 className={styles.h3}>Scoring Rules for High-Swing Points</h3>
              <p className={styles.paragraph}>
                Three signature PKL mechanisms prevent teams from stalling when protecting a lead:
              </p>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>1. Do-or-Die Raid</div>
                <p style={{ margin: 0 }}>
                  If a team logs two consecutive empty raids (scoring zero points), their third raid becomes a mandatory Do-or-Die raid. The raider must score at least one touch point or bonus point—failing to do so eliminates the raider and awards 1 point to the defending side.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>2. Super Tackle</div>
                <p style={{ margin: 0 }}>
                  When a defending team has three or fewer players remaining on the mat and successfully stops an opposing raider, they are awarded <strong>2 points</strong> instead of the standard 1 tackle point.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>3. Super Raid &amp; All-Out</div>
                <p style={{ margin: 0 }}>
                  Any single raid producing 3 or more points (such as 3 touches, or 2 touches plus 1 bonus point) counts as a <strong>Super Raid</strong>. Eliminating all seven opposing players inflicts an <strong>All-Out (Lona)</strong>, granting 2 bonus points on top of the final touch/tackle point and resetting all seven opposing players back onto the mat.
                </p>
              </div>

              <h2 className={styles.h2}>Tactical Dynamics: Why Squad Balance Ensures Close Games</h2>
              <p className={styles.paragraph}>
                In modern PKL competition, elite raiding alone rarely wins titles without a coordinated Corner-and-Cover defensive unit. On a full seven-man mat, defenders arrange themselves in a crescent formation: two Corners guarding the outermost edges, two Covers flanking the interior lanes, and three Ins controlling the center.
              </p>
              <p className={styles.paragraph}>
                Once a defending side drops to four or five players, the bonus line switches off. Raiders can no longer nibble cheap bonus points and must venture deep into the corners, risking explosive ankle holds from Left and Right Corner specialists. Experienced analysts and fans tracking live swings on an{" "}
                <Link href="/" className={styles.linkText}>
                  online betting ID
                </Link>{" "}
                site like{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365Play
                </Link>{" "}
                pay close attention to the 4-to-5 defender threshold—one failed raid instantly pushes the defense into a 3-man Super Tackle trap where momentum can flip by four points inside sixty seconds.
              </p>

              <h2 className={styles.h2}>History of PKL Champions (Seasons 1 to 12)</h2>
              <p className={styles.paragraph}>
                Twelve complete seasons of the Pro Kabaddi League have been contested between 2014 and 2025. Notably, two separate seasons took place in 2016 (January and July), while the 2020 edition was cancelled due to COVID-19.
              </p>

              <ol className={styles.ruleList}>
                <li><strong>Season 1 (2014):</strong> Jaipur Pink Panthers defeated U Mumba (35–24)</li>
                <li><strong>Season 2 (2015):</strong> U Mumba defeated Bengaluru Bulls (36–30)</li>
                <li><strong>Season 3 (2016 I):</strong> Patna Pirates defeated U Mumba (31–28)</li>
                <li><strong>Season 4 (2016 II):</strong> Patna Pirates defeated Jaipur Pink Panthers (37–29)</li>
                <li><strong>Season 5 (2017):</strong> Patna Pirates defeated Gujarat Fortune Giants (55–38)</li>
                <li><strong>Season 6 (2018–19):</strong> Bengaluru Bulls defeated Gujarat Fortune Giants (38–33)</li>
                <li><strong>Season 7 (2019):</strong> Bengal Warriors defeated Dabang Delhi K.C. (39–34)</li>
                <li><strong>Season 8 (2021–22):</strong> Dabang Delhi K.C. defeated Patna Pirates (37–36)</li>
                <li><strong>Season 9 (2022):</strong> Jaipur Pink Panthers defeated Puneri Paltan (33–29)</li>
                <li><strong>Season 10 (2023–24):</strong> Puneri Paltan defeated Haryana Steelers (28–25)</li>
                <li><strong>Season 11 (2024):</strong> Haryana Steelers defeated Patna Pirates (32–23)</li>
                <li><strong>Season 12 (2025):</strong> Dabang Delhi K.C. defeated Puneri Paltan (31–28)</li>
              </ol>

              <h2 className={styles.h2}>Verified All-Time PKL Player Records</h2>
              <p className={styles.paragraph}>
                Career statistics compiled across all twelve completed PKL seasons showcase the enduring scoring power of Indian raiders alongside Iranian defensive mastery:
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Record Category</th>
                      <th>Record Holder</th>
                      <th>Verified Career Milestone</th>
                      <th>Key Context</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Most Career Raid Points</strong></td>
                      <td>Pardeep Narwal</td>
                      <td>1,801 raid points</td>
                      <td>Achieved across 190 PKL matches; first player to cross 1,000, 1,500, and 1,800 raid points</td>
                    </tr>
                    <tr>
                      <td><strong>Second-Most Raid Points</strong></td>
                      <td>Maninder Singh</td>
                      <td>1,568 raid points</td>
                      <td>Scored across 165 appearances, primarily spearheading Bengal&apos;s offense</td>
                    </tr>
                    <tr>
                      <td><strong>Most Career Tackle Points</strong></td>
                      <td>Fazel Atrachali</td>
                      <td>597 tackle points</td>
                      <td>Iranian Left Corner; also named Season 12 MVP while captaining Dabang Delhi K.C. to the title</td>
                    </tr>
                    <tr>
                      <td><strong>Single-Season Raid Record</strong></td>
                      <td>Pawan Sehrawat</td>
                      <td>346 raid points (Season 7)</td>
                      <td>Set during the 2019 title-winning/landmark campaign for Bengaluru Bulls</td>
                    </tr>
                    <tr>
                      <td><strong>Season 12 Top Raider</strong></td>
                      <td>Ayan Lohchab</td>
                      <td>316 raid points (324 total)</td>
                      <td>Powered Patna Pirates&apos; 2025 playoff run</td>
                    </tr>
                    <tr>
                      <td><strong>Season 12 Top Defender</strong></td>
                      <td>Navdeep Singh</td>
                      <td>73 tackle points</td>
                      <td>Anchored Patna Pirates&apos; defensive unit in 2025</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                When comparing player totals across eras, note that Seasons 1 through 4 featured a 14-game regular league schedule, whereas the 12-team expansion expanded clubs to 18–22 regular-season fixtures. Evaluating average points per match provides a fairer benchmark when weighing early-era icons like Anup Kumar or Rahul Chaudhari against modern high-volume raiders.
              </p>

              {/* FAQs Section */}
              <div className={styles.faqSection}>
                <h2 className={styles.h2}>Frequently Asked Questions (FAQs)</h2>
                {faqs.map((faq, index) => (
                  <div key={index} className={styles.faqItem}>
                    <div className={styles.faqQuestion}>{faq.q}</div>
                    <div className={styles.faqAnswer}>
                      {index === 5 ? (
                        <>
                          Fans can explore official match centers, raid-by-raid logs, and authentic seasonal leaderboards via{" "}
                          <a
                            href="https://www.prokabaddi.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.linkText}
                          >
                            prokabaddi.com
                          </a>
                          , while sports followers analyzing match odds and form guides can browse cricket and kabaddi resources on{" "}
                          <Link href="/" className={styles.linkText}>
                            Tiger365Play
                          </Link>
                          .
                        </>
                      ) : (
                        faq.a
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <h2 className={styles.h2}>Why Is PKL Unique Among Indian Sports?</h2>
              <p className={styles.paragraph}>
                PKL stands apart from every other Indian league because its 30-second raid clock and asymmetric risk-reward mechanics—Do-or-Die raids and Super Tackles—eliminate dead time completely. Every single raid alters both the scoreboard and the live headcount on the mat, ensuring even a 10-point deficit can be overturned within two rapid All-Out swings.
              </p>
            </div>
          </article>

          <Footer />
        </div>
      </div>
    </div>
  );
}
