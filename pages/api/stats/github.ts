import { NextApiRequest, NextApiResponse } from "next";
import { fetchGithub, getGithubStarsAndForks } from "../../../lib/github";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const [profile, { githubStars, forks }] = await Promise.all([
      fetchGithub(),
      getGithubStarsAndForks(),
    ]);

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );
    return res.status(200).json({
      repos: profile.public_repos,
      gists: profile.public_gists,
      followers: profile.followers,
      githubStars,
      forks,
    });
  } catch (error) {
    console.error("GitHub stats fetch failed:", error);
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Unable to fetch GitHub stats" });
  }
}
