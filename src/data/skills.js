
import { Database, Layout, Server, Brain, Code, Cloud } from 'lucide-react';

export const skills = [
    {
        category: "Frontend Development",
        icon: Layout,
        items: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "TypeScript", "Framer Motion"]
    },
    {
        category: "Backend Development",
        icon: Server,
        items: ["Node.js", "Express.js", "Python (Flask/Django)", "REST APIs", "GraphQL"]
    },
    {
        category: "AI Tools & Integration",
        icon: Brain,
        items: ["Gemini AI", "Claude", "OpenAI API", "LangChain", "Vector Databases"]
    },
    {
        category: "Databases",
        icon: Database,
        items: ["MongoDB", "PostgreSQL", "Redis", "Supabase", "Firebase"]
    },
    {
        category: "DevOps & Tools",
        icon: Code,
        items: ["Git & GitHub", "Docker", "Linux", "Postman", "VS Code"]
    },
    {
        category: "Cloud & Deployment",
        icon: Cloud,
        items: ["Vercel", "AWS Basics", "Netlify", "Heroku"]
    }
];
