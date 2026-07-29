import { SocialPlatform } from "@lib/types";
import { AiOutlineInstagram, AiOutlineTwitter } from "react-icons/ai";
import { BsGithub, BsLinkedin, BsKeyboard } from "react-icons/bs";
import { FaDiscord } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { SiLeetcode } from "react-icons/si";
import siteConfig, { SocialIconKey } from "./siteConfig";

const iconMap: Record<SocialIconKey, SocialPlatform["Icon"]> = {
  twitter: AiOutlineTwitter,
  linkedin: BsLinkedin,
  github: BsGithub,
  instagram: AiOutlineInstagram,
  leetcode: SiLeetcode,
  monkeytype: BsKeyboard,
  discord: FaDiscord,
  mail: HiMail,
};

const socialMedia: SocialPlatform[] = siteConfig.socialLinks.map(
  (socialLink) => ({
    title: socialLink.title,
    Icon: iconMap[socialLink.icon],
    url: socialLink.url,
  }),
);

export default socialMedia;
