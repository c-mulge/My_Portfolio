"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type FeaturedProject = {
  id: number;
  title: string;
  status: string;
  tech: string;
  description: string;
  direction: "left" | "right";
  image?: string;
  demo?: string;
  repository?: string;
  visual: string;
  visualLabel: string;
};

const projects: FeaturedProject[] = [
  {
    id: 1,
    title: "InsightAI",
    status: "Completed",
    tech: "Python · Streamlit · Pandas · Scikit-learn · Plotly · NLP",
    description:
      "An end-to-end product analytics platform that turns Amazon product data into actionable insights. It brings together exploratory analysis, K-Means product segmentation, anomaly detection, rating prediction, review sentiment analysis, and automated insights in an interactive dashboard.",
    direction: "left",
    demo: "https://insightai-project.streamlit.app/",
    repository: "https://github.com/c-mulge/InsightAI",
    visual: "from-orange-500/25 via-amber-900/30 to-zinc-950",
    visualLabel: "PRODUCT INTELLIGENCE",
  },
  {
    id: 2,
    title: "MovieBucket",
    status: "Completed",
    tech: "React Native · Expo · SQLite · TMDB API",
    description:
      "A personal movie-tracking mobile app for discovering and organising films. Keep a watchlist, mark movies as watched, and record personal ratings and reviews in a locally stored collection.",
    direction: "right",
    visual: "from-rose-500/25 via-purple-950/50 to-zinc-950",
    visualLabel: "YOUR PERSONAL MOVIE LIBRARY",
  },
  {
    id: 3,
    title: "EduHive",
    status: "Hackathon Project",
    tech: "React · Vite · Tailwind CSS · Supabase · AI Agents",
    description:
      "An agentic AI learning platform designed to make learning more personalised. Its learning workspace brings together AI tutoring, a student knowledge space, knowledge maps, progress roadmaps, and learning history.",
    direction: "left",
    repository:
      "https://github.com/shendeyugandhar5-ai/hackathon-starter/tree/veer_frontend",
    visual: "from-cyan-500/20 via-blue-950/50 to-zinc-950",
    visualLabel: "PERSONALISED AI LEARNING",
  },
  {
    id: 4,
    title: "CaRental",
    status: "Completed · Deployed",
    tech: "HTML · CSS · JavaScript · PHP · MySQL · Razorpay",
    description:
      "A full-stack car-rental platform built to simplify the vehicle booking experience. It includes user authentication, car availability, booking workflows, payment integration, and administration features backed by a MySQL database.",
    direction: "right",
    image: "/carental01.png",
    visual: "from-orange-500/20 via-zinc-900 to-zinc-950",
    visualLabel: "CAR RENTAL PLATFORM",
  },
];

const ProjectDisplay = () => {
  useEffect(() => {
    const animateProject = (id: number, direction: "left" | "right") => {
      const xStart = direction === "left" ? -100 : 100;
      const xImage = direction === "left" ? 100 : -100;

      gsap.from(`.project-${id}-title`, {
        opacity: 0,
        x: xStart,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.project-${id}-container`,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(`.project-${id}-detail`, {
        opacity: 0,
        x: xStart,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.project-${id}-container`,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(`.project-${id}-image`, {
        opacity: 0,
        x: xImage,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.project-${id}-container`,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    };

    projects.forEach((project) => animateProject(project.id, project.direction));

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      id="projects-section"
      className="relative min-h-screen overflow-hidden bg-black py-24 text-white"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-24 flex items-center justify-start">
          <Image
            src="/star.png"
            alt=""
            aria-hidden="true"
            height={50}
            width={50}
            className="mr-4"
          />
          <h2 className="text-4xl font-extrabold uppercase tracking-widest text-orange-500 md:text-5xl">
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-col space-y-24">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`project-${project.id}-container flex flex-col items-center gap-12 md:${project.direction === "left" ? "flex-row" : "flex-row-reverse"}`}
            >
              <div className="flex w-full flex-col space-y-4 md:w-1/2">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-300">
                    {project.status}
                  </span>
                </div>

                <h3
                  className={`project-${project.id}-title text-4xl font-bold uppercase tracking-tight text-orange-400 md:text-6xl`}
                >
                  {project.title}
                </h3>

                <p
                  className={`project-${project.id}-detail text-lg uppercase text-gray-300 md:text-xl`}
                >
                  {project.tech}
                </p>

                <p className="text-lg leading-relaxed text-gray-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2 text-base font-medium text-white transition-transform duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.repository && (
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-orange-300 underline decoration-orange-500/40 underline-offset-4 transition-colors hover:text-orange-200"
                    >
                      View Source
                    </a>
                  )}
                  {project.id === 4 && (
                    <a
                      href="/carental"
                      className="self-start rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2 text-base font-medium text-white transition-transform duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Explore Project
                    </a>
                  )}
                </div>
              </div>

              <div
                className={`project-${project.id}-image relative flex h-64 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.visual} md:h-96 md:w-1/2`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover opacity-80 transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-5 p-8 text-center">
                    <span className="text-5xl font-black tracking-tight text-white/90 md:text-7xl">
                      {project.title}
                    </span>
                    <span className="text-xs font-semibold tracking-[0.3em] text-white/60 md:text-sm">
                      {project.visualLabel}
                    </span>
                    <span className="h-px w-24 bg-orange-400/70" />
                    <span className="max-w-sm text-sm text-white/60">
                      {project.tech}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/10 transition-colors duration-300 hover:bg-transparent" />
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-gradient-radial from-orange-500/20 to-transparent blur-3xl" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-gradient-radial from-orange-400/10 to-transparent blur-2xl" />
    </div>
  );
};

export default ProjectDisplay;
