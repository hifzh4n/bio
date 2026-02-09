import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Hifzhan Fauzi — Software Development Student",
  author: "Hifzhan Fauzi",
  description:
    "Software Development Student based in Paka, Terengganu. I specialize in UI design, web and mobile application development and maintenance.",
  lang: "en",
  siteLogo: "/bio/alejandro-small.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Education", href: "#education" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Tiktok", href: "https://tiktok.com/@hifzh4n" },
    { text: "Instagram", href: "https://instagram.com/zhnfzy" },
    { text: "Facebook", href: "https://facebook.com/muhammad.hifzhan.54" },
    { text: "Github", href: "https://github.com/hifzh4n" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/tauhusoya" },
  ],
  socialImage: "/bio/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Hifzhan Fauzi",
    specialty: "Software Development Student",
    summary:
      "I'm based in Paka, Terengganu. Passionate about UI design, web and mobile application development and maintenance.",
    email: "hifzhan74@gmail.com",
  },
  experience: [
    {
      company: "PETRONAS Penapisan Terengganu Sdn Bhd",
      position: "Internship (Capability Management)",
      startDate: "Jan 2025",
      endDate: "May 2025",
      summary: "Managed staff training and intern programs.",
    },
    {
      company: "Masterscaff Indoor Paka Sdn Bhd",
      position: "Court Manager & Cashier",
      startDate: "June 2025",
      endDate: "June 2025",
      summary: "Managed futsal and badminton court bookings and cashier duties.",
    },
    {
      company: "HR Success Trading Sdn Bhd",
      position: "Web Developer",
      startDate: "July 2025",
      endDate: "Sept 2025",
      summary: "Developed an inventory management system to manage knives inventory and stock tracking.",
    },
  ],
  education: [
    {
      school: "Universiti Teknikal Malaysia Melaka",
      course: "Bachelor Computer Science (Hons.) in Software Development",
      startDate: "Oct 2025",
      endDate: "Ongoing",
    },
    {
      school: "Politeknik Besut Terengganu",
      course: "Diploma Information Technology (Digital Technology)",
      startDate: "Aug 2022",
      endDate: "May 2025",
    },
    {
      school: "Sekolah Menengah Kebangsaan Paka",
      course: "High School",
      startDate: "Jan 2017",
      endDate: "Feb 2022",
    },
  ],
  projects: [
    {
      name: "Document Converter",
      summary: "A versatile tool to convert images to other formats.",
      linkPreview: "https://hifzh4n.github.io/document-converter",
      linkSource: "https://github.com/hifzh4n/document-converter",
      image: "/bio/document-converter.jpg",
    },
    {
      name: "Wedding Moment Capture",
      summary: "A platform to capture wedding moments and allow guests to upload photos from their perspective.",
      linkPreview: "https://hifzh4n.github.io/wedding",
      linkSource: "https://github.com/hifzh4n/wedding",
      image: "/bio/wedding-capture.jpg",
    },
    {
      name: "Currency Converter",
      summary: "A web application for real-time currency conversion.",
      linkPreview: "https://hifzh4n.github.io/currency-converter",
      linkSource: "https://github.com/hifzh4n/currency-converter",
      image: "/bio/currency-converter.jpg",
    },
  ],
  about: {
    description: `
      Hi, I’m Hifzhan Fauzi, a passionate Software Development Student with a knack for crafting seamless digital experiences. With a strong background in both Android and iOS development, as well as front-end web technologies, I thrive in the intersection where creativity meets technology.

      Over the years, I’ve honed my skills in building robust, user-friendly applications that not only meet the needs of users but also push the boundaries of what’s possible. My projects range from innovative mobile applications to responsive web designs, all with a focus on performance, security, and scalability.
    `,
    image: "/bio/alejandro-big.jpg",
  },
};

// #5755ff
