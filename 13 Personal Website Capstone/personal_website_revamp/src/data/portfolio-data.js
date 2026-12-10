export const portfolioData = {
  personal: {
    name: "Nasywa Azizah",
    email: "nasywaazizah01@gmail.com",
    github: "https://github.com/nasywarc",
    introduction:
      "Computer Engineering Graduate who aspiring web developer, building responsive, user-friendly experiences from a growing foundation in code.",
    about: [
      "I am currently on a journey to become a professional web developer. Through courses and small projects, I have been learning different aspects of web development and how thoughtful interfaces are put together.",
      "My foundation includes HTML, CSS, and Bootstrap. I am now preparing to go deeper into JavaScript and popular frameworks while also expanding my Python knowledge.",
    ],
  },

  // for adding /assets/my-cv.pdf
  resume: {
    url: "",
    label: "Download CV",
  },

  quickFacts: [
    { value: "B.Eng.", label: "Computer Engineering" },
    { value: "3", label: "Core web skills" },
    { value: "∞", label: "Curiosity to learn" },
  ],

  skills: [
    { name: "HTML", category: "Structure", level: "Foundation", icon: "</>" },
    { name: "CSS", category: "Styling", level: "Foundation", icon: "#" },
    {
      name: "Bootstrap",
      category: "Responsive UI",
      level: "Foundation",
      icon: "B",
    },
    { name: "Python", category: "Programming", level: "Learning", icon: "Py" },
    { name: "Pandas", category: "Data library", level: "Learning", icon: "Pd" },
    { name: "NumPy", category: "Data library", level: "Learning", icon: "Np" },
  ],

  education: [
    {
      title: "Computer Engineering",
      organization: "Brawijaya University",
      period: "University",
      image: "/assets/college-2.jpeg",
      description:
        "Graduate as Bachelor of Engineering with coursework covering programming, embedded systems, Internet of Things (IoT), and Machine Learning.",
    },
    {
      title: "Senior High School",
      organization: "Madrasah Aliyah Pembangunan",
      period: "Secondary education",
      image: "/assets/shs.jpg",
      description:
        "Focused on academic achievement, critical thinking, personal development, collaborative learning, and independent study.",
    },
    {
      title: "Junior High School",
      organization: "Azhari Islamic School",
      period: "Foundational education",
      image: "/assets/jhs.jpeg",
      description:
        "Studied in an Islamic-based environment centered on academic development, character building, and religious values.",
    },
  ],

  experiences: [
    {
      title: "Editorial Team Coordinator",
      organization: "Volunteer Corps",
      period: "Present",
      description:
        "Coordinate editors who revise and refine magazine content from the writing and layout teams, working collaboratively to maintain publication quality.",
    },
    {
      title: "Database Course Project",
      organization: "2nd Term · Group project",
      period: "Academic project",
      description:
        "Designed the user interface and helped implement the group's database output as a website for a course project.",
    },
    {
      title: "Python Programming Bootcamp",
      organization: "Ongoing learning",
      period: "Present",
      description:
        "Strengthening Python fundamentals including data structures, algorithms, object-oriented programming, Pandas, and NumPy.",
    },
  ],

  projects: [
    {
      number: "01",
      title: "Database Course Website",
      description:
        "A collaborative course project that applies a database through a website interface. My contribution focused on UI design and implementing the database output on the web.",
      tags: ["HTML", "CSS", "Database"],
      image: "/assets/program.png",
      sourceUrl: "",
      liveUrl: "",
      placeholder: "Add repository and live-demo links when available.",
    },
    {
      number: "02",
      title: "Next Project",
      description:
        "Reserved for a future project. Replace this card with a real project title, factual description, technologies, screenshot, and links.",
      tags: ["PLACEHOLDER"],
      image: "",
      sourceUrl: "",
      liveUrl: "",
      placeholder: "Complete this project entry in src/data/portfolio-data.js.",
    },
  ],

  socialLinks: [
    { label: "GitHub", url: "https://github.com/nasywarc" },
    { label: "Email", url: "mailto:nasywaazizah01@gmail.com" },
  ],
};
