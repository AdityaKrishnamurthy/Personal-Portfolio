import GitHubActivityGraph from "@components/GitHubActivityGraph";
import GitHubCalendar from "react-github-calendar";
import MetaData from "@components/MetaData";
import MonkeyTypeStats from "@components/Stats/MonkeyTypeStats";
import PageHeader from "@components/PageHeader";
import React from "react";
import StatsCard from "@components/Stats/StatsCard";
import fetcher from "@lib/fetcher";
import pageMeta from "@content/meta";
import { motion } from "framer-motion";
import { useDarkMode } from "@context/darkModeContext";
import useSWR from "swr";
import Link from "next/link";
import { SiGithub } from "react-icons/si";
import { SiLeetcode } from "react-icons/si";

type Stats = {
  title: string;
  value: string | undefined;
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 ml-3 align-middle">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
      <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-emerald-600 dark:text-emerald-400">
        Live
      </span>
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  live,
}: {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  live?: boolean;
}) {
  return (
    <div className="mb-8 space-y-3">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3"
      >
        <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 flex-shrink-0" />
        <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-500 dark:text-gray-500">
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08 }}
        className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white"
      >
        {title}
        {live && <LiveBadge />}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-sm text-gray-600 dark:text-gray-400 border-l-2 border-gray-300 dark:border-gray-700 pl-4 py-0.5 max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

function LeetCodeDiffBadge({
  label,
  count,
  color,
}: {
  label: string;
  count: number | null;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 p-5 bg-white dark:bg-darkSecondary border border-gray-200 dark:border-neutral-800 shadow-sm h-full">
      <span className={`text-2xl sm:text-3xl font-black ${color}`}>
        {count !== null && count !== undefined ? count.toLocaleString() : "—"}
      </span>
      <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400 text-center">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  const { isDarkMode } = useDarkMode();

  const { data: github, error: githubError } = useSWR("/api/stats/github", fetcher);
  const { data: leetcode } = useSWR("/api/stats/leetcode", fetcher);

  // Show a dash on failure instead of an endless loading skeleton
  const ghValue = (v: number | undefined) => (githubError ? "—" : v?.toLocaleString());

  const githubStats: Stats[] = [
    { title: "Repos", value: ghValue(github?.repos) },
    { title: "Gists", value: ghValue(github?.gists) },
    { title: "Followers", value: ghValue(github?.followers) },
    { title: "Stars", value: ghValue(github?.githubStars) },
    { title: "Forked", value: ghValue(github?.forks) },
  ];

  return (
    <>
      <MetaData
        title={pageMeta.stats.title}
        description={pageMeta.stats.description}
        previewImage={pageMeta.stats.image}
        keywords={pageMeta.stats.keywords}
      />

      <PageHeader
        watermark="stats"
        eyebrow="Dashboard - 001"
        title="Statistics"
        description="Personal stats — GitHub activity, typing performance, and LeetCode progress."
        className="pb-24"
      >
        {/* ── GitHub Section ── */}
        <div className="mb-20">
          <SectionHeading
            eyebrow="GitHub"
            title="GitHub Activity"
            description="Open source contributions and coding activity."
            live
          />
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-12"
          >
            {githubStats.map((stat, index) => (
              <div key={index} className={index === 4 ? "col-span-2 sm:col-span-1" : ""}>
                <StatsCard title={stat.title} value={stat.value} />
              </div>
            ))}
          </motion.div>

          <div className="mb-6 flex justify-end">
            <Link
              href="https://github.com/AdityaKrishnamurthy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <SiGithub className="w-3.5 h-3.5" />
              View Profile
            </Link>
          </div>

          {/* Contribution calendar */}
          <div className="mb-12">
            <div className="overflow-x-auto text-black dark:text-white flex flex-col-reverse gap-3 [&>article]:flex [&>article]:flex-col-reverse [&>article]:gap-3 [&>div]:flex [&>div]:flex-col-reverse [&>div]:gap-3">
              <GitHubCalendar
                username="AdityaKrishnamurthy"
                colorScheme={isDarkMode ? "dark" : "light"}
              />
            </div>
          </div>

          {/* GitHub charts */}
          <GitHubActivityGraph />
        </div>

        {/* ── LeetCode Section ── */}
        <div className="mb-20">
          <SectionHeading
            eyebrow="LeetCode"
            title="LeetCode Progress"
            live
            description={
              <>
                Problem-solving stats from{" "}
                <a
                  href="https://leetcode.com/u/AdityaK61/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  leetcode.com/u/AdityaK61
                </a>
                .
              </>
            }
          />

          {/* Solved counts & Global Rank */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6">
            <LeetCodeDiffBadge
              label="Total Solved"
              count={leetcode?.totalSolved ?? null}
              color="text-gray-900 dark:text-white"
            />
            <LeetCodeDiffBadge
              label="Easy"
              count={leetcode?.easySolved ?? null}
              color="text-emerald-600 dark:text-emerald-400"
            />
            <LeetCodeDiffBadge
              label="Medium"
              count={leetcode?.mediumSolved ?? null}
              color="text-amber-500 dark:text-amber-400"
            />
            <LeetCodeDiffBadge
              label="Hard"
              count={leetcode?.hardSolved ?? null}
              color="text-red-600 dark:text-red-400"
            />
            <div className="col-span-2 sm:col-span-1">
              <LeetCodeDiffBadge
                label="Global Rank"
                count={leetcode?.ranking ?? null}
                color="text-blue-600 dark:text-blue-400"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <Link
              href="https://leetcode.com/u/AdityaK61/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <SiLeetcode className="w-3.5 h-3.5" />
              View Profile
            </Link>
          </div>
        </div>

        {/* ── MonkeyType Section ── */}
        <MonkeyTypeStats />
      </PageHeader>
    </>
  );
}
