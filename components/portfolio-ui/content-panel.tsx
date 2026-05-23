"use client";

import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Award, Briefcase, GraduationCap, Code, Palette, Video, Languages } from "lucide-react";

type ContentPanelProps = {
  activePanel: "overview" | "projects" | "experience" | "contact";
};

const panelContent = {
  overview: {
    title: "Mahbubul Alam Jahangir",
    subtitle: "UX/UI Designer, Web Product Builder & Project Manager",
    description: "I help founders, businesses, and teams turn ideas into websites, interfaces, and digital products that are clear, usable, and ready to grow. With a Computer Science background and real-world experience in both design and project management, I bring a unique blend of technical understanding and user-centered thinking to every project.",
    trustBadges: [
      "Google UX Design Certified",
      "Project Management Experience",
      "Startup Founder Background",
      "Web & Product Design Expert",
    ],
    valueProps: [
      {
        title: "Design + Delivery",
        desc: "I understand both the creative and execution sides of digital products.",
      },
      {
        title: "Cross-functional Communication",
        desc: "I bridge the gap between technical and non-technical teams effectively.",
      },
      {
        title: "Startup Experience",
        desc: "Founded and grew a startup from idea to launch.",
      },
      {
        title: "User-Centered Approach",
        desc: "Every decision is grounded in user needs and business goals.",
      },
    ],
  },
  projects: {
    title: "Featured Work",
    description: "Here are key projects that showcase my experience in UX/UI design, project management, and digital product development.",
    items: [
      {
        title: "Startup Product Design — Bazban",
        role: "Founder & UI/UX Designer",
        period: "2019–2020",
        description: "Founded and grew a startup from idea to launch. Shaped product vision, brand identity, and user experience. Designed intuitive interfaces using user research, wireframes, and prototypes.",
        skills: ["Product Strategy", "UI/UX Design", "Brand Design", "User Research", "Prototyping"],
        outcome: "Successfully launched product and gathered user feedback for continuous improvement.",
      },
      {
        title: "Digital Project Management — Gcontent",
        role: "Project Manager & UX Designer",
        period: "2021–2023",
        description: "Managed end-to-end digital projects ensuring delivery on time, within scope, and aligned with client expectations. Designed user-friendly interfaces based on research and usability testing.",
        skills: ["Project Management", "UX Design", "Agile/Scrum", "Stakeholder Management", "Team Collaboration"],
        outcome: "Delivered multiple successful projects while improving team workflows.",
      },
      {
        title: "UX Research & Prototype Projects",
        role: "UX Designer",
        description: "Completed comprehensive UX research and prototyping projects as part of Google UX Design Professional Certificate and advanced UX diploma program.",
        skills: ["User Research", "Wireframing", "Prototyping", "Usability Testing", "Figma"],
        outcome: "Case study details available on request.",
      },
    ],
  },
  experience: {
    title: "Experience & Education",
    description: "My professional journey combines project management, UX design, and entrepreneurship with a solid technical foundation.",
    workExperience: [
      {
        role: "Project Manager & UX Designer",
        company: "Gcontent",
        period: "2021–2023",
        highlights: [
          "Managed end-to-end digital projects ensuring on-time delivery",
          "Designed user-friendly interfaces based on research and testing",
          "Collaborated with developers, stakeholders, and content teams",
          "Tracked progress and improved workflows using Agile principles",
        ],
      },
      {
        role: "Startup Founder & UI/UX Designer",
        company: "Bazban",
        period: "2019–2020",
        highlights: [
          "Founded and grew startup from idea to launch",
          "Shaped product vision, brand, and user experience",
          "Designed interfaces using research, wireframes, and prototypes",
          "Gathered user feedback to improve usability and satisfaction",
        ],
      },
    ],
    education: [
      {
        degree: "Bachelor of Science in Computer Science & Engineering",
        institution: "Sylhet International University",
        status: "Completed coursework",
        year: "2020",
      },
      {
        degree: "Higher Secondary Certificate (Science)",
        institution: "Dakshin Surma Government College",
        result: "GPA 3.93",
        year: "2015",
      },
      {
        degree: "Secondary School Certificate (Science)",
        institution: "Rebati Romon High School",
        result: "GPA 5.00",
        year: "2013",
      },
    ],
    certifications: [
      {
        name: "Google UX Design Professional Certificate",
        issuer: "Coursera",
        year: "2025",
        skills: "User-centered design, UX research, wireframing, prototyping, Figma",
      },
      {
        name: "Diploma in User Experience Design",
        issuer: "UserHub, Dhaka, Bangladesh",
        year: "2021",
        details: "Six-month advanced program in human-centered UX design, usability evaluation, and research-driven design",
      },
    ],
  },
  contact: {
    title: "Contact & Collaboration",
    description: "Ready to discuss your website, product, or project? Let's talk about how I can help bring your ideas to life.",
    contactInfo: {
      email: "MAHBUBULALAMJAHANGIR@icloud.com",
      phone: "+8801722189386",
      location: "Kandigram, Muglabazar, Sylhet, Bangladesh",
    },
    availability: "Available for freelance projects, remote opportunities, and collaborations worldwide.",
  },
};

const skillsData = {
  design: {
    icon: Palette,
    title: "Design",
    skills: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
  },
  video: {
    icon: Video,
    title: "Video & Motion",
    skills: ["Adobe Premiere Pro", "After Effects", "CapCut", "DaVinci Resolve"],
  },
  web: {
    icon: Code,
    title: "Web & No-Code",
    skills: ["WordPress", "Webflow"],
  },
  pm: {
    icon: Briefcase,
    title: "Project Management",
    skills: ["Trello", "Jira"],
  },
  office: {
    icon: Award,
    title: "Office & Productivity",
    skills: ["Microsoft Excel", "Word", "PowerPoint"],
  },
  languages: {
    icon: Languages,
    title: "Languages",
    skills: ["Bangla (Native)", "Hindi (Conversational)", "English (Conversational)"],
  },
};

type ActionType = "contact" | "project" | "meeting";

const actionLabels: Record<ActionType, string> = {
  contact: "Send Message",
  project: "Project Request",
  meeting: "Schedule Meeting",
};

export function ContentPanel({ activePanel }: ContentPanelProps) {
  const [activeAction, setActiveAction] = useState<ActionType>("contact");
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [project, setProject] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    details: "",
  });
  const [meeting, setMeeting] = useState({
    name: "",
    email: "",
    preferredDate: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function submitAction(
    endpoint: string,
    payload: Record<string, string>,
    onSuccess: () => void,
  ) {
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Request failed.");
      }

      onSuccess();
      setFormStatus({
        type: "success",
        message: "Thank you! I will get back to you within 24 hours.",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to submit right now.";
      setFormStatus({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitAction("/api/contact", contact, () => {
      setContact({ name: "", email: "", message: "" });
    });
  }

  async function onProjectSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitAction("/api/project-request", project, () => {
      setProject({ name: "", email: "", projectType: "", budget: "", details: "" });
    });
  }

  async function onMeetingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitAction("/api/meeting", meeting, () => {
      setMeeting({ name: "", email: "", preferredDate: "", notes: "" });
    });
  }

  const content = panelContent[activePanel];

  return (
    <section className="h-full overflow-y-auto rounded-2xl border border-white/10 bg-black/30 p-5" aria-label={`${content.title} section`}>
      {/* Overview Panel */}
      {activePanel === "overview" && (
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-zinc-400">Portfolio Overview</p>
            <h2 className="text-3xl font-bold text-white">{panelContent.overview.title}</h2>
            <p className="mt-2 text-lg text-zinc-300">{panelContent.overview.subtitle}</p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-300">
              {panelContent.overview.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {panelContent.overview.trustBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {panelContent.overview.valueProps.map((prop) => (
              <div
                key={prop.title}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <h3 className="font-semibold text-white">{prop.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{prop.desc}</p>
              </div>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold text-white">Skills & Tools</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(skillsData).map(([key, category]) => (
                <div key={key} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-2">
                    <category.icon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <h4 className="text-sm font-medium text-white">{category.title}</h4>
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{category.skills.join(" • ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Projects Panel */}
      {activePanel === "projects" && (
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-zinc-400">Featured Work</p>
            <h2 className="text-2xl font-bold text-white">{panelContent.projects.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-300">
              {panelContent.projects.description}
            </p>
          </div>

          <div className="space-y-4">
            {panelContent.projects.items.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  {item.period && (
                    <span className="text-xs text-zinc-500">{item.period}</span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-zinc-400">{item.role}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{item.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {item.outcome && (
                  <p className="mt-3 text-sm text-emerald-300">{item.outcome}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Experience Panel */}
      {activePanel === "experience" && (
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-zinc-400">Background</p>
            <h2 className="text-2xl font-bold text-white">{panelContent.experience.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-300">
              {panelContent.experience.description}
            </p>
          </div>

          {/* Work Experience */}
          <div>
            <h3 className="mb-3 text-lg font-semibold text-white flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-zinc-400" aria-hidden="true" />
              Work Experience
            </h3>
            <div className="space-y-4">
              {panelContent.experience.workExperience.map((job) => (
                <div
                  key={job.company}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-white">{job.role}</h4>
                    <span className="text-xs text-zinc-500">{job.period}</span>
                  </div>
                  <p className="text-sm text-zinc-400">{job.company}</p>
                  <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-zinc-300">
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-3 text-lg font-semibold text-white flex items-center gap-2">
              <Award className="h-5 w-5 text-zinc-400" aria-hidden="true" />
              Certifications
            </h3>
            <div className="space-y-3">
              {panelContent.experience.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-white">{cert.name}</h4>
                    <span className="text-xs text-zinc-500">{cert.year}</span>
                  </div>
                  <p className="text-sm text-zinc-400">{cert.issuer}</p>
                  <p className="mt-2 text-xs text-zinc-500">
                    {cert.skills || cert.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="mb-3 text-lg font-semibold text-white flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-zinc-400" aria-hidden="true" />
              Education
            </h3>
            <div className="space-y-3">
              {panelContent.experience.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-white">{edu.degree}</h4>
                    <span className="text-xs text-zinc-500">{edu.year}</span>
                  </div>
                  <p className="text-sm text-zinc-400">{edu.institution}</p>
                  {(edu.result || edu.status) && (
                    <p className="mt-1 text-xs text-zinc-500">
                      {edu.result || edu.status}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contact Panel */}
      {activePanel === "contact" && (
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-zinc-400">Get In Touch</p>
            <h2 className="text-2xl font-bold text-white">{panelContent.contact.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-300">
              {panelContent.contact.description}
            </p>
          </div>

          {/* Contact Info */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <h3 className="mb-3 font-semibold text-white">Contact Information</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${panelContent.contact.contactInfo.email}`}
                className="flex items-center gap-3 text-sm text-zinc-300 transition hover:text-white"
                aria-label="Send email"
              >
                <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                {panelContent.contact.contactInfo.email}
              </a>
              <a
                href={`tel:${panelContent.contact.contactInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-zinc-300 transition hover:text-white"
                aria-label="Call phone number"
              >
                <Phone className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                {panelContent.contact.contactInfo.phone}
              </a>
              <div className="flex items-center gap-3 text-sm text-zinc-400">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {panelContent.contact.contactInfo.location}
              </div>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              {panelContent.contact.availability}
            </p>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(actionLabels) as ActionType[]).map((action) => (
                <Button
                  key={action}
                  type="button"
                  size="sm"
                  variant={activeAction === action ? "secondary" : "outline"}
                  onClick={() => {
                    setActiveAction(action);
                    setFormStatus(null);
                  }}
                  className="border-white/20 bg-white/10 text-white"
                  aria-pressed={activeAction === action}
                >
                  {actionLabels[action]}
                </Button>
              ))}
            </div>

            <div className="mt-4">
              {activeAction === "contact" ? (
                <form className="grid gap-3" onSubmit={onContactSubmit} aria-label="Contact form">
                  <input
                    required
                    value={contact.name}
                    onChange={(event) =>
                      setContact((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Your name"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Your name"
                  />
                  <input
                    required
                    type="email"
                    value={contact.email}
                    onChange={(event) =>
                      setContact((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="Your email"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Your email"
                  />
                  <textarea
                    required
                    rows={4}
                    value={contact.message}
                    onChange={(event) =>
                      setContact((prev) => ({ ...prev, message: event.target.value }))
                    }
                    placeholder="Tell me about your project or inquiry"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Your message"
                  />
                  <Button disabled={isSubmitting} type="submit" className="w-fit">
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              ) : null}

              {activeAction === "project" ? (
                <form className="grid gap-3" onSubmit={onProjectSubmit} aria-label="Project request form">
                  <input
                    required
                    value={project.name}
                    onChange={(event) =>
                      setProject((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Your name"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Your name"
                  />
                  <input
                    required
                    type="email"
                    value={project.email}
                    onChange={(event) =>
                      setProject((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="Your email"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Your email"
                  />
                  <input
                    required
                    value={project.projectType}
                    onChange={(event) =>
                      setProject((prev) => ({
                        ...prev,
                        projectType: event.target.value,
                      }))
                    }
                    placeholder="Project type (website, app, redesign, etc.)"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Project type"
                  />
                  <input
                    value={project.budget}
                    onChange={(event) =>
                      setProject((prev) => ({ ...prev, budget: event.target.value }))
                    }
                    placeholder="Budget range (optional)"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Budget range"
                  />
                  <textarea
                    required
                    rows={4}
                    value={project.details}
                    onChange={(event) =>
                      setProject((prev) => ({ ...prev, details: event.target.value }))
                    }
                    placeholder="Project scope, goals, and timeline"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Project details"
                  />
                  <Button disabled={isSubmitting} type="submit" className="w-fit">
                    {isSubmitting ? "Submitting..." : "Submit Request"}
                  </Button>
                </form>
              ) : null}

              {activeAction === "meeting" ? (
                <form className="grid gap-3" onSubmit={onMeetingSubmit} aria-label="Meeting request form">
                  <input
                    required
                    value={meeting.name}
                    onChange={(event) =>
                      setMeeting((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Your name"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Your name"
                  />
                  <input
                    required
                    type="email"
                    value={meeting.email}
                    onChange={(event) =>
                      setMeeting((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="Your email"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Your email"
                  />
                  <input
                    type="datetime-local"
                    value={meeting.preferredDate}
                    onChange={(event) =>
                      setMeeting((prev) => ({
                        ...prev,
                        preferredDate: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Preferred date and time"
                  />
                  <textarea
                    rows={3}
                    value={meeting.notes}
                    onChange={(event) =>
                      setMeeting((prev) => ({ ...prev, notes: event.target.value }))
                    }
                    placeholder="Additional notes (optional)"
                    className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none ring-white/30 placeholder:text-zinc-500 focus:ring-1"
                    aria-label="Additional notes"
                  />
                  <Button disabled={isSubmitting} type="submit" className="w-fit">
                    {isSubmitting ? "Submitting..." : "Request Meeting"}
                  </Button>
                </form>
              ) : null}

              {formStatus ? (
                <p
                  className={`mt-3 text-sm ${
                    formStatus.type === "success" ? "text-emerald-300" : "text-red-300"
                  }`}
                  role="alert"
                  aria-live="polite"
                >
                  {formStatus.message}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
