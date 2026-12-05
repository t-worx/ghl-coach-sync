import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import logo from "../assets/ghl-coach-logo.svg";
import uploadApp from "../assets/photo-upload-app.webp";
import photo from "../assets/tracy-coach.webp";
import "../coach.css";

/* The contact form posts here: GHL workflow "07 - GHL Coach Contact Form". */
const CONTACT_WEBHOOK =
  "https://services.leadconnectorhq.com/hooks/eyjhfCNWnYhOrXNr11L9/webhook-trigger/29a621c4-1963-554c-b43e-960cd3504cc0";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The GHL Coach | HighLevel builds, coaching and AI receptionists" },
      {
        name: "description",
        content:
          "Tracy is a HighLevel Certified Admin with 8+ years on the platform. Done-for-you HighLevel builds, 1:1 coaching, and AI receptionists for small businesses and agencies.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap",
      },
    ],
  }),
  component: Home,
});

const SERVICES = [
  {
    title: "Done-for-you builds",
    lead: "Tell me what the business needs and I build it in your HighLevel account. I take on a limited number of builds each month.",
    items: [
      "Workflows and automations",
      "Funnels and websites",
      "Email and SMS campaigns",
      "Database reactivation campaigns",
      "AI receptionists and voice AI",
      "Review requests and automated review replies",
      "Integrations with tools like Housecall Pro",
      "Custom applications",
    ],
  },
  {
    title: "Coaching and training",
    lead: "For owners, agencies and teams who want to run HighLevel themselves.",
    items: [
      "One-on-one or group sessions with me",
      "On-site or virtual corporate training",
      "Learn to use AI to build and fix your own workflows",
      "Learn how to use AI Studio to build web pages and apps",
      "Agency setup: sub-accounts, snapshots and SaaS mode",
      "Help choosing the right plan",
    ],
  },
];

const STEPS = [
  [
    "Tell me what you need",
    "Use the form below. A few lines about your business and what's slowing you down is enough.",
  ],
  [
    "We talk it through",
    "I reply personally and we get on a call to look at your account and agree on what to do first.",
  ],
  [
    "I build it, or I teach you",
    "Some people want it done for them. Others want to learn. Most end up with a bit of both.",
  ],
];

type Status = "idle" | "sending" | "sent" | "error";

function Home() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams();
    for (const key of ["name", "email", "phone", "need", "message"]) {
      body.set(key, String(data.get(key) ?? "").trim());
    }
    body.set("source", "theghlcoach.com contact form");
    setStatus("sending");
    try {
      const res = await fetch(CONTACT_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="gc">
      <header className="gc-nav">
        <div className="gc-wrap gc-nav-row">
          <a className="gc-brand" href="#top" aria-label="The GHL Coach, home">
            <img src={logo} width={3345} height={501} alt="The GHL Coach" />
          </a>
          <nav className="gc-links" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#ai-receptionist">AI receptionist</a>
            <a href="#how">How it works</a>
            <a href="#work">Recent work</a>
            <a href="#about">About</a>
            <a href="/scorecard">Plan Picker</a>
          </nav>
          <a className="gc-btn gc-btn-lime gc-nav-cta" href="#contact">
            Work with me
          </a>
        </div>
      </header>

      <main id="top">
        <section className="gc-hero">
          <div className="gc-wrap gc-hero-grid">
            <div className="gc-hero-photo">
              <img src={photo} width={1232} height={1182} alt="Tracy, The GHL Coach" />
            </div>
            <div className="gc-hero-copy">
              <p className="gc-eyebrow">HighLevel Certified Admin · 8+ years on the platform</p>
              <h1>Get HighLevel set up right, then learn to run it yourself.</h1>
              <p className="gc-sub">
                I&apos;m Tracy. I build HighLevel systems for small businesses and agencies, and I
                teach owners how to use them. Workflows, funnels, websites, voice and chat AI, AI
                integrations, and more, done for you or built alongside you.
              </p>
              <div className="gc-cta-row">
                <a className="gc-btn gc-btn-white" href="#contact">
                  Work with me →
                </a>
                <a className="gc-btn gc-btn-outline" href="/scorecard">
                  Find your HighLevel plan
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="gc-strip" aria-label="At a glance">
          <div className="gc-wrap gc-strip-row">
            <span>8+ years building in HighLevel</span>
            <span>HighLevel Partner &amp; Certified Admin</span>
            <span>Small businesses and agencies</span>
          </div>
        </section>

        <section className="gc-section" id="services">
          <div className="gc-wrap">
            <p className="gc-label">Services</p>
            <h2>Three ways to work with me</h2>
            <div className="gc-cards">
              {SERVICES.map((s) => (
                <article className="gc-card" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.lead}</p>
                  <ul>
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </article>
              ))}
              <article className="gc-card gc-card-start">
                <h3>Start HighLevel with me</h3>
                <p>
                  New to HighLevel? Sign up through my link and get these bonuses from me, at no
                  extra cost.
                </p>
                <ul>
                  <li>AI Receptionist Prompt Pack</li>
                  <li>Complete Setup Checklist</li>
                  <li>A 1:1 setup call with me (first 20 signups only)</li>
                  <li>Weekly office hours</li>
                  <li>Extra bonuses on the Unlimited and Founder plans</li>
                </ul>
                <div className="gc-card-cta">
                  <a className="gc-btn gc-btn-lime" href="/scorecard">
                    Find your plan and bonuses →
                  </a>
                  <a
                    className="gc-card-link"
                    href="https://www.gohighlevel.com/?fp_ref=gvibx"
                    target="_blank"
                    rel="noopener sponsored"
                  >
                    Or sign up with my link now
                  </a>
                  <small>
                    Affiliate link: I earn a commission if you sign up, at no extra cost to you.
                  </small>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="gc-section gc-feature" id="ai-receptionist">
          <div className="gc-wrap gc-feature-grid">
            <div>
              <p className="gc-label">Featured build</p>
              <h2>An AI receptionist that answers when you can&apos;t</h2>
              <p className="gc-body">
                Missed calls and slow replies cost small businesses jobs. An AI receptionist picks
                up when you can&apos;t. I can build it for you, or build it with you in a coaching
                session.
              </p>
              <a className="gc-btn gc-btn-lime" href="#contact">
                Ask about an AI receptionist
              </a>
            </div>
            <ul className="gc-feature-list">
              <li>
                <b>Missed-call text-back</b>
                <span>A caller who doesn&apos;t reach you gets a text right away.</span>
              </li>
              <li>
                <b>Voice AI on the phone</b>
                <span>An AI agent answers the call and takes the details.</span>
              </li>
              <li>
                <b>AI chat on your website</b>
                <span>Visitors get answers at any hour.</span>
              </li>
              <li>
                <b>Leads sent to your phone</b>
                <span>Each new lead is texted to you as it comes in.</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="gc-section gc-soft" id="how">
          <div className="gc-wrap">
            <p className="gc-label">How it works</p>
            <h2>From first message to working system</h2>
            <ol className="gc-steps">
              {STEPS.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="gc-section" id="work">
          <div className="gc-wrap">
            <p className="gc-label">Recent work</p>
            <h2>A cleaning company stopped chasing customers for photos</h2>
            <div className="gc-work">
              <div>
                <figure className="gc-shot">
                  <img
                    src={uploadApp}
                    width={1078}
                    height={716}
                    loading="lazy"
                    alt="The photo upload page: the customer picks a service area, then takes or uploads photos"
                  />
                  <figcaption>
                    The photo upload page customers see after they request an estimate.
                  </figcaption>
                </figure>
                <ul className="gc-stats">
                  <li>
                    <b>~45 min</b>
                    <span>saved per new customer</span>
                  </li>
                  <li>
                    <b>15 min</b>
                    <span>to provide an estimate</span>
                  </li>
                </ul>
              </div>
              <div className="gc-case">
                <div>
                  <h3>Before</h3>
                  <p>
                    To give an accurate estimate, the owner had to talk to each customer, get them
                    to text or email photos of what needed cleaning, then gather the photos and
                    upload them into Housecall Pro by hand.
                  </p>
                </div>
                <div>
                  <h3>What I built</h3>
                  <p>
                    After a prospect fills in the request form, they go straight to a photo upload
                    page, which takes a couple of minutes. The owner gets an AI summary of the
                    photos with the details from the form, and the photos are added to the
                    customer&apos;s record in Housecall Pro.
                  </p>
                </div>
                <div>
                  <h3>What changed</h3>
                  <p>
                    The owner no longer has to chase down photos before being able to provide an
                    estimate. Getting a lead, sending an estimate and closing the job takes less
                    back-and-forth. The Photo Upload app saves ~45 minutes per new customer, and
                    reduces the amount of time it takes to provide an estimate down to only 15
                    minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gc-band">
          <div className="gc-wrap gc-band-row">
            <div>
              <h2>Not sure which HighLevel plan you need?</h2>
              <p>
                Answer 11 quick questions and get the plan that fits, so you don&apos;t overpay or
                end up with too little.
              </p>
            </div>
            <a className="gc-btn gc-btn-white" href="/scorecard">
              Take the Plan Picker Scorecard →
            </a>
          </div>
        </section>

        <section className="gc-section" id="about">
          <div className="gc-wrap gc-narrow">
            <p className="gc-label">About</p>
            <h2>I&apos;ve been building in HighLevel since its early days</h2>
            <p className="gc-body">
              I started using HighLevel more than eight years ago and I run my own agency on it.
              I&apos;m a HighLevel Certified Admin, and over those years I&apos;ve built complete
              SaaS systems, workflows, funnels, websites, AI agents, and more for small businesses
              that need more leads answered and less work done by hand.
            </p>
            <p className="gc-body">
              I also love to teach. If you want to understand your own account well enough to change
              it without calling someone, that&apos;s the part of this work I enjoy most.
            </p>
          </div>
        </section>

        <section className="gc-section gc-soft" id="contact">
          <div className="gc-wrap gc-narrow">
            <p className="gc-label">Work with me</p>
            <h2>Tell me what you need</h2>
            <p className="gc-body">
              I read every message myself and reply personally. I take on a limited number of builds
              each month, so the sooner you get in touch, the sooner I can fit you in.
            </p>

            {status === "sent" ? (
              <p className="gc-done" role="status">
                Thanks. Your message is on its way to me and I&apos;ll be in touch soon.
              </p>
            ) : (
              <form className="gc-form" onSubmit={submit}>
                <label htmlFor="c-name">
                  Your name
                  <input id="c-name" name="name" autoComplete="name" required />
                </label>
                <label htmlFor="c-email">
                  Email
                  <input id="c-email" name="email" type="email" autoComplete="email" required />
                </label>
                <label htmlFor="c-phone">
                  Mobile phone (optional)
                  <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
                </label>
                <label htmlFor="c-need">
                  What do you need?
                  <select id="c-need" name="need" defaultValue="Not sure yet">
                    <option>Done-for-you build</option>
                    <option>Coaching or training</option>
                    <option>AI receptionist</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label htmlFor="c-message" className="gc-full">
                  Tell me a little about your business and what you want to fix
                  <textarea id="c-message" name="message" rows={5} required />
                </label>
                <div className="gc-full">
                  <button
                    className="gc-btn gc-btn-lime"
                    type="submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                  {status === "error" && (
                    <p className="gc-error" role="alert">
                      That didn&apos;t send. Check your connection and try again.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="gc-footer">
        <div className="gc-wrap">
          <img
            className="gc-footer-logo"
            src={logo}
            width={3345}
            height={501}
            loading="lazy"
            alt="The GHL Coach"
          />
          <p>
            The GHL Coach is an independent business run by Tracy. It is not owned or operated by
            HighLevel. I&apos;m a HighLevel affiliate and earn a commission if you sign up through
            my links, at no extra cost to you.
          </p>
          <p>© 2026 The GHL Coach</p>
        </div>
      </footer>
    </div>
  );
}
