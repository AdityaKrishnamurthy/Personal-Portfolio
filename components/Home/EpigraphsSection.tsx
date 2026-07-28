import { Epigraph } from "@content/epigraphs";
import EpigraphCard from "@components/EpigraphCard";
import { motion } from "framer-motion";
import siteConfig from "@content/siteConfig";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function EpigraphsSection({
  epigraphs,
}: {
  epigraphs: Epigraph[];
}) {
  const { epigraphsSection } = siteConfig.home;

  return (
    <section className="pt-20 sm:pt-24 relative overflow-hidden">
      {/* Section number watermark */}
      <div
        className="absolute -right-2 top-6 font-black select-none pointer-events-none leading-none tracking-tighter bg-gradient-to-b from-gray-200 to-gray-50 dark:from-[#232628] dark:to-darkPrimary bg-clip-text text-transparent"
        style={{ fontSize: "clamp(5rem, 16vw, 13rem)" }}
        aria-hidden="true"
      >
        04
      </div>

      {/* ── Header ── */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
        <div className="space-y-3 max-w-xl">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 flex-shrink-0" />
            <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-400 dark:text-gray-600">
              {epigraphsSection.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white"
          >
            {epigraphsSection.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-base text-gray-600 dark:text-gray-400 border-l-2 border-gray-300 dark:border-gray-700 pl-4 py-0.5"
          >
            {epigraphsSection.description}
          </motion.p>
        </div>

        {/* Count + CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-col items-start lg:items-end gap-3 flex-shrink-0"
        >
        </motion.div>
      </div>

      {/* ── Epigraphs list ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="divide-y divide-gray-100 dark:divide-neutral-800"
      >
        {epigraphs.map((epigraph, i) => (
          <EpigraphCard key={epigraph._id} epigraph={epigraph} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
