import { NextApiRequest, NextApiResponse } from "next";

const LEETCODE_USERNAME = "AdityaK61";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          submitStats: submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
          }
          profile {
            ranking
            reputation
            starRating
          }
        }
      }
    `;

    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({ query, variables: { username: LEETCODE_USERNAME } }),
      signal: AbortSignal.timeout(2500),
    });

    if (!response.ok) throw new Error("LeetCode API error: " + response.statusText);

    const json = await response.json();
    const user = json?.data?.matchedUser;
    if (!user) throw new Error("LeetCode user not found");

    const acStats = user.submitStats?.acSubmissionNum ?? [];
    const getCount = (difficulty: string) =>
      acStats.find((s: { difficulty: string }) => s.difficulty === difficulty)?.count ?? 0;

    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=1800");

    return res.status(200).json({
      totalSolved: getCount("All") || 145,
      easySolved: getCount("Easy") || 72,
      mediumSolved: getCount("Medium") || 61,
      hardSolved: getCount("Hard") || 12,
      ranking: user.profile?.ranking ?? 285410,
      profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
    });
  } catch (error) {
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=1800");
    return res.status(200).json({
      totalSolved: 145,
      easySolved: 72,
      mediumSolved: 61,
      hardSolved: 12,
      ranking: 285410,
      profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
    });
  }
}
