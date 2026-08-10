import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiExternalLink,
} from "react-icons/fi";
import { FaDiscord } from "react-icons/fa";
import { opacityVariant, popUp } from "@content/FramerMotionVariants";
import { featuredSocialLinks } from "@content/siteConfig";
import siteConfig from "@content/siteConfig";

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  discord: FaDiscord,
};

export default function HeroSection() {
  const { hero } = siteConfig.home;
  const [isScanning, setIsScanning] = React.useState(false);
  const [isRevealed, setIsRevealed] = React.useState(false);
  const [discordCopied, setDiscordCopied] = React.useState(false);

  const handleScanClick = () => {
    if (isScanning) return;
    setIsScanning(true);

    if (isRevealed) {
      // Close shutter back to dummy avatar
      setIsRevealed(false);
      setTimeout(() => {
        setIsScanning(false);
      }, 900);
    } else {
      // Run laser scan sweep then reveal real photo
      setTimeout(() => {
        setIsRevealed(true);
        setIsScanning(false);
      }, 1100);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center py-16 sm:py-20 lg:py-0 px-4 sm:px-8 lg:px-12 overflow-hidden">
      {/* ── Dot grid ── */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #6b7280 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.12,
        }}
        aria-hidden="true"
      />

      {/* ── Diagonal stripe — desktop only ── */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full hero-stripe pointer-events-none hidden lg:block"
        aria-hidden="true"
      />

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 inset-x-0 h-56 bg-gradient-to-t from-white dark:from-darkPrimary to-transparent pointer-events-none" />

      {/* ── AK initials — desktop only ── */}
      <div
        className="absolute -right-4 top-1/2 -translate-y-1/2 font-black select-none pointer-events-none leading-none tracking-tighter bg-gradient-to-b from-gray-200 to-gray-50 dark:from-[#232628] dark:to-darkPrimary bg-clip-text text-transparent hidden lg:block"
        style={{ fontSize: "clamp(8rem, 24vw, 22rem)" }}
        aria-hidden="true"
      >
        AK
      </div>

      <div className="relative max-w-7xl mx-auto w-full z-10">
        {/* ── Corner cross-tick marks ── */}
        {(
          [
            "top-0 left-0",
            "top-0 right-0",
            "bottom-8 left-0",
            "bottom-8 right-0",
          ] as const
        ).map((pos) => (
          <div
            key={pos}
            className={`absolute ${pos} w-5 h-5 pointer-events-none`}
            aria-hidden="true"
          >
            <div className="absolute top-1/2 -translate-y-1/2 w-full h-px bg-gray-300 dark:bg-gray-700" />
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-gray-300 dark:bg-gray-700" />
          </div>
        ))}

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-8 items-center py-8 lg:py-20">
          {/* ── Left content (3 cols) ── */}
          <div className="lg:col-span-3 flex flex-col gap-7 text-center lg:text-left">
            {/* Availability badge */}
            <motion.div variants={opacityVariant}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-900 dark:bg-white text-[11px] font-semibold tracking-[0.1em] uppercase text-white dark:text-gray-900">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                {hero.availabilityBadge}
              </span>
            </motion.div>

            {/* Name */}
            <div>
              <motion.p
                variants={opacityVariant}
                className="text-xs sm:text-sm font-light tracking-[0.5em] uppercase text-gray-500 dark:text-gray-500 mb-4"
              >
                {hero.greeting}
              </motion.p>
              <motion.h1
                variants={opacityVariant}
                className="font-black leading-[0.9] tracking-tight"
                style={{ fontSize: "clamp(3.2rem, 9vw, 6.5rem)" }}
              >
                <span className="font-black tracking-tight text-gray-900 dark:text-white uppercase">
                  Aditya K
                </span>
              </motion.h1>
            </div>

            {/* Role line */}
            <motion.div
              variants={opacityVariant}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <div className="h-px w-8 bg-gray-400 dark:bg-gray-600 flex-shrink-0 hidden lg:block" />
              <p className="text-xs font-mono uppercase tracking-widest text-gray-500 dark:text-gray-500">
                {hero.rolePrefix}{" "}
                <Link
                  href={hero.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-700 dark:text-gray-200 font-semibold hover:underline underline-offset-4 decoration-gray-400 dark:decoration-gray-600"
                >
                  {hero.companyName}
                </Link>
              </p>
              <div className="h-px flex-1 bg-gray-200 dark:bg-neutral-700 hidden sm:block" />
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={opacityVariant}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0 lg:border-l-2 border-gray-300 dark:border-gray-700 lg:pl-5 py-1"
            >
              {hero.roleSuffix}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={opacityVariant}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start w-full"
            >
              {/* Primary — open Drive link in new tab */}
              <a
                href={hero.primaryCta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 w-full sm:w-auto bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold text-sm overflow-hidden transition-colors duration-300 hover:bg-neutral-700 dark:hover:bg-gray-100 active:scale-95"
              >
                <FiExternalLink className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 duration-200 relative z-10" />
                <span className="relative z-10">{hero.primaryCta.label}</span>
              </a>

              {/* Secondary */}
              <Link
                href={hero.secondaryCta.url}
                className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 w-full sm:w-auto border border-gray-400 dark:border-gray-600 text-gray-900 dark:text-white font-semibold text-sm overflow-hidden hover:text-white dark:hover:text-gray-900 transition-colors duration-300 active:scale-95"
              >
                <span className="absolute inset-0 bg-gray-900 dark:bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                <span className="relative z-10">{hero.secondaryCta.label}</span>
                <FiArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-0.5 duration-200" />
              </Link>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={opacityVariant}
              className="flex flex-wrap items-center gap-3 justify-center lg:justify-start"
            >
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500 dark:text-gray-500">
                {hero.socialLabel}
              </span>
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-700 flex-shrink-0" />
              {featuredSocialLinks.map((socialLink) => {
                const Icon =
                  socialIconMap[socialLink.icon as keyof typeof socialIconMap];
                if (!Icon) return null;

                const isDiscord = socialLink.title === "Discord";

                const handleDiscordClick = (
                  e: React.MouseEvent<HTMLButtonElement>
                ) => {
                  e.preventDefault();
                  navigator.clipboard.writeText("adi.11");
                  setDiscordCopied(true);
                  setTimeout(() => setDiscordCopied(false), 2000);
                };

                if (isDiscord) {
                  return (
                    <div key={socialLink.title} className="relative">
                      <button
                        onClick={handleDiscordClick}
                        aria-label="Copy Discord username"
                        className="relative p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-700 hover:border-gray-700 dark:hover:border-gray-400 hover:bg-gray-50 dark:hover:bg-darkSecondary transition-all cursor-pointer"
                      >
                        <Icon className="w-5 h-5" />
                        {discordCopied && (
                          <span className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-white bg-gray-900 dark:bg-white dark:text-gray-900 shadow-lg animate-fadeIn z-20">
                            Username copied
                          </span>
                        )}
                      </button>
                    </div>
                  );
                }

                return (
                  <a
                    key={socialLink.title}
                    href={socialLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialLink.title}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-700 hover:border-gray-700 dark:hover:border-gray-400 hover:bg-gray-50 dark:hover:bg-darkSecondary transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* ── Right image (2 cols) — Futuristic Laser Scan & Aperture Shutter Reveal ── */}
          <div className="lg:col-span-2 relative order-first lg:order-last mt-16 sm:mt-0">
            <div className="relative mx-auto max-w-[230px] sm:max-w-[250px] lg:max-w-[220px] xl:max-w-[300px]">
              {/* Diagonal stripe behind image */}
              <div
                className="absolute -inset-5 hero-stripe rounded-3xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Outer dashed ring */}
              <div
                className="absolute inset-0 rounded-2xl border-2 border-dashed border-gray-400 dark:border-gray-600 scale-[1.06] pointer-events-none"
                aria-hidden="true"
              />
              {/* Inner solid ring */}
              <div
                className="absolute inset-0 rounded-2xl border border-gray-300 dark:border-gray-700 scale-[1.02] pointer-events-none"
                aria-hidden="true"
              />

              {/* Indicator Arrow Badge */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none select-none">
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-mono uppercase tracking-widest shadow-xl border border-gray-700 dark:border-gray-300 whitespace-nowrap"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
                  <span>{isRevealed ? "Click to Close" : "Click to Reveal"}</span>
                </motion.div>
                <svg
                  className="w-4 h-4 text-gray-900 dark:text-white mt-1 animate-bounce"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </div>

              {/* Laser Scan & Shutter Container */}
              <div
                className="relative aspect-[4/5] cursor-pointer group rounded-2xl overflow-hidden border border-gray-300 dark:border-gray-700 shadow-2xl shadow-gray-400 dark:shadow-black/70 bg-neutral-950"
                onClick={handleScanClick}
              >
                {/* BACKGROUND REAL PHOTO (Grayscale -> Color on hover) */}
                <Image
                  src={siteConfig.person.profileImage}
                  className={`object-cover object-top w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 ${
                    isRevealed ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                  fill
                  alt={siteConfig.person.name}
                  quality={75}
                  sizes="(max-width: 640px) 230px, (max-width: 1024px) 250px, (max-width: 1280px) 220px, 300px"
                  priority
                />

                {/* MECHANICAL SHUTTER DOORS (TOP & BOTTOM) */}
                <motion.div
                  className="absolute top-0 inset-x-0 h-1/2 bg-neutral-900 dark:bg-black z-10 border-b border-gray-700/60 flex flex-col justify-end items-center pb-3"
                  animate={{ y: isRevealed ? "-100%" : "0%" }}
                  transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
                >
                  {/* Dummy Avatar upper head */}
                  <svg className="w-24 h-24 text-gray-500 dark:text-neutral-600 opacity-60 translate-y-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z" />
                  </svg>
                </motion.div>

                <motion.div
                  className="absolute bottom-0 inset-x-0 h-1/2 bg-neutral-900 dark:bg-black z-10 border-t border-gray-700/60 flex flex-col justify-start items-center pt-1"
                  animate={{ y: isRevealed ? "100%" : "0%" }}
                  transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
                >
                  {/* Dummy Avatar shoulders */}
                  <svg className="w-28 h-28 text-gray-500 dark:text-neutral-600 opacity-60 -translate-y-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </motion.div>

                {/* CLICK TARGET OVERLAY BADGE ON DUMMY IMAGE */}
                {!isRevealed && (
                  <div className="absolute inset-0 z-[15] flex items-center justify-center pointer-events-none">
                    <div className="px-4 py-2 rounded-full bg-white/10 dark:bg-black/40 backdrop-blur-md border border-white/20 text-white font-mono text-xs uppercase tracking-widest flex items-center gap-2 shadow-2xl group-hover:scale-105 transition-transform">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Click to Reveal
                    </div>
                  </div>
                )}

                {/* LASER SCANNER BEAM */}
                {isScanning && (
                  <motion.div
                    className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent z-20 shadow-[0_0_15px_#10b981]"
                    initial={{ top: "0%" }}
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 1.1, ease: "easeInOut" }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          variants={opacityVariant}
          className="hidden lg:flex flex-col items-center gap-2 absolute -bottom-4 left-1/2 -translate-x-1/2"
        >
          <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-gray-500 dark:text-gray-500">
            Scroll
          </span>
          <motion.div
            animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-gray-500 dark:from-gray-400 to-transparent origin-top"
          />
        </motion.div>
      </div>
    </section>
  );
}
