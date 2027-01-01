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
  { group: "Programming", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "Statsmodels", "SQL"] },
  { group: "Analysis", items: ["Exploratory data analysis", "Data cleaning", "Data pipelines", "Time-series forecasting", "Predictive analytics"] },
  { group: "Visualization", items: ["Microsoft Excel", "Power BI", "Tableau", "Streamlit", "Chart.js"] },
  { group: "AI & Automation", items: ["Generative AI", "n8n workflows", "Mistral AI", "LLM integration", "SerpApi", "API integration"] },
];

// category is used by the filter buttons. image: "/projects/name.png" (optional, put file in /public/projects)
export const projects = [
  {
    title: "SmartAssist AI",
    category: "Automation",
    stack: ["n8n", "Mistral AI", "SerpApi", "Webhooks"],
    description:
      "An AI agent with live web search, a calculator tool and memory for context-aware replies. I fixed SerpApi schema and rate-limit errors by moving the model from Groq to Mistral AI, and a SerpApi developer advocate featured it under #BuiltWithSerpApi.",
    image: "/projects/smartassist.svg",
    github: "",
    live: "",
  },
  {
    title: "Customer Churn Prediction",
    category: "ML App",
    stack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Vercel"],
    details: [
      "Built a web app that estimates churn probability from customer tenure, monthly charges, and contract type.",
      "Trained a Random Forest classifier with a preprocessing pipeline (one-hot encoding) on a small synthetic dataset.",
      "Added single and batch CSV predictions (up to 5,000 rows) with downloadable results.",
      "Displayed accuracy, precision, recall, a confusion matrix, and feature importance.",
    ],
    image: "/projects/churn.svg",
    github: "https://github.com/mishraujjawal683-pixel/Customer-churn-prediction-",
    live: "https://customer-churn-prediction-nu-steel.vercel.app/",
  },
  {
    title: "Student Marks Prediction",
    category: "ML App",
    stack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Vercel"],
    details: [
      "Built a web app that predicts marks from study hours, attendance, and previous exam performance.",
      "Trained a Linear Regression model on 200 synthetic records; achieved MAE 2.05 and R2 0.97 on a 20% test split.",
      "Developed FastAPI endpoints for predictions, model metrics, and data, with a responsive HTML/JavaScript interface.",
    ],
    image: "/projects/student-marks.svg",
    github: "https://github.com/mishraujjawal683-pixel/Student-Marks-Prediction",
    live: "https://student-marks-prediction.vercel.app/predict",
  },
  {
    title: "Crop Price Forecasting (UP Mandis)",
    category: "Data Analytics",
    stack: ["Python", "Pandas", "Statsmodels", "Chart.js"],
    details: [
      "Built an end-to-end system to forecast weekly mandi prices of wheat, potato, onion, mustard, and tomato across Uttar Pradesh markets.",
      "Developed a data pipeline using the data.gov.in (Agmarknet) API; cleaned and aggregated daily prices into weekly time series.",
      "Compared Seasonal Average, Holt-Winters, and ARIMA models on a 26-week holdout using MAPE, and generated 26-week forecasts with 80% prediction ranges.",
      "Created a rule-based hold/sell signal and an interactive dashboard with live prices, seasonality and rainfall analysis, price alerts, and a storage-cost calculator.",
    ],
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
    url: "",
  },
  {
    name: "Basics of Python",
    issuer: "UniAthena",
    year: "",
    url: "",
  },
  {
    name: "Cloud Security Essentials for Executives",
    issuer: "AWS Training and Certification",
    year: "",
    url: "",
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
