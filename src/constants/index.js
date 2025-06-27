import {
  c,
  python,
  java,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  git,
  edunet,
  weatherpedia,
  termpw,
  payloadmaster,
  threejs,
  mhft,
  sketcher,
  mathwork,
  CompileVortex,
  eduskill,
  sql,
  mongo,
  js,
  r,
  bi
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const services = [
  { title: "jacascript", icon: js },

  { title: "react", icon: r },
  { title: "C", icon: c },
  { title: "Sql", icon: sql },
  { title: "Python", icon: python },
  { title: "Java", icon: java },
  { title: "mongodb", icon: mongo },
  { title: "powerBI", icon: bi }
];

export const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "Rect JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "git", icon: git },
];

export const experiences = [
  {
    title: "Prompt engineering",
    company_name: "Ai For Techies| Be10x",
    icon: eduskill,
    iconBg: "#161329",
    date: "may 2025 - Nov 2025",
    points: [
      "Prompt engineering has enhanced my ability to design effective AI prompts for generating accurate, context-aware responses.",
      "It has sharpened my skills in problem decomposition, critical thinking, and leveraging language models for real-world applications.",
    ],
  },
  {
    title: "MERN Stack developer",
    company_name: "skill vertex",
    icon: mathwork,
    iconBg: "#161329",
    date: "May 2024 - Sep 2024",
    points: [
      "Learning the MERN stack has equipped me with the ability to build full-stack web applications using a single language — JavaScript",
      "It has strengthened my skills in creating dynamic user interfaces, handling backend logic, and managing databases efficiently.",
    ],
  },
  {
    title: "Azure Fundamentals",
    company_name: "Microsoft",
    icon: edunet,
    iconBg: "#161329",
    date: "June 2024 - July 2024",
    points: [
      "Gaining Azure Fundamentals has provided me with a strong understanding of cloud concepts, services, and deployment models.",
      "It has enhanced my ability to work with cloud-based solutions, manage resources, and ensure security in Microsoft Azure environments.",
    ],
  },
];

export const projects = [
  {
    name: "WeatherPedia",
    description:
      "Web-based platform that allows users to access weather information for their location by entering it in the search field",
    tags: [
      { name: "Javascript", color: "blue-text-gradient" },
      { name: "HTML", color: "green-text-gradient" },
      { name: "bootstrap 5.3.0", color: "pink-text-gradient" },
      { name: "Weather API by API Ninjas", color: "yellow-text-gradient" },
    ],
    image: weatherpedia,
    source_code_link: "https://github.com/Ysrikrishna/weatherapp.git",
  },
  {
    name: "calendar website",
    description:
      "A simple calendar website that allows users to view and manage their schedules, events, and appointments.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "css", color: "green-text-gradient" },
      { name: "Javascript", color: "pink-text-gradient" },
    ],
    image: termpw,
    source_code_link: "https://github.com/Ysrikrishna/sub-projects.git",
  },
  {
    name: "TextUtils",
    description:
      "A web application that allows users to manipulate and analyze text, providing features like word count, character count, and text transformations.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "Javascript", color: "pink-text-gradient" },
      { name: "React", color: "yellow-text-gradient" },
      { name: "Bootstrap", color: "purple-text-gradient" },
    ],
    image: mhft,
    source_code_link:
      "https://github.com/Ysrikrishna/TextUtils.git",
  },
  {
    name: "newsMonkey",
    description:
      "A news website that provides the latest news articles from various sources, allowing users to stay updated on current events.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "HTML", color: "pink-text-gradient" },
      { name: "News API by NewsAPI.org", color: "yellow-text-gradient" },
    ],
    image: payloadmaster,
    source_code_link: "https://github.com/Ysrikrishna/newmonkey-app.git",
  },
  {
    name: "inotebook",
    description:
      "A note-taking application that allows users to create, edit, and manage their notes, providing a simple and intuitive interface for organizing information.",
    tags: [
      { name: "Javascript", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "HTML", color: "pink-text-gradient" },
      { name: "MERN stack", color: "yellow-text-gradient" },
    ],
    image: CompileVortex,
    source_code_link: "https://github.com/Ysrikrishna/inotebook-app.git",
  },
  {
    name: "doctor page",
    description:
      "A web page designed for doctors, providing features such as appointment scheduling, patient management, and medical records.",
    tags: [
       { name: "Javascript", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "HTML", color: "pink-text-gradient" },
      { name: "firebase", color: "yellow-text-gradient" },

    ],

    image: sketcher,
    source_code_link: "https://github.com/GURUNATHRE/project-.gits",
  },
];
