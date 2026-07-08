// Run with: npm run seed
// Populates the database with example projects so the site isn't empty.
// Edit the array below with your own real projects before running.

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Project = require("./models/Project");

const sampleProjects = [
  {
    title: "LetsChats",
    slug: "letschats",
    description:
      "A real-time chat application with rooms, typing indicators and message history, built on the MERN stack.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    githubUrl: "https://github.com/vikash853/letschats",
    liveUrl: "",
    featured: true,
    status: "shipped",
    order: 1,
  },
  {
    title: "EduNova",
    slug: "edunova",
    description:
      "An education platform with course listings, user auth and a REST API backend deployed on the cloud.",
    techStack: ["Next.js", "Node.js", "Express", "MongoDB", "AWS"],
    githubUrl: "https://github.com/vikash853/edunova",
    liveUrl: "",
    featured: true,
    status: "shipped",
    order: 2,
  },
  {
    title: "AI Code Review Assistant",
    slug: "ai-code-review-assistant",
    description:
      "A full-stack tool that reviews pull requests with the OpenAI API, built with NestJS and Next.js.",
    techStack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "OpenAI API"],
    githubUrl: "https://github.com/vikash853",
    liveUrl: "",
    featured: false,
    status: "in-progress",
    order: 3,
  },
];

async function seed() {
  await connectDB();
  await Project.deleteMany({});
  await Project.insertMany(sampleProjects);
  console.log(`Seeded ${sampleProjects.length} projects.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
