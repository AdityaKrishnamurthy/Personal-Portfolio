import MetaData from "@components/MetaData";
import Image from "next/image";
import PageHeader from "@components/PageHeader";
import pageMeta from "@content/meta";
import { CertificateType } from "@lib/types";
import { getCertificates } from "@lib/portfolioData";
import CreateAnIssue from "@components/CreateAnIssue";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 24 },
  },
};

export default function Certificates({
  certificates,
  error,
}: {
  certificates: CertificateType[];
  error: boolean;
}) {
  if (error) return <CreateAnIssue />;

  return (
    <>
      <MetaData
        title={pageMeta.certificates.title}
        description={pageMeta.certificates.description}
        previewImage={pageMeta.certificates.image}
        keywords={pageMeta.certificates.keywords}
      />

      <PageHeader
        watermark="certs"
        eyebrow="Credentials — 001"
        title="Certificates"
        description="I've participated in courses, tests and earned certifications across a range of skills."
        className="pb-24"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="flex flex-col border border-gray-200 dark:border-neutral-700 divide-y divide-gray-200 dark:divide-neutral-700 rounded-lg overflow-hidden shadow-sm"
        >
          {certificates.map((cer) => (
            <motion.div
              key={cer.id}
              variants={itemVariants}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white dark:bg-darkPrimary hover:bg-gray-50/80 dark:hover:bg-darkSecondary/80 transition-colors"
            >
              {/* Left group: Org Logo + Info */}
              <div className="flex items-center gap-4 min-w-0 flex-1">
                {/* Org logo */}
                <div className="flex-shrink-0 w-12 h-12 border border-gray-200 dark:border-neutral-700 rounded-lg flex items-center justify-center bg-white dark:bg-darkSecondary p-2 shadow-xs">
                  <Image
                    width={32}
                    height={32}
                    src={cer.orgLogo}
                    alt={cer.orgName}
                    quality={90}
                    style={{ objectFit: "contain" }}
                  />
                </div>

                {/* Title + author + meta */}
                <div className="flex-1 min-w-0">
                  <p className="text-base font-semibold text-gray-900 dark:text-white leading-snug line-clamp-2">
                    {cer.title}
                  </p>

                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400">
                      {cer.orgName}
                    </p>
                    {cer.author && (
                      <>
                        <span className="text-gray-300 dark:text-neutral-700">•</span>
                        <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                          Course by {cer.author}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Right group: Preview Link CTA */}
              <div className="flex items-center gap-4 flex-shrink-0 justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100 dark:border-neutral-800">
                <a
                  href={cer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-semibold rounded-md transition-all duration-200 hover:bg-neutral-700 dark:hover:bg-gray-100 active:scale-95 shadow-xs"
                >
                  <FiExternalLink className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 duration-200" />
                  <span>Preview Certificate</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </PageHeader>
    </>
  );
}

export function getStaticProps() {
  const { certificates, error } = getCertificates();
  return {
    props: {
      certificates,
      error,
    },
  };
}


