"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { MarketPulse as MarketPulseData } from "../../src/domain/market/pulse";
import { formatIndianNumber, formatPercent } from "../../src/lib/financial-format";
import styles from "./home-market-pulse.module.css";

type Response = {
  data: MarketPulseData | null;
  metadata?: { availability?: string };
  error?: { message?: string };
};

function pillClass(changePercent: number | null) {
  if (changePercent === null) return styles.neutral;
  return changePercent >= 0 ? styles.positive : styles.negative;
}

function pillArrow(changePercent: number | null) {
  if (changePercent === null) return "";
  return changePercent >= 0 ? "▲ " : "▼ ";
}

function PercentPill({ value }: { value: number | null }) {
  return (
    <em className={`${styles.pill} ${pillClass(value)}`}>
      {pillArrow(value)}
      {formatPercent(value, "N/A")}
    </em>
  );
}

function SkeletonCard({ title }: { title: string }) {
  return (
    <div className={styles.card}>
      <p className={styles.subhead}>{title}</p>
      <ul className={styles.trends}>
        {[0, 1, 2].map((row) => (
          <li key={row}>
            <span className={`${styles.skeleton} ${styles.skeletonName}`} />
            <strong className={`${styles.skeleton} ${styles.skeletonValue}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomeMarketPulse() {
  const [result, setResult] = useState<Response | null>(null);

  useEffect(() => {
    fetch("/api/markets/pulse")
      .then(async (response) => setResult(await response.json()))
      .catch(() =>
        setResult({ data: null, error: { message: "Market pulse is temporarily unavailable." } }),
      );
  }, []);

  // Loading: same panel structure as the loaded state (breadth, flows,
  // three gainers, three losers, three sectors, note, and both links), with
  // static aria-hidden bars in place of values, so the panel does not jump
  // in size when the verified pulse data arrives. The bars are placeholders,
  // never fake values.
  if (!result) {
    return (
      <div className={styles.pulsePanel} data-cm-reveal aria-busy="true">
        <div className={styles.header}>
          <div>
            <span className={styles.sectionEyebrow}>MARKET PULSE</span>
            <h2>Loading market pulse…</h2>
          </div>
          <div className={styles.links}>
            <Link href="/markets">Open Markets</Link>
            <Link href="/methodology">How data is handled</Link>
          </div>
        </div>
        <div aria-hidden="true">
          <span className={`${styles.skeleton} ${styles.skeletonLine}`} />
          <span className={`${styles.skeleton} ${styles.skeletonLineShort}`} />
          <div className={styles.columns}>
            <SkeletonCard title="Top gainers" />
            <SkeletonCard title="Top losers" />
            <SkeletonCard title="Top sectors" />
          </div>
          <span className={`${styles.skeleton} ${styles.skeletonNote}`} />
        </div>
      </div>
    );
  }

  // Failure: do not invent a composite score or estimated values.
  if (!result.data) {
    return (
      <div className={styles.pulsePanel} data-cm-reveal>
        <div className={styles.header}>
          <div>
            <span className={styles.sectionEyebrow}>MARKET PULSE</span>
            <h2>Market pulse temporarily unavailable</h2>
          </div>
          <div className={styles.links}>
            <Link href="/markets">Open Markets</Link>
          </div>
        </div>
        <p className={styles.unavailable}>
          {result.error?.message ??
            "Market intelligence is temporarily unavailable."}{" "}
          No composite score is shown when verified pulse data is missing.
        </p>
      </div>
    );
  }

  const pulse = result.data;
  const availability =
    result.metadata?.availability === "live" ? "Live market data" : "Latest available data";
  // Index trends are intentionally NOT shown here: the Market Status section
  // above already shows NIFTY 50, SENSEX, BANK NIFTY and INDIA VIX. This panel
  // shows only pulse data that Market Status does not show.
  const gainers = pulse.movers.gainers.slice(0, 3);
  const losers = pulse.movers.losers.slice(0, 3);
  const topSectors = [...pulse.sectors]
    .filter((sector) => sector.changePercent !== null)
    .sort((a, b) => (b.changePercent ?? 0) - (a.changePercent ?? 0))
    .slice(0, 3);

  return (
    <div className={styles.pulsePanel} data-cm-reveal>
      <div className={styles.header}>
        <div>
          <span className={styles.sectionEyebrow}>MARKET PULSE</span>
          <h2>Market pulse</h2>
        </div>
        <div className={styles.links}>
          <Link href="/markets">Open Markets</Link>
          <Link href="/methodology">How data is handled</Link>
        </div>
      </div>
      {/* No summary sentence here: the API summary repeats the NIFTY 50 /
          INDIA VIX values that Market Status already shows above. Breadth,
          flows, movers and sectors below are the pulse-only data. */}
      {pulse.breadth || pulse.flows.length ? (
        <div className={styles.chips}>
          {pulse.breadth ? (
            <>
              <span className={styles.chip}>
                Tracked breadth
                <strong className={styles.up}>{pulse.breadth.advances} advances</strong>
              </span>
              <span className={styles.chip}>
                <strong className={styles.down}>{pulse.breadth.declines} declines</strong>
              </span>
              <span className={styles.chip}>
                <strong>{pulse.breadth.unchanged} unchanged</strong>
                ({pulse.breadth.universeSize} tracked stocks)
              </span>
            </>
          ) : null}
          {pulse.flows.map((flow) => (
            <span key={flow.label} className={styles.chip}>
              {flow.label} net
              <strong className={flow.net > 0 ? styles.up : flow.net < 0 ? styles.down : undefined}>
                {flow.net > 0 ? "+" : ""}Rs {formatIndianNumber(flow.net)} cr
              </strong>
            </span>
          ))}
        </div>
      ) : null}
      <div className={styles.columns}>
        {gainers.length ? (
          <div className={styles.card}>
            <p className={styles.subhead}>Top gainers</p>
            <ul className={styles.trends}>
              {gainers.map((row) => (
                <li key={row.instrumentKey}>
                  <span className={styles.ticker}>{row.symbol}</span>
                  <span className={styles.rowName}>{row.name}</span>
                  <span className={styles.rowValue}>
                    <strong>{formatIndianNumber(row.price, "N/A")}</strong>
                    <PercentPill value={row.changePercent} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {losers.length ? (
          <div className={styles.card}>
            <p className={styles.subhead}>Top losers</p>
            <ul className={styles.trends}>
              {losers.map((row) => (
                <li key={row.instrumentKey}>
                  <span className={styles.ticker}>{row.symbol}</span>
                  <span className={styles.rowName}>{row.name}</span>
                  <span className={styles.rowValue}>
                    <strong>{formatIndianNumber(row.price, "N/A")}</strong>
                    <PercentPill value={row.changePercent} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {topSectors.length ? (
          <div className={styles.card}>
            <p className={styles.subhead}>Top sectors</p>
            <ul className={styles.trends}>
              {topSectors.map((sector) => (
                <li key={sector.instrumentKey}>
                  <span className={styles.rowName}>{sector.name.replace(/^Nifty /, "")}</span>
                  <span className={styles.rowValue}>
                    <strong>{formatIndianNumber(sector.price, "N/A")}</strong>
                    <PercentPill value={sector.changePercent} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      <p className={styles.note}>
        {availability} · Rules-based factual summary, not investment advice. No
        composite score is calculated.
      </p>
    </div>
  );
}
