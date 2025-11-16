import { HeroContainer, SocialLink, TextContainer } from "./styles";

import { motion } from "framer-motion";
import { EnvelopeSimple, GithubLogo, LinkedinLogo } from "phosphor-react";

interface HeroProps {
  personal: {
    title: string;
    subtitle: string;
    description: string;
    socials: {
      github: string;
      linkedIn: string;
      email: string;
    };
    personalImage: {
      url: string;
    };
  };
}

export const Hero = ({ personal }: HeroProps) => {
  const title = personal.title ?? "Vinícius Virtuoso";
  const subtitle = personal.subtitle ?? "Desenvolvedor Web";

  const nameHero = title.split("");
  const professionHero = subtitle.split("");

  const socials = [
    {
      name: "GitHub",
      href: personal.socials.github,
      icon: <GithubLogo />,
    },
    {
      name: "LinkedIn",
      href: personal.socials.linkedIn,
      icon: <LinkedinLogo />,
    },
    {
      name: "Email",
      href: personal.socials.email,
      icon: <EnvelopeSimple />,
    },
  ];

  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };
  const item2 = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <>
      <HeroContainer>
        <TextContainer>
          <motion.h1 initial="hidden" animate="visible" variants={container}>
            {nameHero.map((word, index) => (
              <motion.span key={index} variants={item}>
                {word === " " ? "\u00A0" : word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={container}>
            {professionHero.map((word, index) => (
              <motion.span key={index} variants={item2}>
                {word === " " ? "\u00A0" : word}
              </motion.span>
            ))}
          </motion.p>
        </TextContainer>

        <motion.ul initial="hidden" animate="visible" variants={container}>
          {socials.map((social) => (
            <SocialLink
              href={social.href}
              target="_blank"
              rel="noopener"
              key={social.name}
            >
              <motion.div variants={item}>
                {social.icon}
                <span>{social.name}</span>
              </motion.div>
            </SocialLink>
          ))}
        </motion.ul>
      </HeroContainer>
    </>
  );
};
