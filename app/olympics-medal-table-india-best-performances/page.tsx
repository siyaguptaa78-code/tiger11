import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SportsSidebar from "@/components/SportsSidebar";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "Olympics Medal Table: India’s Best",
  description: "Explore India’s 41 Summer Olympic medals, Tokyo 2020 and Paris 2024 highs, top athletes stats",
  alternates: {
    canonical: "/olympics-medal-table-india-best-performances/",
  },
  openGraph: {
    title: "Olympics Medal Table: India’s Best",
    description: "Explore India’s 41 Summer Olympic medals, Tokyo 2020 and Paris 2024 highs, top athletes stats",
    url: "https://tiger365play.com/olympics-medal-table-india-best-performances/",
    siteName: "Tiger365 Play",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Olympics Medal Table: India’s Best",
    description: "Explore India’s 41 Summer Olympic medals, Tokyo 2020 and Paris 2024 highs, top athletes stats",
  },
};

const faqs = [
  {
    q: "How many Olympic gold medals has India won in total?",
    a: "India has won 10 gold medals at the Summer Olympics as of December 2026. Eight came in men's field hockey (1928, 1932, 1936, 1948, 1952, 1956, 1964, and 1980), and two came in individual events through Abhinav Bindra (2008 shooting) and Neeraj Chopra (2020 athletics).",
  },
  {
    q: "Which Indian athlete has won the most Olympic medals?",
    a: "In team sports, men's hockey legends Leslie Claudius and Udham Singh each won 4 medals (3 gold, 1 silver). In individual events, Norman Pritchard (1900), Sushil Kumar (2008, 2012), PV Sindhu (2016, 2020), Neeraj Chopra (2020, 2024), and Manu Bhaker (2024) are tied with 2 medals each.",
  },
  {
    q: "Who was India’s first individual Olympic medalist after independence?",
    a: "Wrestler KD Jadhav won bronze in men's freestyle wrestling at the 1952 Helsinki Olympics. That victory marked India's first individual podium finish as an independent nation.",
  },
  {
    q: "Why did Paris 2024 rank lower than Tokyo 2020 despite 6 medals?",
    a: "Paris 2024 featured 0 gold medals, 1 silver, and 5 bronzes, whereas Tokyo 2020 included 1 gold, 2 silvers, and 4 bronzes. Because the IOC medal table prioritizes gold medals ahead of total count, Tokyo 2020 finished 48th while Paris 2024 finished 71st.",
  },
  {
    q: "Is an Online Mahadev book ID required to check official Olympic medal tables?",
    a: "No. Official Olympic medal tables, athlete profiles, and event results are publicly accessible at no cost on the International Olympic Committee's official website and the Indian Olympic Association's portal.",
  },
];

export default function IndiaOlympicsMedalTablePage() {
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
    headline: "Olympics Medal Table: India’s Best Performances",
    description: "Explore India’s 41 Summer Olympic medals, Tokyo 2020 and Paris 2024 highs, top athletes stats",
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
      "@id": "https://tiger365play.com/olympics-medal-table-india-best-performances/",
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
            <span className="ticker-badge">OLYMPICS ARCHIVE</span>
            <span className="ticker-text">
              Olympics Medal Table: India&apos;s 41 Summer Medals (1900–2024), Sport Breakdowns &amp; Record Athletes
            </span>
          </div>

          <article className={styles.articleWrapper}>
            <div className={styles.articleBody}>
              <h1 className={styles.h1}>
                Olympics Medal Table: India’s Best Performances
              </h1>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Key Takeaways</div>
                <ul className={styles.ruleList} style={{ marginBottom: 0 }}>
                  <li>
                    India has won 41 medals at the Summer Olympics from 1900 through Paris 2024 (10 gold, 9 silver, 22 bronze), a tally often reviewed by fans comparing sports records alongside an Online Mahadev book ID.
                  </li>
                  <li>
                    Tokyo 2020 (held in 2021) remains India&apos;s best single Games by total medals, finishing with 7 podiums (1 gold, 2 silver, 4 bronze).
                  </li>
                  <li>
                    Field hockey accounts for 13 of India&apos;s 41 medals, including 8 gold medals between 1928 and 1980.
                  </li>
                  <li>
                    Abhinav Bindra (2008) and Neeraj Chopra (2020) are India&apos;s only two individual Olympic gold medalists as of December 2026.
                  </li>
                  <li>
                    Paris 2024 matched London 2012&apos;s haul of 6 total medals, powered by 3 shooting podiums and Manu Bhaker&apos;s double bronze.
                  </li>
                </ul>
              </div>

              <p className={styles.paragraph}>
                India&apos;s all-time Summer Olympics medal table stands at 41 medals: 10 gold, 9 silver, and 22 bronze, as of December 2026. Measured by total podium finishes, Tokyo 2020 stands as the country&apos;s strongest edition with 7 medals, while Paris 2024 and London 2012 share second place with 6 medals each. Fans researching international medal standings, pre-event form, or an{" "}
                <Link href="/" className={styles.linkText}>
                  Online Mahadev book ID
                </Link>{" "}
                need accurate historical context before reading current stats, and this breakdown pairs verified Olympic totals with the context behind each era. (18+ only: please play responsibly if you engage with real-money sports gaming.)
              </p>

              <p className={styles.paragraph}>
                For readers unfamiliar with competition rankings, points tables, or tie-break rules across sports, the{" "}
                <Link
                  href="/tiger365-id-sports-terms-glossary/"
                  className={styles.linkText}
                >
                  sports terms glossary
                </Link>{" "}
                covers core terminology used across international tournaments.
              </p>

              {/* 41 Total Medals Summary Infographic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/india-olympics-41-medals-summary.jpg"
                  alt="India's Summer Olympic Medals 1900 to 2024 infographic showing 41 total medals"
                  width={1262}
                  height={710}
                  className={styles.articleImage}
                  priority
                />
                <p className={styles.imageCaption}>
                  India&apos;s Summer Olympic tally from Paris 1900 through Paris 2024: 41 total podium finishes across team and individual sports.
                </p>
              </div>

              <h2 className={styles.h2}>How Does India&apos;s All-Time Olympics Medal Table Look by Sport?</h2>
              <p className={styles.paragraph}>
                India&apos;s Olympic medal tally is heavily weighted toward men&apos;s field hockey, shooting, and wrestling, which together supply more than half of the country&apos;s podium finishes. While hockey built the foundation during the 20th century, individual sports have driven every Indian medal since 1984 except for the men&apos;s hockey bronzes in Tokyo 2020 and Paris 2024.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Sport</th>
                      <th>Gold</th>
                      <th>Silver</th>
                      <th>Bronze</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Hockey (Men&apos;s)</strong></td>
                      <td>8</td>
                      <td>1</td>
                      <td>4</td>
                      <td>13</td>
                    </tr>
                    <tr>
                      <td><strong>Shooting</strong></td>
                      <td>1</td>
                      <td>2</td>
                      <td>4</td>
                      <td>7</td>
                    </tr>
                    <tr>
                      <td><strong>Wrestling</strong></td>
                      <td>0</td>
                      <td>2</td>
                      <td>6</td>
                      <td>8</td>
                    </tr>
                    <tr>
                      <td><strong>Athletics</strong></td>
                      <td>1</td>
                      <td>3</td>
                      <td>0</td>
                      <td>4</td>
                    </tr>
                    <tr>
                      <td><strong>Weightlifting</strong></td>
                      <td>0</td>
                      <td>1</td>
                      <td>1</td>
                      <td>2</td>
                    </tr>
                    <tr>
                      <td><strong>Badminton</strong></td>
                      <td>0</td>
                      <td>1</td>
                      <td>2</td>
                      <td>3</td>
                    </tr>
                    <tr>
                      <td><strong>Boxing</strong></td>
                      <td>0</td>
                      <td>0</td>
                      <td>3</td>
                      <td>3</td>
                    </tr>
                    <tr>
                      <td><strong>Tennis</strong></td>
                      <td>0</td>
                      <td>0</td>
                      <td>1</td>
                      <td>1</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                <em>Note:</em> Table figures reflect official IOC records as of December 2026. Norman Pritchard&apos;s 2 silver medals in athletics at Paris 1900 are included in India&apos;s official total.
              </p>

              {/* Hockey & Shooting Legacy Graphic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/india-olympics-hockey-shooting-legacy.jpg"
                  alt="India's Olympic Sporting Legacy comparing the Hockey Era 1928-1980 and Shooting Rise 2004-2024"
                  width={1266}
                  height={843}
                  className={styles.articleImage}
                />
                <p className={styles.imageCaption}>
                  Era transition: Eight men&apos;s hockey golds (1928–1980) laid the foundation before shooting emerged as an individual powerhouse (2004–2024).
                </p>
              </div>

              <p className={styles.paragraph}>
                The shift in distribution tells a clear story. From 1928 to 1980, India&apos;s Olympic identity depended almost entirely on one team sport. Since Beijing 2008, shooting, wrestling, badminton, boxing, and athletics have widened the base. That mirrors the broader growth of Indian athletes across global circuits, much like the trajectory seen in our look at the{" "}
                <Link
                  href="/top-indian-footballers-of-all-time/"
                  className={styles.linkText}
                >
                  top Indian footballers of all time
                </Link>.
              </p>

              <h2 className={styles.h2}>Which Olympic Editions Were India&apos;s Best Ever?</h2>
              <p className={styles.paragraph}>
                Tokyo 2020 (contested in 2021) is India&apos;s highest-scoring Summer Games with 7 medals and a 48th-place finish on the overall medal table. Paris 2024 and London 2012 tie for the second-highest total at 6 medals, though London ranked higher (55th, later adjusted after reallocations).
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Olympic Games</th>
                      <th>Gold</th>
                      <th>Silver</th>
                      <th>Bronze</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Tokyo 2020</strong></td>
                      <td>1</td>
                      <td>2</td>
                      <td>4</td>
                      <td>7</td>
                    </tr>
                    <tr>
                      <td><strong>London 2012</strong></td>
                      <td>0</td>
                      <td>2</td>
                      <td>4</td>
                      <td>6</td>
                    </tr>
                    <tr>
                      <td><strong>Paris 2024</strong></td>
                      <td>0</td>
                      <td>1</td>
                      <td>5</td>
                      <td>6</td>
                    </tr>
                    <tr>
                      <td><strong>Beijing 2008</strong></td>
                      <td>1</td>
                      <td>0</td>
                      <td>2</td>
                      <td>3</td>
                    </tr>
                    <tr>
                      <td><strong>Rio 2016</strong></td>
                      <td>0</td>
                      <td>1</td>
                      <td>1</td>
                      <td>2</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* London 2012 vs Tokyo 2020 vs Paris 2024 Comparison Graphic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/india-olympics-2012-2020-2024-comparison.jpg"
                  alt="India's Olympic Medal Haul comparison: London 2012 (6), Tokyo 2020 (7), and Paris 2024 (6)"
                  width={1287}
                  height={720}
                  className={styles.articleImage}
                />
                <p className={styles.imageCaption}>
                  India&apos;s top three Summer Olympic campaigns side by side: London 2012 (6), Tokyo 2020 (7), and Paris 2024 (6).
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Why Did Tokyo 2020 Set the Benchmark?</div>
                <p style={{ margin: 0 }}>
                  Tokyo 2020 combined a historic athletics breakthrough with broad podium consistency across five different sports. Neeraj Chopra&apos;s 87.58 m throw in the men&apos;s javelin gave India its first track-and-field gold medal, while Mirabai Chanu (weightlifting silver), Ravi Kumar Dahiya (wrestling silver), PV Sindhu (badminton bronze), Lovlina Borgohain (boxing bronze), Bajrang Punia (wrestling bronze), and the men&apos;s hockey team (bronze) rounded out the haul.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>How Did Paris 2024 Compare to London 2012?</div>
                <p style={{ margin: 0 }}>
                  Paris 2024 ended with 6 medals: 1 silver and 5 bronzes. Shooting accounted for half of that total, led by Manu Bhaker becoming the first athlete from independent India to win two medals at a single Games (10m air pistol individual bronze and 10m air pistol mixed team bronze with Sarabjot Singh), plus Swapnil Kusale&apos;s bronze in 50m rifle 3 positions. Neeraj Chopra added a javelin silver, the men&apos;s hockey team secured back-to-back bronzes, and Aman Sehrawat earned wrestling bronze. India also recorded multiple fourth-place finishes in Paris, showing how narrow the gap was between 6 medals and a double-digit tally.
                </p>
              </div>

              <h2 className={styles.h2}>Who Are India&apos;s Greatest Individual Olympic Performers?</h2>
              <p className={styles.paragraph}>
                Abhinav Bindra and Neeraj Chopra sit at the top of India&apos;s individual Olympic list because they are the only two Indian athletes to win individual gold medals. Bindra claimed the 10m air rifle gold at Beijing 2008, breaking a 28-year gold drought for India and inspiring a generation of shooters. Chopra followed at Tokyo 2020 with javelin gold and backed it up with silver at Paris 2024, making him India&apos;s first track-and-field athlete with two Olympic medals.
              </p>
              <p className={styles.paragraph}>
                Several other athletes hold rare multi-medal records for India:
              </p>
              <ul className={styles.ruleList}>
                <li>
                  <strong>PV Sindhu (Badminton):</strong> Won silver at Rio 2016 and bronze at Tokyo 2020, becoming the first Indian woman to win two individual Olympic medals.
                </li>
                <li>
                  <strong>Sushil Kumar (Wrestling):</strong> Won bronze at Beijing 2008 and silver at London 2012, making him the first Indian athlete after independence with two individual Olympic medals.
                </li>
                <li>
                  <strong>Manu Bhaker (Shooting):</strong> Won two bronze medals at Paris 2024, setting a new record for most medals by an Indian in a single edition.
                </li>
                <li>
                  <strong>Leander Paes (Tennis):</strong> Won singles bronze at Atlanta 1996, ending a 44-year wait for an individual Indian medal since KD Jadhav in 1952.
                </li>
              </ul>
              <p className={styles.paragraph}>
                Understanding how elite multi-event competition structures work helps fans appreciate these runs. Just as players adjust across different formats and surfaces in our breakdown of{" "}
                <Link
                  href="/grand-slam-differences/"
                  className={styles.linkText}
                >
                  Grand Slam differences
                </Link>
                , Olympic athletes must peak on a four-year cycle where a single off-day ends a campaign.
              </p>

              <h2 className={styles.h2}>How Does India&apos;s Olympic Table Connect to Online Mahadev book ID Research?</h2>
              <p className={styles.paragraph}>
                Sports fans searching for an{" "}
                <Link href="/" className={styles.linkText}>
                  Online Mahadev book ID
                </Link>{" "}
                during major global events often look at Olympic medal tables to judge form, historical consistency, and sport-specific strengths. Historical data shows that Indian hockey and shooting carry far deeper Olympic track records than sports where India sends smaller contingents. Relying on raw totals without checking recent World Championship results or qualification marks can lead to misjudging an athlete&apos;s current chances.
              </p>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>18+ Responsible Play Notice</div>
                <p style={{ margin: 0 }}>
                  18+ only: always gamble or play responsibly, and never treat past medal tables as guaranteed future outcomes.
                </p>
              </div>

              <h2 className={styles.h2}>What Fans Often Get Wrong About India&apos;s Olympic Medal Table</h2>
              <p className={styles.paragraph}>
                Fans frequently confuse how the International Olympic Committee (IOC) ranks countries on the medal table. The official table sorts nations by gold medals first, then silver, then bronze, rather than by total medal count. That is why a country with 1 gold medal and nothing else ranks higher than a nation with 5 silvers and 10 bronzes.
              </p>
              <p className={styles.paragraph}>
                Another common mix-up involves India&apos;s hockey total and Norman Pritchard&apos;s 1900 medals. Some casual lists count Pritchard under Great Britain, while the IOC database credits his 2 Paris 1900 silvers to India. Checking the source footnote matters whenever comparing different published tables.
              </p>
              <p className={styles.paragraph}>
                Similarly, readers familiar with domestic contact sports like kabaddi often wonder why those disciplines do not appear on the Olympic table. As explained in our guide to{" "}
                <Link
                  href="/kabaddi-rules-explained-raid-tackle-bonus-super-tackle/"
                  className={styles.linkText}
                >
                  kabaddi rules explained
                </Link>
                , kabaddi is a staple at the Asian Games rather than the Summer Olympics, so its international medals do not add to the IOC tally.
              </p>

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
                  <a
                    href="https://olympics.com/en/olympic-games"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    International Olympic Committee (IOC)
                  </a>{" "}
                  – accessed December 2026.
                </li>
                <li>
                  <a
                    href="https://olympic.ind.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    Indian Olympic Association (IOA)
                  </a>{" "}
                  – accessed December 2026.
                </li>
                <li>
                  <a
                    href="https://worldathletics.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    World Athletics
                  </a>{" "}
                  Official – accessed December 2026.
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
