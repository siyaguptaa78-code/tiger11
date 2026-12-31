import Link from "next/link";
import styles from "./BlogSection.module.css";

export default function BlogSection() {
  return (
    <section className={`section-padding ${styles.section}`} id="blogs">
      <div className="container">
        <h2 className="section-title text-center">
          Latest <span>Sports & Gaming Blogs</span>
        </h2>
        <p className={`text-center ${styles.subtitle}`}>
          Stay updated with Premier League Golden Boot winners, PL title history, fantasy football tips, India&apos;s Olympics medal records, and match insights.
        </p>

        <div className={styles.grid}>
          {/* Card: Premier League Golden Boot Winners */}
          <div className={styles.card}>
            <div className={styles.icon}>👟</div>
            <div className={styles.content}>
              <h3>Premier League Golden Boot Winners</h3>
              <p className={styles.cardDesc}>
                Complete list of Golden Boot winners (1992–2026), Henry &amp; Salah&apos;s joint 4-trophy record, Haaland&apos;s 36-goal mark, and shared award rules.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/premier-league-golden-boot-winners/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Premier League Winners List */}
          <div className={styles.card}>
            <div className={styles.icon}>👑</div>
            <div className={styles.content}>
              <h3>Premier League Winners List Since 1992</h3>
              <p className={styles.cardDesc}>
                Every Premier League champion, runner-up, and winning manager across 34 seasons (1992–2026), plus Fergie, Guardiola, and Invincibles records.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/premier-league-winners-list-since-1992/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Fantasy Football Tips for Beginners */}
          <div className={styles.card}>
            <div className={styles.icon}>⚽</div>
            <div className={styles.content}>
              <h3>Fantasy Football Tips for Beginners</h3>
              <p className={styles.cardDesc}>
                Master fantasy scoring rules, £100m 15-player budget allocation, 3-step captaincy selection, and avoiding common transfer mistakes.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/fantasy-football-tips-beginners/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Olympics Medal Table */}
          <div className={styles.card}>
            <div className={styles.icon}>🏅</div>
            <div className={styles.content}>
              <h3>Olympics Medal Table: India&apos;s Best</h3>
              <p className={styles.cardDesc}>
                India&apos;s 41 Summer Olympic medals (1900–2024): Tokyo 2020 vs Paris 2024 &amp; London 2012 highs, hockey &amp; shooting legacies, and top athletes.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/olympics-medal-table-india-best-performances/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Top Indian Footballers of All Time */}
          <div className={styles.card}>
            <div className={styles.icon}>🇮🇳</div>
            <div className={styles.content}>
              <h3>Top Indian Footballers of All Time</h3>
              <p className={styles.cardDesc}>
                India&apos;s all-time football legends: 1950s–60s Golden Era &amp; 1956 Olympic run, Bhaichung Bhutia vs. Sunil Chhetri records, and FIFA cap rules.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/top-indian-footballers-of-all-time/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Men's Grand Slam Winners List */}
          <div className={styles.card}>
            <div className={styles.icon}>🏆</div>
            <div className={styles.content}>
              <h3>Men&apos;s Grand Slam Winners List &amp; Records</h3>
              <p className={styles.cardDesc}>
                All-time men&apos;s Grand Slam singles leaders (Djokovic 24, Nadal 22, Federer 20), Open Era vs Amateur context, 2020–2026 champions, and Career Grand Slams.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/grand-slam-winners-list-mens-tennis-cricket-id-online-bet/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Grand Slam Differences */}
          <div className={styles.card}>
            <div className={styles.icon}>🎾</div>
            <div className={styles.content}>
              <h3>Grand Slam Differences: All 4 Majors</h3>
              <p className={styles.cardDesc}>
                Compare surfaces, seasons, ball brands, line-calling rules, roofed courts, and 2026 champions across Wimbledon, US Open, French Open, and Australian Open.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/grand-slam-differences/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Sports Terms Glossary */}
          <div className={styles.card}>
            <div className={styles.icon}>📖</div>
            <div className={styles.content}>
              <h3>Sports Terms Glossary: 4 Sports Explained</h3>
              <p className={styles.cardDesc}>
                Plain-English glossary of football, cricket, tennis, and kabaddi terms: offside, VAR, LBW, NRR, deuce, tiebreaks, raids, and super tackles.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/tiger365-id-sports-terms-glossary/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: La Liga vs Premier League */}
          <div className={styles.card}>
            <div className={styles.icon}>⚖️</div>
            <div className={styles.content}>
              <h3>La Liga vs Premier League: Key Differences</h3>
              <p className={styles.cardDesc}>
                Comparing Europe&apos;s top two leagues: playing tempo, tiebreakers (Goal Difference vs. Head-to-Head), PSR vs. Squad Cost Limit, and IST kickoff windows.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/la-liga-vs-premier-league-key-differences-for-fans/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Football Positions & Formations */}
          <div className={styles.card}>
            <div className={styles.icon}>📐</div>
            <div className={styles.content}>
              <h3>Football Positions &amp; Formations Explained</h3>
              <p className={styles.cardDesc}>
                How 4-3-3, 4-4-2, and 3-5-2 shape a match: tactical roles from GK to Striker, midfield overloads, strengths, vulnerabilities, and in-game shifts.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/football-positions-and-formations-explained-4-3-3-4-4-2-3-5-2/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Pro Kabaddi League (PKL) Guide */}
          <div className={styles.card}>
            <div className={styles.icon}>🤼</div>
            <div className={styles.content}>
              <h3>Pro Kabaddi League (PKL) Complete Guide</h3>
              <p className={styles.cardDesc}>
                All 12 PKL franchises, Do-or-Die &amp; Super Tackle rules, Season 1–12 champions list, and verified career raid/tackle records.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/pro-kabaddi-league-pkl-guide-teams-rules-records/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Indian Super League (ISL) Guide */}
          <div className={styles.card}>
            <div className={styles.icon}>🇮🇳</div>
            <div className={styles.content}>
              <h3>Indian Super League (ISL) Complete Guide</h3>
              <p className={styles.cardDesc}>
                Everything about the ISL: League Shield vs. ISL Cup playoff format, all 13 clubs &amp; stadiums, 2014–2025 winners history, and the four-foreigner rule.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/indian-super-league-isl-guide-teams-format-winners/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Premier League 2026-27 Guide */}
          <div className={styles.card}>
            <div className={styles.icon}>🏴󠁧󠁢󠁥󠁮󠁧󠁿</div>
            <div className={styles.content}>
              <h3>Premier League 2026–27 Guide</h3>
              <p className={styles.cardDesc}>
                Complete season guide: 20 clubs, stadiums, managers, stop-clock countdown rules, European qualification spots, and Indian IST fixture telecast slots.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/premier-league-2026-27-guide-teams-fixtures-format/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Goal Difference and League Table Calculator */}
          <div className={styles.card}>
            <div className={styles.icon}>🧮</div>
            <div className={styles.content}>
              <h3>Goal Difference & League Table Calculator</h3>
              <p className={styles.cardDesc}>
                How football standings work: GD formulas, tiebreaker hierarchies (Premier League vs. ISL vs. La Liga), and building your own automated table calculator.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/goal-difference-and-league-table-calculator/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Champions League Format Explained */}
          <div className={styles.card}>
            <div className={styles.icon}>⭐</div>
            <div className={styles.content}>
              <h3>Champions League 36-Team Format Explained</h3>
              <p className={styles.cardDesc}>
                How the 36-team single league table, four-pot draw, Article 18 tiebreakers, and seeded tennis-style knockout bracket work.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/champions-league-format-explained-league-phase-knockouts/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Premier League Points & Tie-Breakers */}
          <div className={styles.card}>
            <div className={styles.icon}>🦁</div>
            <div className={styles.content}>
              <h3>Premier League Points & Tie-Breakers</h3>
              <p className={styles.cardDesc}>
                How Premier League standings work: 3-point system, goal difference tiebreakers, neutral-venue play-offs, relegation, and European qualification permutations.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/how-premier-league-points-relegation-tie-breakers-work/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Tennis Scoring System Explained */}
          <div className={styles.card}>
            <div className={styles.icon}>🎾</div>
            <div className={styles.content}>
              <h3>Tennis Scoring System Explained</h3>
              <p className={styles.cardDesc}>
                Understand the 3-tier hierarchy of points (Love, 15, 30, 40), Deuce and Advantage, winning sets (6–4, 7–5), and 7-point vs. 10-point tiebreaks under ITF rules.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/tennis-scoring-system-explained-points-games-sets-tiebreak/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Basketball Rules & NBA Format */}
          <div className={styles.card}>
            <div className={styles.icon}>🏀</div>
            <div className={styles.content}>
              <h3>Basketball Rules & NBA Format Explained</h3>
              <p className={styles.cardDesc}>
                A complete beginner&apos;s guide to basketball: court dimensions, scoring, 24-second shot clock, fouls vs. violations, NBA vs. FIBA rules, and the road to the NBA Finals.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/basketball-rules-for-beginners-nba-format-explained/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Football Transfer Windows */}
          <div className={styles.card}>
            <div className={styles.icon}>💼</div>
            <div className={styles.content}>
              <h3>Football Transfer Windows Explained</h3>
              <p className={styles.cardDesc}>
                The complete guide to FIFA RSTP rules, three-party agreements, fee amortization, FIFA TMS validation, and Deadline Day in Indian Standard Time (IST).
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/how-football-transfer-windows-work-fifa-rules-guide/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Kabaddi Rules Explained */}
          <div className={styles.card}>
            <div className={styles.icon}>🤼</div>
            <div className={styles.content}>
              <h3>Kabaddi Rules Explained: Raids, Tackles & Scoring</h3>
              <p className={styles.cardDesc}>
                Complete guide to professional kabaddi: court geometry, 30-second raid mechanics, tackle techniques, bonus line trailing foot rules, and super tackles.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/kabaddi-rules-explained-raid-tackle-bonus-super-tackle/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: VAR in Football */}
          <div className={styles.card}>
            <div className={styles.icon}>📺</div>
            <div className={styles.content}>
              <h3>VAR in Football: Technology & Controversies</h3>
              <p className={styles.cardDesc}>
                How video officiating works, the &quot;clear and obvious&quot; standard, the 4 review categories, major controversies, and the Indian horizon with FIFA&apos;s FVS system.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/var-in-football-how-it-works-controversies/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Football Offside Rule */}
          <div className={styles.card}>
            <div className={styles.icon}>⚽</div>
            <div className={styles.content}>
              <h3>Football Offside Rule Explained Simply</h3>
              <p className={styles.cardDesc}>
                Real match examples, IFAB Law 11 checkpoints, the second-last opponent rule, VAR flag delays, active interference, and why goals get ruled out.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/offside-rule-explained-simple-examples/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: IPL 2027 Auction Guide */}
          <div className={styles.card}>
            <div className={styles.icon}>🏏</div>
            <div className={styles.content}>
              <h3>IPL 2027 Auction: Expected Date, Players List, Purse & Rules</h3>
              <p className={styles.cardDesc}>
                Everything confirmed so far about the IPL 2027 auction — retention and RTM rules, the ₹157 crore salary cap, overseas player rules, the Impact Player regulation, and what&apos;s still unannounced.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/ipl-2027-auction-guide/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Tiger365Play Complete Guide */}
          <div className={styles.card}>
            <div className={styles.icon}>🏏</div>
            <div className={styles.content}>
              <h3>Tiger365Play: Complete Guide to Sports & Gaming</h3>
              <p className={styles.cardDesc}>
                Explore Tiger365Play: comprehensive coverage of cricket exchange markets, live in-play betting, account ID setup, login security, and payment methods.
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/tiger365play-guide/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>

          {/* Card: Champions Trophy Winners List */}
          <div className={styles.card}>
            <div className={styles.icon}>🏆</div>
            <div className={styles.content}>
              <h3>Champions Trophy Winners List</h3>
              <p className={styles.cardDesc}>
                {"Cricket's \"mini World Cup\" returned in 2025 with India lifting the trophy in Dubai. Discover every Champions Trophy winner from 1998 to 2025, including runners-up, hosts, and team titles."}
              </p>
              <div className={styles.btnWrapper}>
                <Link href="/champions-trophy-winners-list/" className={styles.moreBtn}>
                  Show More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
