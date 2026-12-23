import { BsGithub } from "react-icons/bs";
import { MdOutlineLink } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ProjectType } from "@lib/types";

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 24 },
  },
};

export default function Project({
  project,
  featured = false,
}: {
  project: ProjectType;
  featured?: boolean;
}) {
  return (
    <motion.article
      variants={itemVariants}
      className={`flex overflow-hidden rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-darkPrimary hover:border-gray-400 dark:hover:border-neutral-500 transition-colors ${
        featured
          ? "sm:col-span-2 lg:col-span-3 flex-col md:flex-row"
          : "flex-col"
      }`}
    >
      {project.coverImage && (
        <div
          className={`relative overflow-hidden flex-shrink-0 border-gray-200 dark:border-neutral-700 ${
            featured
              ? "w-full h-56 md:h-auto md:w-80 lg:w-[420px] border-b md:border-b-0 md:border-l order-first md:order-last"
              : "w-full aspect-[16/10] border-b bg-neutral-100 dark:bg-neutral-900"
          }`}
        >
          <Image
            src={project.coverImage}
            alt={`${project.name} screenshot`}
            fill
            quality={82}
            sizes={
              featured
                ? "(min-width: 1024px) 420px, (min-width: 768px) 320px, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover object-top"
          />
        </div>
      )}

      <div
        className={`flex flex-col flex-1 gap-3 ${
          featured ? "p-6 lg:p-8" : "p-5"
        }`}
      >
        {featured && (
          <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-400 dark:text-gray-600">
            Featured
          </span>
        )}

        <div className="flex-1 space-y-2">
          <h2
            className={`font-bold text-gray-900 dark:text-white leading-snug ${
              featured ? "text-xl sm:text-2xl" : "text-lg"
            }`}
          >
            {project.name}
          </h2>
          <p
            className={`text-sm text-gray-600 dark:text-gray-400 ${
              featured ? "max-w-xl leading-relaxed" : "leading-relaxed"
            }`}
          >
            {project.description}
          </p>
        </div>

        {project.tools && project.tools.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {(featured ? project.tools : project.tools.slice(0, 4)).map(
              (tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700 dark:bg-neutral-800 dark:text-gray-300"
                >
                  {tool}
                </span>
              ),
            )}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3 dark:border-neutral-700">
          <Link
            href={project.githubURL}
            aria-label={`${project.name} on GitHub`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-gray-200 px-3 text-sm font-medium text-gray-800 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-700 dark:text-gray-100 dark:hover:bg-neutral-800"
          >
            <BsGithub aria-hidden="true" className="w-3.5 h-3.5" />
            GitHub
          </Link>

          {project.previewURL && (
            <Link
              href={project.previewURL}
              aria-label={`Open ${project.name} live demo`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-neutral-900 px-3 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:bg-white dark:text-neutral-900 dark:hover:bg-gray-200"
            >
              <MdOutlineLink aria-hidden="true" className="w-3.5 h-3.5" />
              Live demo
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
