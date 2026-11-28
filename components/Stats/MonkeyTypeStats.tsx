import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from "recharts";
import {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";

import { motion } from "framer-motion";
import fetcher from "@lib/fetcher";
import { useDarkMode } from "@context/darkModeContext";
import useSWR from "swr";
import Link from "next/link";
import { SiMonkeytype } from "react-icons/si";

/* ── Types ── */
interface PersonalBest {
  wpm: number;
  acc: number;
  consistency: number;
  raw: number;
  timestamp: number;
  language: string;
  difficulty: string;
}

interface TrendPoint {
  index: number;
  wpm: number;
  raw: number;
  acc: number;
  mode: string;
  timestamp: number;
}

interface MonkeyTypeData {
  personalBests: {
    time15: PersonalBest | null;
    time30: PersonalBest | null;
    time60: PersonalBest | null;
  };
  stats: {
    completedTests: number;
    startedTests: number;
    timeTyping: number;
  };
  streak: {
    length: number;
    maxLength: number;
  };
  lastResult: any | null;
  averages: {
    wpm: number;
    acc: number;
    consistency: number;
  } | null;
  trendResults: TrendPoint[] | null;
  leaderboardRank: number | null;
}

/* ── Helpers ── */
function formatTime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${mins}m`;
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/* ── Animation variants ── */
const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 160, damping: 22 },
  },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

function MonkeyStatsCard({
  title,
  value,
}: {
  title: string;
  value: string | null | undefined;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="group flex flex-col justify-center p-5 bg-white dark:bg-darkSecondary border border-gray-200 dark:border-neutral-800 hover:border-gray-400 dark:hover:border-neutral-600 shadow-sm transition-all duration-200 h-full"
    >
      <p className="text-[10px] font-mono tracking-[0.35em] uppercase text-gray-500 dark:text-gray-400 mb-2">
        {title}
      </p>
      <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white leading-none">
        {value ?? (
          <div className="h-7 w-20 bg-gray-200 dark:bg-neutral-700 rounded animate-pulse" />
        )}
      </div>
    </motion.div>
  );
}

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

/* ── Section heading ── */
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

/* ── Chart section heading ── */
function ChartSectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 space-y-2">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3"
      >
        <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 flex-shrink-0" />
        <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-500 dark:text-gray-500">
          Typing
        </span>
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.06 }}
        className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white"
      >
        {title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.12 }}
        className="text-sm text-gray-600 dark:text-gray-400"
      >
        {description}
      </motion.p>
    </div>
  );
}

/* ── Personal best detail card ── */
function PersonalBestCard({
  mode,
  pb,
  settled,
}: {
  mode: string;
  pb: PersonalBest | null | undefined;
  settled: boolean;
}) {
  if (!pb && settled) {
    return (
      <div className="bg-white dark:bg-darkSecondary border border-gray-200 dark:border-neutral-800 p-6 shadow-sm">
        <p className="text-[10px] font-mono tracking-[0.35em] uppercase text-gray-500 dark:text-gray-400 mb-4">
          {mode}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">No record available.</p>
      </div>
    );
  }
  if (!pb) {
    return (
      <div className="bg-white dark:bg-darkSecondary border border-gray-200 dark:border-neutral-800 p-6 shadow-sm">
        <p className="text-[10px] font-mono tracking-[0.35em] uppercase text-gray-500 dark:text-gray-400 mb-4">
          {mode}
        </p>
        <div className="space-y-3">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="h-4 w-full bg-gray-200 dark:bg-neutral-700 rounded animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  const rows = [
    { label: "Raw WPM", value: Math.round(pb.raw) },
    { label: "Accuracy", value: `${Math.round(pb.acc * 100) / 100}%` },
    {
      label: "Consistency",
      value: `${Math.round(pb.consistency * 100) / 100}%`,
    },
    {
      label: "Language",
      value: pb.language
        ? pb.language.charAt(0).toUpperCase() + pb.language.slice(1)
        : "English",
    },
    { label: "Date", value: formatDate(pb.timestamp) },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-darkSecondary border border-gray-200 dark:border-neutral-800 shadow-sm overflow-hidden"
    >
      <div className="p-5 border-b border-gray-200 dark:border-neutral-800">
        <p className="text-[10px] font-mono tracking-[0.35em] uppercase text-gray-500 dark:text-gray-400 mb-2">
          {mode}
        </p>
        <p className="text-4xl font-black text-gray-900 dark:text-white leading-none">
          {Math.round(pb.wpm)}
          <span className="text-sm font-mono font-normal text-gray-400 dark:text-gray-500 ml-1.5">
            wpm
          </span>
        </p>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-neutral-800">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between px-5 py-3"
          >
            <span className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              {row.label}
            </span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Tooltips ── */
const WpmTooltip = ({ active, payload }: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-5 bg-white dark:bg-darkSecondary text-black dark:text-gray-200 text-sm max-w-[250px] w-fit shadow-lg">
        <p>
          <span className="font-medium">Mode :</span> {payload[0].payload.mode}
        </p>
        <p>
          <span className="font-medium">WPM :</span> {payload[0].value}
        </p>
        <p>
          <span className="font-medium">Raw :</span> {payload[0].payload.raw}
        </p>
      </div>
    );
  }
  return null;
};

const AccuracyTooltip = ({
  active,
  payload,
}: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-5 bg-white dark:bg-darkSecondary text-black dark:text-gray-200 text-sm max-w-[250px] w-fit shadow-lg">
        <p>
          <span className="font-medium">Mode :</span> {payload[0].payload.mode}
        </p>
        <p>
          <span className="font-medium">Accuracy :</span>{" "}
          {payload[0].payload.acc}%
        </p>
        <p>
          <span className="font-medium">Consistency :</span>{" "}
          {payload[0].payload.consistency}%
        </p>
      </div>
    );
  }
  return null;
};

const TrendTooltip = ({
  active,
  payload,
}: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-5 bg-white dark:bg-darkSecondary text-black dark:text-gray-200 text-sm max-w-[250px] w-fit shadow-lg">
        <p>
          <span className="font-medium">Test :</span> #
          {payload[0].payload.index}
        </p>
        <p>
          <span className="font-medium">WPM :</span> {payload[0].payload.wpm}
        </p>
        <p>
          <span className="font-medium">Raw :</span> {payload[0].payload.raw}
        </p>
        <p>
          <span className="font-medium">Acc :</span> {payload[0].payload.acc}%
        </p>
        <p>
          <span className="font-medium">Mode :</span> {payload[0].payload.mode}
        </p>
      </div>
    );
  }
  return null;
};

/* ── Loading charts ── */
function LoadingBarChart({
  data,
  label = "Loading Data...",
}: {
  data: { mode: string; value: number }[];
  label?: string;
}) {
  const { isDarkMode } = useDarkMode();
  return (
    <div className="pointer-events-none relative">
      <div className="grid place-items-center font-semibold text-base sm:text-lg absolute inset-0 z-1">
        {label}
      </div>
      <BarChart
        width={730}
        height={250}
        data={data}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        style={{ opacity: "0.25" }}
      >
        <CartesianGrid
          strokeDasharray="2 3"
          stroke={isDarkMode ? "#ffffff20" : "#00000020"}
        />
        <XAxis dataKey="mode" />
        <YAxis />
        <Bar dataKey="value" fill={isDarkMode ? "#404040" : "#ababab"} />
      </BarChart>
    </div>
  );
}

function LoadingAreaChart({ label = "Loading Data..." }: { label?: string }) {
  const { isDarkMode } = useDarkMode();
  const placeholderData = Array.from({ length: 10 }, (_, i) => ({
    index: i + 1,
    wpm: 60 + Math.sin(i) * 20,
  }));
  return (
    <div className="pointer-events-none relative">
      <div className="grid place-items-center font-semibold text-base sm:text-lg absolute inset-0 z-1">
        {label}
      </div>
      <AreaChart
        width={730}
        height={300}
        data={placeholderData}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        style={{ opacity: "0.25" }}
      >
        <CartesianGrid
          strokeDasharray="2 3"
          stroke={isDarkMode ? "#ffffff20" : "#00000020"}
        />
        <XAxis dataKey="index" />
        <YAxis />
        <Area
          type="monotone"
          dataKey="wpm"
          stroke={isDarkMode ? "#d4d4d4" : "#404040"}
          fill={isDarkMode ? "#404040" : "#d4d4d4"}
        />
      </AreaChart>
    </div>
  );
}

/* ── Main Component ── */
export default function MonkeyTypeStats() {
  const { isDarkMode } = useDarkMode();
  const { data, error } = useSWR<MonkeyTypeData>("/api/stats/monkeytype", fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    dedupingInterval: 86400000,
  });

  const pb = data?.personalBests;
  const stats = data?.stats;
  const trendResults = data?.trendResults;

  const allPbs = [pb?.time15, pb?.time30, pb?.time60].filter(
    Boolean,
  ) as PersonalBest[];
  const bestWpm = allPbs.length
    ? Math.round(Math.max(...allPbs.map((p) => p.wpm)))
    : null;
  const bestAcc = allPbs.length
    ? Math.round(Math.max(...allPbs.map((p) => p.acc)) * 100) / 100
    : null;
  const completionRate =
    stats && stats.startedTests > 0
      ? Math.round((stats.completedTests / stats.startedTests) * 100)
      : null;

  const overviewStats: { title: string; value: string | null }[] = ([
    { title: "Best WPM", value: bestWpm != null ? `${bestWpm}` : null },
    { title: "Best Accuracy", value: bestAcc != null ? `${bestAcc}%` : null },
    {
      title: "Tests Completed",
      value: stats?.completedTests?.toLocaleString() ?? null,
    },
    {
      title: "Completion Rate",
      value: completionRate != null ? `${completionRate}%` : null,
    },
    {
      title: "Time Typing",
      value: stats ? formatTime(stats.timeTyping) : null,
    },
  ] as { title: string; value: string | null }[]).map((s) => ({
    ...s,
    // Once loaded (or failed), show a dash rather than an endless skeleton
    value: s.value ?? (data || error ? "—" : null),
  }));

  // Chart data
  const wpmChartData = pb
    ? [
        {
          mode: "15 seconds",
          wpm: Math.round(pb.time15?.wpm ?? 0),
          raw: Math.round(pb.time15?.raw ?? 0),
        },
        {
          mode: "30 seconds",
          wpm: Math.round(pb.time30?.wpm ?? 0),
          raw: Math.round(pb.time30?.raw ?? 0),
        },
        {
          mode: "60 seconds",
          wpm: Math.round(pb.time60?.wpm ?? 0),
          raw: Math.round(pb.time60?.raw ?? 0),
        },
      ]
    : null;

  const accChartData = pb
    ? [
        {
          mode: "15 seconds",
          acc: Math.round((pb.time15?.acc ?? 0) * 100) / 100,
          consistency: Math.round((pb.time15?.consistency ?? 0) * 100) / 100,
        },
        {
          mode: "30 seconds",
          acc: Math.round((pb.time30?.acc ?? 0) * 100) / 100,
          consistency: Math.round((pb.time30?.consistency ?? 0) * 100) / 100,
        },
        {
          mode: "60 seconds",
          acc: Math.round((pb.time60?.acc ?? 0) * 100) / 100,
          consistency: Math.round((pb.time60?.consistency ?? 0) * 100) / 100,
        },
      ]
    : null;

  const loadingData = [
    { mode: "15 seconds", value: 80 },
    { mode: "30 seconds", value: 100 },
    { mode: "60 seconds", value: 120 },
  ];

  return (
    <>
      {/* ══════════════════════════════════════════════ */}
      {/* Section 1 — Overview Stats Grid               */}
      {/* ══════════════════════════════════════════════ */}
      <div className="mb-20">
        <SectionHeading
          eyebrow="Monkeytype"
          title="Typing Performance"
          live
          description={
            <>
              Typing performance stats from{" "}
              <a
                href="https://monkeytype.com/profile/CrescendoFluffy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                monkeytype.com/profile/CrescendoFluffy
              </a>
              .
            </>
          }
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {overviewStats.map((stat, index) => (
            <div key={index} className={index === 4 ? "col-span-2 sm:col-span-1" : ""}>
              <MonkeyStatsCard
                title={stat.title}
                value={stat.value}
              />
            </div>
          ))}
        </motion.div>

        <div className="mt-4 flex justify-end">
          <Link
            href="https://monkeytype.com/profile/CrescendoFluffy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <SiMonkeytype className="w-3.5 h-3.5" />
            View Profile
          </Link>
        </div>
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* Section 2 — Personal Bests Detail Cards       */}
      {/* ══════════════════════════════════════════════ */}
      <div className="mb-20">
        <SectionHeading
          eyebrow="Personal Bests"
          title="Records by Mode"
          description="Detailed breakdown of my best typing test results across 15, 30, and 60 second timed modes."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <PersonalBestCard mode="15 Seconds" pb={pb?.time15} settled={!!(data || error)} />
          <PersonalBestCard mode="30 Seconds" pb={pb?.time30} settled={!!(data || error)} />
          <PersonalBestCard mode="60 Seconds" pb={pb?.time60} settled={!!(data || error)} />
        </div>
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* Section 3 — WPM Trend (full-width area chart) */}
      {/* ══════════════════════════════════════════════ */}
      <div className="mb-20">
        <ChartSectionHeading
          title="WPM Trend"
          description="Words per minute across my last 30 tests, in chronological order."
        />
        <ResponsiveContainer width="100%" height={300}>
          {trendResults && trendResults.length > 0 ? (
            <AreaChart
              data={trendResults}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="wpmGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e2b714" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#e2b714" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="2 3"
                stroke={isDarkMode ? "#ffffff20" : "#00000020"}
              />
              <XAxis
                dataKey="index"
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 12,
                  fill: isDarkMode ? "#737373" : "#6b7280",
                }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 12,
                  fill: isDarkMode ? "#737373" : "#6b7280",
                }}
              />
              <Tooltip
                content={<TrendTooltip />}
                cursor={{
                  stroke: isDarkMode ? "#ffffff30" : "#00000020",
                  strokeWidth: 1,
                }}
              />
              <Area
                type="monotone"
                dataKey="wpm"
                stroke="#e2b714"
                strokeWidth={2}
                fill="url(#wpmGradient)"
                dot={{
                  r: 3,
                  fill: "#e2b714",
                  strokeWidth: 0,
                }}
                activeDot={{
                  r: 5,
                  fill: "#f59e0b",
                  strokeWidth: 0,
                }}
              />
            </AreaChart>
          ) : (
            <LoadingAreaChart
              label={data || error ? "Recent test data unavailable" : undefined}
            />
          )}
        </ResponsiveContainer>
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* Section 4 — PB Charts (2-col grid)            */}
      {/* ══════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="max-w-full">
          <ChartSectionHeading
            title="Speed by Mode"
            description="Best words per minute across timed modes."
          />
          <ResponsiveContainer width="100%" height={300}>
            {wpmChartData ? (
              <BarChart
                width={730}
                height={250}
                data={wpmChartData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="2 3"
                  stroke={isDarkMode ? "#ffffff20" : "#00000020"}
                />
                <XAxis dataKey="mode" />
                <YAxis />
                <Tooltip
                  content={<WpmTooltip />}
                  cursor={{ fill: "transparent" }}
                />
                <Bar dataKey="wpm" fill="#e2b714" radius={[3, 3, 0, 0]} />
              </BarChart>
            ) : (
              <LoadingBarChart data={loadingData} label={error ? "Data unavailable" : undefined} />
            )}
          </ResponsiveContainer>
        </div>

        <div className="max-w-full">
          <ChartSectionHeading
            title="Accuracy & Consistency"
            description="Accuracy and consistency across timed modes."
          />
          <ResponsiveContainer width="100%" height={300}>
            {accChartData ? (
              <BarChart
                width={730}
                height={250}
                data={accChartData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="2 3"
                  stroke={isDarkMode ? "#ffffff20" : "#00000020"}
                />
                <XAxis dataKey="mode" />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  content={<AccuracyTooltip />}
                  cursor={{ fill: "transparent" }}
                />
                <Bar
                  dataKey="acc"
                  fill="#22c55e"
                  name="Accuracy"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="consistency"
                  fill="#3b82f6"
                  name="Consistency"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            ) : (
              <LoadingBarChart data={loadingData} label={error ? "Data unavailable" : undefined} />
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
