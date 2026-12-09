export const projects = [
  {
    slug: "e-commerce-platform",
    title: "Rizqi Elektronik",
    category: "E-Commerce",
    year: 2026,
    tagline: "An online electronics store for Blitar. My final year project.",
    description:
      "An online store for an electronics shop in Blitar, built as my final year project at Universitas Islam Balitar. Visitors can browse categories such as TVs, refrigerators, washing machines, ACs, fans and audio, search products, save favourites, use a cart, and register or sign in. The interface is in Indonesian.",
    // TODO: confirm the real stack of this project
    stack: ["React", "Node.js", "Express", "PostgreSQL"],
    color: "from-blue-700 to-indigo-800",
    demo: "https://rizqielektronik.netlify.app",
    github: "",
    image: "/images/e-commerce.png",
  },
  {
    slug: "company-profile",
    title: "Company Profile",
    category: "Company Profile",
    year: 2025,
    tagline: "A website that presents a company online.",
    description: "A responsive company profile website that presents the company's services, team, and values in a clean, modern layout.",
    stack: ["Next.js", "TypeScript", "Tailwindcss", "Framer Motion"],
    color: "from-purple-500 to-blue-500",
    demo: "https://landingpgevite.netlify.app/",
    github: "https://github.com/lzrada/template-landing-page.git",
    image: "/images/company-profile.png",
  },
  {
    slug: "login-page-template",
    title: "Login Page Template",
    category: "UI Template",
    year: 2026,
    tagline: "A clean, responsive sign in page.",
    description: "A reusable sign in page design with a welcome section, email or phone login, a password field with show and hide, a password recovery link, and social sign in buttons for Google, Twitter, Facebook and Apple.",
    // TODO: confirm the stack and the year
    stack: ["React", "TypeScript", "Tailwindcss"],
    color: "from-blue-500 to-indigo-500",
    demo: "",
    github: "",
    image: "/images/login-page.png",
  },
  {
    slug: "landing-page",
    title: "Landing Page",
    category: "Landing Page",
    year: 2025,
    tagline: "A clean landing page with a clear call to action.",
    description:
      "A responsive landing page with a navigation bar (Home, Features, Partner, Blog, Pricing), a hero section with a large headline, short intro text and a Register Now button, and an illustration. It uses a simple green and white colour scheme.",
    // TODO: confirm the stack, year, and add demo / github links
    stack: ["React", "TypeScript", "Tailwindcss"],
    color: "from-green-500 to-emerald-600",
    demo: "",
    github: "",
    image: "/images/landing-page.png",
  },
];

export const services = [
  {
    title: "Frontend Development",
    features: ["React & Next.js with TypeScript", "Responsive, clean interfaces", "Landing pages & company profiles", "Reusable components"],
  },
  {
    title: "Backend Development",
    features: ["REST APIs with Node.js & Express", "PostgreSQL, Firebase & Supabase", "Authentication & file storage", "System design basics"],
  },
  {
    title: "Mobile (learning)",
    features: ["React Native", "Flutter", "Sharing code ideas with web projects", "Currently building small practice apps"],
  },
];

export const skillGroups = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML", "CSS"] },
  { name: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Firebase", "Supabase Storage"] },
  { name: "Mobile (learning)", items: ["React Native", "Flutter"] },
  { name: "Learning now", items: ["Go (Golang)"] },
  { name: "Soft skills", items: ["Problem solving", "System design thinking", "Self-directed learning"] },
];

export const timeline = [
  {
    year: "Now",
    title: "Learning Go, React Native & Flutter",
    org: "Self-study",
    desc: "Widening my stack toward faster backends and mobile apps while I wait for graduation.",
  },
  {
    year: "2026",
    title: "Final Year Project: E-Commerce Platform",
    org: "Universitas Islam Balitar",
    desc: "Designed and built a full online store as my thesis, from the database and API to the user interface.",
  },
  {
    year: "2025",
    title: "Company Profile & Landing Page Projects",
    org: "Personal projects",
    desc: "Built responsive marketing sites with React and Next.js to practise real-world layouts and deployment.",
  },
  {
    year: "2022",
    title: "Started Information Technology",
    org: "Universitas Islam Balitar",
    desc: "Began my degree and focused on web development, from frontend to backend.",
  },
];

export const education = [
  { year: "2022 — Now", title: "Information Technology", org: "Universitas Islam Balitar (awaiting graduation)" },
  { year: "Senior High School", title: "MA Dalwa Bangil", org: "Islamic boarding school, Bangil" },
  { year: "Junior High School", title: "MTs Dalwa Bangil", org: "Islamic boarding school, Bangil" },
];

// Add real certificates here. While the list is empty the section is hidden.
export const certifications: string[] = [];
