import type { Metadata } from "next";
import TechSchoolHub from "@/components/tech-school/hub/TechSchoolHub";

export const metadata: Metadata = {
  title: "Tech School | Master AI Engineering on Real Production Builds | IDEA School",
  description:
    "IDEA Tech School is for people who want to design, build and ship real software with agentic IDEs, full-stack frameworks and AI, mentored by engineers who ship daily.",
  alternates: {
    canonical: "https://www.ideaschool.pro/tech-school",
  },
  openGraph: {
    title: "Tech School | Master AI Engineering on Real Production Builds",
    description:
      "Design, build and ship real software with agentic IDEs, full-stack frameworks and AI, mentored by engineers who ship daily.",
    url: "https://www.ideaschool.pro/tech-school",
    siteName: "IDEA School",
    images: [
      {
        url: "/images/homepagnew/teechschool.png",
        width: 1200,
        height: 630,
        alt: "IDEA Tech School",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech School | Master AI Engineering on Real Production Builds",
    description:
      "Design, build and ship real software with agentic IDEs, full-stack frameworks and AI.",
    images: ["/images/homepagnew/teechschool.png"],
  },
};

export default function TechSchoolRoute() {
  return <TechSchoolHub />;
}
