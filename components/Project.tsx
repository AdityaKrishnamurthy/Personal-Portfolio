import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BsGithub } from "react-icons/bs";
import {
  MdChevronLeft,
  MdChevronRight,
  MdClose,
  MdOpenInFull,
  MdOpenInNew,
  MdOutlineDownload,
  MdOutlineLink,
} from "react-icons/md";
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
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullLoaded, setIsFullLoaded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogTitleId = useId();

  const galleryImages = useMemo(() => {
    if (project.gallery && project.gallery.length > 0) {
      return project.gallery;
    }
    return [{ src: project.fullImage || project.coverImage }];
  }, [project.gallery, project.fullImage, project.coverImage]);

  const currentImage = galleryImages[activeIndex] || galleryImages[0];
  const hasMultiple = galleryImages.length > 1;

  const previewLabel = project.previewLabel || "Live demo";
  const previewAriaLabel = project.previewLabel
    ? `${project.previewLabel} ${project.name}`
    : `Open ${project.name} live demo`;

  const closePreview = useCallback(() => {
    setIsPreviewOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const openPreview = useCallback(() => {
    setActiveIndex(0);
    setIsFullLoaded(false);
    setIsPreviewOpen(true);
  }, []);

  const selectIndex = useCallback(
    (nextIndex: number) => {
      const wrapped =
        ((nextIndex % galleryImages.length) + galleryImages.length) %
        galleryImages.length;
      if (wrapped !== activeIndex) {
        setIsFullLoaded(false);
        setActiveIndex(wrapped);
      }
    },
    [activeIndex, galleryImages.length],
  );

  useEffect(() => {
    if (!isPreviewOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePreview();
      } else if (hasMultiple && event.key === "ArrowRight") {
        event.preventDefault();
        selectIndex(activeIndex + 1);
      } else if (hasMultiple && event.key === "ArrowLeft") {
        event.preventDefault();
        selectIndex(activeIndex - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPreviewOpen, closePreview, hasMultiple, activeIndex, selectIndex]);

  return (
    <>
      <motion.article
        variants={itemVariants}
        className={`flex overflow-hidden rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-darkPrimary hover:border-gray-400 dark:hover:border-neutral-500 transition-colors ${
          featured
            ? "sm:col-span-2 lg:col-span-3 flex-col md:flex-row"
            : "flex-col"
        }`}
      >
        {project.coverImage && (
          <button
            ref={triggerRef}
            type="button"
            onClick={openPreview}
            aria-label={`Preview ${project.name} screenshots`}
            aria-haspopup="dialog"
            className={`group relative block overflow-hidden flex-shrink-0 border-gray-200 dark:border-neutral-700 text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900 dark:focus-visible:ring-white ${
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
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <MdOpenInFull className="h-3 w-3" />
              {hasMultiple ? `${galleryImages.length} photos` : "Preview"}
            </span>
          </button>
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
                aria-label={previewAriaLabel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-neutral-900 px-3 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:bg-white dark:text-neutral-900 dark:hover:bg-gray-200"
              >
                {previewLabel.toLowerCase() === "download" ? (
                  <MdOutlineDownload aria-hidden="true" className="w-4 h-4" />
                ) : (
                  <MdOutlineLink aria-hidden="true" className="w-3.5 h-3.5" />
                )}
                {previewLabel}
              </Link>
            )}
          </div>
        </div>
      </motion.article>

      {isPreviewOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            onClick={closePreview}
            className="fixed inset-0 z-50 flex flex-col bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 pb-3 text-white"
            >
              <div className="min-w-0">
                <h2
                  id={dialogTitleId}
                  className="truncate text-base font-semibold sm:text-lg"
                >
                  {project.name}
                  {currentImage.caption ? (
                    <span className="ml-2 font-normal text-white/65 text-sm">
                      — {currentImage.caption}
                    </span>
                  ) : null}
                </h2>
              </div>

              <div className="flex flex-shrink-0 items-center gap-2">
                <a
                  href={currentImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                >
                  <MdOpenInNew aria-hidden="true" className="h-4 w-4" />
                  <span>Open full size</span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePreview}
                  aria-label={`Close ${project.name} screenshot preview`}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MdClose aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              {hasMultiple && (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    selectIndex(activeIndex - 1);
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-1 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MdChevronLeft aria-hidden="true" className="h-7 w-7" />
                </button>
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={currentImage.src}
                src={currentImage.src}
                alt={`${project.name}${
                  currentImage.caption ? ` — ${currentImage.caption}` : ""
                } full-size screenshot`}
                decoding="async"
                onClick={(event) => event.stopPropagation()}
                onLoad={() => setIsFullLoaded(true)}
                className={`max-h-[calc(100vh-10rem)] max-w-full rounded-lg border border-white/15 bg-neutral-900 object-contain shadow-2xl transition-opacity duration-200 ${
                  isFullLoaded ? "opacity-100" : "opacity-60"
                }`}
              />

              {hasMultiple && (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    selectIndex(activeIndex + 1);
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-1 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MdChevronRight aria-hidden="true" className="h-7 w-7" />
                </button>
              )}
            </div>

            {hasMultiple && (
              <div
                onClick={(event) => event.stopPropagation()}
                className="mx-auto flex items-center justify-center gap-2 pt-3"
              >
                {galleryImages.map((img, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => selectIndex(idx)}
                      aria-label={`View screenshot ${idx + 1}${
                        img.caption ? `: ${img.caption}` : ""
                      }`}
                      aria-current={isActive ? "true" : undefined}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive
                          ? "border-white bg-white text-neutral-900"
                          : "border-white/25 bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      <span>{idx + 1}</span>
                      {img.caption && (
                        <span className="hidden sm:inline">· {img.caption}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
