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
  "I'm a B.Tech student in Artificial Intelligence and Machine Learning and a Generative AI Intern skilled in Python, SQL, Excel, Power BI, and Tableau. I build end-to-end data systems, dashboards, and machine learning web apps.",
  "My work includes an UP mandi price forecasting system using ARIMA, Holt-Winters, and seasonal models, plus customer churn and student marks prediction apps using Scikit-learn and FastAPI. I'm seeking an entry-level Data Analyst role to turn data into clear, actionable decisions.",
];

// Four numbers shown under the About text
export const stats = [
  { value: "<1", label: "Years Experience" },
  { value: "4", label: "Projects Completed" },
  { value: "5", label: "Certifications" },
  { value: "3", label: "Live Apps" },
];

export const coreTech = ["Python", "SQL", "Pandas", "NumPy", "Statsmodels", "FastAPI", "Scikit-learn", "Excel", "Power BI", "Tableau", "JavaScript", "Chart.js"];

export const skills = [
  {
    group: "Programming",
    items: ["Python", "Pandas", "Scikit-learn", "Statsmodels", "FastAPI", "Random Forest", "Linear Regression", "n8n"],
  },
  {
    group: "Analysis",
    items: ["Churn Prediction", "Student Marks Prediction", "CSV Batch Prediction", "Model Evaluation", "Time-Series Forecasting", "Seasonal Average", "Holt-Winters", "ARIMA", "Weekly Forecasts"],
  },
  {
    group: "Visualization",
    items: ["Chart.js", "Crop Price Dashboard", "Market Analysis", "Forecast Charts"],
  },
  {
    group: "AI & Automation",
    items: ["n8n", "Mistral AI", "SerpApi", "Webhooks", "AI Agents", "LLM Integration", "Live Web Search", "Conversation Memory", "Calculator Tools"],
  },
];

// category is used by the filter buttons. image: "/projects/name.png" (optional, put file in /public/projects)
export const projects = [
  {
    title: "SmartAssist AI",
    category: "Automation",
    stack: ["n8n", "Mistral AI", "SerpApi", "Webhooks"],
    description:
      "An AI agent with live web search, calculator tools and memory for context-aware replies.",
    image: "/projects/smartassist.svg",
    github: "",
    live: "",
  },
  {
    title: "Customer Churn Prediction",
    category: "ML App",
    stack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Vercel"],
    description:
      "A FastAPI web app that estimates customer churn from tenure, monthly charges, and contract type. It uses Random Forest with batch CSV predictions and model evaluation.",
    image: "/projects/churn.svg",
    github: "https://github.com/mishraujjawal683-pixel/Customer-churn-prediction-",
    live: "https://customer-churn-prediction-nu-steel.vercel.app/",
  },
  {
    title: "Student Marks Prediction",
    category: "ML App",
    stack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Vercel"],
    description:
      "A Linear Regression web app that predicts student marks from study hours, attendance, and previous exam performance, with model metrics and a responsive interface.",
    image: "/projects/student-marks.svg",
    github: "https://github.com/mishraujjawal683-pixel/Student-Marks-Prediction",
    live: "https://student-marks-prediction.vercel.app/predict",
  },
  {
    title: "Crop Price Forecasting (UP Mandis)",
    category: "Data Analytics",
    stack: ["Python", "Pandas", "Statsmodels", "Chart.js"],
    description:
      "An end-to-end UP mandi price forecasting dashboard comparing Seasonal Average, Holt-Winters, and ARIMA models with weekly forecasts and live market analysis.",
    image: "/projects/crop-price.svg",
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
    name: "Introduction to Generative AI Studio",
    issuer: "Google",
    year: "",
    url: "https://pdftolink.io/file/r2_dXNlcnMvOWZiYzM4ODMtNWUxZC00NzFlLWFlM2QtMTA3ODg3NWI2Nzk2LzJiNTE4NzgzLWFkNTQtNDg0ZS05OWQxLTI5ZGQyNTNkYWU4MC5qcGc/",
  },
  {
    name: "Basics of Python",
    issuer: "UniAthena",
    year: "",
    url: "https://pdftolink.io/file/r2_dXNlcnMvOWZiYzM4ODMtNWUxZC00NzFlLWFlM2QtMTA3ODg3NWI2Nzk2L2Y1YTRlYjkyLTdjMDEtNDRmNi05ZDhmLTdmZjYxYTU3ZjdjNS5wZGY/",
  },
  {
    name: "Cloud Security Essentials for Executives",
    issuer: "AWS Training and Certification",
    year: "",
    url: "https://pdftolink.io/file/r2_dXNlcnMvOWZiYzM4ODMtNWUxZC00NzFlLWFlM2QtMTA3ODg3NWI2Nzk2LzY3ZGMzMDM2LTY3MTctNGM3OC05YWM2LTU3ZmQ2NDJmMjBhNS5wZGY/",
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
