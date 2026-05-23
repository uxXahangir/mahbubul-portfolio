export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Mahbubul Alam Jahangir",
        jobTitle: "UX/UI Designer, Web Designer, Project Manager",
        url: "https://mahbubulalamjahangir.com",
        email: "MAHBUBULALAMJAHANGIR@icloud.com",
        telephone: "+8801722189386",
        address: { "@type": "PostalAddress", addressLocality: "Kandigram, Muglabazar, Sylhet", addressCountry: "BD" },
        knowsLanguage: ["Bangla", "Hindi", "English"],
        hasCredential: [
          { "@type": "EducationalOccupationalCredential", name: "Google UX Design Professional Certificate", recognizedBy: { "@type": "Organization", name: "Coursera" } },
          { "@type": "EducationalOccupationalCredential", name: "Diploma in User Experience Design", recognizedBy: { "@type": "Organization", name: "UserHub, Dhaka" } },
        ],
      },
      {
        "@type": "WebSite",
        name: "Mahbubul Alam Jahangir Portfolio",
        url: "https://mahbubulalamjahangir.com",
        description: "Portfolio website of Mahbubul Alam Jahangir - UX/UI Designer, Web Designer, and Digital Product Builder.",
      },
      {
        "@type": "ItemList",
        itemListElement: [
          { "@type": "Service", name: "Website Design & Redesign", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
          { "@type": "Service", name: "UX/UI Design", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
          { "@type": "Service", name: "Landing Page Design", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
          { "@type": "Service", name: "Product Strategy", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
          { "@type": "Service", name: "Wireframing & Prototyping", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
          { "@type": "Service", name: "Startup MVP Planning", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
          { "@type": "Service", name: "Project Management for Digital Products", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
          { "@type": "Service", name: "WordPress/Webflow Support", provider: { "@type": "Person", name: "Mahbubul Alam Jahangir" } },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Who is Mahbubul Alam Jahangir?", acceptedAnswer: { "@type": "Answer", text: "Mahbubul Alam Jahangir is a UX/UI Designer, Web Designer, and Project Manager with a Computer Science background, based in Sylhet, Bangladesh." } },
          { "@type": "Question", name: "What services do you offer?", acceptedAnswer: { "@type": "Answer", text: "Website Design, UX/UI Design, Landing Page Design, Product Strategy, Wireframing & Prototyping, Startup MVP Planning, Project Management, and WordPress/Webflow Support." } },
          { "@type": "Question", name: "Do you design websites for small businesses?", acceptedAnswer: { "@type": "Answer", text: "Yes, I work with small businesses, startups, and growing companies to create professional websites." } },
          { "@type": "Question", name: "Do you work with startups?", acceptedAnswer: { "@type": "Answer", text: "Yes, I have startup founder experience and specialize in helping startups with MVP planning and product design." } },
          { "@type": "Question", name: "Can you manage digital product projects?", acceptedAnswer: { "@type": "Answer", text: "Yes, I have experience managing end-to-end digital projects using Agile principles." } },
          { "@type": "Question", name: "What tools do you use?", acceptedAnswer: { "@type": "Answer", text: "Figma for design, WordPress and Webflow for development, Trello and Jira for project management." } },
          { "@type": "Question", name: "Are you available for remote work?", acceptedAnswer: { "@type": "Answer", text: "Yes, I work with clients worldwide and am comfortable with remote collaboration." } },
          { "@type": "Question", name: "How can I contact you?", acceptedAnswer: { "@type": "Answer", text: "Email MAHBUBULALAMJAHANGIR@icloud.com or call +8801722189386. Based in Sylhet, Bangladesh." } },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
