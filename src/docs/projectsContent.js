export const projects = [
    {
        id: 1,
        title: 'QuestNest',
        category: ['iOS App'],
        accentColor: "#0099FF",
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
        id: 2,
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
        id: 3,
        title: 'Resume Analyzer',
        category: ['Web App'],
        accentColor: "#D09D45",
        link: 'https://www.resumeanalyzer.me/',
        description: 'An AI-powered web application that allows users to securely upload resumes, automatically parse key sections and run AI-driven analysis to score resumes.',
        tech: ['NextJS', 'OAuth', 'Google Storage', 'Google Firestore', 'GROQ'],
        logo: '/projects/resumeanalyzerLogo.png'
    }
];

export const categories = ["All", "Web App", "iOS App", "macOS App"];

export default { projects, categories };