/**
 * Centralized editable portfolio content for Emma Folarin.
 * Update any field below (e.g. add your email or live URLs) and the entire site updates automatically.
 */

window.PORTFOLIO_DATA = {
  meta: {
    title: "Emma Folarin — Python Developer & Aspiring AI/ML Engineer",
    description:
      "Portfolio of Emma Folarin, a Python developer and aspiring AI/ML engineer from Nigeria building backend systems, RAG pipelines, and clean web interfaces.",
  },

  person: {
    name: "Emma Folarin",
    monogram: "EF",
    role: "Python Developer · AI/ML",
    location: "Nigeria · Remote",
    timezone: "Africa/Lagos",
    availability:
      "Open to collaborating on interesting projects, internships, and junior backend or AI engineering roles",
    email: "", // Add your email here anytime to display a mailto link & copy button
    primaryContactLabel: "x.com/emmafolarin_",
    primaryContactCopyValue: "https://x.com/emmafolarin_",
    primaryContactHref: "https://x.com/emmafolarin_",
    github: "https://github.com/emmafolarin06-maker",
    x: "https://x.com/emmafolarin_",
    reddit: "https://www.reddit.com/u/emmafolarin/s/8bqnnToTZx",
    linkedin: "",
    portrait: "assets/emma-portrait.jpg",
    portraitAlt: "Portrait of Emma Folarin",
    heroEyebrow: "Python Developer · Aspiring AI/ML Engineer",
    heroHeadline: "Quietly compounding — code by code.",
    heroSummary:
      "I build practical backend systems, full-stack web apps, and grounded AI tools from scratch — focused on Python, clean web fundamentals, and growing steadily into machine learning engineering.",
    stats: [
      { value: "4", label: "Public GitHub repos" },
      { value: "3-dev", label: "TeachLink team build" },
      { value: "RAG", label: "Built from scratch" },
      { value: "2025", label: "Building on GitHub since" },
    ],
  },

  about: {
    lead: "I care about understanding how systems actually work under the hood — whether that means writing a vector retrieval pipeline with plain NumPy or structuring clean HTML, CSS, and JavaScript.",
    paragraphs: [
      "I'm Emma Folarin, a developer based in Nigeria focused on Python, backend development, and building towards AI/ML engineering. I enjoy turning curiosity into working software — like building a PDF Notes Q&A web app from scratch with Flask, pypdf, NumPy, and Gemini embeddings, mostly on an Android phone.",
      "Right now I'm co-building TeachLink, a tutoring marketplace and learning platform, alongside two other developers. Beyond backend frameworks like Django and Flask, I'm expanding my frontend foundations (HTML, CSS, JavaScript, Next.js) while strengthening Python OOP on the road to machine learning.",
    ],
    principles: [
      {
        index: "01",
        title: "Build from first principles",
        body: "Implementing chunking, cosine similarity, and HTTP calls directly taught me far more than wrapping a black-box framework.",
      },
      {
        index: "02",
        title: "Keep solutions grounded",
        body: "Whether grounding an LLM strictly in uploaded notes or validating user forms clearly, exact rules belong in code.",
      },
      {
        index: "03",
        title: "Ship with what you have",
        body: "Constraints sharpen focus. Building and deploying real apps from a phone proved progress matters more than perfect gear.",
      },
    ],
  },

  projects: [
    {
      id: "notes-qa",
      index: "01",
      title: "Ask Your Notes",
      subtitle: "PDF Notes Q&A web app with a custom RAG pipeline",
      year: "2026",
      category: "AI & Python",
      role: "Creator & Solo Builder",
      duration: "Dec 2026",
      image: "assets/project-tracebox.jpg",
      imageAlt: "Smoked glass nodes linked by warm amber fibers representing the notes-qa RAG pipeline",
      previewImage: "assets/notes-qa-real.png",
      previewCaption: "Live mobile view of notes-qa.onrender.com answering strictly from uploaded PDF notes.",
      summary:
        "A Python & Flask web app where you upload a PDF of your notes and ask questions about it. Answers come strictly from your notes — if the answer isn't there, it says so.",
      tags: ["Python", "Flask", "NumPy", "Gemini API", "pypdf"],
      metrics: [
        { value: "5-step", label: "Custom RAG pipeline" },
        { value: "15", label: "Isolated user sessions" },
        { value: "urllib", label: "Zero heavy AI SDK" },
      ],
      links: {
        live: "https://notes-qa.onrender.com/",
        repo: "https://github.com/emmafolarin06-maker/notes-qa",
      },
      caseStudy: {
        problem:
          "Generic chat models happily invent answers when studying from personal lecture notes. I wanted a focused tool that answers strictly from an uploaded PDF and honestly says when something isn't covered.",
        architecture:
          "Implemented a modular five-stage RAG pipeline in `notes_qa.py` (`Chunker`, `GeminiEmbedder`, `VectorRetriever`, `GeminiAnswerer`, `NotesQA`) served by Flask and `gunicorn` on Render. Text is extracted with `pypdf`, split into overlapping whole-word chunks, embedded via plain `urllib` HTTP calls to the Gemini API, ranked by cosine similarity with `numpy`, and passed to a tightly grounded generation prompt.",
        outcome:
          "Deployed live on Render (password-protected to preserve free API quota) with per-visitor in-memory isolation for up to 15 concurrent visitors. Built mostly on an Android phone as a hands-on AI learning milestone.",
        highlights: [
          "Overlapping word-boundary chunking preserving context across splits",
          "Semantic retrieval via Gemini embeddings and NumPy cosine similarity",
          "Direct `urllib` API integration with retries and fallbacks — no bloated SDKs",
          "Secrets managed via environment variables (`GEMINI_API_KEY`, `APP_PASSWORD`, `SECRET_KEY`)",
        ],
      },
    },
    {
      id: "teachlink",
      index: "02",
      title: "TeachLink",
      subtitle: "Tutoring marketplace & collaborative learning platform",
      year: "2026",
      category: "Full-Stack",
      role: "Co-Builder (Team of 3)",
      duration: "In progress",
      image: "assets/project-teachlink.jpg",
      imageAlt: "Two matte obsidian arched tablets linked by a warm brushed brass bridge representing TeachLink",
      summary:
        "Currently building a tutoring marketplace and learning platform with a team of three developers — connecting learners with tutors in a focused, reliable experience.",
      tags: ["Python", "Django", "Next.js", "HTML", "CSS", "JavaScript"],
      metrics: [
        { value: "3 devs", label: "Collaborative team" },
        { value: "Active", label: "Current main build" },
        { value: "Full-stack", label: "Backend & web" },
      ],
      links: {
        live: "",
        repo: "https://github.com/emmafolarin06-maker",
      },
      caseStudy: {
        problem:
          "Learners often struggle to discover trustworthy tutors and manage structured learning sessions in one place, while tutors need a straightforward workflow to reach students.",
        architecture:
          "Collaborating closely with two other developers using Git and GitHub workflows to split backend API design, data modeling, and responsive frontend experiences across a modern Python and web stack.",
        outcome:
          "Actively under development. Serving as my primary collaborative engineering project for practicing teamwork, clean architecture, code review, and full-stack product thinking.",
        highlights: [
          "Cross-functional team collaboration across three developers",
          "Designing clean separation between platform backend and frontend UI",
          "Focusing on responsive, accessible workflows for learners and tutors",
          "Iterating in small, shippable milestones using Git branching workflows",
        ],
      },
    },
    {
      id: "booknest-library",
      index: "03",
      title: "Booknest Library",
      subtitle: "Library resource catalog & membership request portal",
      year: "2026",
      category: "Backend & Web",
      role: "Developer",
      duration: "Dec 2026",
      image: "assets/project-clearledger.jpg",
      imageAlt: "Precisely stacked matte dark aluminum blocks with brass inlays representing Booknest Library",
      summary:
        "A web platform where visitors can explore library resources, browse available books, and submit requests for membership or book borrowing.",
      tags: ["PHP", "CSS", "HTML"],
      metrics: [
        { value: "PHP", label: "Shared templates" },
        { value: "CSS", label: "Custom styling" },
        { value: "Public", label: "Open repository" },
      ],
      links: {
        live: "",
        repo: "https://github.com/emmafolarin06-maker/Booknest-Library",
      },
      caseStudy: {
        problem:
          "Readers visiting a local or community library need a clear, approachable site to check what books exist and quickly request membership without friction.",
        architecture:
          "Structured with reusable PHP layout partials (`includes/header.php` and `includes/footer.php`) for maintainable navigation and consistent styling via a dedicated custom stylesheet (`css/style.css`).",
        outcome:
          "Clean multi-page foundation published on GitHub, making it straightforward to extend with catalog search, dynamic inventory, and request persistence.",
        highlights: [
          "Modular PHP include partials eliminating duplicated layout markup",
          "Dedicated custom CSS styling tailored to reading and catalog browsing",
          "Clear entry points for exploring books and requesting membership",
          "Lightweight footprint with zero unnecessary frontend bloat",
        ],
      },
    },
    {
      id: "funaab-registration",
      index: "04",
      title: "FUNAAB Student Registration",
      subtitle: "Fresh students portal — account activation & registration UI",
      year: "2026",
      category: "Frontend",
      role: "Frontend Developer",
      duration: "Oct 2026",
      image: "assets/project-framekit.jpg",
      imageAlt: "Layered frosted smoked glass planes with brass accents representing the registration portal UI",
      summary:
        "A clean, responsive student registration and account activation portal interface built for the Federal University of Agriculture, Abeokuta and deployed on GitHub Pages.",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      metrics: [
        { value: "HTML/JS", label: "Zero frameworks" },
        { value: "Live", label: "GitHub Pages" },
        { value: "42kB+", label: "Structured markup" },
      ],
      links: {
        live: "https://emmafolarin06-maker.github.io/FUNAAB-Student-Registration/",
        repo: "https://github.com/emmafolarin06-maker/FUNAAB-Student-Registration",
      },
      caseStudy: {
        problem:
          "University onboarding portals can feel cluttered and intimidating for fresh students trying to activate their accounts and complete registration steps on mobile or desktop.",
        architecture:
          "Built entirely with vanilla HTML, CSS, and JavaScript (`index.html`, `style.css`, `script.js`), structuring clear institutional branding, form sections, and interactive client-side behavior deployed straight via GitHub Pages.",
        outcome:
          "Published as a live, fast-loading static portal demonstrating practical command of core frontend web languages without relying on external frameworks.",
        highlights: [
          "Clean institutional header and structured multi-field registration form",
          "Responsive layout designed for both phone and desktop browsers",
          "Vanilla JavaScript interactivity with zero build step required",
          "Instant public deployment hosted on GitHub Pages",
        ],
      },
    },
  ],

  experience: [
    {
      period: "2026 — Present",
      role: "Co-Builder & Backend Developer",
      company: "TeachLink",
      location: "Team of 3 · Remote",
      summary:
        "Building a tutoring marketplace and learning platform collaboratively with two other developers, working across backend logic, architecture planning, and shared web workflows.",
      tags: ["Python", "Django", "Next.js", "Git", "GitHub"],
    },
    {
      period: "Dec 2026",
      role: "Creator",
      company: "Ask Your Notes (notes-qa)",
      location: "Deployed on Render",
      summary:
        "Designed and shipped an end-to-end PDF RAG Q&A web application from scratch using Python, Flask, pypdf, NumPy, and Gemini embeddings — largely coded on an Android phone.",
      tags: ["Python", "Flask", "NumPy", "Gemini API", "Gunicorn"],
    },
    {
      period: "Oct — Dec 2026",
      role: "Web & Frontend Developer",
      company: "Independent Projects",
      location: "GitHub & GitHub Pages",
      summary:
        "Built and published Booknest Library (modular PHP & CSS) and the FUNAAB Student Registration portal (HTML, CSS, JavaScript), sharpening responsive layout and UI craft.",
      tags: ["HTML", "CSS", "JavaScript", "PHP"],
    },
    {
      period: "Nov 2025 — Present",
      role: "Self-Directed Learner",
      company: "Python → AI / ML Track",
      location: "Nigeria",
      summary:
        "Quietly compounding skills code by code: deepening Python OOP fundamentals, frontend languages, API reliability patterns, and preparing systematically for machine learning.",
      tags: ["Python OOP", "REST APIs", "Embeddings", "Machine Learning"],
    },
  ],

  skills: [
    {
      group: "Languages (Backend & Frontend)",
      items: ["Python", "HTML5", "CSS3", "JavaScript", "TypeScript", "PHP", "SQL"],
    },
    {
      group: "Frameworks & Web",
      items: ["Django", "Flask", "Next.js", "Responsive Design", "REST APIs", "Gunicorn"],
    },
    {
      group: "AI & Machine Learning",
      items: [
        "Gemini API",
        "Embeddings & RAG",
        "NumPy",
        "Cosine Similarity",
        "pypdf",
        "Python OOP (→ ML)",
      ],
    },
    {
      group: "Tools & Deployment",
      items: ["Git", "GitHub", "GitHub Pages", "Render", "VS Code", "Environment Config"],
    },
  ],

  articles: [
    {
      id: "rag-from-scratch-learnings",
      date: "Dec 2026",
      readTime: "5 min read",
      category: "AI & Python",
      title: "What I Learned Building a RAG Pipeline from Scratch",
      excerpt:
        "Practical lessons from Ask Your Notes: why chunking changes answer quality, how embeddings beat keyword search, and why exact outputs belong in code.",
      body: [
        "Building `notes-qa` without a heavy orchestration framework forced every part of retrieval-augmented generation into the open. The entire pipeline fits cleanly into five steps: extract text with `pypdf`, split into overlapping whole-word chunks, embed with Gemini, rank chunks by cosine similarity in `numpy`, and generate a grounded answer.",
        "My biggest takeaway was how much chunking choices shift answer quality. Splitting blindly mid-word or making chunks too small breaks the meaning of definitions and context across paragraphs. Overlapping chunks that respect word boundaries kept answers far more coherent.",
        "Second, embeddings genuinely match meaning where keyword search only matches exact words. Even when a question phrased a concept differently from the PDF, vector similarity consistently surfaced the right section.",
        "Finally, a clear prompt keeps a model grounded in the source text — and anything the application must say exactly (like refusing to answer or enforcing format) should come from your own code rather than hoping the model obeys.",
      ],
    },
    {
      id: "shipping-from-android",
      date: "Dec 2026",
      readTime: "4 min read",
      category: "Craft & Process",
      title: "Building Real Python Web Apps Mostly on an Android Phone",
      excerpt:
        "How tight hardware and network constraints pushed me toward minimal dependencies, plain urllib requests, and small focused modules.",
      body: [
        "Most of `notes-qa` was written and iterated on using an Android phone rather than a high-spec workstation. That constraint turned out to be surprisingly clarifying: when every extra dependency slows you down, you start asking whether you truly need it.",
        "Instead of installing massive client SDKs, I called the Gemini API directly with plain HTTP requests via Python's built-in `urllib`. That kept `requirements.txt` down to just four packages: `flask`, `gunicorn`, `numpy`, and `pypdf`.",
        "Splitting the project cleanly between `notes_qa.py` (the RAG pipeline classes) and `app.py` (the Flask web interface) made editing small files on a phone screen painless and easy to reason about.",
        "You don't need to wait for the ideal setup to build something meaningful. Quietly compounding small, working commits every week adds up faster than people expect.",
      ],
    },
    {
      id: "free-tier-reliability",
      date: "Nov 2026",
      readTime: "4 min read",
      category: "Backend Basics",
      title: "Keeping Free-Tier AI Demos Safe: Env Vars, Retries & Limits",
      excerpt:
        "Simple engineering habits that matter the moment you deploy an API-powered learning project onto the public internet.",
      body: [
        "The first time you deploy an app backed by a real AI API key, reliability and security stop being theoretical. Keys always belong in environment variables (`GEMINI_API_KEY`, `APP_PASSWORD`, `SECRET_KEY`) — never committed to GitHub.",
        "Free APIs also rate-limit and hiccup occasionally, so adding retries and clean fallbacks keeps the user experience calm instead of crashing with raw tracebacks. Protecting the live demo behind `APP_PASSWORD` also ensures free quota doesn't vanish overnight.",
        "Equally important is being honest about limits right in your README: free hosting sleeps when idle, in-memory notes reset on restart, and keeping each visitor's notes separated in memory (up to 15 concurrent sessions) avoids leaking data between users.",
      ],
    },
  ],
};
