import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BracketsCurly,
  CheckCircle,
  Code,
  DeviceMobile,
  Headset,
  List,
  PaintBrush,
  PaperPlaneTilt,
  X
} from "@phosphor-icons/react";
import heroDevices from "./assets/hero-devices.png";
import newHarvest from "./assets/new-harvest-cog.png";
import midway from "./assets/midway-bc-gaffney.png";
import ccbcKids from "./assets/ccbc-kids.png";

const projects = [
  {
    name: "New Harvest COG",
    category: "Church community app",
    description:
      "A connected home for messages, events, giving, and everything happening at New Harvest Church of God.",
    image: newHarvest,
    tone: "green"
  },
  {
    name: "Midway BC Gaffney",
    category: "Church engagement app",
    description:
      "A thoughtful mobile experience that keeps Midway Baptist Church connected throughout the week.",
    image: midway,
    tone: "navy"
  },
  {
    name: "CCBC Kids",
    category: "Children’s ministry app",
    description:
      "A bright, safe, and engaging space designed especially for children and the families who love them.",
    image: ccbcKids,
    tone: "sky"
  }
];

const services = [
  {
    icon: DeviceMobile,
    title: "iOS development",
    copy: "Native mobile experiences engineered for speed, stability, and a distinctly polished feel."
  },
  {
    icon: BracketsCurly,
    title: "Cross-platform apps",
    copy: "One scalable product for iOS and Android, built with a maintainable modern foundation."
  },
  {
    icon: PaintBrush,
    title: "Product design",
    copy: "Clear, intuitive interfaces shaped around your audience, your goals, and your brand."
  },
  {
    icon: Headset,
    title: "Launch and support",
    copy: "App Store delivery, technical guidance, and ongoing improvements after launch."
  }
];

function pathToPage(pathname) {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/request")) return "request";
  return "home";
}

export function App() {
  const [page, setPage] = useState(() => pathToPage(window.location.pathname));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => setPage(pathToPage(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const navigate = (nextPage) => {
    const path = nextPage === "home" ? "/" : `/${nextPage}/`;
    window.history.pushState({}, "", path);
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navProps = useMemo(() => ({ page, navigate }), [page]);

  return (
    <>
      <Header {...navProps} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main-content">
        {page === "home" && <HomePage navigate={navigate} />}
        {page === "projects" && <ProjectsPage navigate={navigate} />}
        {page === "request" && <RequestPage />}
      </main>
      <Footer navigate={navigate} />
    </>
  );
}

function Header({ page, navigate, menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <button className="brand" onClick={() => navigate("home")} aria-label="CBR Studios home">
          <span className="brand-cbr">CBR</span>
          <span className="brand-studios">STUDIOS</span>
        </button>

        <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <button className={page === "home" ? "active" : ""} onClick={() => navigate("home")}>
            Home
          </button>
          <button className={page === "projects" ? "active" : ""} onClick={() => navigate("projects")}>
            Projects
          </button>
          <button onClick={() => {
            navigate("home");
            requestAnimationFrame(() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }));
          }}>
            Services
          </button>
          <a href="mailto:contact@cbrstudios.dev">Contact</a>
          <button className="mobile-request" onClick={() => navigate("request")}>Start a project</button>
        </nav>

        <button className="button button-small desktop-request" onClick={() => navigate("request")}>
          Start a project
        </button>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <List size={23} />}
        </button>
      </div>
    </header>
  );
}

function HomePage({ navigate }) {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-copy reveal">
          <p className="eyebrow">Mobile app development</p>
          <h1>Apps built<br />with purpose.</h1>
          <p className="hero-lede">
            CBR Studios designs and develops polished mobile apps that help organizations connect,
            engage, and grow.
          </p>
          <div className="hero-actions">
            <button className="button" onClick={() => navigate("request")}>
              Start a project <ArrowRight weight="bold" />
            </button>
            <button className="text-link" onClick={() => navigate("projects")}>
              View our work <ArrowRight weight="bold" />
            </button>
          </div>
        </div>
        <div className="hero-visual reveal reveal-delay">
          <img src={heroDevices} alt="Two mobile app interfaces displayed on smartphones" />
        </div>
      </section>

      <section id="services" className="services section-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What we do</p>
            <h2>End-to-end mobile app<br />development, done right.</h2>
          </div>
          <p>
            From strategy and design to development and ongoing support, we build products that are
            reliable, scalable, and aligned with your mission.
          </p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, title, copy }) => (
            <article className="service-item" key={title}>
              <Icon className="service-icon" size={35} weight="regular" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work section-shell">
        <div className="work-heading">
          <div>
            <p className="eyebrow">Featured work</p>
            <h2>Apps we’re proud to build.</h2>
          </div>
          <button className="text-link" onClick={() => navigate("projects")}>
            View all projects <ArrowRight weight="bold" />
          </button>
        </div>
        <ProjectGrid />
      </section>

      <CallToAction navigate={navigate} />
    </>
  );
}

function ProjectsPage({ navigate }) {
  return (
    <>
      <section className="page-hero section-shell">
        <p className="eyebrow">Selected projects</p>
        <h1>Work made to<br />move people.</h1>
        <p>
          Three distinct communities. Three thoughtful mobile experiences, each shaped around the
          people it serves.
        </p>
      </section>
      <section className="projects-detail section-shell">
        {projects.map((project, index) => (
          <article className={`project-feature ${index % 2 ? "reverse" : ""}`} key={project.name}>
            <div className={`project-feature-image tone-${project.tone}`}>
              <img src={project.image} alt={`${project.name} mobile app displayed on a smartphone`} />
            </div>
            <div className="project-feature-copy">
              <span className="project-number">0{index + 1}</span>
              <p className="eyebrow">{project.category}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <ul>
                <li><CheckCircle weight="fill" /> Tailored product design</li>
                <li><CheckCircle weight="fill" /> Mobile-first development</li>
                <li><CheckCircle weight="fill" /> Launch and ongoing support</li>
              </ul>
            </div>
          </article>
        ))}
      </section>
      <CallToAction navigate={navigate} />
    </>
  );
}

function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.name}>
          <div className={`project-image tone-${project.tone}`}>
            <img src={project.image} alt={`${project.name} app interface`} />
          </div>
          <div className="project-copy">
            <p className="project-category">{project.category}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function RequestPage() {
  const submitted = new URLSearchParams(window.location.search).get("submitted") === "1";

  if (submitted) {
    return (
      <section className="form-success section-shell">
        <CheckCircle size={58} weight="fill" />
        <p className="eyebrow">Request received</p>
        <h1>Thanks for reaching out.</h1>
        <p>Your request is ready to send to contact@cbrstudios.dev.</p>
        <a className="button" href="mailto:contact@cbrstudios.dev">
          Open email <PaperPlaneTilt weight="fill" />
        </a>
      </section>
    );
  }

  return (
    <section className="request-layout section-shell">
      <div className="request-intro">
        <p className="eyebrow">Start a project</p>
        <h1>Tell us what<br />you’re building.</h1>
        <p>
          Share a little about your organization, your idea, and where you are in the process.
          We’ll follow up to plan the right next step.
        </p>
        <div className="contact-note">
          <span>Email</span>
          <a href="mailto:contact@cbrstudios.dev">contact@cbrstudios.dev</a>
        </div>
      </div>

      <form
        className="request-form"
        action="https://formsubmit.co/contact@cbrstudios.dev"
        method="POST"
      >
        <input type="hidden" name="_subject" value="New project request from cbrstudios.dev" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_next" value="https://cbrstudios.dev/request/?submitted=1" />
        <input
          type="text"
          name="_honey"
          className="honeypot"
          tabIndex="-1"
          autoComplete="off"
          aria-hidden="true"
        />

        <label>
          Name
          <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <label>
          Organization
          <input name="organization" type="text" autoComplete="organization" placeholder="Organization name" />
        </label>
        <label>
          What can we help you build?
          <select name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            <option>New mobile app</option>
            <option>Existing app redesign</option>
            <option>Feature development</option>
            <option>Launch and ongoing support</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          Project details
          <textarea
            name="details"
            rows="6"
            placeholder="Tell us about your idea, audience, goals, and ideal timeline."
            required
          />
        </label>
        <label>
          Approximate budget
          <select name="budget" defaultValue="">
            <option value="">Prefer not to say</option>
            <option>Under $10,000</option>
            <option>$10,000–$25,000</option>
            <option>$25,000–$50,000</option>
            <option>$50,000+</option>
          </select>
        </label>
        <button className="button form-submit" type="submit">
          Send request <ArrowRight weight="bold" />
        </button>
        <p className="form-disclaimer">
          By submitting this form, you agree that CBR Studios may contact you about your request.
        </p>
      </form>
    </section>
  );
}

function CallToAction({ navigate }) {
  return (
    <section className="cta section-shell">
      <div>
        <h2>Ready to build something meaningful?</h2>
        <p>Let’s create an app that makes a difference for your organization and the people you serve.</p>
      </div>
      <button className="button" onClick={() => navigate("request")}>
        Start a project <ArrowRight weight="bold" />
      </button>
    </section>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer section-shell">
      <button className="brand" onClick={() => navigate("home")} aria-label="CBR Studios home">
        <span className="brand-cbr">CBR</span>
        <span className="brand-studios">STUDIOS</span>
      </button>
      <p>© {new Date().getFullYear()} CBR Studios, LLC. All rights reserved.</p>
      <div className="footer-links">
        <button onClick={() => navigate("projects")}>Projects</button>
        <a href="mailto:support@cbrstudios.dev">Support</a>
        <a href="mailto:contact@cbrstudios.dev">Contact</a>
      </div>
    </footer>
  );
}
