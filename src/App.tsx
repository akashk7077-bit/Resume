/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // ===== PARTICLE SYSTEM =====
    const canvas = document.getElementById("particles-canvas") as HTMLCanvasElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    
    let particles: any[] = [];
    let mouse = { x: 0, y: 0 };
    
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    
    class Particle {
      x!: number;
      y!: number;
      size!: number;
      speedX!: number;
      speedY!: number;
      opacity!: number;

      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          this.x -= dx * 0.008;
          this.y -= dy * 0.008;
        }
        if (
          this.x < 0 ||
          this.x > canvas.width ||
          this.y < 0 ||
          this.y > canvas.height
        )
          this.reset();
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(162, 155, 254, ${this.opacity})`;
        ctx.fill();
      }
    }
    
    for (let i = 0; i < 80; i++) particles.push(new Particle());
    
    function drawConnections() {
      if (!ctx) return;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(108, 92, 231, ${
              0.08 * (1 - dist / 120)
            })`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }
    
    let animationFrameId: number;
    function animateParticles() {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      drawConnections();
      animationFrameId = requestAnimationFrame(animateParticles);
    }
    animateParticles();
    
    // ===== CURSOR GLOW =====
    const cursorGlow = document.querySelector(".cursor-glow") as HTMLElement;
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (cursorGlow) {
        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";
      }
    };
    document.addEventListener("mousemove", handleMouseMove);
    
    // ===== NAVBAR SCROLL =====
    const navbar = document.querySelector(".navbar");
    const navLinksNodes = document.querySelectorAll(".nav-links a:not(.nav-cta)");
    const sections = document.querySelectorAll("section[id]");
    
    const handleScroll = () => {
      if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
      }
      let current = "";
      sections.forEach((sec: any) => {
        if (window.scrollY >= sec.offsetTop - 200)
          current = sec.getAttribute("id");
      });
      navLinksNodes.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current)
          link.classList.add("active");
      });
    };
    window.addEventListener("scroll", handleScroll);
    
    // ===== HAMBURGER =====
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-links");
    if (hamburger && navMenu) {
      hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        hamburger.classList.toggle("active");
      });
      navMenu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navMenu.classList.remove("open");
          hamburger.classList.remove("active");
        });
      });
    }
    
    // ===== TYPING EFFECT =====
    const roles = [
      "Revenue Leader & AI Builder",
      "Sales Intelligence Architect",
      "Generative AI Strategist",
      "GTM & AI Transformation Lead",
    ];
    const typedEl = document.getElementById("typed-text");
    let roleIndex = 0,
      charIndex = 0,
      isDeleting = false;
    let typeTimer: any;
      
    function typeEffect() {
      if (!typedEl) return;
      const current = roles[roleIndex];
      if (!isDeleting) {
        typedEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          typeTimer = setTimeout(typeEffect, 2000);
          return;
        }
      } else {
        typedEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      typeTimer = setTimeout(typeEffect, isDeleting ? 40 : 80);
    }
    typeEffect();
    
    // ===== SCROLL REVEAL =====
    const reveals = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(
              () => entry.target.classList.add("visible"),
              index * 100
            );
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
    
    // ===== COUNTER ANIMATION =====
    const counters = document.querySelectorAll(".count-up");
    const counterTimers: any[] = [];
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const target = parseInt(el.getAttribute("data-target") || "0");
            const suffix = el.getAttribute("data-suffix") || "";
            const prefix = el.getAttribute("data-prefix") || "";
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              el.textContent = prefix + Math.floor(current) + suffix;
            }, 16);
            counterTimers.push(timer);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterObserver.observe(el));
    
    // ===== TILT EFFECT ON CARDS =====
    const cards = document.querySelectorAll(
      ".skill-category, .project-card, .timeline-content"
    );
    const cardHandlers: any[] = [];
    cards.forEach((card: any) => {
      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      };
      const onLeave = () => {
        card.style.transform = "";
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      cardHandlers.push({ card, onMove, onLeave });
    });
    
    // ===== SMOOTH SCROLL =====
    const anchors = document.querySelectorAll('a[href^="#"]');
    const scrollHandlers: any[] = [];
    anchors.forEach((anchor) => {
      const onClick = function (this: HTMLAnchorElement, e: Event) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        if (targetId && targetId !== "#") {
          const target = document.querySelector(targetId);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }
      };
      anchor.addEventListener("click", onClick as any);
      scrollHandlers.push({ anchor, onClick });
    });
    
    // ===== MAGNETIC BUTTONS =====
    const magneticBtns = document.querySelectorAll(
      ".btn-primary, .btn-secondary, .nav-cta"
    );
    const magneticHandlers: any[] = [];
    magneticBtns.forEach((btn: any) => {
      const onMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      };
      const onLeave = () => {
        btn.style.transform = "";
      };
      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onLeave);
      magneticHandlers.push({ btn, onMove, onLeave });
    });

    return () => {
        window.removeEventListener("resize", resizeCanvas);
        window.removeEventListener("scroll", handleScroll);
        document.removeEventListener("mousemove", handleMouseMove);
        cancelAnimationFrame(animationFrameId);
        clearTimeout(typeTimer);
        counterTimers.forEach(clearInterval);
        reveals.forEach(el => revealObserver.unobserve(el));
        counters.forEach(el => counterObserver.unobserve(el));
        cardHandlers.forEach(({card, onMove, onLeave}) => {
            card.removeEventListener("mousemove", onMove);
            card.removeEventListener("mouseleave", onLeave);
        });
        scrollHandlers.forEach(({anchor, onClick}) => {
            anchor.removeEventListener("click", onClick);
        });
        magneticHandlers.forEach(({btn, onMove, onLeave}) => {
            btn.removeEventListener("mousemove", onMove);
            btn.removeEventListener("mouseleave", onLeave);
        });
    };
  }, []);

  return (
    <>
      <div className="cursor-glow"></div>
      <canvas id="particles-canvas"></canvas>

      <nav className="navbar" id="navbar">
        <div className="nav-logo">AK.</div>
        <ul className="nav-links" id="nav-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
          <li>
            <a href="#contact" className="nav-cta">
              Let's Talk
            </a>
          </li>
        </ul>
        <div className="hamburger" id="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <section className="hero" id="hero">
        {/* Placeholder image or no image */}
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="pulse"></span>
              Available for Opportunities
            </div>
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Akash Krishna</span>
            </h1>
            <p className="hero-subtitle">
              <span id="typed-text"></span>
              <span className="typed-cursor">|</span>
            </p>
            <p className="hero-subtitle" style={{ marginTop: "-20px" }}>
              Sales leader with 6+ years of EdTech experience who bridges{" "}
              <strong style={{ color: "var(--accent-2)" }}>
                sales leadership
              </strong>{" "}
              with{" "}
              <strong style={{ color: "var(--accent-3)" }}>
                production AI development
              </strong>
              . Building autonomous intelligence systems that turn conversations
              into revenue signals.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">
                ✉️ Get in Touch
              </a>
              <a href="#experience" className="btn-secondary">
                📄 View Experience
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <h3>
                  <span
                    className="count-up"
                    data-target="6"
                    data-suffix="+"
                  >
                    0
                  </span>
                </h3>
                <p>Years Experience</p>
              </div>
              <div className="hero-stat">
                <h3>
                  <span className="count-up" data-target="14">
                    0
                  </span>
                </h3>
                <p>Team Members Led</p>
              </div>
              <div className="hero-stat">
                <h3>
                  <span
                    className="count-up"
                    data-target="75"
                    data-suffix="%"
                  >
                    0
                  </span>
                </h3>
                <p>Review Effort Reduced</p>
              </div>
              <div className="hero-stat">
                <h3>
                  <span
                    className="count-up"
                    data-target="100"
                    data-suffix="+"
                  >
                    0
                  </span>
                </h3>
                <p>Deals Analyzed / Mo</p>
              </div>
            </div>
          </div>

          <div className="hero-image-container">
            <div className="hero-avatar-glow"></div>
            {/* Using a placeholder SVG or removing image and just showing glow. 
                Replacing profile_avatar.png with a div as placeholder */}
            <div
              className="hero-avatar"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderRadius: "50%",
              }}
            ></div>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="section-header reveal">
          <p className="section-label">About Me</p>
          <h2 className="section-title">Where Revenue Meets AI</h2>
          <div className="section-divider"></div>
        </div>
        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I'm a revenue leader who doesn't just use AI — I{" "}
              <strong style={{ color: "var(--accent-2)" }}>build it</strong>.
              With 6+ years in India's most competitive EdTech landscape, I've
              evolved from closing deals to engineering the intelligence systems
              that make entire teams close better.
            </p>
            <p>
              My flagship creation,{" "}
              <strong style={{ color: "var(--accent-3)" }}>
                SalesAuditor AI
              </strong>
              , audits 100% of sales calls autonomously — converting raw
              conversations into structured deal intelligence, coaching signals,
              and pipeline risk scores. It reduced manual review effort by
              ~75%.
            </p>
            <p>
              Currently deepening enterprise AI capabilities through{" "}
              <strong style={{ color: "var(--accent-4)" }}>
                Microsoft Azure OpenAI
              </strong>
              , RAG architectures, and agentic workflow automation.
            </p>
          </div>
          <div className="about-highlights">
            <div className="highlight-card reveal">
              <div className="icon">🤖</div>
              <h4>AI Systems Builder</h4>
              <p>Production-grade sales intelligence tools</p>
            </div>
            <div className="highlight-card reveal">
              <div className="icon">📊</div>
              <h4>Data-Driven Leader</h4>
              <p>Signal-driven decision making at scale</p>
            </div>
            <div className="highlight-card reveal">
              <div className="icon">🎯</div>
              <h4>Revenue Ownership</h4>
              <p>End-to-end pipeline and target management</p>
            </div>
            <div className="highlight-card reveal">
              <div className="icon">🚀</div>
              <h4>Team Scaling</h4>
              <p>14-member teams with AI-enhanced coaching</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="section-header reveal">
          <p className="section-label">Core Competencies</p>
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="section-divider"></div>
        </div>

        <div className="skills-container">
          <div className="skill-category reveal">
            <div className="cat-icon">⚡</div>
            <h3>AI & Technology</h3>
            <span className="skill-tag">Generative AI</span>
            <span className="skill-tag">Agentic AI</span>
            <span className="skill-tag">Azure OpenAI</span>
            <span className="skill-tag">Azure Prompt Flow</span>
            <span className="skill-tag">RAG</span>
            <span className="skill-tag">Prompt Engineering</span>
            <span className="skill-tag">MCP Framework</span>
            <span className="skill-tag">Google AI Studio</span>
            <span className="skill-tag">LLMOps</span>
          </div>
          <div className="skill-category reveal">
            <div className="cat-icon">📈</div>
            <h3>Revenue & GTM</h3>
            <span className="skill-tag">Sales</span>
            <span className="skill-tag">Sales Intelligence</span>
            <span className="skill-tag">GTM Strategy</span>
            <span className="skill-tag">Pipeline Management</span>
            <span className="skill-tag">Sales Enablement</span>
            <span className="skill-tag">B2C EdTech Sales</span>
            <span className="skill-tag">Conversion Rate Optimization</span>
          </div>
          <div className="skill-category reveal">
            <div className="cat-icon">👥</div>
            <h3>Leadership & Strategy</h3>
            <span className="skill-tag">Team Leadership</span>
            <span className="skill-tag">Sales Coaching</span>
            <span className="skill-tag">Performance Management</span>
            <span className="skill-tag">Data-Driven Decisions</span>
            <span className="skill-tag">AI Transformation</span>
            <span className="skill-tag">Revenue Analytics</span>
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="section-header reveal">
          <p className="section-label">Career Journey</p>
          <h2 className="section-title">Work Experience</h2>
          <div className="section-divider"></div>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">April 2026 — Present</span>
              <h3>Manager, Revenue and Sales</h3>
              <p className="company">Great Learning · Gurugram, India</p>
              <ul>
                <li>
                  Lead end-to-end sales for India's highest-demand AI learning
                  tracks across a 14-member team
                </li>
                <li>
                  Oversee AI-assisted sales intelligence tooling converting call
                  data into coaching signals and deal risk scores
                </li>
                <li>
                  Develop AI-generated, persona-specific sales scripts using
                  Google AI Studio
                </li>
                <li>
                  Built AI-integrated Google Sheets revenue intelligence system
                  for automated pipeline tracking
                </li>
                <li>
                  Design prompt engineering frameworks and conversation
                  evaluation rubrics at scale
                </li>
              </ul>
            </div>
            <div style={{ flex: 1, maxWidth: "calc(50% - 40px)" }}></div>
          </div>

          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div style={{ flex: 1, maxWidth: "calc(50% - 40px)" }}></div>
            <div className="timeline-content">
              <span className="timeline-date">January 2023 — March 2026</span>
              <h3>Team Lead, Generative AI and Agentic AI</h3>
              <p className="company">Great Learning · Gurugram, India</p>
              <ul>
                <li>
                  Deployed AI-powered sales intelligence system reducing manual
                  review by ~75%
                </li>
                <li>
                  Built evidence-based evaluation logic and deal probability
                  scoring across 100+ active deals monthly
                </li>
                <li>
                  Created AI-generated sales scripts tailored to different
                  Learning Consultant personas
                </li>
                <li>
                  Designed AI-assisted revenue strategy framework tracking
                  pipeline health and conversion trends
                </li>
                <li>
                  Owned full revenue targets for enterprise GenAI certification
                  programs
                </li>
              </ul>
            </div>
          </div>

          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">
                February 2021 — January 2023
              </span>
              <h3>Training Manager, Inside Sales</h3>
              <p className="company">BYJU'S · Noida, India</p>
              <ul>
                <li>
                  Designed and delivered sales training programs for a large
                  inside sales workforce
                </li>
                <li>
                  Built performance coaching playbooks and sales skill
                  frameworks
                </li>
                <li>
                  Analyzed sales performance data to identify skill gaps and
                  develop targeted interventions
                </li>
              </ul>
            </div>
            <div style={{ flex: 1, maxWidth: "calc(50% - 40px)" }}></div>
          </div>

          <div className="timeline-item reveal">
            <div className="timeline-dot"></div>
            <div style={{ flex: 1, maxWidth: "calc(50% - 40px)" }}></div>
            <div className="timeline-content">
              <span className="timeline-date">January 2020 — January 2021</span>
              <h3>Senior Business Development Executive</h3>
              <p className="company">Vedantu · Mumbai, India</p>
              <ul>
                <li>
                  Managed full-cycle B2C sales for K-12 EdTech products
                  consistently meeting enrollment targets
                </li>
                <li>
                  Developed consultative selling skills and customer needs
                  analysis techniques
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="section-header reveal">
          <p className="section-label">Featured Work</p>
          <h2 className="section-title">Key Projects</h2>
          <div className="section-divider"></div>
        </div>

        <div className="projects-grid">
          <div className="project-card reveal">
            <p className="project-label">🔥 Production System</p>
            <h3>SalesAuditor AI</h3>
            <p>
              Built an autonomous AI system that audits 100% of sales calls,
              converting raw conversation transcripts into structured deal
              intelligence, coaching insights, and pipeline risk scores.
            </p>
            <p>
              Deployed in production across a 14-member revenue team. Implemented
              evidence-based evaluation logic generating deal probability scores
              from call signals.
            </p>
            <p style={{ color: "var(--accent-4)" }}>
              Currently expanding architecture to Azure OpenAI with RAG context
              retrieval and agentic workflow automation for multi-turn sales
              coaching.
            </p>
            <div className="project-tech">
              <span className="tech-badge">Google AI Studio</span>
              <span className="tech-badge">Azure OpenAI</span>
              <span className="tech-badge">RAG Architecture</span>
              <span className="tech-badge">Azure Prompt Flow</span>
              <span className="tech-badge">Prompt Engineering</span>
            </div>
            <div className="project-metrics">
              <div className="metric">
                <h4>~75%</h4>
                <p>Review Effort Reduced</p>
              </div>
              <div className="metric">
                <h4>100%</h4>
                <p>Call Audit Coverage</p>
              </div>
              <div className="metric">
                <h4>14</h4>
                <p>Team Members Impacted</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education">
        <div className="section-header reveal">
          <p className="section-label">Learning Path</p>
          <h2 className="section-title">Education & Certifications</h2>
          <div className="section-divider"></div>
        </div>

        <div className="edu-certs-grid">
          <div className="edu-card reveal">
            <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>🎓</div>
            <h3>Bachelor of Business Administration</h3>
            <p
              style={{
                color: "var(--accent-4)",
                fontWeight: 600,
                marginBottom: "8px",
              }}
            >
              International Business
            </p>
            <p style={{ color: "var(--text-secondary)" }}>
              Amity University, India
            </p>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.85rem",
              }}
            >
              2017 — 2020
            </p>
          </div>

          <div className="cert-card reveal">
            <h3>🏆 Certifications & Training</h3>
            <ul className="cert-list">
              <li>
                <span className="cert-icon">🔷</span> Generative AI For
                Business With Microsoft Azure Open AI
              </li>
              <li>
                <span className="cert-icon">🔷</span> Career Essentials in
                Generative AI — Microsoft & LinkedIn
              </li>
              <li>
                <span className="cert-icon">🔷</span> Generative AI
                Fundamentals
              </li>
              <li>
                <span className="cert-icon">🔷</span> Data Analytics Job
                Simulation
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="section-header reveal">
          <p className="section-label">Get in Touch</p>
          <h2 className="section-title">Let's Connect</h2>
          <div className="section-divider"></div>
        </div>

        <div className="contact-container reveal">
          <p>
            Whether it's about AI strategy, revenue leadership, or an exciting
            opportunity — I'd love to hear from you.
          </p>

          <div className="contact-links">
            <a
              href="mailto:akashk.7077@gmail.com"
              className="contact-link"
              id="contact-email"
            >
              <span className="link-icon">📧</span>
              akashk.7077@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/akashk-654951188"
              target="_blank"
              className="contact-link"
              id="contact-linkedin"
            >
              <span className="link-icon">💼</span>
              LinkedIn Profile
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Akash Krishna. Built with passion and purpose.</p>
      </footer>
    </>
  );
}
