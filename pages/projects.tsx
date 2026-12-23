import React from "react";
import Project from "@components/Project";
import Metadata from "@components/MetaData";
import PageHeader from "@components/PageHeader";
import pageMeta from "@content/meta";
import { getProjects } from "@lib/portfolioData";
import { ProjectType } from "@lib/types";
import CreateAnIssue from "@components/CreateAnIssue";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function Projects({
  projects,
  error,
}: {
  projects: ProjectType[];
  error: boolean;
}) {
  if (error) return <CreateAnIssue />;

  const visible = projects.filter(
    (p) => !(p.name === "" && p.githubURL === ""),
  );

  return (
    <>
      <Metadata
        title={pageMeta.projects.title}
        description={pageMeta.projects.description}
        previewImage={pageMeta.projects.image}
        keywords={pageMeta.projects.keywords}
      />

      <PageHeader
        watermark="work"
        title="Projects"
        description="Full-stack apps, data pipelines, and applied AI projects. Open a live demo or explore the code."
        className="pb-24"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {visible.map((project) => (
            <Project
              key={project.id}
              project={project}
              featured={false}
            />
          ))}
        </motion.div>
      </PageHeader>
    </>
  );
}

export function getStaticProps() {
  const { projects, error } = getProjects();
  return {
    props: {
      projects,
      error,
    },
  };
}
