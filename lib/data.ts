/* ============================================================
   EDIT ONLY THIS FILE to change the whole portfolio.
   Put your photo and CV in /public and update the paths below.
   ============================================================ */

export const profile = {
  name: "Ujjawal Mishra",
  initials: "UM",
  role: "Entry-Level Data Analyst",
  tagline: "Turning raw data into clear answers with Python, SQL and dashboards",
  location: "Lucknow, Uttar Pradesh, India",
  email: "mishraujjawal683@gmail.com",
  phone: "+91 88108 02230",
  github: "https://github.com/mishraujjawal683-pixel",
  linkedin: "https://www.linkedin.com/in/ujjawal-mishra-2aabb9337",
  resume: "/Ujjawal_Mishra_Resume.pdf",
  photo: "/profile.jpeg",
  availability: "Available for opportunities",
  badges: ["Python + SQL", "Power BI"], // floating badges near the photo (laptop only)
  // Roles that type out (mobile only) one after another under your name
  roles: ["Entry-Level Data Analyst", "Python & SQL Practitioner", "Machine Learning Enthusiast"],
  // 4th icon next to GitHub/LinkedIn/Email (leave "" to hide it)
  extraLink: "",
};

export const texts = {
  skillsIntro: "Tools I use to clean, explore, visualize and model data",
  projectsIntro: "Machine learning apps, crop price forecasting and automation I've built and deployed",
  experienceIntro: "My professional journey so far",
  certificationsIntro: "Credentials validating my learning",
  educationIntro: "Academic journey and qualifications",
  activitiesIntro: "Recognition, simulations and community involvement",
  contactIntro:
    "Open to entry-level data analyst roles, collaborations, or just a conversation about data.",
  aboutHeading: "Data Analyst in the making",
  codeFile: "analyst.py",
  codeVar: "analyst",
  codeTools: ["Python", "SQL", "Excel", "Power BI", "Tableau"],
  codeFocus: "EDA, dashboards, ML basics",
  codeLocation: "Lucknow, India",
};

export const about = [
  "I'm a B.Tech student in Artificial Intelligence and Machine Learning and a Generative AI Intern. I'm comfortable with exploratory data analysis, data cleaning, dashboards and machine learning fundamentals.",
  "I've built an AI agent with n8n, Mistral AI and SerpApi, two apps that predict customer churn and student marks, and a crop price forecasting dashboard. I'm looking for an entry-level Data Analyst role where I can use data to support better decisions.",
];

// Four numbers shown under the About text
export const stats = [
  { value: "<1", label: "Years Experience" },
  { value: "4", label: "Projects Completed" },
  { value: "5", label: "Certifications" },
  { value: "3", label: "Live Apps" },
];

export const coreTech = ["Python", "SQL", "Excel", "Power BI", "Tableau", "Streamlit", "n8n"];

export const skills = [
  { group: "Programming", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL"] },
  { group: "Analysis", items: ["Exploratory data analysis", "Data cleaning", "Predictive analytics", "Machine learning fundamentals"] },
  { group: "Visualization", items: ["Microsoft Excel", "Power BI", "Tableau", "Streamlit"] },
  { group: "AI & Automation", items: ["Generative AI", "n8n workflows", "Mistral AI", "LLM integration", "SerpApi", "API integration"] },
];

// category is used by the filter buttons. image: "/projects/name.png" (optional, put file in /public/projects)
export const projects = [
  {
    title: "Ujjawal Portfolio",
    category: "Web Portfolio",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description:
      "A responsive personal portfolio showcasing my data analytics skills, projects, certifications, experience, education and achievements with theme switching and mobile-friendly layouts.",
    image: "",
    github: "https://github.com/mishraujjawal683-pixel/Ujjawal-Portfolio",
    live: "https://ujjawal-portfolio-orcin.vercel.app/",
  },
  {
    title: "SmartAssist AI",
    category: "Automation",
    stack: ["n8n", "Mistral AI", "SerpApi", "Webhooks"],
    description:
      "An AI agent with live web search, a calculator tool and memory for context-aware replies. I fixed SerpApi schema and rate-limit errors by moving the model from Groq to Mistral AI, and a SerpApi developer advocate featured it under #BuiltWithSerpApi.",
    image: "",
    github: "",
    live: "",
  },
  {
    title: "Customer Churn Prediction",
    category: "ML App",
    stack: ["Python", "FastAPI", "Pandas", "Scikit-learn"],
    description:
      "A Random Forest app that estimates churn probability from customer tenure, monthly charges, and contract type, with batch CSV predictions and downloadable results. It also includes evaluation metrics, a confusion matrix, feature importance, and sample data. The training dataset is synthetic and for demonstration only.",
    image: "",
    github: "https://github.com/mishraujjawal683-pixel/Customer-churn-prediction-",
    live: "https://customer-churn-prediction-nu-steel.vercel.app/",
  },
  {
    title: "Student Marks Prediction",
    category: "ML App",
    stack: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
    description:
      "A Linear Regression app that estimates student marks from study hours, attendance and previous exam results. The model is evaluated with MAE and R2 score, and users get a prediction as soon as they enter their inputs.",
    image: "",
    github: "https://github.com/mishraujjawal683-pixel/Student-Marks-Prediction",
    live: "https://student-marks-prediction.vercel.app/predict",
  },
  {
    title: "Crop Price Forecasting",
    category: "Data Analytics",
    stack: ["JavaScript", "HTML/CSS", "Vercel", "data.gov.in API"],
    description:
      "A farmer-focused mandi dashboard for checking crop prices by district and unit, viewing a seven-day price trend estimate, and downloading mandi records as CSV. Live government data is used when the API key is configured; sample data is available otherwise.",
    image: "",
    github: "https://github.com/mishraujjawal683-pixel/Crop-Price-Forcasting",
    live: "https://crop-price-forcasting-ut5w.vercel.app/",
  },
];

// type: "internship" | "job" | "startup" | "hackathon"
export const experience = [
  {
    role: "Generative AI Intern",
    org: "Thread Technologies Pvt. Ltd.",
    period: "June 2026 to July 2026",
    place: "Remote",
    type: "internship",
    points: [
      "Assisted in developing machine learning models for data analysis and predictive analytics.",
      "Worked with the team to optimize algorithms and improve model performance.",
      "Researched AI trends to support project development.",
      "Took part in code reviews to keep code quality high.",
    ],
  },
];

export const certifications = [
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia (Forage)",
    year: "",
    url: "https://www.theforage.com/completioncertificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6904d60ebdd1b392dc8b5306_1782643277979_completion_certificate.pdf",
  },
  {
    name: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata (Forage)",
    year: "",
    url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6904d60ebdd1b392dc8b5306_1782632139766_completion_certificate.pdf",
  },
  {
    name: "Critical Thinking in the AI Era",
    issuer: "HP LIFE",
    year: "",
    url: "https://www.life-global.org/certificate/97738e0c-f070-471b-858c-97e2cb2a4a14",
  },
  {
    name: "ChatGPT for Students",
    issuer: "GUVI",
    year: "",
    url: "https://www.guvi.in/verify-certificate?id=9478R7806BT1Xi5h18&course=bharatopenai",
  },
  {
    name: "Fundamentals of Cloud Computing",
    issuer: "upGrad",
    year: "",
    url: "https://certificates.upgrad.com/778ac165-5e94-409c-a306-eccef2267ef1-Free%20Course%20Completion-PzJxgkf0NbcT4RMt.jpeg",
  },
];

export const education = [
  {
    title: "B.Tech in Artificial Intelligence and Machine Learning",
    place: "SR Institute of Management and Technology, Lucknow (AKTU)",
    period: "2023 - Expected April 2027",
    score: "",
    detail: "Focus on machine learning, data analysis and Python.",
  },
  {
    title: "Higher Secondary (Class XII), CBSE",
    place: "Vivekanand Children Academy, Bhojpur, Raebareli",
    period: "2023",
    score: "71.2%",
    detail: "",
  },
  {
    title: "Secondary (Class X), CBSE",
    place: "Vivekanand Children Academy, Bhojpur, Raebareli",
    period: "2021",
    score: "71.4%",
    detail: "",
  },
];

export const activities = [
  {
    title: "Featured by SerpApi",
    text: "SmartAssist AI was featured by a SerpApi developer advocate under #BuiltWithSerpApi.",
    link: "",
    linkLabel: "",
  },
  {
    title: "Forage Job Simulations",
    text: "Completed Deloitte Australia and Tata data analytics job simulations.",
    link: "",
    linkLabel: "",
  },
];
