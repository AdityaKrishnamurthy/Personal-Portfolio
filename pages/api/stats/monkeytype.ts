import { NextApiRequest, NextApiResponse } from "next";

const MONKEYTYPE_USERNAME = "CrescendoFluffy";
const PROFILE_URL = `https://api.monkeytype.com/users/${MONKEYTYPE_USERNAME}/profile`;
const RESULTS_URL = "https://api.monkeytype.com/results?limit=30";

type PersonalBest = { wpm: number; [key: string]: unknown };

function best(arr: PersonalBest[] | null | undefined): PersonalBest | null {
  if (!arr || arr.length === 0) return null;
  return arr.reduce((a, b) => (a.wpm > b.wpm ? a : b));
}

/**
 * Recent test results — requires an active ApeKey for the profile owner.
 * Returns null when unavailable so the UI can say so instead of faking a trend.
 */
async function fetchRecentResults() {
  const apeKey = process.env.MONKEYTYPE_APE_KEY;
  if (!apeKey) return null;
  try {
    const response = await fetch(RESULTS_URL, {
      headers: { Accept: "application/json", Authorization: `ApeKey ${apeKey}` },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      throw new Error(`Monkeytype results API ${response.status}: ${body?.message ?? response.statusText}`);
    }
    const json = await response.json();
    if (!Array.isArray(json?.data)) throw new Error("Invalid Monkeytype results response");
    return json.data
      .slice()
      .sort((a: any, b: any) => a.timestamp - b.timestamp)
      .map((r: any, i: number) => ({
        index: i + 1,
        wpm: Math.round(r.wpm),
        raw: Math.round(r.rawWpm),
        acc: Math.round(r.acc * 100) / 100,
        mode: `${r.mode} ${r.mode2}`,
        timestamp: r.timestamp,
      }));
  } catch (error) {
    console.warn("Monkeytype recent results unavailable:", error);
    return null;
  }
}

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const [response, trendResults] = await Promise.all([
      fetch(PROFILE_URL, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(5000),
      }),
      fetchRecentResults(),
    ]);

    if (!response.ok) throw new Error(`Monkeytype profile API error: ${response.status}`);

    const json = await response.json();
    const data = json?.data;
    if (!data?.typingStats) throw new Error("Invalid Monkeytype profile response");

    const timePbs = data.personalBests?.time ?? {};

    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({
      personalBests: {
        time15: best(timePbs["15"]),
        time30: best(timePbs["30"]),
        time60: best(timePbs["60"]),
      },
      stats: {
        completedTests: data.typingStats.completedTests,
        startedTests: data.typingStats.startedTests,
        timeTyping: data.typingStats.timeTyping,
      },
      streak: {
        length: data.streak ?? null,
        maxLength: data.maxStreak ?? null,
      },
      trendResults,
      leaderboardRank: null,
    });
  } catch (error) {
    console.error("Monkeytype stats fetch failed:", error);
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Unable to fetch Monkeytype stats" });
  }
}
