import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll } from "framer-motion";
import { useRef, useEffect } from "react";
import PropTypes from "prop-types";
import wanderlustImage from "../../assets/images/wanderlust.png";
import Vocal_Desk from "../../assets/images/VocalDesk.png";
import ResumeBuilderImage from "../../assets/images/ResumeBuilder.png";
import Healify from "../../assets/images/Healify.png";
import Rozgar from "../../assets/images/Rozgar.png";


const projects = [
  {
    title: "Rozgar AI",
    description:
      "An AI-powered smart home services platform where homeowners describe issues or upload photos for instant AI diagnosis and transparent repair quotes. Features a flat ₹200 labor fee model, interactive AI simulator, real-time dispatch, and verified local professionals.",
    src: "Rozgar.png",
    link: Rozgar,
    color: "#fb923c",
    githubLink: "https://github.com/Priyakumari0307/Rozgar",
    liveLink: "https://website-orcin-nine-34.vercel.app/",
  },
  {
    title: "Healify",
    description:
      "A comprehensive mental wellness platform designed to support emotional well-being through AI-powered insights, guided self-care, and professional resources. The app provides personalized mood tracking, AI-driven conversational support, evidence-based relaxation techniques, and a curated library of wellness tools to help users navigate daily challenges and cultivate lasting mental resilience.",
    src: "Healify.png",
    link: Healify,
    color: "#f3e9ff",
    githubLink: "https://github.com/Priyakumari0307/Healify",
    liveLink: "https://healify-omega.vercel.app/",
  },
  {
    title: "Wanderlust",
    description:
      "A lightweight JavaScript library for creating beautiful, responsive UI components.",
    src: "rock.jpg",
    link: wanderlustImage,
    color: "#ff95ecff",
    githubLink: "https://github.com/Priyakumari0307/Wanderlust",
    liveLink: "https://wanderlust-36jn.onrender.com/home",
  },
  {
    title: "VocalDesk ",
    description:
      "A modern, voice-controlled desktop assistant with a beautiful glassmorphism UI.",
    src: "tree.jpg",
    link: Vocal_Desk,
    color: "#8f89ff",
    githubLink: "https://github.com/Priyakumari0307/VocalDesk",
    liveLink: "https://vocal-desk-doyf.vercel.app",
  },
  {
    title: "Resume Builder",
    description:
      "ResumeBuilder is a full-stack web application that helps users create, edit, and preview professional resumes online. It offers a user-friendly interface, real-time updates, and responsive design using React, Node.js, Express, and MongoDB.",
    src: "water.jpg",
    link: ResumeBuilderImage,
    color: "#fff",
    githubLink: "https://github.com/Priyakumari0307/Resume_Builder",
    liveLink: "https://codewhisperer.vercel.app/",
  },
  // {
  //   title: "CodeKori 🔥",
  //   description:
  //     "CodeKori is a powerful online code editor built with React and Tailwind CSS. Featuring real-time code execution, syntax highlighting, multi-language support, and a sleek UI. Start coding instantly! 💻✨",
  //   src: "house.jpg",
  //   link: "https://i.postimg.cc/cHQr4fpR/Annotation-2025-04-01-205350.png",
  //   color: "#ed649e",
  //   githubLink: "https://github.com/seraprogrammer/CodeKori",
  //   liveLink: "https://codekori.js.org",
  // },
];

export default function Projects() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    // Add specific styles for 1366x768 resolution
    const style = document.createElement("style");
    style.textContent = `
      @media screen and (width: 1366px) and (height: 768px),
             screen and (width: 1367px) and (height: 768px),
             screen and (width: 1368px) and (height: 769px) {
        .project-card {
          scale: 0.85;
          margin-top: -5vh;
        }
        .project-container {
          height: 90vh;
        }
      }
    `;
    document.head.appendChild(style);

    // Resolution check function
    const checkResolution = () => {
      const isTargetResolution =
        window.innerWidth >= 1360 &&
        window.innerWidth <= 1370 &&
        window.innerHeight >= 760 &&
        window.innerHeight <= 775;

      if (isTargetResolution) {
        document.documentElement.style.setProperty("--project-scale", "0.85");
        document.documentElement.style.setProperty("--project-margin", "-5vh");
      } else {
        document.documentElement.style.setProperty("--project-scale", "1");
        document.documentElement.style.setProperty("--project-margin", "0");
      }
    };

    checkResolution();
    window.addEventListener("resize", checkResolution);

    return () => {
      document.head.removeChild(style);
      window.removeEventListener("resize", checkResolution);
    };
  }, []);

  return (
    <ReactLenis root>
      <main className="bg-black" ref={container}>
        <section className="text-white w-full bg-slate-950">
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.05;
            const startRange = projects.length > 1 ? (i * 0.85) / (projects.length - 1) : 0;
            return (
              <Card
                key={`p_${i}`}
                i={i}
                url={project.link}
                title={project.title}
                color={project.color}
                description={project.description}
                progress={scrollYProgress}
                range={[startRange, 1]}
                targetScale={targetScale}
                githubLink={project.githubLink}
                liveLink={project.liveLink}
              />
            );
          })}
        </section>
      </main>
    </ReactLenis>
  );
}

function Card({
  i,
  title,
  description,
  url,
  color,
  progress,
  range,
  targetScale,
  githubLink,
  liveLink,
}) {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0 project-container"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
          transform: `scale(var(--project-scale, 1))`,
          marginTop: "var(--project-margin, 0)",
        }}
        className="relative -top-[25%] h-auto w-[92%] md:w-[88%] lg:w-[82%] xl:w-[75%] origin-top project-card"
        whileHover={{
          y: -8,
          transition: { duration: 0.3 },
        }}
      >
        {/* Modern split card design */}
        <div className="w-full flex flex-col md:flex-row bg-zinc-900 rounded-2xl overflow-hidden shadow-xl">
          {/* Image section - full width on mobile, 72% on desktop */}
          <div className="w-full md:w-[72%] h-[250px] md:h-auto md:min-h-[360px] lg:min-h-[420px] relative overflow-hidden bg-zinc-950 flex items-center justify-center p-2 md:p-3">
            <motion.img
              src={url}
              alt={title}
              className="w-full h-full object-contain object-center rounded-lg"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
            />

            {/* Colored overlay on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundColor: color, mixBlendMode: "overlay" }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.3 }}
              transition={{ duration: 0.3 }}
            />

            {/* Project number */}
            <div className="absolute top-3 left-3 md:top-4 md:left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 md:px-4 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
              Project {i + 1}
            </div>
          </div>

          {/* Content section - full width on mobile, 28% on desktop */}
          <div className="w-full md:w-[28%] p-6 md:p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div
                  className="w-2 h-2 md:w-3 md:h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <div className="h-[1px] w-12 md:w-20 bg-gray-600" />
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 md:mb-4">
                {title}
              </h2>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed line-clamp-3 md:line-clamp-none max-w-md">
                {description}
              </p>
            </div>

            <div className="mt-4 md:mt-auto pt-4">
              <div className="w-full h-[1px] bg-gray-800 mb-4 md:mb-6" />

              <div className="flex items-center gap-4">
                {/* GitHub Link */}
                <motion.a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                  <span
                    className="text-xs md:text-sm font-medium"
                    style={{ color }}
                  >
                    Code
                  </span>
                </motion.a>

                {/* Live Link */}
                <motion.a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                  <span
                    className="text-xs md:text-sm font-medium"
                    style={{ color }}
                  >
                    Live
                  </span>
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Add PropTypes validation
Card.propTypes = {
  i: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  progress: PropTypes.object.isRequired,
  range: PropTypes.array.isRequired,
  targetScale: PropTypes.number.isRequired,
  githubLink: PropTypes.string.isRequired,
  liveLink: PropTypes.string.isRequired,
};
