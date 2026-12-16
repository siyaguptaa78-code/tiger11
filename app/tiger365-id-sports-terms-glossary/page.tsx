import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SportsSidebar from "@/components/SportsSidebar";
import styles from "./article.module.css";

export const metadata: Metadata = {
  title: "Tiger365 id Sports Terms Glossary: Football, Cricket, Tennis",
  description: "Plain-English glossary of football, cricket, tennis and kabaddi terms for Tiger365 id readers. Learn offside, LBW, deuce and raid fast.",
  alternates: {
    canonical: "/tiger365-id-sports-terms-glossary/",
  },
  openGraph: {
    title: "Tiger365 id Sports Terms Glossary: Football, Cricket, Tennis",
    description: "Plain-English glossary of football, cricket, tennis and kabaddi terms for Tiger365 id readers. Learn offside, LBW, deuce and raid fast.",
    url: "https://tiger365play.com/tiger365-id-sports-terms-glossary/",
    siteName: "Tiger365 Play",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiger365 id Sports Terms Glossary: Football, Cricket, Tennis",
    description: "Plain-English glossary of football, cricket, tennis and kabaddi terms for Tiger365 id readers. Learn offside, LBW, deuce and raid fast.",
  },
};

const faqs = [
  {
    q: "How many balls are in an over in cricket?",
    a: "An over has six legal deliveries. Wides and no-balls do not count, so the bowler bowls them again.",
  },
  {
    q: "What does love mean in tennis?",
    a: "Love means zero. A score of \"love-15\" means the server has 0 points and the receiver has 15.",
  },
  {
    q: "What is a hat-trick in cricket compared with football?",
    a: "In football it is three goals by one player in a match. In cricket it is three wickets by one bowler on three consecutive deliveries.",
  },
  {
    q: "How many points is a super tackle worth in kabaddi?",
    a: "A super tackle is worth 2 points in Pro Kabaddi-style rules.",
  },
  {
    q: "Does knowing these terms help with betting markets?",
    a: "Sports terms appear in many markets, but knowing them does not predict outcomes or guarantee returns. Betting is for adults only (18+), so play responsibly.",
  },
];

export default function SportsTermsGlossaryPage() {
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
    headline: "Sports Terms Glossary: Football, Cricket, Tennis and Kabaddi",
    description: "Plain-English glossary of football, cricket, tennis and kabaddi terms for Tiger365 id readers. Learn offside, LBW, deuce and raid fast.",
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
      "@id": "https://tiger365play.com/tiger365-id-sports-terms-glossary/",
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
            <span className="ticker-badge">SPORTS GLOSSARY</span>
            <span className="ticker-text">
              Plain-English Sports Terms Glossary: Football, Cricket, Tennis &amp; Kabaddi Explained Clearly
            </span>
          </div>

          <article className={styles.articleWrapper}>
            <div className={styles.articleBody}>
              <h1 className={styles.h1}>
                Sports Terms Glossary: Football, Cricket, Tennis and Kabaddi
              </h1>

              <p className={styles.paragraph}>
                A match report makes sense once you know the words. This glossary explains the key terms in four sports in one or two lines each. If you follow football, start with the guide to{" "}
                <Link
                  href="/football-positions-and-formations-explained-4-3-3-4-4-2-3-5-2/"
                  className={styles.linkText}
                >
                  football positions and formations
                </Link>
                , then use the tables below for everything else. Rules shown are accurate as of December 2026, and some differ by competition.
              </p>

              <div className={styles.calloutCard}>
                <div className={styles.calloutTitle}>18+ Responsible Play Notice</div>
                <p style={{ margin: 0 }}>
                  18+ only. If you take part in any real-money game, play responsibly and never expect guaranteed results.
                </p>
              </div>

              <h2 className={styles.h2}>What football terms should every fan know?</h2>
              <p className={styles.paragraph}>
                Football commentary uses a small set of terms again and again. The table covers the ones fans meet most, and the{" "}
                <Link
                  href="/offside-rule-explained-simple-examples/"
                  className={styles.linkText}
                >
                  offside rule explained with simple examples
                </Link>{" "}
                goes deeper on the trickiest one.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Term</th>
                      <th>Meaning</th>
                      <th>Example (hypothetical)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Offside</strong></td>
                      <td>An attacker is nearer the opponent&apos;s goal line than both the ball and the second-last defender when a teammate plays the ball, and is involved in play.</td>
                      <td>A striker is beyond the second-last defender and receives a forward pass. Flag goes up.</td>
                    </tr>
                    <tr>
                      <td><strong>Clean sheet</strong></td>
                      <td>A team concedes no goals in a match.</td>
                      <td>A 2–0 win is a clean sheet for the winner.</td>
                    </tr>
                    <tr>
                      <td><strong>Hat-trick</strong></td>
                      <td>Three goals by one player in a match.</td>
                      <td>A forward scores in the 10th, 55th and 80th minutes.</td>
                    </tr>
                    <tr>
                      <td><strong>Aggregate score</strong></td>
                      <td>The combined score over two legs of a tie.</td>
                      <td>2–1 then 1–1 gives 3–2 on aggregate.</td>
                    </tr>
                    <tr>
                      <td><strong>Stoppage time</strong></td>
                      <td>Minutes added for delays such as injuries and substitutions. The referee decides the amount.</td>
                      <td>Four minutes are signalled after 90.</td>
                    </tr>
                    <tr>
                      <td><strong>Extra time</strong></td>
                      <td>Two extra periods of 15 minutes, played in some knockout games when scores are level.</td>
                      <td>Played before penalties.</td>
                    </tr>
                    <tr>
                      <td><strong>Penalty shootout</strong></td>
                      <td>Each team takes alternating penalty kicks to decide a drawn knockout tie.</td>
                      <td>Five kicks each, then sudden death.</td>
                    </tr>
                    <tr>
                      <td><strong>Set piece</strong></td>
                      <td>A planned restart such as a corner, free kick or throw-in.</td>
                      <td>A near-post corner routine.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Offside Visual Diagram */}
              <div className={styles.imageContainer}>
                <Image
                  src="/images/offside-example-football-glossary.jpg"
                  alt="Offside Example in Football diagram showing attacker level with second-last defender when the pass is played"
                  width={1281}
                  height={926}
                  className={styles.articleImage}
                  priority
                />
                <p className={styles.imageCaption}>
                  Offside visual reference: An attacker level with the second-last defender when the pass is played stays onside.
                </p>
              </div>

              <h3 className={styles.h3}>How does VAR fit in?</h3>
              <p className={styles.paragraph}>
                VAR is the video assistant referee, a review team that checks goals, penalties, direct red cards and mistaken identity. The{" "}
                <Link
                  href="/var-in-football-how-it-works-controversies/"
                  className={styles.linkText}
                >
                  VAR in football guide
                </Link>{" "}
                covers how reviews work and why they cause arguments.
              </p>
              <p className={styles.paragraph}>
                For league tables, goal difference is goals scored minus goals conceded. You can test it with the{" "}
                <Link
                  href="/goal-difference-and-league-table-calculator/"
                  className={styles.linkText}
                >
                  goal difference and league table calculator
                </Link>.
              </p>

              <h2 className={styles.h2}>What do the main cricket terms mean?</h2>
              <p className={styles.paragraph}>
                Cricket scorecards pack in numbers, and each one has a simple meaning. The terms below apply across Test, ODI and T20 cricket unless a note says otherwise.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Term</th>
                      <th>Meaning</th>
                      <th>Example (hypothetical)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Over</strong></td>
                      <td>Six legal deliveries bowled by one bowler.</td>
                      <td>Wides and no-balls are re-bowled.</td>
                    </tr>
                    <tr>
                      <td><strong>Maiden over</strong></td>
                      <td>An over in which the bowler concedes no runs off the bat (or wides/no-balls).</td>
                      <td>Six dot balls.</td>
                    </tr>
                    <tr>
                      <td><strong>LBW</strong></td>
                      <td>Leg before wicket. A batter can be out if the ball would have hit the stumps but struck the pad or body first, subject to conditions.</td>
                      <td>Ball hits pad in line with the stumps.</td>
                    </tr>
                    <tr>
                      <td><strong>Strike rate</strong></td>
                      <td>A batter&apos;s runs per 100 balls faced.</td>
                      <td>30 off 20 balls is a strike rate of 150.</td>
                    </tr>
                    <tr>
                      <td><strong>Economy rate</strong></td>
                      <td>Runs a bowler concedes per over.</td>
                      <td>24 runs in 4 overs is 6.00.</td>
                    </tr>
                    <tr>
                      <td><strong>Duck</strong></td>
                      <td>A batter is dismissed for zero.</td>
                      <td>Out first ball is a &ldquo;golden duck&rdquo;.</td>
                    </tr>
                    <tr>
                      <td><strong>Net run rate (NRR)</strong></td>
                      <td>Runs scored per over minus runs conceded per over, used to separate teams level on points.</td>
                      <td>Higher NRR ranks a team higher.</td>
                    </tr>
                    <tr>
                      <td><strong>Duckworth-Lewis-Stern (DLS)</strong></td>
                      <td>A method that resets targets when rain cuts a limited-overs match.</td>
                      <td>A new target is set after a rain delay.</td>
                    </tr>
                    <tr>
                      <td><strong>Follow-on</strong></td>
                      <td>In a Test, the leading team can make the other side bat again if it leads by 200 or more runs in a match of five days or more.</td>
                      <td>Captain&apos;s choice, not automatic.</td>
                    </tr>
                    <tr>
                      <td><strong>Free hit</strong></td>
                      <td>In limited-overs cricket, the delivery after a no-ball for overstepping (or certain illegal deliveries), where the batter can only be run out.</td>
                      <td>After a no-ball, the batter gets a free hit. Even if the ball hits the stumps, they cannot be bowled out.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className={styles.h3}>What is the difference between a wide and a no-ball?</h3>
              <p className={styles.paragraph}>
                A wide is a delivery too far from the batter to hit. A no-ball is an illegal delivery, such as overstepping the crease. Both add a run to the total and must be bowled again.
              </p>

              <h2 className={styles.h2}>How do tennis scoring terms work?</h2>
              <p className={styles.paragraph}>
                Tennis scoring uses points, games and sets, and the odd words come from habit rather than logic. The full breakdown is in the{" "}
                <Link
                  href="/tennis-scoring-system-explained-points-games-sets-tiebreak/"
                  className={styles.linkText}
                >
                  tennis scoring system explained
                </Link>{" "}
                post, and the key words are below.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Term</th>
                      <th>Meaning</th>
                      <th>Example (hypothetical)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Love</strong></td>
                      <td>Zero points.</td>
                      <td>&ldquo;Love-30&rdquo; means 0 to 30.</td>
                    </tr>
                    <tr>
                      <td><strong>Deuce</strong></td>
                      <td>40–40. A player must then win two points in a row.</td>
                      <td>Rally after rally at deuce.</td>
                    </tr>
                    <tr>
                      <td><strong>Advantage</strong></td>
                      <td>The point after deuce that puts a player one point from the game.</td>
                      <td>Server wins the next point and takes the game.</td>
                    </tr>
                    <tr>
                      <td><strong>Break of serve</strong></td>
                      <td>Winning a game when your opponent is serving.</td>
                      <td>A player breaks to lead 4–3.</td>
                    </tr>
                    <tr>
                      <td><strong>Ace</strong></td>
                      <td>A serve the receiver does not touch.</td>
                      <td>A 200 km/h serve down the T.</td>
                    </tr>
                    <tr>
                      <td><strong>Double fault</strong></td>
                      <td>Two failed serves in a row, giving the point away.</td>
                      <td>Server loses the point.</td>
                    </tr>
                    <tr>
                      <td><strong>Tiebreak</strong></td>
                      <td>Played at 6–6 in most sets. First to 7 points, winning by 2.</td>
                      <td>Final-set rules differ by tournament.</td>
                    </tr>
                    <tr>
                      <td><strong>Let</strong></td>
                      <td>A serve that clips the net and lands in, so it is replayed.</td>
                      <td>Server gets the serve again.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={styles.paragraph}>
                Final-set tiebreak rules vary between the Grand Slams.
              </p>

              <h2 className={styles.h2}>What do raid, tackle and bonus mean in kabaddi?</h2>
              <p className={styles.paragraph}>
                In kabaddi, a raider crosses into the opponent&apos;s half, tries to touch defenders and return safely, while defenders try to hold the raider. The{" "}
                <Link
                  href="/kabaddi-rules-explained-raid-tackle-bonus-super-tackle/"
                  className={styles.linkText}
                >
                  kabaddi rules explained post
                </Link>{" "}
                walks through scoring, and the table gives the vocabulary. Details below follow Pro Kabaddi League style rules.
              </p>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Term</th>
                      <th>Meaning</th>
                      <th>Example (hypothetical)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Raid</strong></td>
                      <td>One attacker&apos;s turn in the opponent&apos;s half.</td>
                      <td>Raider touches two defenders and returns.</td>
                    </tr>
                    <tr>
                      <td><strong>Tackle</strong></td>
                      <td>Defenders stop the raider from returning, scoring a point for the defending side.</td>
                      <td>Ankle hold plus a chain tackle.</td>
                    </tr>
                    <tr>
                      <td><strong>Bonus point</strong></td>
                      <td>A raider crosses the bonus line when enough defenders are on the mat (usually six or more) and returns safely.</td>
                      <td>One extra point.</td>
                    </tr>
                    <tr>
                      <td><strong>Super tackle</strong></td>
                      <td>A tackle made when the defending side has three or fewer players on the mat, worth 2 points.</td>
                      <td>Three defenders catch the raider.</td>
                    </tr>
                    <tr>
                      <td><strong>Do-or-die raid</strong></td>
                      <td>On a team&apos;s third empty raid in a row, the raider must score or be out.</td>
                      <td>Pressure raid.</td>
                    </tr>
                    <tr>
                      <td><strong>All out</strong></td>
                      <td>A team has every player out, so the other side scores 2 extra points.</td>
                      <td>Mat is cleared.</td>
                    </tr>
                    <tr>
                      <td><strong>Revival</strong></td>
                      <td>When a team scores a touch or tackle point, an eliminated player returns to the mat in the order they were put out.</td>
                      <td>One player back per point.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className={styles.h2}>
                Does this glossary explain a{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365 id
                </Link>
                ?
              </h2>
              <p className={styles.paragraph}>
                No. This post explains sports words only. Questions about registering for or using a{" "}
                <Link href="/" className={styles.linkText}>
                  Tiger365 id
                </Link>{" "}
                belong on the site&apos;s dedicated help or{" "}
                <Link href="/tiger365play-guide/" className={styles.linkText}>
                  Tiger365Play guide
                </Link>{" "}
                pages. Knowing a term such as &ldquo;strike rate&rdquo; also does not predict a result or guarantee any outcome.
              </p>

              <h2 className={styles.h2}>What do fans often get wrong about these terms?</h2>
              <p className={styles.paragraph}>
                Fans mix up a few terms often enough to cause real confusion. Here are the common ones:
              </p>
              <ul className={styles.ruleList}>
                <li>
                  <strong>Deuce is not 30–30.</strong> Tennis deuce is 40–40 only.
                </li>
                <li>
                  <strong>An ace is not any good serve.</strong> It must go untouched by the receiver.
                </li>
                <li>
                  <strong>A maiden over is not a wicket.</strong> It means no runs were conceded, and a wicket can still fall in it.
                </li>
                <li>
                  <strong>Stoppage time is not fixed.</strong> The referee decides it, and the board only shows a minimum.
                </li>
                <li>
                  <strong>The away goals rule no longer decides UEFA ties.</strong> UEFA dropped it from 2021–22.
                </li>
                <li>
                  <strong>Offside is judged when the pass is played,</strong> not when the attacker receives the ball.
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
                  <a
                    href="https://www.theifab.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    IFAB, Laws of the Game
                  </a>{" "}
                  (football): theifab.com
                </li>
                <li>
                  <a
                    href="https://www.icc-cricket.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    ICC, Playing Conditions
                  </a>{" "}
                  (cricket): icc-cricket.com
                </li>
                <li>
                  <a
                    href="https://www.itftennis.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    ITF, Rules of Tennis
                  </a>
                  : itftennis.com
                </li>
                <li>
                  <a
                    href="https://www.prokabaddi.com/kabaddi-rules-videos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkText}
                  >
                    Pro Kabaddi League rules
                  </a>{" "}
                  (kabaddi): prokabaddi.com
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
