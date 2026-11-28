import { NextApiRequest, NextApiResponse } from "next";
import { getGithubContribution } from "../../../lib/github";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const data = await getGithubContribution();
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );
    return res.status(200).json(data);
  } catch (error) {
    console.error("GitHub contribution fetch failed:", error);
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Unable to fetch GitHub contributions" });
  }
}
