export const projects = [
    {
        id: 1,
        title: 'BankingBook',
        category: ['Web App', 'iOS App', 'Android App'],
        accentColor: "#2563EB",
        link: 'https://bankingbook.app/',
        description: 'BankingBook is a zero-based budgeting app for managing income, expenses, recurring bills, savings targets, and payment plans across web and mobile.',
        tech: ['NextJS', 'React Native', 'Supabase', 'OAuth'],
        logo: '/projects/bankingBookLogo.png'
    },
    {
        id: 8,
        title: 'Malchingu',
        category: ['Web App', 'iOS App', 'Android App', 'macOS App'],
        accentColor: "#5B4FE9",
        link: 'https://mal-chingu-web.vercel.app/',
        docs: [
            {
                title: "Privacy Policy",
                path: "/projects/malchingu/privacy-policy"
            },
            {
                title: "Terms of Service",
                path: "/projects/malchingu/terms-of-service"
            }
        ],
        description: "Malchingu (말친구, 'talking buddy') is a Korean study app: a word of the day with home-screen widgets, flashcards in dictionary, past and present forms, and day-by-day study guides that Claude writes from your tutor's notes through its MCP connector.",
        tech: ['Swift', 'Kotlin', 'Vite', 'Supabase', 'OAuth', 'MCP'],
        logo: '/projects/malchinguLogo.png'
    },
    {
        id: 3,
        title: 'Resume Analyzer',
        category: ['Web App'],
        accentColor: "#D09D45",
        link: 'https://www.resumeanalyzer.me/',
        description: 'An AI-powered web application that allows users to securely upload resumes, automatically parse key sections and run AI-driven analysis to score resumes.',
        tech: ['NextJS', 'OAuth', 'Google Storage', 'Google Firestore', 'GROQ'],
        logo: '/projects/resumeanalyzerLogo.png'
    },
    {
        id: 7,
        title: 'RezPoint MCP',
        category: ['AI App'],
        accentColor: "#D946EF",
        link: 'https://mcp.rezpoint.xyz/',
        description: 'RezPoint MCP is a Claude connector for Apple Calendar, Reminders, Notes and Contacts. Ask Claude in plain words to add events, invite people, find free time or tick off reminders, from any device.',
        tech: ['NextJS', 'MCP', 'Supabase', 'Clerk', 'Stripe'],
        logo: '/projects/rezpointMcpLogo.png'
    },
    {
        id: 2,
        title: 'QuestNest',
        category: ['iOS App'],
        accentColor: "#8740b2",
        link: 'https://apps.apple.com/us/app/choresquest/id6754800809',
        docs: [
            {
                title: "Privacy Policy",
                path: "/projects/chorequest/privacy-policy"
            }
        ],
        description: 'QuestNest turns everyday chores into a fun adventure for the whole family! Parents can easily create Daily, Weekly, or One-Time Tasks, assign them to kids, and track progress as they earn rewards for completing their quests.',
        tech: ['Swift', 'Google Storage', 'OAuth', 'Google Firestore'],
        logo: '/projects/questnestLogo.png'
    },
    {
        id: 4,
        title: 'Ultimate Watchlist',
        category: ['iOS App', 'macOS App'],
        accentColor: "#8740b2",
        link: 'https://apps.apple.com/us/app/ultimate-watchlist/id6757762633',
        docs: [
            {
                title: "Privacy Policy",
                path: "/projects/ultimate-watchlist/privacy-policy"
            }
        ],
        description: 'Ultimate Watchlist helps you track and organize your TV shows, Movies, and Anime. You can search titles, add them to your library, and manage your watch progress.',
        tech: ['Swift', 'CloudKit'],
        logo: '/projects/ultimateWatchlistLogo.png'
    },
    {
        id: 6,
        title: 'DashMode',
        category: ['iOS App'],
        accentColor: "#0099FF",
        link: 'https://apps.apple.com/ca/app/dashmode/id6808042697',
        docs: [
            {
                title: "Privacy Policy",
                path: "/projects/dashmode/privacy-policy"
            }
        ],
        description: 'DashMode turns an iPhone on a dash mount into a landscape car dashboard for Apple Music, with library browsing, voice search, and synced lyrics.',
        tech: ['Swift', 'MusicKit'],
        logo: '/projects/dashmodeLogo.png'
    },
    {
        id: 5,
        title: 'Hotwyre',
        category: ['iOS App'],
        accentColor: "#F0522D",
        docs: [
            {
                title: "Privacy Policy",
                path: "/projects/hotwyre/privacy-policy"
            }
        ],
        description: 'Hotwyre converts Apple Health activity into points for multi participant fitness competitions and leaderboards.',
        tech: ['Swift', 'HealthKit', 'Supabase'],
        logo: '/projects/hotwyreLogo.png'
    },
];

export const categories = ["All", "Web App", "iOS App", "Android App", "macOS App", "AI App"];

const projectsContent = { projects, categories };

export default projectsContent;
