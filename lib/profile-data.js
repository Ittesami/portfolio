// Default site content. Used as-is until MongoDB is connected; after that, a
// document in the `profile` collection with _id "main" overrides any of these keys.
// `npm run seed` writes this object to the database as a starting point.
//
// Empty strings / empty arrays are hidden on the page.
// Photos and the avatar come from public/photos automatically (see lib/photos.js),
// so you don't need to list them here.

export const profile = {
  name: "Ittehad Rahman",
  role: "AI engineer · Data analyst · Full stack developer",
  email: "mohammadittehad@gmail.com",
  location: "Bristol, UK",
  hometown: "Dhaka, Bangladesh",
  lead: "Software engineer and business intelligence analyst. I build SQL-driven dashboards in Metabase and Power BI, and ship full-stack systems in React, Next.js, Node.js and Go for healthcare and manufacturing clients.",
  links: {
    cv: "/cv/Ittehad-Rahman-CV.pdf",
    profiles: [
      { label: "GitHub", href: "https://github.com/Ittesami", icon: "code" },
      { label: "GitHub", note: "Educational", href: "https://github.com/ittehadrahman", icon: "code" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ittehad-rahman-2a18741a6/", icon: "briefcase" },
      { label: "LeetCode", note: "Just started", href: "https://leetcode.com/u/9WRDOExYsP/", icon: "target" },
    ],
  },
  studying: {
    degree: "MSc Artificial Intelligence",
    school: "Brunel University London",
    until: "May 2027",
  },
  experience: [
    {
      title: "Business Intelligence Analyst",
      short: "Metabase and Power BI dashboards and SQL analysis for a CFD brokerage.",
      org: "NEXT Ventures (FNmarkets), Dhaka",
      tag: "Apr 2026 – Jul 2026",
      summary:
        "Built and maintained Metabase and Power BI dashboards tracking trader lifecycle KPIs for a CFD brokerage. Wrote SQL to extract, clean and reconcile large volumes of customer and trading data, and presented acquisition-to-retention funnel (AARRR) findings to non-technical stakeholders.",
    },
    {
      title: "Full Stack Developer",
      org: "Al Bayt Hospital Management System",
      short: "Building a private hospital management system, plus the hospital's website.",
      tag: "Sep 2025 – Present",
      summary:
        "Architecting a multi-tenant hospital management system in Next.js and MongoDB as a private project, with role-based access, offline and online sync, and pharmacy, pathology and billing modules. Built the pharmacy backend in Go. Also built the hospital's public website.",
    },
    {
      title: "Full Stack Developer",
      org: "Kernel Technologies, Dhaka",
      short: "Built and maintained business applications in a small, fast-moving team.",
      tag: "Jan 2025 – Aug 2025",
      summary: "Built and maintained business applications as part of a small, deadline-driven team.",
    },
    {
      title: "Project Manager",
      org: "Labaid Hospitals and Diagnostics, Dhaka",
      short: "Brought a stalled website translation and localisation project back on track.",
      tag: "Nov 2024 – Dec 2024",
      summary:
        "Brought in to restart a translation and localisation project for an existing web platform that had stalled over technical problems and budget concerns. Assessed the technical and financial issues, rescoped the work for better value, set up quality checks for translation accuracy, and acted as the link between the developers and senior management, turning technical problems into clear business decisions.",
    },
    {
      title: "Full Stack Developer Intern",
      org: "Singularity Limited, Dhaka",
      short: "MERN-stack systems for healthcare and manufacturing clients.",
      tag: "Jun 2024 – Sep 2024",
      summary:
        "Delivered MERN-stack web systems for healthcare and manufacturing clients, including billing and records modules. Gathered requirements directly from clients, wrote user documentation and trained staff on the new systems.",
    },
    {
      title: "Math and Science Tutor",
      org: "Noor Tutor",
      short: "Teaching maths and science online to students in the US.",
      tag: "Dec 2025 – Present",
      summary:
        "Teaching US-based students online, building strong fundamentals for further study and giving each student individual attention.",
    },
    {
      title: "Private Tutor",
      org: "Self-employed",
      short: "O and A Level Maths, Physics, Chemistry and CS, now through Study With Sami.",
      tag: "2020 – Present",
      summary:
        "Teaching O Level Maths, Physics, Chemistry and Computer Science, and A Level Maths, Physics and Further Maths. My classes now run through Study With Sami, the platform I built for them.",
    },
  ],
  projects: [
    {
      slug: "daily",
      name: "Daily",
      short: "A free app for your whole day: prayers, to-dos, food, workouts, sleep and study, with friends and shared lists.",
      kind: "Live app",
      featured: true,
      summary:
        "Daily brings to-dos, prayer times, workouts, meals, sleep and study together in one app, so you can plan the day and stay on top of salah without juggling five apps. Each person signs in and sees only their own logs; friends can share to-do lists and study together. It installs on Android, iPhone and computers, and there is a read-only demo you can try without signing up.",
      stack: ["Next.js 16", "React 19", "MongoDB", "Web Push", "PWA", "Vercel"],
      link: "https://daily-ten-chi.vercel.app/",
      repo: "",
      caseStudy: {
        problem:
          "I tracked prayers, training, food and study in my own private dashboard, and friends wanted the same. Most apps cover only one of these, and none plan a day around the five prayers.",
        approach:
          "Rebuilt my private tracker as a multi-user Next.js and MongoDB app. Every API route is scoped to the signed-in person, so no one can read another's records. Prayer times come from each person's location, with push reminders before each prayer. Food and sleep targets are calculated from height, weight and goal, and a weekly training plan can be written by any AI chat from an exported file and checked before it is saved. Friends can share to-do lists and form study groups, and a shared demo account rebuilds its sample data each day.",
        outcome: "Live and free, installable as a phone app, with a read-only demo that shows every page with sample data.",
      },
      // Screenshots: phone ones show as a row of phones, desktop ones as browser windows.
      shots: [
        { src: "/projects/daily/home.webp", device: "phone", alt: "Home: today's tasks, calories, protein and sleep at a glance" },
        { src: "/projects/daily/prayers.webp", device: "phone", alt: "Prayers: today's times and marking each one on time, late or missed" },
        { src: "/projects/daily/fitness.webp", device: "phone", alt: "Fitness: this week's training plan" },
        { src: "/projects/daily/todos.webp", device: "phone", alt: "To-do: today's tasks and progress" },
        { src: "/projects/daily/progress.webp", device: "phone", alt: "Monthly progress: what to work on, with food averages" },
        { src: "/projects/daily/intro.webp", device: "phone", alt: "Front page for new visitors, with the demo" },
      ],
    },
    {
      slug: "study-with-sami",
      name: "Study With Sami",
      short: "My tutoring platform for O & A Level Maths and Computer Science: bookings, payments, live classes and a parent portal.",
      kind: "Live platform",
      featured: true,
      summary:
        "My own tutoring platform for Cambridge O & A Level Mathematics and Computer Science. Students sign up, book a free class and pay; I verify payments and teach live small-group classes on Google Meet; parents get their own login to follow attendance, marks and progress.",
      stack: ["Next.js 16", "TypeScript", "MongoDB", "Tailwind CSS", "Argon2", "Resend", "Vercel"],
      link: "https://study-with-sami.vercel.app/",
      repo: "",
      caseStudy: {
        problem:
          "Teaching students across Bangladesh as a one-person business means handling sign-ups, per-class payments by bKash or bank transfer, class schedules, study materials and updates for parents, all at once.",
        approach:
          "Built a full-stack Next.js and TypeScript app on MongoDB. Student and parent accounts use Argon2id password hashing and database-backed sessions. Enrolment checks each payment by its transaction ID, and billing is per class, monthly. Courses come with chapter notes, topic Q&A, topic exams and mock papers, with maths rendered by KaTeX. Separate live, preview and development databases keep real student data safe while I build.",
        outcome:
          "Live, teaching O Level Computer Science (CIE 2210) and A Level Mathematics (CIE 9709), with a free first class for every new student.",
      },
      shots: [
        { src: "/projects/study-with-sami/home.webp", device: "desktop", alt: "Home page: live CIE Maths and Computer Science classes" },
        { src: "/projects/study-with-sami/courses.webp", device: "desktop", alt: "Courses and fees" },
        { src: "/projects/study-with-sami/course.webp", device: "desktop", alt: "A course page: what it covers and what's included" },
        { src: "/projects/study-with-sami/about.webp", device: "desktop", alt: "About the teacher" },
        { src: "/projects/study-with-sami/faq.webp", device: "desktop", alt: "Frequently asked questions" },
        { src: "/projects/study-with-sami/phone.webp", device: "phone", alt: "Home page on a phone" },
      ],
    },
    {
      slug: "al-bayt-hms",
      name: "Al Bayt HMS",
      short: "A private hospital management system with offline sync, pharmacy, pathology and billing.",
      kind: "Private · In progress",
      summary:
        "A hospital management system I'm building for Al Bayt Hospital: multi-tenant, with offline and online sync, role-based access, and pharmacy, pathology and billing modules.",
      stack: ["Next.js", "MongoDB", "Go", "RBAC", "Offline sync"],
      link: "",
      repo: "",
      caseStudy: {
        problem:
          "A hospital needs reception, pharmacy, pathology and billing working from the same records, and it can't stop working when the internet drops.",
        approach:
          "Next.js and MongoDB with role-based access, so each department sees only what it needs. Changes made offline are kept locally and synced once the connection is back. The data model is multi-tenant, so one deployment can serve more than one facility, and the pharmacy runs on its own Go backend.",
        outcome: "In active development as a private project for Al Bayt Hospital, so the system and code aren't public.",
      },
    },
    {
      slug: "al-bayt-hospital-website",
      name: "Al Bayt Hospital website",
      short: "Bilingual hospital website with services, a doctors directory and a staff admin panel.",
      kind: "Live website",
      summary:
        "The public website for Al Bayt Hospital in Jatrabari, Dhaka, in Bengali and English: emergency, pathology and ultrasound services, a directory of specialist doctors and appointment requests, with an admin panel for staff to manage the doctors.",
      stack: ["Next.js", "MongoDB", "JWT auth", "Bengali / English"],
      link: "https://www.albaythospital.com/",
      repo: "",
      shots: [
        { src: "/projects/al-bayt-hospital-website/home.webp", device: "desktop", alt: "Home page in English" },
        { src: "/projects/al-bayt-hospital-website/services.webp", device: "desktop", alt: "Services, in Bengali" },
        { src: "/projects/al-bayt-hospital-website/doctors.webp", device: "desktop", alt: "Specialist doctors directory" },
      ],
    },
    {
      slug: "dr-farida-khan",
      name: "Dr. Farida Khan",
      short: "Practice website for a gynaecologist, with her services and online appointment booking.",
      kind: "Live website",
      summary:
        "Practice website for Dr. Farida Khan, gynaecologist and obstetrician: her credentials, 15 services, chamber hours at Al Bayt Hospital and online appointment booking, in English and Bengali.",
      stack: ["Appointment booking", "Bengali / English", "Responsive"],
      link: "https://drfaridakhan.com/",
      repo: "",
      shots: [
        { src: "/projects/dr-farida-khan/home.webp", device: "desktop", alt: "Home page" },
        { src: "/projects/dr-farida-khan/services.webp", device: "desktop", alt: "Services" },
        { src: "/projects/dr-farida-khan/appointment.webp", device: "desktop", alt: "Online appointment booking" },
      ],
    },
    {
      slug: "llm-code-review",
      name: "LLMs for code review",
      short: "My thesis: benchmarking GPT-4, LLaMA and CodeLLaMA on automated code review.",
      kind: "Thesis · A+",
      summary: "Undergraduate thesis at IUT benchmarking GPT-4, LLaMA and CodeLLaMA on automated code review.",
      stack: ["GPT-4", "LLaMA", "CodeLLaMA", "Evaluation"],
      link: "",
      repo: "",
      caseStudy: {
        problem: "Code review is slow and inconsistent. Can large language models take on part of it, and which ones do it best?",
        approach: "Benchmarked GPT-4, LLaMA and CodeLLaMA on automated code review tasks and compared the quality of their reviews.",
        outcome: "Graded A+ at the Islamic University of Technology.",
      },
    },
  ],
  education: [
    {
      degree: "MSc Artificial Intelligence",
      meta: "Brunel University London · 2026 to present",
      note: "Awarded the Vice-Chancellor's Postgraduate International Excellence Award.",
      // Compulsory modules from brunel.ac.uk/study/courses/artificial-intelligence-msc
      modules: [
        "Artificial Intelligence",
        "Machine Learning",
        "Deep Learning",
        "Modern Data",
        "Quantitative Data Analysis",
        "Data Visualisation",
        "Ethics and Governance of Digital Systems",
        "Research Project Management",
      ],
    },
    {
      degree: "BSc Software Engineering",
      meta: "Islamic University of Technology, Bangladesh · CGPA 3.75 / 4.00",
      note: "Thesis (A+): benchmarked GPT-4, LLaMA and CodeLLaMA for automated code review.",
      modules: [
        "Web Development",
        "Database Management Systems",
        "Server Programming",
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Software Quality Assurance",
        "Cloud Development",
      ],
    },
    {
      degree: "A Levels and O Levels",
      meta: "Sunnydale School · A Levels 2020 · O Levels 2018",
      note: "A Levels: 3 A* and an A. O Levels: 6 A* and 3 A.",
      results: [
        {
          title: "A Levels · 2020",
          grades: [
            { subject: "Mathematics", grade: "A*" },
            { subject: "Further Mathematics", grade: "A" },
            { subject: "Physics", grade: "A*" },
            { subject: "Chemistry", grade: "A*" },
          ],
        },
        {
          title: "O Levels · 2018",
          grades: [
            { subject: "English", grade: "A" },
            { subject: "Mathematics D", grade: "A*" },
            { subject: "Additional Mathematics", grade: "A*" },
            { subject: "Bangla", grade: "A" },
            { subject: "Bangladesh Studies", grade: "A*" },
            { subject: "Accounting", grade: "A*" },
            { subject: "Physics", grade: "A*" },
            { subject: "Chemistry", grade: "A*" },
            { subject: "Biology", grade: "A" },
          ],
        },
      ],
    },
  ],
  skills: [
    "SQL", "Power BI", "Metabase", "Excel", "KPI and funnel analysis", "Python", "JavaScript",
    "TypeScript", "Go", "React", "Next.js", "Node.js", "Express", "REST APIs", "PostgreSQL",
    "MongoDB", "Git", "LLM APIs",
  ],
  interests: {
    photography:
      "I shoot whatever catches the light: streets, coastlines, people. It trains the same eye for detail I use in code.",
    travel: "From Dhaka to Bristol, with a few stops on the way.",
    places: ["Nepal", "Thailand", "Maldives", "Dubai", "Saudi Arabia", "United Kingdom"],
    tableTennis:
      "Captain of my school team, then captain at IUT during my bachelor's, and now a member of the club at Brunel. Always up for watching a big match too.",
  },
  // Travel map. ISO 3166-1 numeric country codes (see lib/world.js COUNTRIES).
  // Countries of your travel albums are added to the map automatically.
  travel: {
    home: "050", // Bangladesh
    visited: ["826", "524", "764", "462", "784", "682"], // UK, Nepal, Thailand, Maldives, UAE, Saudi Arabia
    intro: "From Dhaka to Bristol, with a few stops on the way. Each album is one trip: where I went, what it was like, and the photos.",
  },
};
