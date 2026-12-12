import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Cloud,
  Container,
  Github,
  Lock,
  Pill,
  ShoppingCart,
} from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const asset = (file) => `${import.meta.env.BASE_URL}projects/${file}`;

// How many projects show before "See more projects" is pressed.
const FEATURED_COUNT = 4;

// Each project has either an `image` (a screenshot) or an `icon`, which draws
// a cover instead. `github` is left out for private repositories.
const projects = [
  {
    title: "Tabee",
    badge: "In development",
    description:
      "Clinic-management SaaS in Arabic (RTL): doctor and clinic sign-up, a dashboard with bookings, revenue and new patients, and an appointment calendar. Runs on a REST API with JWT authentication, input validation, role-based admin access and doctor-to-clinic assignment.",
    image: asset("tabee.jpg"),
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Express", "Prisma", "PostgreSQL"],
  },
  {
    title: "Track",
    description:
      "Task and project manager with a Gantt timeline, Kanban cards with checklists, live time tracking, a Pomodoro timer, recurring tasks and a Ctrl+K search palette, plus local sign-in with PBKDF2 password hashing.",
    image: asset("track.jpg"),
    tags: ["React 18", "Vite", "Node.js", "Express", "SQLite"],
    github: "https://github.com/ZiadDorrah/Track",
  },
  {
    title: "AWS Dual-Stack 3-Tier Infrastructure",
    badge: "Capstone · team of 6",
    description:
      "12 AWS services as 5 reusable Terraform modules, with S3 remote state, DynamoDB locking and CI that runs fmt, validate and Checkov on every pull request. I owned the compute module: an EC2 Auto Scaling group in private dual-stack subnets with no SSH (Session Manager only) and IMDSv2. No NAT gateway; users reach the app through CloudFront and an ALB.",
    icon: Cloud,
    tags: ["Terraform", "AWS", "GitHub Actions", "Checkov"],
  },
  {
    title: "Schoolify",
    badge: "Graduation project · team of 6",
    description:
      "E-learning platform. I built most of the React frontend: subjects, units and lessons, exams, results review and leaderboards, with JWT sign-in against the team's Laravel API.",
    image: asset("project4.png"),
    tags: ["React", "React Router", "Bootstrap", "Axios", "Laravel API"],
    github: "https://github.com/ZiadDorrah/Schoolify-Frontend",
  },
  {
    title: "SouqTech",
    badge: "Client project · in development",
    description:
      "E-commerce store for PC hardware: a pnpm monorepo with a bilingual (Arabic/English) storefront, an admin dashboard and one shared API. JWT access and refresh tokens with rotation, role-based access, rate limiting, and Paymob, Fawry and cash-on-delivery checkout for the Egyptian market.",
    icon: ShoppingCart,
    tags: ["Next.js 14", "React + Vite", "Express", "TypeScript", "MongoDB", "Redis"],
  },
  {
    title: "Dockerized Node.js + MySQL App",
    description:
      "Containerized an Express API and MySQL with Docker Compose: a custom bridge network, a named volume for data, and a healthcheck so the API starts only once the database is ready.",
    icon: Container,
    tags: ["Docker", "Docker Compose", "Node.js", "MySQL 8"],
    github:
      "https://github.com/ZiadDorrah/Assignment-Dockerizing-a-Node.js-MySQL-Application",
  },
  {
    title: "Pharmacy System",
    description:
      "Point-of-sale system for a pharmacy, with invoicing and stock control, backed by an Express REST API and a MySQL database.",
    icon: Pill,
    tags: ["JavaScript", "Node.js", "Express", "MySQL"],
  },
  {
    title: "NextMeals",
    description:
      "Recipe and meal-sharing app built with Next.js: browse meals, read the cooking steps and share your own recipes, with fast, SEO-friendly pages.",
    image: asset("project1.png"),
    tags: ["Next.js", "better-sqlite3", "Tailwind CSS"],
    github: "https://github.com/ZiadDorrah/NextMeals",
  },
  {
    title: "React Poster",
    description:
      "Full-stack posting app for creating, viewing and managing posts, with a React and React Router frontend on a Node.js API.",
    image: asset("project3.png"),
    tags: ["React", "React Router", "Node.js"],
    github: "https://github.com/ZiadDorrah/React-Poster",
  },
];

// Cover for projects that have no screenshot: the site's teal glow, a faint
// grid and the project's icon.
const ProjectCover = ({ icon, title }) => {
  const Icon = icon;
  return (
  <div className="w-full h-full relative bg-gradient-to-br from-primary/25 via-surface to-highlight/10">
    <div
      className="absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="w-20 h-20 rounded-2xl glass glow-border flex items-center justify-center">
        <Icon className="w-10 h-10 text-primary" />
      </div>
      <span className="text-lg font-semibold text-foreground/80">{title}</span>
    </div>
  </div>
  );
};

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, FEATURED_COUNT);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from full-stack web apps to cloud
            infrastructure.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {visible.map((project, idx) => (
            <div
              key={project.title}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${((idx % FEATURED_COUNT) + 1) * 100}ms` }}
            >
              {/* Image or cover */}
              <div className="relative overflow-hidden aspect-video">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full transition-transform duration-700 group-hover:scale-110">
                    <ProjectCover icon={project.icon} title={project.title} />
                  </div>
                )}
                <div
                  className="absolute inset-0
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {project.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full glass-strong text-xs font-medium text-primary">
                    {project.badge}
                  </span>
                )}
                {/* Overlay link */}
                {project.github && (
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  {project.github ? (
                    <ArrowUpRight
                      className="w-5 h-5 shrink-0
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1
                   group-hover:-translate-y-1 transition-all"
                    />
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground shrink-0 mt-1.5">
                      <Lock className="w-3.5 h-3.5" /> Private code
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See more / GitHub */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-12 animate-fade-in animation-delay-500">
          {projects.length > FEATURED_COUNT && (
            <AnimatedBorderButton
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
            >
              {showAll ? (
                <>
                  Show fewer <ChevronUp className="w-5 h-5" />
                </>
              ) : (
                <>
                  See more projects ({projects.length - FEATURED_COUNT}){" "}
                  <ChevronDown className="w-5 h-5" />
                </>
              )}
            </AnimatedBorderButton>
          )}
          <AnimatedBorderButton
            href="https://github.com/ZiadDorrah?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-5 h-5" />
            All repositories
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
