import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SportsSidebar from "@/components/SportsSidebar";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "Fantasy Football Tips for Beginners",
  description: "Learn fantasy football basics, scoring, budget splits, and captaincy tips. Start building smarter squads for Indian fans",
  alternates: {
    canonical: "/fantasy-football-tips-beginners/",
  },
  openGraph: {
    title: "Fantasy Football Tips for Beginners",
    description: "Learn fantasy football basics, scoring, budget splits, and captaincy tips. Start building smarter squads for Indian fans",
    url: "https://tiger365play.com/fantasy-football-tips-beginners/",
    siteName: "Tiger365 Play",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fantasy Football Tips for Beginners",
    description: "Learn fantasy football basics, scoring, budget splits, and captaincy tips. Start building smarter squads for Indian fans",
  },
};

const faqs = [
  {
    q: "How can I start playing fantasy football as a complete beginner?",
    a: "Pick one league you already watch regularly, such as the Premier League or the ISL. Read the platform's scoring rules, build a 15-player squad focused on guaranteed starters, and make only small weekly changes based on upcoming fixtures and injury news.",
  },
  {
    q: "Is a Tiger 365 id online free to learn fantasy strategy with?",
    a: "Learning fantasy football strategy costs nothing, and many official league games offer free-to-play seasons. If you choose to join paid contests or real-money gaming platforms through a Tiger 365 id online, confirm you meet the 18+ age requirement and check the platform's rules and fees before depositing.",
  },
  {
    q: "What is the best formation to use in fantasy football?",
    a: "Most experienced managers favor a 3-5-2 or 3-4-3 formation because midfielders and forwards usually offer higher weekly points potential than defenders. You only need three starting defenders unless you own attacking full-backs from top defensive clubs.",
  },
  {
    q: "How often should I check injury news before a matchweek?",
    a: "Check manager press conferences the day before the gameweek deadline. In European leagues, most Friday afternoon updates occur between 6:00 PM and 8:30 PM IST, giving Indian managers plenty of time to adjust their starting XI before the deadline locks.",
  },
  {
    q: "Should I keep players from my favorite football club?",
    a: "Keeping one or two favorites makes matches more fun to watch, provided they start regularly and offer fair value for their price. Letting club loyalty dictate half your squad usually hurts your points total during tough fixture runs.",
  },
];

export default function FantasyFootballBeginnersPage() {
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
    headline: "Fantasy Football Tips for Beginners",
    description: "Learn fantasy football basics, scoring, budget splits, and captaincy tips. Start building smarter squads for Indian fans",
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
      "@id": "https://tiger365play.com/fantasy-football-tips-beginners/",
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
            <span className="ticker-badge">FANTASY STRATEGY</span>
            <span className="ticker-text">
              Fantasy Football Tips for Beginners: Scoring Rules, 15-Player Budget Splits &amp; Captaincy Strategy
            </span>
          </div>

          <article className={styles.articleWrapper}>
            <div className={styles.articleBody}>
              <h1 className={styles.h1}>
                Fantasy Football Tips for Beginners
              </h1>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Key Takeaways</div>
                <ul className={styles.ruleList} style={{ marginBottom: 0 }}>
                  <li>
                    A balanced 15-player squad matters more than spending half your budget on two superstars and filling the rest with benchwarmers who rarely start.
                  </li>
                  <li>
                    Picking the right captain doubles that player&apos;s score for the gameweek, making captaincy selection the single highest-impact weekly decision.
                  </li>
                  <li>
                    Checking fixture runs over four to six matches helps you plan transfers early and avoid losing points to unnecessary hits.
                  </li>
                  <li>
                    Fantasy sports involving real money are strictly for adults aged 18 and above; always play responsibly and set a clear budget.
                  </li>
                </ul>
              </div>

              <p className={styles.paragraph}>
                Fantasy football turns real-world match stats into a weekly strategy game where you manage a virtual squad of players from leagues like the Premier League or the Indian Super League (ISL). Whether you track matches on your phone or follow weekly lineups with a{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger 365 id online
                </Link>
                , success comes down to picking players who regularly deliver goals, assists, and clean sheets at a fair price. Most beginners lose ground early by choosing their favorite club&apos;s players or chasing last week&apos;s high scorers instead of planning ahead.
              </p>

              <p className={styles.paragraph}>
                If you are still getting used to football terminology like assists, clean sheets, or expected goals, keep the{" "}
                <Link
                  href="/tiger365-id-sports-terms-glossary/"
                  className={styles.linkText}
                >
                  Tiger 365 sports terms glossary
                </Link>{" "}
                handy while you build your first squad.
              </p>

              <h2 className={styles.h2}>How does fantasy football scoring work?</h2>
              <p className={styles.paragraph}>
                Fantasy football awards points based on what your selected players do on the pitch during an official matchweek. In standard formats such as Fantasy Premier League (FPL), forwards earn fewer points for a goal than defenders or midfielders, while defenders and goalkeepers earn full clean sheet points when their team concedes zero goals.
              </p>
              <p className={styles.paragraph}>
                Understanding the difference between positions stops you from overpaying for players who only collect two points for playing 60 minutes. A wing-back who crosses frequently and plays in a solid defense often outscores a famous defensive midfielder over a full season.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Action</th>
                      <th>Goalkeeper</th>
                      <th>Defender</th>
                      <th>Midfielder</th>
                      <th>Forward</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Goal scored</strong></td>
                      <td>10 pts (or 6, varies by platform)</td>
                      <td>6 pts</td>
                      <td>5 pts</td>
                      <td>4 pts</td>
                    </tr>
                    <tr>
                      <td><strong>Assist</strong></td>
                      <td>3 pts</td>
                      <td>3 pts</td>
                      <td>3 pts</td>
                      <td>3 pts</td>
                    </tr>
                    <tr>
                      <td><strong>Clean sheet (60+ mins)</strong></td>
                      <td>4 pts</td>
                      <td>4 pts</td>
                      <td>1 pt</td>
                      <td>0 pts</td>
                    </tr>
                    <tr>
                      <td><strong>60+ minutes played</strong></td>
                      <td>2 pts</td>
                      <td>2 pts</td>
                      <td>2 pts</td>
                      <td>2 pts</td>
                    </tr>
                    <tr>
                      <td><strong>Yellow card</strong></td>
                      <td>-1 pt</td>
                      <td>-1 pt</td>
                      <td>-1 pt</td>
                      <td>-1 pt</td>
                    </tr>
                    <tr>
                      <td><strong>Red card</strong></td>
                      <td>-3 pts</td>
                      <td>-3 pts</td>
                      <td>-3 pts</td>
                      <td>-3 pts</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                <em>Note:</em> Exact scoring values vary between official league games like FPL, ISL Fantasy, and private platforms. Always check the rules tab inside your chosen platform before locking your team.
              </p>

              <h2 className={styles.h2}>How should beginners build their first fantasy squad?</h2>
              <p className={styles.paragraph}>
                A strong beginner squad puts most of its virtual budget into the starting XI rather than leaving expensive players sitting on the bench. Most fantasy football games give you a fixed budget (for example, £100 million in FPL) to pick 15 players: two goalkeepers, five defenders, five midfielders, and three forwards.
              </p>

              {/* 3-5-2 Balanced Squad Infographic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/fantasy-football-352-squad-budget.jpg"
                  alt="Fantasy Football 3-5-2 Formation Balanced Squad example showing budget allocation across positions"
                  width={1292}
                  height={863}
                  className={styles.articleImage}
                  priority
                />
                <p className={styles.imageCaption}>
                  Example 3-5-2 starting XI budget allocation (£91.0m across 11 starters, leaving reserve funds for 4 bench slots within a £100m squad budget).
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Prioritize nailed-on starters first</div>
                <p style={{ margin: 0 }}>
                  A &ldquo;nailed-on&rdquo; starter is a player who plays 75 to 90 minutes almost every match when fit. In fantasy football, availability beats reputation. A midfielder priced modestly who starts every week and takes corners will usually bring steadier returns than a big-name signing who rotates in and out of the lineup.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Pick attacking full-backs and set-piece takers</div>
                <p style={{ margin: 0 }}>
                  Defenders who push high up the pitch give you two routes to points: clean sheets and attacking returns. Knowing how teams set up helps you spot these players early. Our breakdown of{" "}
                  <Link
                    href="/football-positions-and-formations-explained-4-3-3-4-4-2-3-5-2/"
                    className={styles.linkText}
                  >
                    football positions and formations explained
                  </Link>{" "}
                  shows why wing-backs in a 3-5-2 often carry more attacking threat than traditional center-backs in a 4-4-2.
                </p>
              </div>

              <div className={styles.stepBox}>
                <div className={styles.stepTitle}>Spread risk across fixtures</div>
                <p style={{ margin: 0 }}>
                  Avoid loading up on four or five players from the same club, especially in defense. If that team concedes a late goal in the 89th minute, all your defenders lose their clean sheet points in a single moment. Spreading your picks across three to four reliable clubs protects your weekly score from one bad afternoon.
                </p>
              </div>

              <h2 className={styles.h2}>What makes a good captaincy choice each week?</h2>
              <p className={styles.paragraph}>
                Your captain&apos;s points count double every gameweek, so picking the right armband holder often separates a good week from a disappointing one. Beginners should stick to a simple three-step filter before confirming their captain:
              </p>

              {/* Captaincy 3 Key Checks Infographic */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/fantasy-football-captaincy-checks.jpg"
                  alt="Fantasy Football 3 Key Checks Before Picking a Captain: Fixture Difficulty, Minutes Played, Penalty Duties"
                  width={1283}
                  height={857}
                  className={styles.articleImage}
                />
                <p className={styles.imageCaption}>
                  Captaincy checklist: Weigh fixture difficulty, reliable 90-minute pitch time, and penalty-taking duties before locking the armband.
                </p>
              </div>

              <ul className={styles.ruleList}>
                <li>
                  <strong>Guaranteed minutes:</strong> Pick someone likely to play at least 75 minutes.
                </li>
                <li>
                  <strong>Home advantage and opponent:</strong> Attackers facing a newly promoted side or a defense conceding heavily at home generally offer safer upside.
                </li>
                <li>
                  <strong>Penalty and set-piece duties:</strong> A forward or midfielder on penalties has an extra path to points even when their team struggles in open play.
                </li>
              </ul>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Captaincy Swing Example (Hypothetical)</div>
                <p style={{ margin: 0 }}>
                  If a striker scores 1 goal and plays 90 minutes in a standard format, that gives 6 points (12 as captain). If the same striker also takes a penalty and registers an assist, the captaincy swing jumps to 18 points in a single match.
                </p>
              </div>

              <h2 className={styles.h2}>When should you use transfers and special chips?</h2>
              <p className={styles.paragraph}>
                Most fantasy football formats grant one free transfer per gameweek, with extra transfers costing a points deduction (commonly -4 points per extra move in FPL). Saving transfers for genuine injuries, suspensions, or clear fixture swings keeps your score steady over a long season.
              </p>

              <h3 className={styles.h3}>Plan around fixture runs, not single matches</h3>
              <p className={styles.paragraph}>
                Before transferring a player out after one blank week, check the team&apos;s next four opponents. A midfielder with three easy home games coming up is usually worth holding. If you follow English football, you can track the seasonal rhythm using the{" "}
                <Link
                  href="/premier-league-2026-27-guide-teams-fixtures-format/"
                  className={styles.linkText}
                >
                  Premier League 2026-27 guide
                </Link>{" "}
                to spot congested winter weeks where managers rotate players heavily. For domestic Indian fans, the{" "}
                <Link
                  href="/indian-super-league-isl-guide-teams-format-winners/"
                  className={styles.linkText}
                >
                  Indian Super League (ISL) guide
                </Link>{" "}
                helps you map out club form across the league phase.
              </p>

              <h3 className={styles.h3}>Watch real-life transfer windows</h3>
              <p className={styles.paragraph}>
                Real-world transfers reshape fantasy values overnight. A backup striker can suddenly become a starter if the club sells its main forward, while a new arrival might reduce minutes for an existing winger. Checking our overview of{" "}
                <Link
                  href="/how-football-transfer-windows-work-fifa-rules-guide/"
                  className={styles.linkText}
                >
                  how football transfer windows work
                </Link>{" "}
                helps you understand why mid-season moves happen and when deadlines close.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Strategy Move</th>
                      <th>Good Time to Use</th>
                      <th>Poor Time to Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Free Transfer</strong></td>
                      <td>Replacing an injured starter or targeting a 4-match run of weaker opponents</td>
                      <td>Knee-jerk swapping after a single quiet match</td>
                    </tr>
                    <tr>
                      <td><strong>Point Hit (-4)</strong></td>
                      <td>When you have fewer than 11 fit starters</td>
                      <td>Chasing last week&apos;s surprise hat-trick hero</td>
                    </tr>
                    <tr>
                      <td><strong>Wildcard / Squad Reset</strong></td>
                      <td>During a major fixture swing or after a transfer window closes</td>
                      <td>In Gameweek 2 or 3 out of panic</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className={styles.h2}>Common mistakes beginners make in fantasy football</h2>
              <p className={styles.paragraph}>
                The fastest way to climb mini-league rankings is to avoid the unforced errors that hurt most new managers during the first two months of a season.
              </p>
              <ul className={styles.ruleList}>
                <li>
                  <strong>Picking defensive midfielders for big names:</strong> World-class ball-winners rarely score or assist regularly, so they cap out at 2 or 3 points most weeks.
                </li>
                <li>
                  <strong>Ignoring the vice-captain:</strong> If your captain misses a match unexpectedly, the armband passes automatically to your vice-captain. Always assign it to a different club&apos;s reliable starter.
                </li>
                <li>
                  <strong>Taking frequent point hits:</strong> Losing 4 points every week adds up to over 150 points across a 38-game season, which is hard to recover from even with lucky picks.
                </li>
                <li>
                  <strong>Leaving deadlines too late:</strong> Lineups, injuries, and press conference updates drop before the lock time. Set a reminder at least 60 minutes before kickoff (in IST, late Saturday night fixtures in Europe can catch Indian fans off guard).
                </li>
              </ul>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>Responsible Gaming Note</div>
                <p style={{ margin: 0 }}>
                  Platforms using a{" "}
                  <Link href="/" className={styles.linkText}>
                    Tiger 365 id online
                  </Link>{" "}
                  for fantasy contests or real-money gaming are strictly for users aged 18 and above. Treat fantasy football as entertainment, never chase losses, and only use funds you can afford to lose.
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
                    href="https://fantasy.premierleague.com/help/rules"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    Premier League, Fantasy Premier League Rules &amp; Scoring Guide
                  </a>{" "}
                  (accessed December 2026)
                </li>
                <li>
                  <a
                    href="https://www.fifa.com/legal/football-regulatory"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    FIFA, Regulations on the Status and Transfer of Players
                  </a>{" "}
                  (accessed December 2026)
                </li>
                <li>
                  <a
                    href="https://www.indiansuperleague.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    Indian Super League, Official League Rules and Format
                  </a>{" "}
                  (accessed December 2026)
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
