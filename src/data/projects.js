
export const projects = [
    {
        id: 1,
        title: "Talk-i-Tive",
        description: "Real-time web chat application with instant messaging, user authentication, and online status. Built for seamless communication in the browser.",
        techStack: ["React.js", "Socket.io", "Tailwind CSS", "Node.js", "MongoDB"],
        githubLink: "https://github.com/ABHIRAJ7575/Talk-i-Tive/tree/main/client",
        liveLink: "", // Be Patient
        type: "Web Application"
    },
    {
        id: 2,
        title: "Spam E-Mail Classifier",
        description: "Intelligent email spam detection system using ML algorithms. Classifies emails with high accuracy to keep your inbox clean.",
        techStack: ["React.js", "Python (Flask)", "Scikit-learn", "NLP"],
        githubLink: "https://github.com/ABHIRAJ7575/Spam-E-Mail-Classifier",
        liveLink: "", // Coming Soon
        type: "ML Web App"
    },
    {
        id: 3,
        title: "Weather App",
        description: "Beautiful weather application providing real-time forecasts, current conditions, and 7-day predictions for any location worldwide.",
        techStack: ["React.js", "OpenWeather API", "CSS3"],

        // Note: User provided github.io link as repo link but often that's the live link. 
        // I'll put it in githubLink as requested by 'my github link' section, or verify if they want repo.
        // The prompt says "My Github link... Projects links: Weather app: https://abhiraj7575.github.io/weather-app/"
        // It seems the user provided the deployed link. I will put it in liveLink if it works, or githubLink.
        // Actually, for github pages, the repo is usually distinct. I will treat the provided link as the 'link to project'.
        // Since the user said "Projects links", I will put it in liveLink if it looks like a deployment, or githubLink if it is a repo.
        // github.io is a deployment.
        liveLink: "https://abhiraj7575.github.io/weather-app/",
        // I'll leave githubLink empty or put the likely repo name if I can guess, but better to leave blank for user to fill if unknown.
        // I will assume the repo is likely https://github.com/ABHIRAJ7575/weather-app based on the URL.
        githubLink: "https://github.com/ABHIRAJ7575/weather-app", // inferred
        type: "Web Application"
    },
    {
        id: 4,
        title: "Caterflow",
        description: "Comprehensive catering service management platform for booking events, managing menus, and tracking orders efficiently.",
        techStack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Stripe"],
        githubLink: "https://github.com/ABHIRAJ7575/CaterFlow", // inferred from github.io link standard
        liveLink: "https://abhiraj7575.github.io/CaterFlow/",
        type: "Management System"
    },
    {
        id: 5,
        title: "Task List",
        description: "Intuitive task management application with drag-and-drop functionality, priority levels, and progress tracking.",
        techStack: ["React.js", "React DnD", "Tailwind", "Node.js", "MongoDB"],
        githubLink: "https://github.com/ABHIRAJ7575/task-to-do",
        liveLink: "",
        type: "Productivity Tool"
    },
    {
        id: 6,
        title: "AI Resume Analyzer",
        description: "Advanced AI-driven resume analyzer that provides detailed feedback, ATS compatibility scores, and improvement suggestions.",
        techStack: ["React.js", "TypeScript", "Python (FastAPI)", "Gemini AI", "Redis"],
        githubLink: "https://github.com/ABHIRAJ7575/AI-Resume-Analyzer",
        liveLink: "",
        type: "AI-Powered Tool",
        isSpecial: true // Flag for special styling
    }
];
