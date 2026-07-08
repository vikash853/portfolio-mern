// Used only if the API request fails (e.g. backend not running yet).
// Keep this in sync with backend/seed.js if you want consistent demo data.
export const fallbackProjects = [
  {
    _id: "local-1",
    title: "LetsChats",
    slug: "letschats",
    description:
      "A real-time chat application with rooms, typing indicators and message history, built on the MERN stack.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    githubUrl: "https://github.com/vikash853/letschats",
    liveUrl: "",
    status: "shipped",
  },
  {
    _id: "local-2",
    title: "EduNova",
    slug: "edunova",
    description:
      "An education platform with course listings, user auth and a REST API backend deployed on the cloud.",
    techStack: ["Next.js", "Node.js", "Express", "MongoDB", "AWS"],
    githubUrl: "https://github.com/vikash853/edunova",
    liveUrl: "",
    status: "shipped",
  },
  {
    _id: "local-3",
    title: "AI Code Review Assistant",
    slug: "ai-code-review-assistant",
    description:
      "A full-stack tool that reviews pull requests with the OpenAI API, built with NestJS and Next.js.",
    techStack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "OpenAI API"],
    githubUrl: "https://github.com/vikash853",
    liveUrl: "",
    status: "in-progress",
  },
];

export const skillGroups = [
  {
    category: "frontend",
    items: ["React", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "backend",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "database",
    items: ["MongoDB", "Mongoose"],
  },
  {
    category: "cloud & tools",
    items: ["AWS (EC2, S3, IAM)", "Docker", "Git & GitHub"],
  },
];
