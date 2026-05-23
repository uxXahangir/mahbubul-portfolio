import { Mail, Phone, MapPin, ChevronDown, ArrowRight, CheckCircle, Palette, Layers, Layout, Target, FileSearch, Rocket, Briefcase, Smartphone, Globe, Clock, Users, Shield, MessageSquare, Award, GraduationCap, Video, Languages } from "lucide-react";
import { JsonLd } from "@/components/json-ld";

const services = [
  { icon: Layout, title: "Website Design & Redesign", desc: "Clean, modern websites that communicate your message clearly and convert visitors into customers.", deliverables: "Responsive website design, Mobile-first layouts, Visual design system", bestFor: "Small businesses, startups, professionals needing a strong web presence" },
  { icon: Palette, title: "UX/UI Design", desc: "User-centered design based on research, wireframes, prototypes, and usability testing.", deliverables: "User research, Wireframes, Interactive prototypes, UI design", bestFor: "SaaS products, mobile apps, web applications" },
  { icon: Target, title: "Landing Page Design", desc: "High-converting landing pages designed to drive action and generate leads.", deliverables: "Conversion-focused layout, Compelling copy structure, Mobile-optimized design", bestFor: "Marketing campaigns, product launches, service promotions" },
  { icon: Rocket, title: "Startup MVP Planning", desc: "Turn your startup idea into a clear, buildable product plan with user-focused design.", deliverables: "MVP scope definition, Feature prioritization, User flow mapping, Wireframes", bestFor: "Startup founders, early-stage companies, new product teams" },
  { icon: FileSearch, title: "Wireframing & Prototyping", desc: "Detailed wireframes and interactive prototypes that communicate your product clearly before development.", deliverables: "Low-fidelity wireframes, High-fidelity mockups, Clickable prototypes in Figma", bestFor: "Product teams, design validation, investor pitches" },
  { icon: Layers, title: "Product Strategy", desc: "Strategic guidance for digital products from concept to roadmap, grounded in user needs.", deliverables: "Product vision definition, Feature roadmap, Competitive analysis, MVP planning", bestFor: "Startups, growing businesses, product pivots" },
  { icon: Briefcase, title: "Project Management", desc: "End-to-end digital project management using Agile principles. Delivery on time and within scope.", deliverables: "Project planning, Sprint management, Stakeholder communication, Progress tracking", bestFor: "Companies needing organized, reliable project execution" },
  { icon: Globe, title: "WordPress/Webflow Support", desc: "Website development and ongoing support on WordPress and Webflow platforms.", deliverables: "WordPress setup, Webflow design, Content updates, Maintenance", bestFor: "Businesses needing no-code web solutions" },
];

const process = [
  { step: "01", title: "Discovery", desc: "I learn about your business, goals, users, and project requirements." },
  { step: "02", title: "Plan", desc: "I create a clear project plan with timeline, deliverables, and milestones." },
  { step: "03", title: "Design", desc: "I design wireframes, prototypes, and polished interfaces based on research." },
  { step: "04", title: "Build / Handoff", desc: "I collaborate with developers or build directly to bring designs to life." },
  { step: "05", title: "Test", desc: "I review, test usability, and refine based on feedback and real usage." },
  { step: "06", title: "Launch", desc: "Go live with confidence. I stay available for improvements and support." },
];

const skills = [
  { category: "Design", icon: Palette, items: ["Figma", "Adobe Photoshop", "Adobe Illustrator"] },
  { category: "Web & No-Code", icon: Globe, items: ["WordPress", "Webflow"] },
  { category: "Project Management", icon: Briefcase, items: ["Trello", "Jira", "Agile / Scrum"] },
  { category: "Video & Motion", icon: Video, items: ["Premiere Pro", "After Effects", "CapCut", "DaVinci Resolve"] },
  { category: "Office", icon: Award, items: ["Excel", "Word", "PowerPoint"] },
  { category: "Languages", icon: Languages, items: ["Bangla (Native)", "Hindi", "English (Conversational)"] },
];

const faqs = [
  { q: "Who is Mahbubul Alam Jahangir?", a: "I am a UX/UI Designer, Web Designer, and Project Manager with a Computer Science background, based in Sylhet, Bangladesh. I help businesses and startups create clean, user-friendly digital products." },
  { q: "What services do you offer?", a: "I offer website design, UX/UI design, landing page design, startup MVP planning, wireframing & prototyping, product strategy, project management, and WordPress/Webflow support." },
  { q: "Do you design websites for small businesses?", a: "Yes. I work with small businesses, startups, and growing companies to create professional websites that are clear, usable, and built to grow." },
  { q: "Do you work with startups?", a: "Yes. I have startup founder experience and specialize in helping early-stage companies with MVP planning, product design, and digital product strategy." },
  { q: "Can you manage digital product projects?", a: "Yes. I have experience managing end-to-end digital projects using Agile principles, ensuring delivery on time and within scope." },
  { q: "What tools do you use?", a: "Figma for design, WordPress and Webflow for web development, Trello and Jira for project management, and Adobe Creative Suite for creative work." },
  { q: "Are you available for remote work?", a: "Yes. I work with clients worldwide and am comfortable with remote collaboration across time zones." },
  { q: "How can I contact you?", a: "Email me at MAHBUBULALAMJAHANGIR@icloud.com or call +8801722189386. I am based in Sylhet, Bangladesh." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <span className="text-lg font-bold tracking-tight text-zinc-900">Mahbubul.</span>
          <nav className="hidden items-center gap-6 text-sm font-medium sm:flex" aria-label="Main navigation">
            <a href="#services" className="text-zinc-600 transition hover:text-zinc-900">Services</a>
            <a href="#work" className="text-zinc-600 transition hover:text-zinc-900">Work</a>
            <a href="#skills" className="text-zinc-600 transition hover:text-zinc-900">Skills</a>
            <a href="#about" className="text-zinc-600 transition hover:text-zinc-900">About</a>
            <a href="#contact" className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-4 py-2 text-white transition hover:bg-zinc-800">
              Hire Me <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="hero" className="relative pt-24 pb-20 sm:pt-32 sm:pb-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">UX/UI Designer & Digital Product Builder</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
              Mahbubul Alam<br />Jahangir
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
              I design and build clean, user-friendly digital products for startups and growing businesses—from idea to launch.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Google UX Certified", "Project Management Exp.", "Startup Founder", "Web & Product Design"].map(b => (
                <span key={b} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600">
                  <CheckCircle className="h-3 w-3 text-amber-500" /> {b}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800">
                Hire Me <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50">
                View Services
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-transparent px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:text-zinc-900">
                Contact Me
              </a>
            </div>
          </div>
        </section>

        {/* Client Problem */}
        <section className="border-y border-zinc-200 bg-zinc-50 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">Need a website or product that looks professional and works clearly?</h2>
            <p className="mt-4 text-zinc-600 leading-relaxed">Many businesses struggle with unclear messaging, outdated design, poor mobile experience, confusing user flows, slow project execution, and lack of UX thinking. I fix these problems.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: MessageSquare, text: "Unclear website message" },
                { icon: Clock, text: "Outdated or inconsistent design" },
                { icon: Smartphone, text: "Poor mobile experience" },
                { icon: Users, text: "Confusing user flow" },
                { icon: Target, text: "Slow project execution" },
                { icon: Shield, text: "No UX research or testing" },
              ].map((problem) => (
                <div key={problem.text} className="flex items-start gap-3 rounded-xl bg-white p-4 border border-zinc-200">
                  <problem.icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <span className="text-sm font-medium text-zinc-700">{problem.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Services</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">What I Can Do For You</h2>
            <p className="mt-4 max-w-2xl text-zinc-600">Each service includes clear deliverables and is designed for specific client needs. No vague promises—just practical, professional work.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="group rounded-xl border border-zinc-200 bg-white p-6 transition hover:border-amber-200 hover:shadow-lg">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                    <s.icon className="h-5 w-5 text-amber-700" />
                  </div>
                  <h3 className="mt-4 font-semibold text-zinc-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.desc}</p>
                  <div className="mt-4 space-y-2 border-t border-zinc-100 pt-4">
                    <p className="text-xs font-medium text-zinc-500">Deliverables</p>
                    <p className="text-xs text-zinc-600">{s.deliverables}</p>
                    <p className="text-xs font-medium text-zinc-500">Best for</p>
                    <p className="text-xs text-zinc-600">{s.bestFor}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="border-y border-zinc-200 bg-zinc-50 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Process</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">How I Work</h2>
            <p className="mt-4 max-w-2xl text-zinc-600">A clear, organized process that keeps projects on track and clients informed from start to finish.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {process.map((p) => (
                <div key={p.step} className="rounded-xl border border-zinc-200 bg-white p-6">
                  <span className="text-3xl font-bold text-amber-100">{p.step}</span>
                  <h3 className="mt-2 font-semibold text-zinc-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-zinc-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Featured Work</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Key Projects</h2>
            <p className="mt-4 text-zinc-600">Real experience. Detailed case studies available on request.</p>
            <div className="mt-10 space-y-6">
              {[
                { title: "Startup Product Design — Bazban", role: "Founder & UI/UX Designer", period: "2019–2020", desc: "Founded and grew a startup from idea to launch. Shaped product vision, brand identity, and user experience. Designed intuitive interfaces using user research, wireframes, and prototypes. Worked with developers to turn concepts into functional, scalable products.", skills: ["Product Strategy", "UI/UX Design", "Brand Identity", "User Research", "Prototyping"], note: "Case study available on request" },
                { title: "Digital Project Management — Gcontent", role: "Project Manager & UX Designer", period: "2021–2023", desc: "Managed end-to-end digital projects ensuring on-time delivery within scope. Designed user-friendly interfaces based on research, wireframes, and usability testing. Collaborated with developers, stakeholders, and content teams. Improved team workflows using Agile principles.", skills: ["Project Management", "UX Design", "Agile/Scrum", "Stakeholder Management", "Team Collaboration"], note: "Case study available on request" },
                { title: "UX Research & Prototype Projects", role: "UX Designer", desc: "Completed comprehensive UX research and prototyping projects as part of the Google UX Design Professional Certificate and advanced diploma program. User research, problem framing, wireframing, prototyping, and usability testing.", skills: ["User Research", "Wireframing", "Prototyping", "Usability Testing", "Figma"], note: "Case study coming soon" },
              ].map((project) => (
                <div key={project.title} className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-zinc-900">{project.title}</h3>
                    {project.period && <span className="text-xs text-zinc-400">{project.period}</span>}
                  </div>
                  <p className="text-sm font-medium text-amber-700">{project.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{project.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.skills.map(s => (
                      <span key={s} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600">{s}</span>
                    ))}
                  </div>
                  <p className="mt-4 text-xs italic text-zinc-400">{project.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="border-y border-zinc-200 bg-zinc-50 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Experience</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Where I&apos;ve Worked</h2>
            <div className="mt-10 space-y-8">
              {[
                { role: "Project Manager & UX Designer", company: "Gcontent", period: "2021–2023", highlights: ["Managed end-to-end digital projects, ensuring delivery on time and within scope", "Designed user-friendly interfaces based on research, wireframes, and usability testing", "Collaborated with developers, stakeholders, and content teams to turn requirements into practical solutions", "Tracked project progress and improved workflows using Agile principles"] },
                { role: "Startup Founder & UI/UX Designer", company: "Bazban", period: "2019–2020", highlights: ["Founded and grew startup from idea to launch", "Shaped product vision, brand, and user experience", "Designed intuitive interfaces using user research, wireframes, and prototypes", "Gathered user feedback and improved usability, performance, and satisfaction"] },
              ].map((job) => (
                <div key={job.company} className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-zinc-900">{job.role}</h3>
                    <span className="text-xs text-zinc-400">{job.period}</span>
                  </div>
                  <p className="text-sm font-medium text-amber-700">{job.company}</p>
                  <ul className="mt-4 list-inside list-disc space-y-1.5 text-sm text-zinc-600">
                    {job.highlights.map(h => <li key={h}>{h}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Certifications</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Credentials</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { name: "Google UX Design Professional Certificate", issuer: "Coursera", year: "2025", detail: "Skills: User-centered design, UX research, wireframing, prototyping, Figma" },
                { name: "Diploma in User Experience Design", issuer: "UserHub, Dhaka", year: "2021", detail: "Six-month advanced program in human-centered UX design, usability evaluation, and research-driven projects" },
              ].map((cert) => (
                <div key={cert.name} className="rounded-xl border border-zinc-200 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-zinc-900">{cert.name}</h3>
                    <span className="text-xs text-zinc-400">{cert.year}</span>
                  </div>
                  <p className="text-sm text-amber-700">{cert.issuer}</p>
                  <p className="mt-2 text-xs text-zinc-500">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="border-y border-zinc-200 bg-zinc-50 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Education</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Academic Background</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { degree: "B.Sc. Computer Science & Engineering", school: "Sylhet International University", note: "Completed coursework · 2020" },
                { degree: "Higher Secondary Certificate", school: "Dakshin Surma Govt. College", note: "Science · GPA 3.93 · 2015" },
                { degree: "Secondary School Certificate", school: "Rebati Romon High School", note: "Science · GPA 5.00 · 2013" },
              ].map((edu) => (
                <div key={edu.degree} className="rounded-xl border border-zinc-200 bg-white p-5">
                  <GraduationCap className="h-5 w-5 text-amber-600" />
                  <h3 className="mt-2 font-semibold text-zinc-900 text-sm">{edu.degree}</h3>
                  <p className="text-xs text-zinc-500">{edu.school}</p>
                  <p className="mt-1 text-xs text-zinc-400">{edu.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Skills</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Tools & Expertise</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <div key={s.category} className="rounded-xl border border-zinc-200 bg-white p-5">
                  <div className="flex items-center gap-2">
                    <s.icon className="h-4 w-4 text-amber-600" />
                    <h3 className="text-sm font-semibold text-zinc-900">{s.category}</h3>
                  </div>
                  <p className="mt-2 text-xs text-zinc-500">{s.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-zinc-200 bg-zinc-50 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">About</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Who I Am</h2>
            <div className="mt-6 max-w-3xl space-y-4 text-zinc-600 leading-relaxed">
              <p>I am a Project Manager and UX/UI Designer with a Computer Science background and real-world experience building digital products from start to finish. I combine technical understanding with user-centered design thinking to create products that work for both users and businesses.</p>
              <p>After founding and growing a startup from idea to launch, I understand what it takes to turn a concept into a real, working product. My experience spans user research, interface design, prototyping, project management, and cross-team collaboration.</p>
              <p>I am based in Sylhet, Bangladesh, and work with clients worldwide. I am available for freelance projects, remote opportunities, and team collaborations.</p>
            </div>
          </div>
        </section>

        {/* Why Work With Me */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Why Work With Me</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Reasons to Hire Me</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Layers, title: "Design + Delivery", desc: "I understand both the creative and execution sides of digital products." },
                { icon: Users, title: "Cross-functional", desc: "I communicate effectively with technical and non-technical teams." },
                { icon: Target, title: "User-Centered", desc: "Every design decision is grounded in user needs and business goals." },
                { icon: Rocket, title: "Startup Mindset", desc: "Founded a startup; I understand speed, iteration, and resource constraints." },
                { icon: Shield, title: "Reliable", desc: "I deliver on time, keep stakeholders informed, and manage projects properly." },
                { icon: Globe, title: "Remote-Ready", desc: "Comfortable working across time zones with international clients." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                    <item.icon className="h-5 w-5 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-zinc-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-zinc-200 bg-zinc-50 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">FAQ</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Common Questions</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group rounded-xl border border-zinc-200 bg-white">
                  <summary className="flex cursor-pointer items-center justify-between p-5 font-semibold text-zinc-900 group-open:text-amber-700">
                    {faq.q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400 transition group-open:rotate-180" />
                  </summary>
                  <p className="border-t border-zinc-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-zinc-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-600">Contact</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Let&apos;s Discuss Your Project</h2>
            <p className="mt-4 max-w-2xl text-zinc-600">Whether you need a website, a product redesign, or help planning your startup MVP, I am ready to help.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-zinc-900">Contact Details</h3>
                <div className="mt-4 space-y-4">
                  <a href="mailto:MAHBUBULALAMJAHANGIR@icloud.com" className="flex items-center gap-3 text-sm text-zinc-700 transition hover:text-amber-600">
                    <Mail className="h-4 w-4 text-zinc-400" />
                    MAHBUBULALAMJAHANGIR@icloud.com
                  </a>
                  <a href="tel:+8801722189386" className="flex items-center gap-3 text-sm text-zinc-700 transition hover:text-amber-600">
                    <Phone className="h-4 w-4 text-zinc-400" />
                    +8801722189386
                  </a>
                  <div className="flex items-center gap-3 text-sm text-zinc-500">
                    <MapPin className="h-4 w-4 text-zinc-400" />
                    Kandigram, Muglabazar, Sylhet, Bangladesh
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href="mailto:MAHBUBULALAMJAHANGIR@icloud.com" className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800">
                    <Mail className="h-3.5 w-3.5" /> Email Me
                  </a>
                  <a href="tel:+8801722189386" className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50">
                    <Phone className="h-3.5 w-3.5" /> Call Me
                  </a>
                </div>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
                <h3 className="text-lg font-semibold text-zinc-900">Availability</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  I am available for freelance web design, UX/UI design, product strategy, and project management work. Remote collaboration with clients worldwide. 
                </p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-600">
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-amber-500" /> Freelance projects</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-amber-500" /> Remote opportunities</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-amber-500" /> Startup collaborations</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-amber-500" /> Contract work</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-900 py-12 text-zinc-400 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-semibold text-white">Mahbubul Alam Jahangir</h3>
              <p className="mt-2 text-sm">UX/UI Designer & Digital Product Builder</p>
              <p className="mt-1 text-xs text-zinc-500">Based in Sylhet, Bangladesh</p>
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Services</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li>Website Design</li>
                <li>UX/UI Design</li>
                <li>Landing Pages</li>
                <li>Startup MVP Planning</li>
                <li>Project Management</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Contact</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li>MAHBUBULALAMJAHANGIR@icloud.com</li>
                <li>+8801722189386</li>
                <li>Sylhet, Bangladesh</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-xs text-zinc-500">
            <p>© 2026 Mahbubul Alam Jahangir. All rights reserved.</p>
            <p className="mt-1">UX/UI Designer, Web Designer, and Digital Product Builder based in Sylhet, Bangladesh.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
