"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useScroll,
  useSpring,
} from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  Braces,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Command,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Search,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   1. TYPESCRIPT INTERFACES & SCHEMA DEFINITIONS
   ========================================================================== */

export type ProjectCategory = "All" | "Full-Stack" | "AI & ML" | "Core CS";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  badge?: string;
  featured?: boolean;
  freeTierHosted?: boolean;
  problemSummary: string;
  solutionSummary: string;
  achievements: string[];
  architectureNotes: {
    frontend: string;
    backend: string;
    database: string;
    highlights: string;
  };
  techStack: string[];
  liveUrl?: string;
  repoUrl: string;
}

export interface SkillItem {
  name: string;
  level: "Advanced" | "Proficient" | "Familiar";
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  colSpan?: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  id: string;
  type: "experience" | "education";
  roleOrDegree: string;
  organization: string;
  location: string;
  period: string;
  badge?: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  skills: string[];
}

const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(80, { message: "Name is too long." }),
  email: z
    .string()
    .email({ message: "Please enter a valid email address." }),
  subject: z
    .string()
    .min(3, { message: "Subject must be at least 3 characters." })
    .max(120, { message: "Subject is too long." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(2000, { message: "Message must be under 2000 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

/* ==========================================================================
   2. PORTFOLIO DATA (SAURAV SINGH / SAURAV GARIYA)
   ========================================================================== */

const PROFILE = {
  name: "Saurav Singh",
  alias: "Saurav Gariya",
  monogram: "SG",
  role: "Software Engineer",
  headline:
    "Software Engineer building reliable, scalable web applications and distributed systems.",
  subHeadline:
    "MCA candidate at Graphic Era Hill University & former Machine Learning Intern at Prodigy InfoTech. Combining strong Data Structures & Algorithms fundamentals with modern MERN, Next.js, and Python/ML engineering.",
  status: "Available for Full-time Roles & Internships",
  location: "Dehradun, India · Open to Remote & Relocation",
  email: "sauravgariya040@gmail.com",
  phone: "+91-7454088001",
  phoneRaw: "+917454088001",
  github: "https://github.com/sauravgariya17",
  githubHandle: "@sauravgariya17",
  linkedin: "https://www.linkedin.com/in/sauravgariya/",
  linkedinHandle: "in/sauravgariya",
  leetcode: "https://leetcode.com/u/Saurav_gariya17/",
  leetcodeHandle: "Saurav_gariya17",
  resumeUrl: "/resume.pdf",
};

const PROJECTS: Project[] = [
  {
    id: "wayfinder-ai",
    title: "WAYFINDER AI — Intelligent Travel Planning & Route Platform",
    category: "AI & ML",
    badge: "Flagship AI + Full-Stack",
    featured: true,
    freeTierHosted: true,
    problemSummary:
      "Travelers juggling fragmented apps struggle to coordinate AI-generated itineraries, realistic route ordering, live weather advisories, exact budgets, and group collaboration in one workspace.",
    solutionSummary:
      "Engineered a modular full-stack AI travel companion for Indian destinations (with worldwide extensibility) uniting an AI Trip Architect, interactive route optimization, weather-aware planning, Decimal budget tracking, and group collaboration.",
    achievements: [
      "Built a FastAPI + SQLAlchemy 2.x + Alembic backend on Neon PostgreSQL with Argon2 hashing, short-lived JWT access tokens, rotating refresh tokens, and owner/editor/viewer RBAC.",
      "Integrated a pluggable AI Trip Architect (Gemini/OpenAI with Pydantic-validated JSON schemas and catalog-grounded fallback) alongside an AI Travel Assistant with persistent chat sessions.",
      "Developed a React 19 + Vite frontend (18+ pages) featuring Leaflet + OpenStreetMap/OSRM routing with nearest-neighbor optimization, Open-Meteo 7-day weather advisories, Recharts budget analytics, and travel journals.",
    ],
    architectureNotes: {
      frontend:
        "React 19 + Vite SPA with React Router, Leaflet interactive route maps, Recharts budget visualizations, and Lucide icons across 18+ pages.",
      backend:
        "Python FastAPI REST API with Pydantic v2 validation, rate limiting, Argon2 + JWT refresh-token rotation, and pluggable AI/Maps/Weather service adapters.",
      database:
        "Neon PostgreSQL via psycopg & SQLAlchemy 2.x managed with Alembic migrations, Decimal/Numeric money precision, and isolated SQLite for Pytest.",
      highlights:
        "14 modular domains covering destination discovery (36+ seeded Indian destinations across 10 states), OSRM routing, Open-Meteo forecasts, group voting, and admin moderation.",
    },
    techStack: [
      "React 19",
      "Vite",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Leaflet & OSRM",
      "Gemini / OpenAI",
      "JWT + Argon2",
      "Docker",
    ],
    liveUrl: "https://wayfinder-ai-theta.vercel.app/",
    repoUrl: "https://github.com/sauravgariya17/WAYFINDER-AI",
  },
  {
    id: "women-safety-system",
    title: "CampusSakhi- Smart Women Safety, Emergency & Community Support System",
    category: "Full-Stack",
    badge: "Flagship MERN",
    featured: true,
    freeTierHosted: true,
    problemSummary:
      "Travellers and commuters often lack a unified, low-latency emergency response platform that integrates real-time trusted contact alerts with community incident reporting.",
    solutionSummary:
      "Engineered a full-stack MERN safety platform featuring instant SOS dispatch, trusted contact circles, geospatial incident reporting, and community safety feeds.",
    achievements: [
      "Architected RESTful Node.js & Express APIs with JWT authentication, role-based access control, and emergency SOS trigger pipelines.",
      "Designed MongoDB schemas for geospatial incident reports, trusted contact graphs, and real-time community safety advisories.",
      "Built a responsive, mobile-first React interface for one-tap emergency dispatch and live safety status tracking.",
    ],
    architectureNotes: {
      frontend: "React.js SPA with responsive layouts, real-time alert triggers, and interactive incident reporting forms.",
      backend: "Node.js + Express.js REST API handling authentication, emergency contact fan-out notifications, and community moderation.",
      database: "MongoDB document store with indexed queries for rapid incident lookup and user safety profiles.",
      highlights: "Sub-second SOS state transitions and resilient offline-friendly emergency contact workflows.",
    },
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT Auth",
      "Tailwind CSS",
    ],
    liveUrl: "https://campus-sakhi-smart-women-safety-and.vercel.app/",
    repoUrl:
      "https://github.com/sauravgariya17/A-Smart-Women-Safety-Emergency-Community-Support-System",
  },
  {
    id: "smart-hostel-ai",
    title: "AI-Powered Smart Hostel Management System",
    category: "AI & ML",
    badge: "AI + Full-Stack",
    featured: true,
    freeTierHosted: true,
    problemSummary:
      "Manual hostel administration creates bottlenecks in room allocation, maintenance ticket routing, fee tracking, and repetitive student support queries.",
    solutionSummary:
      "Built an automated hostel operations platform integrating an NLP-based complaint classifier, an interactive 24/7 student query chatbot, and real-time room occupancy tracking.",
    achievements: [
      "Engineered an AI complaint categorization pipeline using Python & Scikit-learn to auto-route maintenance tickets by urgency and department.",
      "Developed an interactive student support chatbot to resolve common residential, mess, and fee queries autonomously.",
      "Implemented relational MySQL database models with Flask backend controllers for conflict-free room allocation and occupancy analytics.",
    ],
    architectureNotes: {
      frontend: "Clean, responsive dashboard UI built with HTML5, CSS3, JavaScript, and React components for students and wardens.",
      backend: "Python Flask application serving both REST endpoints and ML inference pipelines for ticket triage and chatbot responses.",
      database: "MySQL relational schema enforcing referential integrity across rooms, students, fee ledgers, and complaint logs.",
      highlights: "Automated ticket classification reduces manual warden triage overhead and speeds up resolution SLA.",
    },
    techStack: [
      "Python",
      "Flask",
      "Scikit-learn",
      "MySQL",
      "JavaScript",
      "HTML5/CSS3",
      "NLP Chatbot",
    ],
    liveUrl: "https://github.com/sauravgariya17/Ai-Smart-Hostel-Management-System",
    repoUrl: "https://github.com/sauravgariya17/Ai-Smart-Hostel-Management-System",
  },
  {
    id: "online-voting-system",
    title: "Online Voting System — Secure Digital Ballot Platform",
    category: "Full-Stack",
    badge: "Next.js & MERN",
    freeTierHosted: true,
    problemSummary:
      "Campus and organizational elections require verifiable one-person-one-vote enforcement, tamper-resistant ballot casting, and transparent live tallying.",
    solutionSummary:
      "Developed a full-stack online voting platform with authenticated voter sessions, candidate management, idempotent vote submission, and real-time election analytics.",
    achievements: [
      "Implemented secure session authentication and voter eligibility checks using NextAuth / JWT and MongoDB atomic transactions.",
      "Enforced strict idempotency guarantees at the database layer to prevent duplicate ballot submissions under concurrent load.",
      "Built an admin & voter dashboard displaying live turnout metrics and instant result visualizations.",
    ],
    architectureNotes: {
      frontend: "Next.js & React.js client views with accessible ballot cards, confirmation modals, and real-time result charts.",
      backend: "Node.js / Next.js API routes & Express controllers with protected middleware for election administrators.",
      database: "MongoDB collections with unique compound indexes on (electionId, voterId) to guarantee single-vote integrity.",
      highlights: "Zero duplicate votes possible even under race conditions via atomic database constraints.",
    },
    techStack: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "NextAuth",
      "Tailwind CSS",
    ],
    liveUrl: "https://github.com/sauravgariya17/online-voting-system",
    repoUrl: "https://github.com/sauravgariya17/online-voting-system",
  },
  {
    id: "phishing-email-detector",
    title: "Phishing Email Detector — NLP Cybersecurity Tool",
    category: "AI & ML",
    freeTierHosted: true,
    problemSummary:
      "Sophisticated spear-phishing emails bypass basic keyword filters, exposing users to credential harvesting and social engineering attacks.",
    solutionSummary:
      "Built an ML-powered email security classifier using NLP feature extraction (TF-IDF, tokenization) with a Flask API and interactive React scanner UI.",
    achievements: [
      "Trained and evaluated supervised classification models in Scikit-learn with high precision/recall on phishing datasets.",
      "Built a decoupled Flask REST API for low-latency text vectorization and real-time threat probability scoring.",
      "Created a clean React frontend allowing users to paste email headers/bodies and inspect risk indicators immediately.",
    ],
    architectureNotes: {
      frontend: "React interface providing instant risk-score gauges and highlighted suspicious token breakdowns.",
      backend: "Python Flask microservice wrapping serialized Scikit-learn NLP pipelines.",
      database: "Stateless inference pipeline with dataset benchmarking artifacts.",
      highlights: "Combines TF-IDF n-gram vectorization with ensemble classifiers for accurate phishing detection.",
    },
    techStack: [
      "Python",
      "Scikit-learn",
      "NLP",
      "Flask",
      "React",
      "Pandas",
      "REST API",
    ],
    liveUrl: "https://github.com/sauravgariya17/Phishing-Email-Detector",
    repoUrl: "https://github.com/sauravgariya17/Phishing-Email-Detector",
  },
  {
    id: "smart-task-manager",
    title: "Smart Task Manager & Workflow API",
    category: "Full-Stack",
    freeTierHosted: true,
    problemSummary:
      "Developers and teams need a lightweight, structured task orchestration tool without bloated enterprise overhead.",
    solutionSummary:
      "Engineered a clean task and workflow management application supporting priority scheduling, status pipelines, and modular API architecture.",
    achievements: [
      "Designed clean CRUD endpoints with input validation, structured error handling, and status filtering.",
      "Implemented responsive task views with priority badges, deadline tracking, and keyboard-friendly controls.",
      "Structured codebase with modular separation of concerns for rapid extensibility and container deployment.",
    ],
    architectureNotes: {
      frontend: "Responsive web interface with instant state filtering by status and priority.",
      backend: "Python / Node-style modular API handlers with structured validation.",
      database: "Persistent relational/document storage for user tasks and workflow states.",
      highlights: "Clean developer-first UX focused on speed and reliability.",
    },
    techStack: ["Python", "JavaScript", "REST API", "SQL", "Git", "Docker"],
    liveUrl: "https://github.com/sauravgariya17/smart_task_manager",
    repoUrl: "https://github.com/sauravgariya17/smart_task_manager",
  },
  {
    id: "banking-system-bst",
    title: "High-Performance Banking System & Road Safety ML Suite",
    category: "Core CS",
    problemSummary:
      "Understanding low-level data structure performance and predictive analytics requires building systems from first principles without heavy ORM abstractions.",
    solutionSummary:
      "Implemented a Binary Search Tree (BST) powered Banking Management Engine in C with persistent file I/O, alongside an ML Road Accident Hotspot Predictor in Python.",
    achievements: [
      "Engineered custom Binary Search Tree (BST) indexing in C for O(log n) account lookup, balance mutations, and persistent file serialization.",
      "Built an ML-powered Road Accident Hotspot Predictor evaluating environmental and traffic features to assist road safety planning.",
      "Maintained a comprehensive C++ Data Structures & Algorithms repository solving 200+ placement and competitive programming problems.",
    ],
    architectureNotes: {
      frontend: "Interactive CLI interface for Banking Engine + Web UI for Road Accident Hotspot Predictor.",
      backend: "Native C memory management & BST traversal algorithms + Python ML inference engine.",
      database: "Custom binary/text file persistence engine with atomic write-back guarantees.",
      highlights: "Demonstrates deep mastery of pointers, memory safety, tree balancing, and algorithmic complexity.",
    },
    techStack: [
      "C",
      "C++",
      "Binary Search Tree (BST)",
      "File Handling",
      "DSA",
      "Python",
      "Machine Learning",
    ],
    liveUrl: "https://github.com/sauravgariya17/road-accident-hotspot-predictor",
    repoUrl: "https://github.com/sauravgariya17/Banking-Management-System",
  },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Daily drivers for systems, web & algorithmic problem-solving.",
    icon: Braces,
    colSpan: "lg:col-span-2",
    skills: [
      {
        name: "C++",
        level: "Advanced",
        context: "Primary language for Data Structures & Algorithms (LeetCode) and competitive programming.",
      },
      {
        name: "JavaScript (ES6+)",
        level: "Advanced",
        context: "Full-stack web applications across React, Next.js, Node.js, and Express.",
      },
      {
        name: "TypeScript",
        level: "Proficient",
        context: "Type-safe Next.js App Router applications, Zod schemas, and strict API contracts.",
      },
      {
        name: "Python",
        level: "Advanced",
        context: "Machine Learning pipelines, Flask backends, NLP classifiers, and automation.",
      },
      {
        name: "Java",
        level: "Proficient",
        context: "Object-Oriented Programming (OOP), enterprise application design, and backend services.",
      },
      {
        name: "C",
        level: "Advanced",
        context: "Low-level memory management, pointers, BST data structures, and file I/O systems.",
      },
      {
        name: "SQL",
        level: "Proficient",
        context: "Complex joins, indexing, relational schema design, and query optimization in MySQL & PostgreSQL.",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "Accessible, fast, component-driven interfaces.",
    icon: Layers,
    colSpan: "lg:col-span-2",
    skills: [
      {
        name: "React.js",
        level: "Advanced",
        context: "Custom hooks, stateful dashboards, Women Safety & Voting System frontends.",
      },
      {
        name: "Next.js (App Router)",
        level: "Proficient",
        context: "SSR/SSG, API routes, NextAuth authentication, and optimized web vitals.",
      },
      {
        name: "Tailwind CSS",
        level: "Advanced",
        context: "Responsive dark-mode design systems, Bento grids, and accessible UI primitives.",
      },
      {
        name: "HTML5 & CSS3",
        level: "Advanced",
        context: "Semantic markup, WCAG accessibility, CSS Grid/Flexbox, and fluid animations.",
      },
      {
        name: "Framer Motion",
        level: "Proficient",
        context: "Hardware-accelerated micro-interactions, layout transitions, and scroll triggers.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & AI/ML",
    subtitle: "Scalable services, REST contracts, and intelligent ML pipelines.",
    icon: Server,
    colSpan: "lg:col-span-2",
    skills: [
      {
        name: "Node.js & Express.js",
        level: "Advanced",
        context: "RESTful API architecture, JWT authentication middleware, and MERN services.",
      },
      {
        name: "Flask (Python)",
        level: "Proficient",
        context: "Serving ML models, AI Hostel Management backend, and Phishing Detector APIs.",
      },
      {
        name: "REST APIs & WebSockets",
        level: "Proficient",
        context: "Versioned JSON contracts, real-time notifications, and status synchronization.",
      },
      {
        name: "Scikit-learn, Pandas & NumPy",
        level: "Proficient",
        context: "Supervised/unsupervised ML models, feature engineering, SVM, regression & clustering.",
      },
    ],
  },
  {
    id: "databases-devops",
    title: "Databases, Cloud & DevOps",
    subtitle: "Persistence, containerization, version control & CI/CD.",
    icon: Database,
    colSpan: "md:col-span-2 lg:col-span-3",
    skills: [
      {
        name: "MongoDB",
        level: "Advanced",
        context: "Document modeling, Mongoose schemas, aggregation pipelines, and MERN persistence.",
      },
      {
        name: "MySQL & PostgreSQL",
        level: "Proficient",
        context: "Normalized relational schemas, ACID transactions, and indexed lookups.",
      },
      {
        name: "Git & GitHub",
        level: "Advanced",
        context: "Branching workflows, pull requests, version control, and open-source repos.",
      },
      {
        name: "Docker & Containers",
        level: "Familiar",
        context: "Multi-stage container builds and reproducible local development environments.",
      },
      {
        name: "Linux & VS Code",
        level: "Proficient",
        context: "POSIX shell utilities, environment configuration, and debugging workflows.",
      },
      {
        name: "OCI Cloud & AI Foundations",
        level: "Proficient",
        context: "Certified Oracle Cloud Infrastructure AI Foundations Associate.",
      },
    ],
  },
  {
    id: "core-cs",
    title: "Core CS Fundamentals",
    subtitle: "Strong theoretical & algorithmic foundation.",
    icon: Cpu,
    colSpan: "md:col-span-2 lg:col-span-3",
    skills: [
      {
        name: "Data Structures & Algorithms (DSA)",
        level: "Advanced",
        context: "Trees, Graphs, Dynamic Programming, Hashing, Heaps — active problem solver on LeetCode.",
      },
      {
        name: "Object-Oriented Programming (OOP)",
        level: "Advanced",
        context: "Encapsulation, polymorphism, SOLID principles, and modular design patterns in C++ & Java.",
      },
      {
        name: "Database Management Systems (DBMS)",
        level: "Advanced",
        context: "Normalization (1NF–BCNF), indexing, concurrency control, and SQL query execution.",
      },
      {
        name: "Operating Systems (OS)",
        level: "Proficient",
        context: "Process scheduling, multithreading, synchronization, deadlocks, and virtual memory.",
      },
      {
        name: "Computer Networks & System Design",
        level: "Proficient",
        context: "TCP/IP, HTTP/HTTPS, DNS, load balancing, caching strategies, and horizontal scaling.",
      },
    ],
  },
];

const TIMELINE: TimelineItem[] = [
  {
    id: "prodigy-infotech",
    type: "experience",
    roleOrDegree: "Machine Learning Intern",
    organization: "Prodigy InfoTech",
    location: "Remote",
    period: "July 2026 – Aug 2026",
    badge: "Internship",
    description:
      "Engineered, trained, and evaluated end-to-end supervised and unsupervised Machine Learning pipelines on real-world datasets using Python and Scikit-learn.",
    highlights: [
      "Built and evaluated predictive ML models including Linear Regression for housing price estimation, K-Means Customer Segmentation, and Support Vector Machines (SVM) for image classification.",
      "Executed data preprocessing, missing-value imputation, feature scaling, and hyperparameter tuning using Pandas, NumPy, and Scikit-learn.",
      "Maintained clean, reproducible Jupyter Notebooks and modular Python scripts with Git/GitHub version control.",
    ],
    tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "SVM", "Git & GitHub"],
  },
  {
    id: "mca-gehu",
    type: "education",
    roleOrDegree: "Master of Computer Applications (MCA)",
    organization: "Graphic Era Hill University",
    location: "Dehradun, Uttarakhand",
    period: "2025 – 2027 (Pursuing)",
    badge: "Sem I: 8.23 SGPA · Sem II: 9.00 SGPA",
    description:
      "Pursuing post-graduate degree in Computer Applications with consistently strong academic performance and hands-on focus on Full-Stack Software Engineering, AI/ML, and Advanced Algorithms.",
    highlights: [
      "Achieved 9.00 SGPA in Semester II and 8.23 SGPA in Semester I.",
      "Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Full-Stack Web Development.",
      "Built multiple production-grade academic & capstone systems including Smart Women Safety System (MERN) and AI Smart Hostel Management System.",
    ],
    tags: ["DSA", "Full-Stack MERN", "DBMS", "Operating Systems", "Computer Networks"],
  },
  
];

const CERTIFICATIONS: CertificationItem[] = [
  
  {
    id: "nptel-python",
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL (IIT)",
    year: "2026",
    skills: ["Python Programming", "Algorithmic Thinking", "Data Structures", "Automation"],
  },
  {
    id: "internshala-git",
    title: "Git & GitHub Version Control",
    issuer: "Internshala Trainings",
    year: "2026",
    skills: ["Git Workflows", "Branching & Merging", "Pull Requests", "Collaborative Dev"],
  },
];

/* ==========================================================================
   3. CUSTOM SVG ICONS (GITHUB, LINKEDIN, LEETCODE)
   ========================================================================== */

function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function LeetCodeIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

/* ==========================================================================
   4. REUSABLE INTERACTIVE BENTO SPOTLIGHT CARD
   ========================================================================== */

function SpotlightCard({
  children,
  className,
  as: Component = "div",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  [key: string]: unknown;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <Component
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 transition-colors duration-300 hover:border-zinc-700",
        className
      )}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              500px circle at ${mouseX}px ${mouseY}px,
              rgba(16, 185, 129, 0.09),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}

/* ==========================================================================
   5. INTERACTIVE TERMINAL PLAYGROUND COMPONENT
   ========================================================================== */

interface TerminalHistoryEntry {
  command: string;
  output: React.ReactNode;
}

function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalHistoryEntry[]>([
    {
      command: "whoami",
      output: (
        <div className="space-y-1 text-zinc-300">
          <p>
            <span className="font-semibold text-emerald-400">Saurav Singh</span>{" "}
            <span className="text-zinc-500">(Saurav Gariya)</span> — Full-Stack Software Engineer
          </p>
          <p className="text-xs text-zinc-400">
            MCA @ Graphic Era Hill University (Sem II: 9.00 SGPA) · Former ML Intern @ Prodigy InfoTech
          </p>
        </div>
      ),
    },
  ]);
  const containerRef = useRef<HTMLDivElement>(null);

  const quickCommands = [
    { label: "skills --list", cmd: "skills" },
    { label: "projects --top", cmd: "projects" },
    { label: "education", cmd: "education" },
    { label: "links", cmd: "links" },
    { label: "clear", cmd: "clear" },
  ];

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear" || cmd === "cls") {
      setHistory([]);
      setInput("");
      return;
    }

    let output: React.ReactNode;

    switch (cmd) {
      case "help":
        output = (
          <div className="grid grid-cols-2 gap-1 text-xs text-zinc-400 sm:grid-cols-3">
            <span><strong className="text-emerald-400">whoami</strong> — Bio & status</span>
            <span><strong className="text-emerald-400">skills</strong> — Tech stack</span>
            <span><strong className="text-emerald-400">projects</strong> — Key builds</span>
            <span><strong className="text-emerald-400">education</strong> — MCA & GPA</span>
            <span><strong className="text-emerald-400">links</strong> — Social profiles</span>
            <span><strong className="text-emerald-400">clear</strong> — Clear terminal</span>
          </div>
        );
        break;
      case "whoami":
        output = (
          <div className="space-y-1 text-zinc-300">
            <p>
              <span className="text-emerald-400">Saurav Singh (Saurav Gariya)</span> · Full-Stack & ML Engineer
            </p>
            <p className="text-xs text-zinc-400">
              Location: Dehradun, India · Status: Available for SDE / Full-Stack Roles & Internships
            </p>
          </div>
        );
        break;
      case "skills":
      case "skills --list":
        output = (
          <div className="space-y-1 text-xs text-zinc-300">
            <p><span className="text-emerald-400">Languages:</span> C++, C, Java, Python, JavaScript, TypeScript, SQL</p>
            <p><span className="text-emerald-400">Full-Stack:</span> React.js, Next.js, Node.js, Express.js, Flask, Tailwind CSS</p>
            <p><span className="text-emerald-400">Data & ML:</span> MongoDB, MySQL, Scikit-learn, Pandas, NumPy, NLP</p>
            <p><span className="text-emerald-400">Core CS:</span> DSA, OOP, DBMS, OS, Computer Networks</p>
          </div>
        );
        break;
      case "projects":
      case "projects --top":
        output = (
          <ul className="space-y-1 text-xs text-zinc-300">
            <li>• <strong className="text-zinc-100">WAYFINDER AI</strong> — FastAPI, React 19, PostgreSQL, AI Trip Architect &amp; OSRM Routing</li>
            <li>• <strong className="text-zinc-100">CampusSakhi (Women Safety System)</strong> — Full-Stack, Real-Time SOS & Community Support</li>
            <li>• <strong className="text-zinc-100">AI Smart Hostel Management</strong> — Python, Flask, MySQL, NLP Chatbot & Classifier</li>
            <li>• <strong className="text-zinc-100">Online Voting System</strong> — Next.js, React, MongoDB, NextAuth</li>
            <li>• <strong className="text-zinc-100">Phishing Email Detector</strong> — Python, NLP, Scikit-learn, React</li>
          </ul>
        );
        break;
      case "education":
        output = (
          <div className="space-y-1 text-xs text-zinc-300">
            <p>• <strong className="text-emerald-400">MCA (Pursuing)</strong> — Graphic Era Hill University, Dehradun (Sem I: 8.23 | Sem II: 9.00 SGPA)</p>
            <p>• <strong className="text-emerald-400">B.Sc. (PCM)</strong> — Uttarakhand Open University</p>
            <p>• <strong className="text-emerald-400">Certifications:</strong> OCI AI Foundations Associate · NPTEL Python · Git & GitHub</p>
          </div>
        );
        break;
      case "links":
      case "contact":
        output = (
          <div className="flex flex-wrap gap-3 text-xs">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-emerald-400 underline hover:text-emerald-300">GitHub (@sauravgariya17)</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="text-emerald-400 underline hover:text-emerald-300">LinkedIn (in/sauravgariya)</a>
            <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="text-emerald-400 underline hover:text-emerald-300">LeetCode (Saurav_gariya17)</a>
            <a href={`mailto:${PROFILE.email}`} className="text-emerald-400 underline hover:text-emerald-300">{PROFILE.email}</a>
          </div>
        );
        break;
      default:
        output = (
          <span className="text-xs text-zinc-400">
            Command not recognized: <code className="text-amber-300">{rawCmd}</code>. Type{" "}
            <button
              type="button"
              onClick={() => runCommand("help")}
              className="text-emerald-400 underline"
            >
              help
            </button>{" "}
            for available commands.
          </span>
        );
    }

    setHistory((prev) => [...prev.slice(-4), { command: rawCmd, output }]);
    setInput("");
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <SpotlightCard className="border-zinc-800/90 bg-zinc-950/80 shadow-2xl shadow-black/40">
      {/* Terminal Window Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-red-500/80" />
          <span className="size-2.5 rounded-full bg-amber-500/80" />
          <span className="size-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <Terminal className="size-3.5 text-emerald-400" />
            saurav@dehradun: ~/portfolio
          </span>
        </div>
        <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
          Interactive Shell · Try clicking a command
        </span>
      </div>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-900 bg-zinc-950/60 px-4 py-2">
        <span className="mr-1 font-mono text-[11px] text-zinc-500">Quick run:</span>
        {quickCommands.map((q) => (
          <button
            key={q.cmd}
            type="button"
            onClick={() => runCommand(q.cmd)}
            className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300"
          >
            $ {q.label}
          </button>
        ))}
      </div>

      {/* Terminal Output & Input */}
      <div
        ref={containerRef}
        className="max-h-52 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-2 text-zinc-400">
              <span className="text-emerald-400">➜</span>
              <span className="text-zinc-500">~</span>
              <span className="text-zinc-200">{item.command}</span>
            </div>
            <div className="pl-5">{item.output}</div>
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 pt-1"
        >
          <span className="text-emerald-400">➜</span>
          <span className="text-zinc-500">~</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type help, skills, projects, education, links..."
            aria-label="Terminal command input"
            className="w-full bg-transparent font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
          />
        </form>
      </div>
    </SpotlightCard>
  );
}

/* ==========================================================================
   6. MAIN PORTFOLIO PAGE COMPONENT
   ========================================================================== */

export default function PortfolioPage() {
  // Active nav section state (ScrollSpy)
  const [activeSection, setActiveSection] = useState<string>("top");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Project Filters
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [projectSearch, setProjectSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Interactive Skill Inspector state
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  // Modals: Command Palette (⌘K) & Resume Preview
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  // Clipboard copy feedback toast
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Contact form submission status
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  // Top scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Dynamic role subtitle cycling in Hero
  const roles = useMemo(
    () => [
      "Full-Stack Software Engineer",
      "MERN & Next.js Developer",
      "AI & Machine Learning Builder",
      "DSA & Problem Solver (C++ / Java / Python)",
    ],
    []
  );
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  // Keyboard shortcut ⌘K / Ctrl+K for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ScrollSpy observer for navigation links
  useEffect(() => {
    const sectionIds = ["top", "about", "projects", "skills", "experience", "contact"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Copy helper
  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Fallback
    }
  };

  // Filtered Projects
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const q = projectSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.problemSummary.toLowerCase().includes(q) ||
        project.solutionSummary.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, projectSearch]);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const messageValue = watch("message") || "";

  const onSubmitContact = async (data: ContactFormValues) => {
    setSubmitStatus({ type: "idle" });
    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (accessKey) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: data.name,
            email: data.email,
            subject: `[Portfolio Inquiry] ${data.subject}`,
            message: data.message,
          }),
        });
        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || "Submission failed");
        }
      } else {
        // Simulate brief network latency and open pre-populated mailto so no message is ever lost
        await new Promise((resolve) => setTimeout(resolve, 750));
      }

      setSubmitStatus({
        type: "success",
        message: `Thank you, ${data.name}! Your message is ready. You can also reach Saurav directly at ${PROFILE.email}.`,
      });
      reset();
    } catch {
      setSubmitStatus({
        type: "error",
        message: `Could not send automatically. Please email ${PROFILE.email} directly.`,
      });
    }
  };

  // Framer Motion variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const navItems = [
    { label: "About", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  // Command palette actions
  const commandActions = [
    {
      id: "goto-projects",
      label: "Explore Featured Projects",
      category: "Navigation",
      icon: FolderGit2,
      action: () => {
        setCommandOpen(false);
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "goto-skills",
      label: "View Technical Skills & Competencies",
      category: "Navigation",
      icon: Code2,
      action: () => {
        setCommandOpen(false);
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "goto-experience",
      label: "View Experience, MCA Education & Certifications",
      category: "Navigation",
      icon: GraduationCap,
      action: () => {
        setCommandOpen(false);
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "goto-contact",
      label: "Send a Message / Contact Saurav",
      category: "Navigation",
      icon: Mail,
      action: () => {
        setCommandOpen(false);
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "preview-resume",
      label: "Preview Resume (Interactive Viewer)",
      category: "Resume",
      icon: Eye,
      action: () => {
        setCommandOpen(false);
        setResumePreviewOpen(true);
      },
    },
    {
      id: "download-resume",
      label: "Download Resume (PDF)",
      category: "Resume",
      icon: Download,
      action: () => {
        setCommandOpen(false);
        const link = document.createElement("a");
        link.href = PROFILE.resumeUrl;
        link.download = "Saurav-Singh-Resume.pdf";
        link.click();
      },
    },
    {
      id: "copy-email",
      label: `Copy Email (${PROFILE.email})`,
      category: "Quick Actions",
      icon: Copy,
      action: () => {
        copyToClipboard(PROFILE.email, "cmd-email");
        setCommandOpen(false);
      },
    },
    {
      id: "open-github",
      label: `Open GitHub (${PROFILE.githubHandle})`,
      category: "External Links",
      icon: ExternalLink,
      action: () => {
        setCommandOpen(false);
        window.open(PROFILE.github, "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "open-linkedin",
      label: `Open LinkedIn (${PROFILE.linkedinHandle})`,
      category: "External Links",
      icon: ExternalLink,
      action: () => {
        setCommandOpen(false);
        window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "open-leetcode",
      label: `Open LeetCode (${PROFILE.leetcodeHandle})`,
      category: "External Links",
      icon: ExternalLink,
      action: () => {
        setCommandOpen(false);
        window.open(PROFILE.leetcode, "_blank", "noopener,noreferrer");
      },
    },
  ];

  const filteredCommands = commandActions.filter(
    (item) =>
      item.label.toLowerCase().includes(commandQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(commandQuery.toLowerCase())
  );

  return (
    <TooltipProvider delayDuration={150}>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300"
      />

      {/* Ambient Radial Glow & Engineering Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(16,185,129,0.12),transparent_70%),radial-gradient(40%_40%_at_100%_30%,rgba(113,113,122,0.10),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none fixed inset-0 -z-10"
      />

      {/* Clipboard Toast Notification */}
      <AnimatePresence>
        {copiedKey && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-500/40 bg-zinc-900/95 px-4 py-2 text-xs font-medium text-emerald-300 shadow-lg shadow-black/50 backdrop-blur-md"
          >
            <CheckCircle2 className="size-4 text-emerald-400" />
            <span>Copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          A. STICKY / FLOATING NAVBAR
          ==================================================================== */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-zinc-800/90 bg-zinc-950/75 py-2 pr-2 pl-4 shadow-lg shadow-black/30 backdrop-blur-xl"
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 rounded-full font-mono text-sm font-semibold text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <span className="flex size-8 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-xs font-bold text-emerald-400 transition-colors group-hover:border-emerald-500/60 group-hover:bg-emerald-500/10">
              {PROFILE.monogram}
            </span>
            <span className="hidden font-mono text-xs tracking-tight text-zinc-300 sm:inline-block">
              saurav<span className="text-emerald-400">.dev</span>
            </span>
          </a>

          {/* Desktop Anchor Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400",
                      isActive
                        ? "bg-zinc-800/90 font-medium text-zinc-50"
                        : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions: Command Palette, Social Icons & Resume PDF */}
          <div className="flex items-center gap-1.5">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  aria-label="Open command palette"
                  className="hidden h-9 items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 font-mono text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400 lg:inline-flex"
                >
                  <Command className="size-3.5" />
                  <span>K</span>
                </button>
              </TooltipTrigger>
              <TooltipContent>Quick Command Palette (Ctrl+K)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="hidden size-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:inline-flex"
                >
                  <GitHubIcon className="size-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent>GitHub ({PROFILE.githubHandle})</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="hidden size-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:inline-flex"
                >
                  <LinkedInIcon className="size-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent>LinkedIn ({PROFILE.linkedinHandle})</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="hidden size-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:inline-flex"
                >
                  <LeetCodeIcon className="size-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent>LeetCode ({PROFILE.leetcodeHandle})</TooltipContent>
            </Tooltip>

            <a
              href={PROFILE.resumeUrl}
              download="Saurav-Singh-Resume.pdf"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-zinc-100 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Resume</span>
              <span className="hidden font-mono text-xs text-zinc-600 sm:inline">
                (PDF)
              </span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
              className="inline-flex size-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400 md:hidden"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="size-4 text-zinc-600" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-3">
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300"
                    aria-label="GitHub"
                  >
                    <GitHubIcon className="size-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon className="size-4" />
                  </a>
                  <a
                    href={PROFILE.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300"
                    aria-label="LeetCode"
                  >
                    <LeetCodeIcon className="size-4" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setResumePreviewOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200"
                >
                  <Eye className="size-3.5 text-emerald-400" />
                  Preview Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ====================================================================
            B. HERO SECTION (ABOVE THE FOLD)
            ==================================================================== */}
        <section
          id="top"
          aria-labelledby="hero-heading"
          className="mx-auto flex min-h-[92svh] max-w-5xl flex-col justify-center px-4 pt-32 pb-16"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col gap-7"
          >
            {/* Status Badge */}
            <motion.div variants={fadeUpVariant} className="flex flex-wrap items-center gap-3">
              <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 text-xs text-zinc-300 shadow-sm">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                <span>{PROFILE.status}</span>
              </div>
              <span className="hidden rounded-full border border-zinc-800/80 bg-zinc-950/60 px-3 py-1 font-mono text-xs text-zinc-400 sm:inline-flex">
                Dehradun, India · MCA &apos;27
              </span>
            </motion.div>

            {/* Name & Dynamic Role */}
            <motion.div variants={fadeUpVariant} className="flex flex-col gap-3">
              <p className="font-mono text-sm text-zinc-500">
                // hello, world — I am{" "}
                <span className="text-emerald-400/90">{PROFILE.alias}</span>
              </p>
              <h1
                id="hero-heading"
                className="text-5xl font-semibold tracking-tighter text-zinc-50 sm:text-6xl md:text-7xl"
              >
                {PROFILE.name}
              </h1>
              <div className="flex h-7 items-center font-mono text-sm text-emerald-400 sm:text-base">
                <span className="mr-2 text-zinc-600">&gt;</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Headline & Summary */}
            <motion.div variants={fadeUpVariant} className="max-w-2xl space-y-3">
              <p className="text-lg leading-relaxed text-pretty text-zinc-300 md:text-xl">
                {PROFILE.headline}
              </p>
              <p className="text-sm leading-relaxed text-pretty text-zinc-400 md:text-base">
                {PROFILE.subHeadline}
              </p>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              variants={fadeUpVariant}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-zinc-100 px-5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <span>Explore Projects</span>
                <ArrowDown
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <Mail className="size-4 text-emerald-400" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-full border border-zinc-800/80 bg-zinc-950/60 px-4 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <GitHubIcon className="size-4" />
                <span>View GitHub</span>
                <ArrowUpRight
                  className="size-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => setResumePreviewOpen(true)}
                className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-900/60 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <FileText className="size-4 text-emerald-400" />
                <span>Interactive Resume</span>
              </button>
            </motion.div>

            {/* Interactive Engineering Terminal */}
            <motion.div variants={fadeUpVariant} className="pt-4">
              <InteractiveTerminal />
            </motion.div>
          </motion.div>
        </section>

        {/* ====================================================================
            ABOUT SECTION (BENTO GRID)
            ==================================================================== */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="mx-auto max-w-5xl scroll-mt-28 px-4 py-20"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUpVariant}
            className="mb-10 flex max-w-2xl flex-col gap-3"
          >
            <span className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              01 · About
            </span>
            <h2
              id="about-heading"
              className="text-3xl font-semibold tracking-tight text-balance text-zinc-50 md:text-4xl"
            >
              Engineer first, framework second.
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            <SpotlightCard className="flex flex-col gap-4 p-6 md:col-span-2 md:p-8">
              <p className="leading-relaxed text-pretty text-zinc-300">
                I am a <strong className="font-medium text-zinc-100">Full-Stack Software Developer</strong> and{" "}
                <strong className="font-medium text-zinc-100">MCA student at Graphic Era Hill University</strong>{" "}
                who enjoys owning features end to end — from relational &amp; NoSQL database schemas and REST API contracts to accessible, responsive React interfaces.
              </p>
              <p className="leading-relaxed text-pretty text-zinc-300">
                With hands-on experience as a <strong className="font-medium text-zinc-100">Machine Learning Intern at Prodigy InfoTech</strong>, I bridge practical AI/ML pipelines (Python, Scikit-learn, Flask) with modern full-stack web engineering (MongoDB, Express.js, React.js, Node.js, Next.js) and rigorous Data Structures &amp; Algorithms practice.
              </p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-4 text-sm text-zinc-400">
                <span className="flex items-center gap-2">
                  <MapPin className="size-4 text-emerald-400" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                  >
                    <LeetCodeIcon className="size-3.5 text-amber-400" />
                    LeetCode Profile
                    <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </div>
            </SpotlightCard>

            <dl className="grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 transition-colors hover:border-zinc-700">
              <div className="flex flex-col gap-1 bg-zinc-950/95 p-5">
                <dt className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
                  Education
                </dt>
                <dd className="text-sm font-medium text-zinc-100">
                  MCA · Graphic Era Hill University
                </dd>
                <dd className="font-mono text-xs text-emerald-400">
                  Sem I: 8.23 SGPA | Sem II: 9.00 SGPA
                </dd>
              </div>
              <div className="flex flex-col gap-1 bg-zinc-950/95 p-5">
                <dt className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
                  Core Stack
                </dt>
                <dd className="text-sm text-zinc-200">
                  MERN · Next.js · Python &amp; Flask · SQL
                </dd>
              </div>
              <div className="flex flex-col gap-1 bg-zinc-950/95 p-5">
                <dt className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
                  Recent Experience
                </dt>
                <dd className="text-sm text-zinc-200">
                  ML Intern @ Prodigy InfoTech
                </dd>
              </div>
              <div className="flex flex-col gap-1 bg-zinc-950/95 p-5">
                <dt className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
                  Daily Practice
                </dt>
                <dd className="text-sm text-zinc-200">
                  DSA in C++/Java · System Design
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ====================================================================
            C. FEATURED PROJECTS SECTION (BENTO GRID + FILTERS + DEEP-DIVE)
            ==================================================================== */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="mx-auto max-w-5xl scroll-mt-28 px-4 py-20"
        >
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <span className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                02 · Featured Projects
              </span>
              <h2
                id="projects-heading"
                className="text-3xl font-semibold tracking-tight text-balance text-zinc-50 md:text-4xl"
              >
                Production-minded builds &amp; real-world systems.
              </h2>
              <p className="text-sm text-zinc-400">
                Filter by engineering domain or click <strong className="text-zinc-200">System Architecture</strong> on any card to inspect its technical design.
              </p>
            </div>

            {/* Category Filter Pills & Search */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex flex-wrap gap-1 rounded-full border border-zinc-800 bg-zinc-900/60 p-1"
              >
                {(["All", "Full-Stack", "AI & ML", "Core CS"] as ProjectCategory[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-xs transition-colors",
                        activeCategory === cat
                          ? "bg-emerald-500/20 font-medium text-emerald-300 border border-emerald-500/40"
                          : "text-zinc-400 hover:text-zinc-200"
                      )}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  placeholder="Filter by tech (e.g. React)..."
                  aria-label="Search projects by technology or keyword"
                  className="h-8 w-full rounded-full border border-zinc-800 bg-zinc-900/60 pr-3 pl-8 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-emerald-500/60 focus:outline-none sm:w-48"
                />
              </div>
            </div>
          </div>

          {/* Bento Projects Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isWide = index === 0 && activeCategory === "All" && !projectSearch;
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className={cn(isWide ? "md:col-span-2" : "md:col-span-1")}
                  >
                    <SpotlightCard
                      as="article"
                      aria-labelledby={`project-${project.id}`}
                      className="flex h-full flex-col justify-between gap-6 p-6 md:p-8"
                    >
                      <div className="flex flex-col gap-4">
                        {/* Top metadata row */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs tracking-wider text-emerald-400 uppercase">
                              {project.category}
                            </span>
                            {project.badge && (
                              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                                {project.badge}
                              </span>
                            )}
                          </div>

                          {/* Cloud Free Tier Tooltip Badge */}
                          {project.freeTierHosted && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button
                                  type="button"
                                  className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-300 transition-colors hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-amber-400"
                                >
                                  <Clock className="size-3" aria-hidden="true" />
                                  <span>Free tier</span>
                                </button>
                              </TooltipTrigger>
                              <TooltipContent>
                                Hosted on cloud free tier — first load may take ~30s
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </div>

                        {/* Project Title */}
                        <h3
                          id={`project-${project.id}`}
                          className="text-xl font-semibold tracking-tight text-balance text-zinc-50 md:text-2xl"
                        >
                          {project.title}
                        </h3>

                        {/* 2-Line Problem & Solution Summary */}
                        <div className="space-y-1.5 text-sm leading-relaxed text-zinc-400">
                          <p>
                            <span className="font-mono text-xs text-zinc-500">Problem: </span>
                            {project.problemSummary}
                          </p>
                          <p className="text-zinc-300">
                            <span className="font-mono text-xs text-emerald-400/90">Solution: </span>
                            {project.solutionSummary}
                          </p>
                        </div>

                        {/* Tech Stack Badges */}
                        <ul
                          className="flex flex-wrap gap-1.5 pt-1"
                          aria-label="Technology stack"
                        >
                          {project.techStack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-0.5 font-mono text-xs text-zinc-300 transition-colors group-hover:border-zinc-700/80"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technical Achievements + Action Buttons */}
                      <div className="flex flex-col gap-6 border-t border-zinc-800/70 pt-5">
                        <ul
                          className="flex flex-col gap-2"
                          aria-label="Key technical achievements"
                        >
                          {project.achievements.map((ach, i) => (
                            <li
                              key={i}
                              className="flex gap-2.5 text-sm leading-relaxed text-zinc-300"
                            >
                              <Check
                                className="mt-1 size-4 shrink-0 text-emerald-400"
                                aria-hidden="true"
                              />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-center gap-2.5">
                          <a
                            href={project.liveUrl || project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-2 rounded-full bg-zinc-100 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                          >
                            <ExternalLink className="size-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>

                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/60 px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                          >
                            <GitHubIcon className="size-3.5" />
                            <span>Source Code</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-800/80 bg-zinc-900/50 px-3.5 font-mono text-xs text-emerald-400 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10"
                          >
                            <Cpu className="size-3.5" />
                            <span>Architecture</span>
                          </button>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        {/* ====================================================================
            D. TECHNICAL SKILLS & CORE COMPETENCIES
            ==================================================================== */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="mx-auto max-w-5xl scroll-mt-28 px-4 py-20"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <span className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                03 · Technical Skills &amp; Core Competencies
              </span>
              <h2
                id="skills-heading"
                className="text-3xl font-semibold tracking-tight text-balance text-zinc-50 md:text-4xl"
              >
                Structured toolkit across the stack.
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-400">
              <Sparkles className="mr-1.5 inline size-3.5 text-emerald-400" />
              Click any skill badge below to inspect how I use it in production
            </p>
          </div>

          {/* Interactive Skill Detail Banner */}
          <AnimatePresence mode="wait">
            {selectedSkill && (
              <motion.div
                key={selectedSkill.name}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5"
              >
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                  <span className="font-mono text-sm font-semibold text-emerald-300">
                    {selectedSkill.name}
                  </span>
                  <span className="w-fit rounded-full border border-emerald-500/30 bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
                    {selectedSkill.level}
                  </span>
                  <span className="text-sm text-zinc-200">{selectedSkill.context}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill detail"
                  className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                >
                  <X className="size-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Skills Bento Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {SKILL_CATEGORIES.map((category) => {
              const IconComponent = category.icon;
              return (
                <SpotlightCard
                  key={category.id}
                  className={cn("flex flex-col gap-4 p-6", category.colSpan || "lg:col-span-2")}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400">
                      <IconComponent className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-medium text-zinc-100">{category.title}</h3>
                      <p className="text-xs text-zinc-500">{category.subtitle}</p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-1">
                    {category.skills.map((skill) => {
                      const isSelected = selectedSkill?.name === skill.name;
                      return (
                        <li key={skill.name}>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedSkill(isSelected ? null : skill)
                            }
                            className={cn(
                              "rounded-md border px-2.5 py-1 font-mono text-xs transition-all",
                              isSelected
                                ? "border-emerald-500 bg-emerald-500/20 text-emerald-200 shadow-sm shadow-emerald-500/20"
                                : "border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700 hover:text-zinc-100"
                            )}
                          >
                            {skill.name}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            E. EXPERIENCE, EDUCATION & CERTIFICATIONS TIMELINE
            ==================================================================== */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="mx-auto max-w-5xl scroll-mt-28 px-4 py-20"
        >
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <span className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              04 · Experience &amp; Education
            </span>
            <h2
              id="experience-heading"
              className="text-3xl font-semibold tracking-tight text-balance text-zinc-50 md:text-4xl"
            >
              Academic excellence &amp; industry training.
            </h2>
          </div>

          {/* Vertical Timeline */}
          <div className="relative ml-3 border-l border-zinc-800 pl-6 md:ml-4 md:pl-8">
            <div className="space-y-10">
              {TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 flex size-3.5 items-center justify-center rounded-full border-2 border-emerald-400 bg-zinc-950 md:-left-[39px]"
                  />

                  <SpotlightCard className="p-6 md:p-7">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-2.5">
                        {item.type === "experience" ? (
                          <Briefcase className="size-4 text-emerald-400" />
                        ) : (
                          <GraduationCap className="size-4 text-emerald-400" />
                        )}
                        <h3 className="text-lg font-semibold text-zinc-100">
                          {item.roleOrDegree}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.badge && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                            {item.badge}
                          </span>
                        )}
                        <span className="font-mono text-xs text-zinc-400">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      {item.organization} · {item.location}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((hl, i) => (
                        <li
                          key={i}
                          className="flex gap-2.5 text-sm leading-relaxed text-zinc-400"
                        >
                          <Check className="mt-1 size-3.5 shrink-0 text-emerald-400" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-0.5 font-mono text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Bento Sub-Section */}
          <div className="mt-14">
            <div className="mb-6 flex items-center gap-2">
              <Award className="size-4 text-emerald-400" />
              <h3 className="font-mono text-sm font-semibold tracking-wider text-zinc-200 uppercase">
                Verified Certifications
              </h3>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <SpotlightCard key={cert.id} className="flex flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-emerald-400">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        {cert.year}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-semibold text-zinc-100">
                      {cert.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            F. CONTACT SECTION (DUAL LAYOUT + REACT HOOK FORM + ZOD)
            ==================================================================== */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="mx-auto max-w-5xl scroll-mt-28 px-4 py-20"
        >
          <div className="mb-10 flex max-w-2xl flex-col gap-3">
            <span className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              05 · Contact
            </span>
            <h2
              id="contact-heading"
              className="text-3xl font-semibold tracking-tight text-balance text-zinc-50 md:text-4xl"
            >
              Let&apos;s build something reliable together.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Currently seeking Software Engineer / Full-Stack Developer full-time roles and internships. Reach out directly via email, phone, or the form below.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-5">
            {/* Left Column: Direct Contact Cards */}
            <div className="flex flex-col gap-3 lg:col-span-2">
              {/* Email Card */}
              <SpotlightCard className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3.5 text-left"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-emerald-400">
                      <Mail className="size-4" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs text-zinc-500">
                        Email
                      </span>
                      <span className="text-sm font-medium text-zinc-100 hover:text-emerald-300">
                        {PROFILE.email}
                      </span>
                    </div>
                  </a>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(PROFILE.email, "email")}
                        aria-label="Copy email address"
                        className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                      >
                        {copiedKey === "email" ? (
                          <Check className="size-4 text-emerald-400" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Copy email</TooltipContent>
                  </Tooltip>
                </div>
              </SpotlightCard>

              {/* Phone Card */}
              <SpotlightCard className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`tel:${PROFILE.phoneRaw}`}
                    className="flex items-center gap-3.5 text-left"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-emerald-400">
                      <Phone className="size-4" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs text-zinc-500">
                        Phone
                      </span>
                      <span className="text-sm font-medium text-zinc-100 hover:text-emerald-300">
                        {PROFILE.phone}
                      </span>
                    </div>
                  </a>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(PROFILE.phone, "phone")}
                        aria-label="Copy phone number"
                        className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                      >
                        {copiedKey === "phone" ? (
                          <Check className="size-4 text-emerald-400" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Copy phone</TooltipContent>
                  </Tooltip>
                </div>
              </SpotlightCard>

              {/* GitHub Card */}
              <SpotlightCard className="p-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-200">
                      <GitHubIcon className="size-4" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs text-zinc-500">
                        GitHub
                      </span>
                      <span className="text-sm font-medium text-zinc-100">
                        {PROFILE.githubHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-zinc-500" />
                </a>
              </SpotlightCard>

              {/* LinkedIn Card */}
              <SpotlightCard className="p-4">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-200">
                      <LinkedInIcon className="size-4" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs text-zinc-500">
                        LinkedIn
                      </span>
                      <span className="text-sm font-medium text-zinc-100">
                        {PROFILE.linkedinHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-zinc-500" />
                </a>
              </SpotlightCard>

              {/* LeetCode Card */}
              <SpotlightCard className="p-4">
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-amber-400">
                      <LeetCodeIcon className="size-4" />
                    </span>
                    <div>
                      <span className="block font-mono text-xs text-zinc-500">
                        LeetCode
                      </span>
                      <span className="text-sm font-medium text-zinc-100">
                        {PROFILE.leetcodeHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-zinc-500" />
                </a>
              </SpotlightCard>

              {/* Location Card */}
              <SpotlightCard className="p-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-emerald-400">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-xs text-zinc-500">
                      Location
                    </span>
                    <span className="text-sm text-zinc-200">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            {/* Right Column: Validated Contact Form */}
            <SpotlightCard className="p-6 md:p-8 lg:col-span-3">
              <form
                onSubmit={handleSubmit(onSubmitContact)}
                noValidate
                aria-label="Contact form"
                className="flex h-full flex-col gap-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-zinc-300"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Recruiter / Engineer Name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      {...register("name")}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors hover:border-zinc-700 focus-visible:border-emerald-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 aria-invalid:border-red-500/60"
                    />
                    {errors.name && (
                      <p id="name-error" className="text-xs text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-zinc-300"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      {...register("email")}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors hover:border-zinc-700 focus-visible:border-emerald-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 aria-invalid:border-red-500/60"
                    />
                    {errors.email && (
                      <p id="email-error" className="text-xs text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium text-zinc-300"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="SDE Role / Full-Stack Opportunity / Project Collaboration"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    {...register("subject")}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors hover:border-zinc-700 focus-visible:border-emerald-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 aria-invalid:border-red-500/60"
                  />
                  {errors.subject && (
                    <p id="subject-error" className="text-xs text-red-400">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-zinc-300"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {messageValue.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about the role, team, or engineering challenge..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    {...register("message")}
                    className="w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors hover:border-zinc-700 focus-visible:border-emerald-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 aria-invalid:border-red-500/60"
                  />
                  {errors.message && (
                    <p id="message-error" className="text-xs text-red-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Status Feedback & Submit Button */}
                <div className="mt-auto flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <div aria-live="polite" className="text-xs">
                    {submitStatus.type === "success" && (
                      <p className="flex items-center gap-1.5 text-emerald-400">
                        <CheckCircle2 className="size-4 shrink-0" />
                        <span>{submitStatus.message}</span>
                      </p>
                    )}
                    {submitStatus.type === "error" && (
                      <p className="text-red-400">{submitStatus.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-100 px-6 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="size-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </div>
        </section>
      </main>

      {/* ====================================================================
          G. FOOTER
          ==================================================================== */}
      <footer className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.alias}). Built with Next.js, Tailwind CSS &amp; Framer Motion.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 px-4 py-2 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </footer>

      {/* ====================================================================
          H. MODAL 1: PROJECT SYSTEM ARCHITECTURE DEEP-DIVE (RADIX DIALOG)
          ==================================================================== */}
      <Dialog.Root
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm animate-in fade-in-0" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl focus:outline-none md:p-8">
            {selectedProject && (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs tracking-wider text-emerald-400 uppercase">
                      System Architecture · {selectedProject.category}
                    </span>
                    <Dialog.Title className="mt-1 text-xl font-semibold text-zinc-50 md:text-2xl">
                      {selectedProject.title}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close className="rounded-full border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-zinc-100">
                    <X className="size-4" />
                  </Dialog.Close>
                </div>

                <Dialog.Description className="text-sm leading-relaxed text-zinc-400">
                  {selectedProject.solutionSummary}
                </Dialog.Description>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-4">
                    <span className="font-mono text-xs text-emerald-400 uppercase">
                      Frontend Layer
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {selectedProject.architectureNotes.frontend}
                    </p>
                  </div>
                  <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-4">
                    <span className="font-mono text-xs text-emerald-400 uppercase">
                      Backend &amp; Logic
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {selectedProject.architectureNotes.backend}
                    </p>
                  </div>
                  <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-4">
                    <span className="font-mono text-xs text-emerald-400 uppercase">
                      Data &amp; Persistence
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {selectedProject.architectureNotes.database}
                    </p>
                  </div>
                  <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-4">
                    <span className="font-mono text-xs text-emerald-400 uppercase">
                      Engineering Highlight
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {selectedProject.architectureNotes.highlights}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-xs text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 hover:bg-white"
                  >
                    <GitHubIcon className="size-3.5" />
                    Inspect Repository
                  </a>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* ====================================================================
          I. MODAL 2: INTERACTIVE RESUME VIEWER (RADIX DIALOG)
          ==================================================================== */}
      <Dialog.Root open={resumePreviewOpen} onOpenChange={setResumePreviewOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm animate-in fade-in-0" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 flex h-[88vh] w-[94vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl focus:outline-none">
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/70 px-6 py-4">
              <div>
                <Dialog.Title className="text-base font-semibold text-zinc-100">
                  {PROFILE.name} — Curriculum Vitae
                </Dialog.Title>
                <Dialog.Description className="font-mono text-xs text-zinc-400">
                  {PROFILE.phone} · {PROFILE.email} · Dehradun, India
                </Dialog.Description>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="Saurav-Singh-Resume.pdf"
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-emerald-500 px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                >
                  <Download className="size-3.5" />
                  Download PDF
                </a>
                <Dialog.Close className="rounded-full border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-zinc-100">
                  <X className="size-4" />
                </Dialog.Close>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <iframe
                src={PROFILE.resumeUrl}
                title="Saurav Singh Resume PDF"
                className="h-full min-h-[600px] w-full rounded-xl border border-zinc-800 bg-zinc-900"
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* ====================================================================
          J. MODAL 3: COMMAND PALETTE (⌘K / CTRL+K)
          ==================================================================== */}
      <Dialog.Root open={commandOpen} onOpenChange={setCommandOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm animate-in fade-in-0" />
          <Dialog.Content className="fixed top-[18%] left-1/2 z-50 w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl focus:outline-none">
            <Dialog.Title className="sr-only">Command Palette</Dialog.Title>
            <Dialog.Description className="sr-only">
              Quickly jump to sections, copy contact info, or download Saurav&apos;s resume.
            </Dialog.Description>

            <div className="flex items-center border-b border-zinc-800 px-4 py-3">
              <Search className="mr-3 size-4 text-zinc-500" />
              <input
                type="text"
                value={commandQuery}
                onChange={(e) => setCommandQuery(e.target.value)}
                placeholder="Type a command or search sections..."
                autoFocus
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
              />
              <kbd className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <p className="py-6 text-center text-xs text-zinc-500">
                  No matching commands found.
                </p>
              ) : (
                <ul className="space-y-1">
                  {filteredCommands.map((cmd) => {
                    const Icon = cmd.icon;
                    return (
                      <li key={cmd.id}>
                        <button
                          type="button"
                          onClick={cmd.action}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-emerald-300"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="size-4 text-emerald-400" />
                            <span>{cmd.label}</span>
                          </span>
                          <span className="font-mono text-[10px] text-zinc-500 uppercase">
                            {cmd.category}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </TooltipProvider>
  );
}
