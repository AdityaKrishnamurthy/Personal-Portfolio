import { NextApiRequest, NextApiResponse } from "next";

const LEETCODE_USERNAME = "AdityaK61";

// Accurate baseline values for AdityaK61
const BASELINE_STATS = {
  totalSolved: 126,
  easySolved: 88,
  mediumSolved: 37,
  hardSolved: 1,
  ranking: 1334840,
  profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
};

interface LeetCodeStatsResponse {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number | null;
  profileUrl: string;
}

async function fetchFromGraphQL(): Promise<LeetCodeStatsResponse> {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
        profile {
          ranking
        }
      }
    }
  `;

  const response = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      Origin: "https://leetcode.com",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query,
      variables: { username: LEETCODE_USERNAME },
    }),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`LeetCode GraphQL responded with status ${response.status}`);
  }

  const json = await response.json();
  const user = json?.data?.matchedUser;
  if (!user) {
    throw new Error("LeetCode user not found in GraphQL response");
  }

  const acStats = user.submitStats?.acSubmissionNum ?? [];
  const getCount = (difficulty: string) =>
    acStats.find((s: { difficulty: string }) => s.difficulty === difficulty)?.count ?? 0;

  return {
    totalSolved: getCount("All"),
    easySolved: getCount("Easy"),
    mediumSolved: getCount("Medium"),
    hardSolved: getCount("Hard"),
    ranking: user.profile?.ranking ?? BASELINE_STATS.ranking,
    profileUrl: BASELINE_STATS.profileUrl,
  };
}

async function fetchFromRestProxy(): Promise<LeetCodeStatsResponse> {
  const response = await fetch(
    `https://alfa-leetcode-api.onrender.com/userProfile/${LEETCODE_USERNAME}`,
    {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(5000),
    }
  );

  if (!response.ok) {
    throw new Error(`LeetCode proxy responded with status ${response.status}`);
  }

  const json = await response.json();
  if (json.totalSolved === undefined) {
    throw new Error("Invalid response format from LeetCode proxy");
  }

  return {
    totalSolved: Number(json.totalSolved) || BASELINE_STATS.totalSolved,
    easySolved: Number(json.easySolved) || BASELINE_STATS.easySolved,
    mediumSolved: Number(json.mediumSolved) || BASELINE_STATS.mediumSolved,
    hardSolved: Number(json.hardSolved) || BASELINE_STATS.hardSolved,
    ranking: Number(json.ranking) || BASELINE_STATS.ranking,
    profileUrl: BASELINE_STATS.profileUrl,
  };
}

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  // Tier 1: Try direct LeetCode GraphQL
  try {
    const directStats = await fetchFromGraphQL();
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=1800"
    );
    return res.status(200).json(directStats);
  } catch (directErr) {
    console.warn("Direct LeetCode GraphQL fetch failed, attempting proxy fallback:", directErr);
  }

  // Tier 2: Try public REST proxy
  try {
    const proxyStats = await fetchFromRestProxy();
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=1800, stale-while-revalidate=900"
    );
    return res.status(200).json(proxyStats);
  } catch (proxyErr) {
    console.warn("LeetCode REST proxy fetch failed, using baseline fallback:", proxyErr);
  }

  // Tier 3: Return verified baseline fallback (no caching on complete failure)
  res.setHeader(
    "Cache-Control",
    "no-cache, no-store, max-age=0, must-revalidate"
  );
  return res.status(200).json(BASELINE_STATS);
}
