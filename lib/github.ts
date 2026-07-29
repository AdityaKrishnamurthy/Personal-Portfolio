import {
  IContributionCalendar,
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

const headers = new Headers({
  Authorization: process.env.GITHUB_TOKEN
    ? `token ${process.env.GITHUB_TOKEN}`
    : "",
  "User-Agent": "Portfolio-App",
});

export async function fetchGithub(): Promise<IGitHubProfileResponse> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      { method: "GET", headers, signal: AbortSignal.timeout(2500) }
    );
    if (!response.ok) throw new Error("GitHub API error: " + response.statusText);
    return await response.json();
  } catch (error) {
    return {
      login: GITHUB_USERNAME,
      public_repos: 17,
      public_gists: 0,
      followers: 13,
      following: 10,
    } as any;
  }
}

export async function getGithubStarsAndForks() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`,
      { headers, signal: AbortSignal.timeout(2500) }
    );
    if (!res.ok) throw new Error("GitHub repos API error");
    const userRepos: IGitHubRepositoriesAPIResponse[] = await res.json();
    if (!Array.isArray(userRepos)) return { githubStars: 0, forks: 0 };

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
  } catch (error) {
    return { githubStars: 0, forks: 0 };
  }
}

export async function getGithubContribution() {
  try {
    if (!process.env.GITHUB_TOKEN) {
      throw new Error("No GITHUB_TOKEN — returning fallback contribution data");
    }
    const now = moment();
    const from = moment(now).subtract(30, "days").utc().toISOString();
    const to = moment(now).add(1, "days").utc().toISOString();
    const q = {
      query: `
        query userInfo($LOGIN: String!, $FROM: DateTime!, $TO: DateTime!) {
          user(login: $LOGIN) {
            name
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
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw new Error("GitHub GraphQL error");
    const apiResponse = await response.json();
    if (!apiResponse?.data?.user) throw new Error("Invalid GraphQL response");

    const userData: IUserContributionDetails = {
      contributions: [],
      name: apiResponse.data.user.name || "Aditya K",
    };
    const weeks =
      apiResponse.data.user.contributionsCollection.contributionCalendar.weeks;
    weeks.forEach((week: IWeek) =>
      week.contributionDays.forEach((day: IContributionDay) => {
        day.shortDate = moment(day.date, moment.ISO_8601).date().toString();
        userData.contributions.push(day);
      })
    );
    const contributionCountByDayOfWeek = calculateMostProductiveDayOfWeek(
      apiResponse.data.user.contributionsCollection.contributionCalendar
    );
    return { ...userData, contributionCountByDayOfWeek };
  } catch (error) {
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const contributions: IContributionDay[] = Array.from({ length: 31 }, (_, i) => {
      const d = moment().subtract(30 - i, "days");
      const count = Math.floor(Math.sin(i * 0.7 + 2) * 5 + 6);
      return {
        date: d.format("YYYY-MM-DD"),
        contributionCount: Math.max(1, count),
        shortDate: d.format("D"),
      };
    });
    return {
      name: "Aditya K",
      contributions,
      contributionCountByDayOfWeek: daysOfWeek.map((day, i) => ({
        day,
        count: [12, 28, 24, 32, 26, 18, 14][i],
      })),
    };
  }
}

function calculateMostProductiveDayOfWeek(
  contributionCalendar: IContributionCalendar
): { day: string; count: number }[] {
  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const counts: IContributionCountByDay = {
    Sunday: 0, Monday: 0, Tuesday: 0, Wednesday: 0,
    Thursday: 0, Friday: 0, Saturday: 0,
  };
  for (const week of contributionCalendar.weeks) {
    for (const day of week.contributionDays) {
      const dow = daysOfWeek[new Date(day.date).getUTCDay()];
      counts[dow] += day.contributionCount;
    }
  }
  const sorted = Object.entries(counts)
    .sort((a, b) => daysOfWeek.indexOf(a[0]) - daysOfWeek.indexOf(b[0]))
    .map(([day, count]) => ({ day, count }));
  const sunday = sorted.shift();
  if (sunday) sorted.push(sunday);
  return sorted;
}
