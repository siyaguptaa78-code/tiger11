import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SportsSidebar from "@/components/SportsSidebar";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "Premier League Winners List Since 1992",
  description: "See every Premier League winner since 1992 with runners-up, managers, title counts, and key records.",
  alternates: {
    canonical: "/premier-league-winners-list-since-1992/",
  },
  openGraph: {
    title: "Premier League Winners List Since 1992",
    description: "See every Premier League winner since 1992 with runners-up, managers, title counts, and key records.",
    url: "https://tiger365play.com/premier-league-winners-list-since-1992/",
    siteName: "Tiger365 Play",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premier League Winners List Since 1992",
    description: "See every Premier League winner since 1992 with runners-up, managers, title counts, and key records.",
  },
};

const seasonChampions = [
  { season: "1992-93", champion: "Manchester United", runnerUp: "Aston Villa", manager: "Alex Ferguson" },
  { season: "1993-94", champion: "Manchester United", runnerUp: "Blackburn Rovers", manager: "Alex Ferguson" },
  { season: "1994-95", champion: "Blackburn Rovers", runnerUp: "Manchester United", manager: "Kenny Dalglish" },
  { season: "1995-96", champion: "Manchester United", runnerUp: "Newcastle United", manager: "Alex Ferguson" },
  { season: "1996-97", champion: "Manchester United", runnerUp: "Newcastle United", manager: "Alex Ferguson" },
  { season: "1997-98", champion: "Arsenal", runnerUp: "Manchester United", manager: "Arsene Wenger" },
  { season: "1998-99", champion: "Manchester United", runnerUp: "Arsenal", manager: "Alex Ferguson" },
  { season: "1999-00", champion: "Manchester United", runnerUp: "Arsenal", manager: "Alex Ferguson" },
  { season: "2000-01", champion: "Manchester United", runnerUp: "Arsenal", manager: "Alex Ferguson" },
  { season: "2001-02", champion: "Arsenal", runnerUp: "Liverpool", manager: "Arsene Wenger" },
  { season: "2002-03", champion: "Manchester United", runnerUp: "Arsenal", manager: "Alex Ferguson" },
  { season: "2003-04", champion: "Arsenal", runnerUp: "Chelsea", manager: "Arsene Wenger" },
  { season: "2004-05", champion: "Chelsea", runnerUp: "Arsenal", manager: "Jose Mourinho" },
  { season: "2005-06", champion: "Chelsea", runnerUp: "Manchester United", manager: "Jose Mourinho" },
  { season: "2006-07", champion: "Manchester United", runnerUp: "Chelsea", manager: "Alex Ferguson" },
  { season: "2007-08", champion: "Manchester United", runnerUp: "Chelsea", manager: "Alex Ferguson" },
  { season: "2008-09", champion: "Manchester United", runnerUp: "Liverpool", manager: "Alex Ferguson" },
  { season: "2009-10", champion: "Chelsea", runnerUp: "Manchester United", manager: "Carlo Ancelotti" },
  { season: "2010-11", champion: "Manchester United", runnerUp: "Chelsea", manager: "Alex Ferguson" },
  { season: "2011-12", champion: "Manchester City", runnerUp: "Manchester United", manager: "Roberto Mancini" },
  { season: "2012-13", champion: "Manchester United", runnerUp: "Manchester City", manager: "Alex Ferguson" },
  { season: "2013-14", champion: "Manchester City", runnerUp: "Liverpool", manager: "Manuel Pellegrini" },
  { season: "2014-15", champion: "Chelsea", runnerUp: "Manchester City", manager: "Jose Mourinho" },
  { season: "2015-16", champion: "Leicester City", runnerUp: "Arsenal", manager: "Claudio Ranieri" },
  { season: "2016-17", champion: "Chelsea", runnerUp: "Tottenham Hotspur", manager: "Antonio Conte" },
  { season: "2017-18", champion: "Manchester City", runnerUp: "Manchester United", manager: "Pep Guardiola" },
  { season: "2018-19", champion: "Manchester City", runnerUp: "Liverpool", manager: "Pep Guardiola" },
  { season: "2019-20", champion: "Liverpool", runnerUp: "Manchester City", manager: "Jurgen Klopp" },
  { season: "2020-21", champion: "Manchester City", runnerUp: "Manchester United", manager: "Pep Guardiola" },
  { season: "2021-22", champion: "Manchester City", runnerUp: "Liverpool", manager: "Pep Guardiola" },
  { season: "2022-23", champion: "Manchester City", runnerUp: "Arsenal", manager: "Pep Guardiola" },
  { season: "2023-24", champion: "Manchester City", runnerUp: "Arsenal", manager: "Pep Guardiola" },
  { season: "2024-25", champion: "Liverpool", runnerUp: "Arsenal", manager: "Arne Slot" },
  { season: "2025-26", champion: "Arsenal", runnerUp: "Manchester City", manager: "Mikel Arteta" },
];

const faqs = [
  {
    q: "Which club won the very first Premier League title in 1992-93?",
    a: "Manchester United won the inaugural 1992-93 Premier League season under manager Alex Ferguson. They finished 10 points clear of runners-up Aston Villa across the 42-game campaign.",
  },
  {
    q: "Has any team won four Premier League titles in a row?",
    a: "Yes. Manchester City won four consecutive Premier League titles from 2020-21 through 2023-24 under Pep Guardiola. Before that run, Manchester United had achieved three in a row twice (1998-99 to 2000-01 and 2006-07 to 2008-09).",
  },
  {
    q: "Who is the most surprising Premier League winner since 1992?",
    a: "Leicester City's 2015-16 title under Claudio Ranieri is widely regarded as the biggest upset in Premier League history. After narrowly avoiding relegation the previous season, Leicester beat Arsenal by 10 points to win their first top-flight championship.",
  },
  {
    q: "How many points are usually needed to win the Premier League?",
    a: "Most Premier League champions since 1995-96 have finished between 85 and 95 points in the 38-game era. The highest total ever recorded is 100 points by Manchester City in 2017-18, while the lowest winning total in the 38-game format is 75 points by Manchester United in 1996-97.",
  },
  {
    q: "What is the biggest winning margin in Premier League history?",
    a: "Manchester City won the 2017-18 title by 19 points over second-placed Manchester United (100 points to 81). Liverpool finished 18 points clear of Manchester City in the 2019-20 season (99 points to 81).",
  },
  {
    q: "Do Premier League winners automatically qualify for the Champions League?",
    a: "Yes. The Premier League champion earns direct entry into the league phase of the following season's UEFA Champions League, alongside the other top-four finishers (and occasionally fifth place based on UEFA coefficient performance).",
  },
];

export default function PremierLeagueWinnersListPage() {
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
    headline: "Premier League Winners List: Every Champion Since 1992",
    description: "See every Premier League winner since 1992 with runners-up, managers, title counts, and key records.",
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
      "@id": "https://tiger365play.com/premier-league-winners-list-since-1992/",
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
            <span className="ticker-badge">PREMIER LEAGUE ARCHIVE</span>
            <span className="ticker-text">
              Premier League Winners List (1992–2026): Every Champion Club, Runner-Up &amp; Title-Winning Manager
            </span>
          </div>

          <article className={styles.articleWrapper}>
            <div className={styles.articleBody}>
              <h1 className={styles.h1}>
                Premier League Winners List: Every Champion Since 1992
              </h1>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Key Takeaways</div>
                <ul className={styles.ruleList} style={{ marginBottom: 0 }}>
                  <li>
                    Seven clubs have won the Premier League since its launch in 1992, and readers tracking title history can compare every champion, runner-up, and winning manager below.
                  </li>
                  <li>
                    Manchester United hold the all-time Premier League title record with 13 trophies, all won under Sir Alex Ferguson between 1993 and 2013.
                  </li>
                  <li>
                    Manchester City sit second with 8 titles and are the only club in English top-flight history to win four consecutive championships (2020-21 to 2023-24).
                  </li>
                  <li>
                    Only three clubs have won a single Premier League trophy since 1992: Blackburn Rovers (1994-95), Leicester City (2015-16), and Liverpool prior to adding their second in 2024-25.
                  </li>
                  <li>
                    Arsenal remain the only team to finish an entire 38-game Premier League season unbeaten, doing so in 2003-04.
                  </li>
                </ul>
              </div>

              <p className={styles.paragraph}>
                Seven different clubs have lifted the Premier League trophy since the competition broke away from the Football League First Division in 1992: Manchester United (13), Manchester City (8), Chelsea (5), Arsenal (4), Liverpool (2), Blackburn Rovers (1), and Leicester City (1), across 34 completed seasons through 2025-26. Fans following English football history and checking season guides through a{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365 id
                </Link>{" "}
                can use this verified table to track every champion, manager, and runner-up across more than three decades. For details on the ongoing campaign, check our{" "}
                <Link
                  href="/premier-league-2026-27-guide-teams-fixtures-format/"
                  className={styles.linkText}
                >
                  Premier League 2026-27 teams, fixtures, and format guide
                </Link>.
              </p>

              <h2 className={styles.h2}>Who Has Won the Premier League Every Season Since 1992?</h2>
              <p className={styles.paragraph}>
                Thirty-four seasons of Premier League football had been completed through May 2026, with Manchester United dominating the first two decades and Manchester City setting the pace after 2011. The table below lists every season from 1992-93 onward, along with the winning club, runner-up, and title-winning manager.
              </p>

              {/* Decade Breakdown Graphic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/premier-league-champions-1992-2026.jpg"
                  alt="Premier League Champions 1992-93 to 2025-26 decade-by-decade timeline and club totals"
                  width={1294}
                  height={731}
                  className={styles.articleImage}
                  priority
                />
                <p className={styles.imageCaption}>
                  Decade-by-decade Premier League champions from 1992-93 through 2025-26 across 34 completed seasons.
                </p>
              </div>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Season</th>
                      <th>Champion</th>
                      <th>Runner-up</th>
                      <th>Winning Manager</th>
                    </tr>
                  </thead>
                  <tbody>
                    {seasonChampions.map((row) => (
                      <tr key={row.season}>
                        <td><strong>{row.season}</strong></td>
                        <td><strong>{row.champion}</strong></td>
                        <td>{row.runnerUp}</td>
                        <td>{row.manager}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                The early Premier League seasons from 1992-93 to 1994-95 featured 22 teams and a 42-match schedule. Starting in 1995-96, the league reduced the division to 20 clubs and a 38-match calendar, which remains the standard format today. You can read how league positions are decided on equal points in our breakdown of{" "}
                <Link
                  href="/how-premier-league-points-relegation-tie-breakers-work/"
                  className={styles.linkText}
                >
                  how Premier League points, relegation, and tie-breakers work
                </Link>.
              </p>

              <h2 className={styles.h2}>Which Clubs Have the Most Premier League Titles?</h2>
              <p className={styles.paragraph}>
                Manchester United lead the Premier League era with 13 titles, followed by Manchester City with 8, Chelsea with 5, and Arsenal with 4 across 34 completed seasons. Indian fans comparing historical dominance across football platforms with a{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365 id
                </Link>{" "}
                often notice how sharply the Premier League table differs from total English top-flight counts.
              </p>

              {/* Bar Chart of Titles by Club */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/premier-league-titles-by-club-chart.jpg"
                  alt="Premier League Titles by Club bar chart showing 34 completed seasons across 7 champion clubs"
                  width={1262}
                  height={708}
                  className={styles.articleImage}
                />
                <p className={styles.imageCaption}>
                  Total Premier League championships by club from 1992-93 to 2025-26: Manchester United (13) leads Manchester City (8) and Chelsea (5).
                </p>
              </div>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Club</th>
                      <th>Premier League Titles (1992-2026)</th>
                      <th>First PL Title</th>
                      <th>Most Recent PL Title</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Manchester United</strong></td>
                      <td>13</td>
                      <td>1992-93</td>
                      <td>2012-13</td>
                    </tr>
                    <tr>
                      <td><strong>Manchester City</strong></td>
                      <td>8</td>
                      <td>2011-12</td>
                      <td>2023-24</td>
                    </tr>
                    <tr>
                      <td><strong>Chelsea</strong></td>
                      <td>5</td>
                      <td>2004-05</td>
                      <td>2016-17</td>
                    </tr>
                    <tr>
                      <td><strong>Arsenal</strong></td>
                      <td>4</td>
                      <td>1997-98</td>
                      <td>2025-26</td>
                    </tr>
                    <tr>
                      <td><strong>Liverpool</strong></td>
                      <td>2</td>
                      <td>2019-20</td>
                      <td>2024-25</td>
                    </tr>
                    <tr>
                      <td><strong>Blackburn Rovers</strong></td>
                      <td>1</td>
                      <td>1994-95</td>
                      <td>1994-95</td>
                    </tr>
                    <tr>
                      <td><strong>Leicester City</strong></td>
                      <td>1</td>
                      <td>2015-16</td>
                      <td>2015-16</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                The gap between Manchester United and the rest reflects Sir Alex Ferguson&apos;s 21-season Premier League run. Manchester United have not won the title since his retirement in 2013, while Manchester City won six trophies in seven seasons under Pep Guardiola between 2017-18 and 2023-24.
              </p>

              <h2 className={styles.h2}>How Do Premier League Points and Title Races Get Decided?</h2>
              <p className={styles.paragraph}>
                Every Premier League champion since 1992 has been decided over a double round-robin season where clubs earn three points for a win, one point for a draw, and zero for a loss. When two clubs finish level on points, goal difference separates them before goals scored or head-to-head results are considered.
              </p>
              <p className={styles.paragraph}>
                The 2011-12 season remains the most dramatic example of that rule. Manchester City and Manchester United both finished on 89 points, and City claimed their first Premier League title on goal difference (+64 compared to +56) after Sergio Aguero scored in stoppage time on the final day. To test scenarios yourself, use our{" "}
                <Link
                  href="/goal-difference-and-league-table-calculator/"
                  className={styles.linkText}
                >
                  goal difference and league table calculator
                </Link>.
              </p>
              <p className={styles.paragraph}>
                Indian viewers who also follow Spanish football sometimes expect head-to-head records to act as the first tie-breaker. That rule applies in Spain, not England, as covered in our comparison of{" "}
                <Link
                  href="/la-liga-vs-premier-league-key-differences-for-fans/"
                  className={styles.linkText}
                >
                  key differences between La Liga and the Premier League
                </Link>.
              </p>

              <h2 className={styles.h2}>Which Managers Have Won the Most Premier League Titles?</h2>
              <p className={styles.paragraph}>
                Sir Alex Ferguson stands far ahead of every manager in Premier League history with 13 titles, all with Manchester United. Pep Guardiola sits second with 6 trophies at Manchester City, followed by Arsene Wenger (3 with Arsenal) and Jose Mourinho (3 with Chelsea).
              </p>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Single-Title Champions</div>
                <p style={{ margin: 0 }}>
                  Beyond the top four, nine managers have won a single Premier League title each: Kenny Dalglish (Blackburn Rovers), Carlo Ancelotti (Chelsea), Roberto Mancini (Manchester City), Manuel Pellegrini (Manchester City), Claudio Ranieri (Leicester City), Antonio Conte (Chelsea), Jurgen Klopp (Liverpool), Arne Slot (Liverpool), and Mikel Arteta (Arsenal). Every single one of those managers lifted the trophy in a distinct tactical era—from Dalglish&apos;s direct 4-4-2 in 1994-95 to Guardiola&apos;s positional play, Slot&apos;s balanced pressing system in 2024-25, and Arteta&apos;s structured title charge in 2025-26.
                </p>
              </div>

              <h2 className={styles.h2}>What Do Fans Often Get Wrong About Premier League Title Records?</h2>
              <p className={styles.paragraph}>
                English football&apos;s rebrand in 1992 creates frequent confusion in pubs, social media debates, and sports quizzes. Clearing up these four distinctions prevents common statistical errors:
              </p>

              {/* Invincibles vs Centurions Graphic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/arsenal-invincibles-vs-man-city-centurions.jpg"
                  alt="Premier League Legends comparison: Arsenal 2003-04 Invincibles vs Manchester City 2017-18 Centurions"
                  width={1268}
                  height={710}
                  className={styles.articleImage}
                />
                <p className={styles.imageCaption}>
                  Historic single-season benchmarks: Arsenal&apos;s unbeaten 90-point campaign (2003-04) compared against Manchester City&apos;s 100-point record (2017-18).
                </p>
              </div>

              <ul className={styles.ruleList}>
                <li>
                  <strong>Football did not start in 1992:</strong> Top-flight English football began in 1888. Including pre-1992 First Division titles, both Liverpool and Manchester United have 20 English league championships as of May 2025, not 2 and 13.
                </li>
                <li>
                  <strong>The &ldquo;Invincibles&rdquo; were not the highest-scoring or highest-points team:</strong> Arsenal&apos;s 2003-04 unbeaten side finished with 90 points (26 wins, 12 draws). Manchester City reached 100 points in 2017-18, Liverpool scored 99 points in 2019-20, and Chelsea earned 95 points in 2004-05.
                </li>
                <li>
                  <strong>Champions do not get a playoff:</strong> Unlike the Indian Super League or American sports leagues, the Premier League has no knockout final. The club at the top of the table after 38 matches lifts the trophy.
                </li>
                <li>
                  <strong>Trophy counts differ from fantasy or match terminology:</strong> Fans using a{" "}
                  <Link href="/" className={styles.linkText}>
                    Tiger365 id
                  </Link>{" "}
                  for match research should verify whether a graphic shows &ldquo;Premier League titles (since 1992)&rdquo; or &ldquo;All-time English top-flight titles (since 1888).&rdquo; If any football stat term feels unfamiliar, check our{" "}
                  <Link
                    href="/tiger365-id-sports-terms-glossary/"
                    className={styles.linkText}
                  >
                    Tiger365 id sports terms glossary
                  </Link>.
                </li>
              </ul>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>18+ Responsible Play Note</div>
                <p style={{ margin: 0 }}>
                  Note for readers: Any sports gaming or real-money platform access associated with a Tiger365 id is strictly for adults aged 18 and above. Play responsibly and never treat historical title lists as guarantees of future match results.
                </p>
              </div>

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
                    href="https://www.premierleague.com/history"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    Premier League Official History
                  </a>{" "}
                  &amp; Past Winners Archive, accessed December 2026.
                </li>
                <li>
                  <a
                    href="https://en.wikipedia.org/wiki/List_of_English_football_champions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    English Football League (EFL) Historical Records &amp; Top-Flight Champions
                  </a>
                  , accessed December 2026.
                </li>
                <li>
                  <a
                    href="https://www.myfootballfacts.com/premier-league/all-time-premier-league/tables-stats/all-time-premier-league-table/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    BBC Sport / MyFootballFacts Football Archives
                  </a>{" "}
                  (Season-by-Season Premier League Tables, 1992-93 to 2025-26), accessed December 2026.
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
