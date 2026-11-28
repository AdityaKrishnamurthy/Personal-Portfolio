import {
  IContributionCountByDay,
  IContributionDay,
  IGitHubProfileResponse,
  IGitHubRepositoriesAPIResponse,
  IUserContributionDetails,
  IWeek,
} from "./interface";

import { GithubRepo } from "./types";
import moment from "moment";

const GITHUB_USERNAME = "AdityaKrishnamurthy";

const headers = new Headers({ "User-Agent": "Portfolio-App" });
if (process.env.GITHUB_TOKEN) {
  headers.set("Authorization", `token ${process.env.GITHUB_TOKEN}`);
}

export async function fetchGithub(): Promise<IGitHubProfileResponse> {
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`,
    { method: "GET", headers, signal: AbortSignal.timeout(5000) }
  );
  if (!response.ok) throw new Error(`GitHub profile API error: ${response.status}`);
  return response.json();
}

export async function getGithubStarsAndForks() {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`,
    { headers, signal: AbortSignal.timeout(5000) }
  );
  if (!res.ok) throw new Error(`GitHub repos API error: ${res.status}`);
  const userRepos: IGitHubRepositoriesAPIResponse[] = await res.json();
  if (!Array.isArray(userRepos)) throw new Error("Invalid GitHub repos response");

  const mineRepos: GithubRepo[] = userRepos.filter((repo: GithubRepo) => !repo.fork);
  const githubStars = mineRepos.reduce(
    (acc: number, repo: GithubRepo) => acc + (repo["stargazers_count"] || 0),
    0
  );
  const forks = mineRepos.reduce(
    (acc: number, repo: GithubRepo) => acc + (repo["forks_count"] || 0),
    0
  );
  return { githubStars, forks };
}

const CONTRIBUTION_DAYS = 31;

/** Primary source: GitHub GraphQL API (needs GITHUB_TOKEN). */
async function fetchContributionDaysFromGraphQL(): Promise<IContributionDay[]> {
  if (!process.env.GITHUB_TOKEN) throw new Error("GITHUB_TOKEN not set");
  const now = moment();
  const from = moment(now).subtract(CONTRIBUTION_DAYS - 1, "days").startOf("day").utc().toISOString();
  const to = moment(now).endOf("day").utc().toISOString();
  const q = {
    query: `
      query userInfo($LOGIN: String!, $FROM: DateTime!, $TO: DateTime!) {
        user(login: $LOGIN) {
          contributionsCollection(from: $FROM, to: $TO) {
            contributionCalendar {
              weeks {
                contributionDays {
                  contributionCount
                  date
                }
              }
            }
          }
        }
      }
    `,
    variables: { LOGIN: GITHUB_USERNAME, FROM: from, TO: to },
  };

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    body: JSON.stringify(q),
    headers,
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`GitHub GraphQL error: ${response.status}`);
  const apiResponse = await response.json();
  const weeks: IWeek[] | undefined =
    apiResponse?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks) throw new Error("Invalid GitHub GraphQL response");

  return weeks.flatMap((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      contributionCount: day.contributionCount,
    }))
  );
}

/** Fallback source: public contributions API (scrapes the GitHub profile calendar, no token needed). */
async function fetchContributionDaysFromPublicApi(): Promise<IContributionDay[]> {
  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
    { signal: AbortSignal.timeout(5000) }
  );
  if (!response.ok) throw new Error(`Contributions API error: ${response.status}`);
  const json = await response.json();
  if (!Array.isArray(json?.contributions)) throw new Error("Invalid contributions API response");
  return json.contributions.map((d: { date: string; count: number }) => ({
    date: d.date,
    contributionCount: d.count,
  }));
}

export async function getGithubContribution() {
  let days: IContributionDay[];
  try {
    days = await fetchContributionDaysFromGraphQL();
  } catch (graphqlErr) {
    console.warn("GitHub GraphQL contributions failed, trying public API:", graphqlErr);
    days = await fetchContributionDaysFromPublicApi();
  }

  const today = moment().format("YYYY-MM-DD");
  const contributions = days
    .filter((d) => d.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-CONTRIBUTION_DAYS)
    .map((d) => ({ ...d, shortDate: moment(d.date, "YYYY-MM-DD").date().toString() }));

  const userData: IUserContributionDetails = { contributions, name: "Aditya K" };
  return {
    ...userData,
    contributionCountByDayOfWeek: calculateMostProductiveDayOfWeek(contributions),
  };
}

function calculateMostProductiveDayOfWeek(
  contributionDays: IContributionDay[]
): { day: string; count: number }[] {
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const counts: IContributionCountByDay = {
    Sun: 0, Mon: 0, Tue: 0, Wed: 0,
    Thu: 0, Fri: 0, Sat: 0,
  };
  for (const day of contributionDays) {
    const dow = daysOfWeek[new Date(day.date).getUTCDay()];
    counts[dow] += day.contributionCount;
  }
  const sorted = Object.entries(counts)
    .sort((a, b) => daysOfWeek.indexOf(a[0]) - daysOfWeek.indexOf(b[0]))
    .map(([day, count]) => ({ day, count }));
  const sunday = sorted.shift();
  if (sunday) sorted.push(sunday);
  return sorted;
}
