export const profile = {
  name: "Cinthia Terceros",
  github: "https://github.com/ferchitp",
  linkedin: "https://www.linkedin.com/in/cinthia-terceros26/",
};

type Project = {
  name: string;
  focus: string;
  problem: string;
  contribution: string;
  technologies: string[];
  award?: string;
  image?: { src: string; alt: string; width: number; height: number };
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "HomeCrew",
    focus: "AI-powered home inspection assistant",
    problem:
      "Helps renters identify maintenance issues, document property conditions, and prepare repair requests from a camera-assisted inspection.",
    contribution:
      "Integrated specialized AI agents and contributed to the frontend, backend, and user experience for the team’s multimodal inspection workflow.",
    technologies: [
      "Next.js",
      "FastAPI",
      "Gemma",
      "Google Cloud",
      "Firestore",
      "Multi-Agent AI Systems",
    ],
    award: "Third place · Google Developer Groups Virginia Tech Hackathon",
    image: {
      src: "/projects/homecrew.webp",
      alt: "HomeCrew project interface showing its inspection and repair assistance workflow",
      width: 1400,
      height: 788,
    },
    github: "https://github.com/ferchitp/homecrew",
    demo: "https://homecrew-vt.vercel.app/",
  },
  {
    name: "HokieAssist",
    focus: "Campus accessibility mobile app",
    problem:
      "Helps Virginia Tech students find campus routes, events, and resources based on the support they need.",
    contribution:
      "Led frontend development and integrated route data covering stairs, elevators, slopes, lighting, crowd levels, and indoor or outdoor navigation.",
    technologies: ["React Native", "Expo", "TypeScript", "REST APIs"],
    github: "https://github.com/ferchitp/HokieAssist",
  },
  {
    name: "CalcGuard",
    focus: "Discreet personal safety mobile app",
    problem:
      "A calculator interface provides discreet access to emergency alerts and GPS sharing.",
    contribution:
      "Built mobile and Firebase functionality, implemented encrypted local storage, and integrated Gemini and ElevenLabs for AI and voice features. Wrote more than 50 Jest tests, as documented in my CV.",
    technologies: [
      "React Native",
      "Firebase",
      "Firestore",
      "Gemini AI API",
      "ElevenLabs",
      "Jest",
    ],
    github: "https://github.com/ferchitp/JCM",
  },
  {
    name: "Cinthia’s Bakery",
    focus: "2D side-scrolling platform game",
    problem:
      "An original pixel-art platformer with animated obstacles, collectibles, and multiple levels.",
    contribution:
      "I independently built the game from scratch, creating its pixel art and animations in Aseprite and implementing player interactions and level progression in Unity.",
    technologies: ["Unity", "Aseprite"],
    award:
      "First place · Virginia Regional Interactive Applications & Game Development competition",
  },
];

export const education = [
  {
    title: "Virginia Tech",
    date: "Expected May 2027",
    role: "B.S. Computer Science · Mathematics minor",
    description:
      "Coursework in artificial intelligence, data structures and algorithms, computer organization, software design and engineering, computer systems, linear algebra, and discrete mathematics.",
  },
  {
    title: "Northern Virginia Community College",
    date: "December 2024",
    role: "A.S. Computer Science",
    description: "",
  },
];

export const experience = [
  {
    title: "Virginia Tech Astrobotics",
    date: "December 2026 – Present",
    role: "Robotics Software Developer",
    description:
      "Collaborate with a multidisciplinary engineering team developing autonomous robotic systems. Train in C++, ROS 2, Docker, and Git, with a focus on robotic control and distributed software architecture.",
  },
  {
    title: "CS Careers · Virginia Tech",
    date: "Fall 2026 – Present",
    role: "Software Engineering Intern · Full-Stack Development",
    description:
      "Work with the web development team to plan a full-stack platform with public, member, and administrative portals. Review feature requirements and technical architecture for an application using React, TypeScript, NestJS, and PostgreSQL.",
  },
  {
    title: "Virginia Tech Department of Computer Science",
    date: "August 2026 – Present",
    role: "Student Office Assistant · Graduate Programs Office",
    description:
      "Support students and faculty, manage appointments and check-ins, and assist with information sessions, student programming, and day-to-day office operations.",
  },
  {
    title: "Northern Virginia Community College",
    date: "October – December 2024",
    role: "Student Office Assistant · Provost’s Office",
    description:
      "Assisted students, faculty, and visitors, handled incoming calls, and organized office records and administrative documents.",
  },
  {
    title: "Goethe-Institut",
    date: "April – November 2023",
    role: "Engineering Intern · International Engineering Exchange",
    description:
      "Collaborated across Washington, DC and Berlin on engineering projects, including a presentation at the U.S. Embassy. Studied German through the Goethe-Institut.",
  },
];

export const danceOfNations2026 = {
  date: "November 2026",
  title: "Dance of Nations",
  role: "Cultural Showcase Performer",
  description:
    "Performed at Virginia Tech’s annual Dance of Nations, a cultural showcase organized by the Council of International Student Organizations (CISO) and Cranwell International Center.",
  gallery: "https://news.vt.edu/articles/2026/11/sa-cranwell-dance-of-nations-gallery.html",
};

export const leadership = [
  {
    title: "Association for Women in Computing",
    role: "Events Chair",
    date: "August 2026 – Present",
    description:
      "Coordinate technical, professional development, and social events with Virginia Tech’s computing community.",
  },
  {
    title: "Dance of Nations",
    role: "Team Leader & Choreographer",
    date: "Fall 2025",
    description:
      "Led a four-member performance team, choreographed its routine, and coordinated rehearsals for the showcase.",
  },
  {
    title: "First Generation Club",
    role: "Executive Board Member & Event Coordinator",
    date: "Fall 2024",
    description:
      "Organized workshops and events for first-generation students at Northern Virginia Community College, coordinating schedules, communication, and logistics.",
  },
];

export const awards = [
  {
    place: "Third place",
    event: "Google Developer Groups Virginia Tech Hackathon",
    project: "HomeCrew",
  },
  {
    place: "First place",
    event:
      "Virginia Regional Interactive Applications & Game Development competition",
    project: "Cinthia’s Bakery",
  },
];
