export const webProjects = [
  {
    id: 101,
    title: "Mangoa",
    description:
      "A React-powered Chrome Side Panel extension for saving image-based manga chapters as a single PDF or a ZIP of numbered images, completely in-memory with no backend or analytics. Use Case: Save manga chapters before a bus or train ride so you can read offline on your phone or computer even when there is no signal or in a tunnel. It automatically scrolls the active chapter tab in DOM order, deduplicates image URLs, lets you preview thumbnails and deselect unrelated images, and exports cleanly to PDF or ZIP.",
    image: "/assets/mangoa.jpg",
    technologies: [
      "React",
      "Chrome Extension (MV3)",
      "Side Panel API",
      "JavaScript",
      "PDF / ZIP Export",
    ],
    liveLink: "https://tharunkunamalla.github.io/mangoa/",
    codeLink: "https://github.com/Tharunkunamalla/mangoa",
  },
  {
    id: 102,
    title: "DeployGuard",
    description:
      "Deploy confidently, monitor continuously, and resolve faster. DeployGuard unifies live service health checks, availability, P95 latency, incident tracking, and GitHub deployment correlation in one React dashboard. It supports scheduled and on-demand monitors across environments, automatic incident opening and recovery, real-time Socket.IO updates, and email/in-app alerts for teams.",
    image: "/assets/deployguard.png",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "Docker Compose",
    ],
    liveLink: "https://deployguard-eight.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/DeployGaurd",
  },
  {
    id: 100,
    title: "MythWeaver",
    description:
      "MythWeaver is a premium, full-stack AI storytelling application. It transforms simple prompts into rich narratives complete with AI-generated background art, synchronized voice narration, dynamic AI background music, an expanding volume pill, and exportable PDF manuscripts. It integrates Google Cloud Platform to permanently host generated story assets (illustrations/voice audio) in GCS buckets and store metadata in Firestore. This enables a global 'Recent Stories' feed on the dashboard with direct streaming, along with a graceful zero-config fallback to ephemeral memory for local setups.",
    image: "/assets/weaver1.png",
    technologies: [
      "React",
      "Vite",
      "FastAPI",
      "Framer Motion",
      "OpenAI",
      "ElevenLabs",
      "Suno API",
      "GCP",
      "Google Cloud Storage (GCS)",
      "Google Cloud Firestore",
    ],
    liveLink: "https://mythweaver-ai-taupe.vercel.app",
    codeLink: "https://github.com/Tharunkunamalla/MythWeaver-AI.git",
  },
  {
    id: 0,
    title: "Wavvy",
    description:
      "Wavvy is a real-time watch party platform that lets friends, families, and fandoms watch YouTube videos together in perfect synchronization. Create a room, share the link, and enjoy - no downloads, no plugins, just paste a link and watch.",
    image: "/assets/wavvy.png",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Socket.IO",
      "MongoDB",
      "TailwindCSS",
    ],
    liveLink: "https://wavvy-xi.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/Wavvy.git",
  },
  {
    id: 1,
    title: "CodeSync",
    description:
      "A real-time collaborative code editor built with React, Node.js, Express, and Socket.IO. It allows multiple users to edit code simultaneously with live updates and syntax highlighting. Features include real-time cursor tracking, built-in code execution with multiple language support, user presence indicators, and collaborative debugging tools. The platform supports creating multiple editing sessions with customizable permissions for read-only or full-access modes. Code changes are instantly synchronized across all connected clients with conflict resolution. Users can save their sessions and export code in various formats. The application includes a comprehensive documentation library and example projects to help new users get started quickly.",
    image: "/assets/codesync.png",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Socket.IO",
      "Monaco Editor",
      "piston Api",
    ],
    liveLink: "https://codesync-cs.vercel.app",
    codeLink: "https://github.com/Tharunkunamalla/CodeSync",
  },
  {
    id: 2,
    title: "InstantRoute",
    description:
      "InstantRoute is an interactive map-based route visualization system that finds the shortest path between two locations using graph algorithms. It allows users to select source and destination points directly on the map and visually observe how algorithms explore routes step by step. The system snaps user-selected points to real road nodes to ensure accurate routing. A dynamic speed controller lets users adjust the algorithm execution in real time. The final shortest path is rendered clearly on the map using real-world road data. ",
    image: "/assets/instant-route.png",
    technologies: [
      "React",
      "Tailwind CSS",
      "Leaflet.js",
      "Java",
      "shadcn/ui",
      "Dijkstra's Algorithm",
      "A* Search Algorithm",
      "OSM Data",
      "Graph Theory",
      "JavaScript",
    ],
    liveLink: "https://instant-route.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/instant-route-guide.git",
  },
  {
    id: 3,
    title: "FaceRipple",
    description:
      "Video Calling Realtime Chat App & Social App. Combines WebRTC with React for seamless peer-to-peer video chat. Integrates getStream API for real-time messaging, with MongoDB storing user data and messages. Tailwind CSS ensures responsive design. User authentication and room management are handled via Express and Node.js backend.",
    image: "/assets/FaceRipple1.png",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Postman-Api",
      "Tailwind CSS",
      "getStream",
    ],
    liveLink: "https://faceripple.onrender.com/",
    codeLink: "https://github.com/Tharunkunamalla/FaceRipple",
  },
  {
    id: 5,
    title: "Auricare- A Gift to God's child",
    description:
      "A Healthcare platform for Autism patients which includes AI-Chatbot, Appointment booking, Learning-Hub, Scheduler, etc.",
    image: "/assets/auricare.png",
    technologies: [
      "React",
      "Tailwind",
      "Supabase",
      "Node.js",
      "Express",
      "Groq-Api",
    ],
    liveLink: "https://auricare-v2.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/Auricare-V2",
  },
  {
    id: 4,
    title: "DSA- Play Visualizer",
    description:
      "A web app to visualize various Data Structures and Algorithms with interactive animations. Supports arrays, linked lists, stacks, queues, trees, sorting algorithms, and pathfinding algorithms, And Creative space for drawing, and for taking notes with saved logs and JWT authentication. ",
    image: "/assets/dsaplay1.png",
    technologies: [
      "React",
      "Tailwind CSS",
      "GSAP",
      "MongoDB",
      "Express",
      "Node.js",
      "JWT",
    ],
    liveLink: "https://dsa-playground-iiitk.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/Dsa-playground.git",
  },
  {
    id: 6,
    title: "ResumeGenie Ai",
    description:
      "An AI-powered Resume Analyzer and Generator. Utilizes OpenAI's GPT-3.5 Turbo to analyze resumes and generate feedback. Users can upload resumes and get ATS score and suggestions for improvements. Built with React and TypeScript, with Tailwind CSS for a modern UI. It helps job seekers optimize resumes for ATS systems.",
    image: "/assets/ResumeGenie1.png",
    technologies: [
      "React",
      "Typescript",
      "Puter.js",
      "Tailwind CSS",
      "OpenAI API",
    ],
    liveLink: "https://resume-genie-ai.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/ResumeGenie-Ai",
  },
  {
    id: 7,
    title: "Sapphire Skies Resort",
    description:
      "A fully functional resort booking system. It includes user registration, room selection, and booking history. Admin dashboard to manage rooms and bookings. Uses Clerk for user authentication. Frontend in React with Tailwind CSS and backend via Node.js, Express, and MongoDB.",
    image: "/assets/sapphire.png",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Clerk",
    ],
    liveLink: "https://sapphire-skies-resort.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/Sapphire-skies-resort",
  },
  {
    id: 8,
    title: "Tournament Management System",
    description:
      "A PHP-based system to manage tournaments, players, matches, and schedules. Includes features for team registration, match fixtures, live score updates, and admin control. Database designed in SQL. Full stack project with frontend using HTML/CSS/JS and backend logic written in PHP.#ClgProject",
    image: "/assets/TMS_proj.png",
    technologies: ["Php", "SQL", "JS", "CSS", "HTML"],
    liveLink: "",
    codeLink: "https://github.com/Tharunkunamalla/TMS",
  },
  {
    id: 9,
    title: "Portfolio Website",
    description:
      "Responsive personal portfolio with project showcase, contact form, and social media integration. Built using vanilla HTML/CSS/JS. Clean UI, animated sections, mobile-friendly layout. Hosted on Netlify.",
    image: "/assets/portfolio.png",
    technologies: ["Js", "CSS", "HTML"],
    liveLink: "https://tharun-kunamalla.netlify.app/",
    codeLink: "https://github.com/Tharunkunamalla/Portfolio-js",
  },
  {
    id: 10,
    title: "Gemini-AI",
    description:
      "An AI chatbot interface styled like Google's Gemini. Uses OpenAI's GPT-3.5 for conversational abilities. Minimalistic UI built with vanilla JS/CSS. Aimed at providing clean UI inspiration for AI dashboard tools.",
    image: "/assets/gemini.jpg",
    technologies: ["JS", "Css", "OpenAI API"],
    liveLink: "https://gemini-app-chatbot.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/Gemini_App",
  },
  {
    id: 11,
    title: "Jarvis -Voice Assistant",
    description:
      "Voice-controlled assistant using browser's speech recognition. Responds to commands like Google search, opening apps, telling time. Built with JS and Web Speech API. Clean UI and smooth audio feedback.",
    image: "/assets/jarvis.gif",
    technologies: ["JS", "Google"],
    liveLink: "https://jarvis-responder.vercel.app/",
    codeLink: "https://github.com/Tharunkunamalla/Jarvis",
  },
];

export const machineLearningProjects = [
  {
    id: 12,
    title: "Anime Recommendation System",
    description:
      "Anime Discover is a content-based recommendation platform that suggests similar anime titles by analyzing genre and metadata patterns with TF-IDF vectorization and cosine similarity. It is built with Python, Pandas, and Scikit-learn, served through a custom FastAPI backend for fast search and recommendation responses. The interface enriches every result in real time using the Jikan API, displaying posters, ratings, genres, and synopses to deliver a complete discovery experience for users.",
    image: "/assets/p2.jpg",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Jikan API",
      "Streamlit",
    ],
    liveLink: "https://anime-recommend-sys.netlify.app/",
    codeLink:
      "https://github.com/Tharunkunamalla/Anime-Recommendations-System.git",
  },
  {
    id: 13,
    title: "Brain Tumor MRI Classification",
    description:
      "Deep learning-based classification of brain tumors using CNN and transfer learning with VGG16 and ResNet50. Deployed via Streamlit with UI to upload and predict on MRI scans. Includes data preprocessing, augmentation, and visualization of results.",
    image: "/assets/brain_tumor.png",
    technologies: ["Python", "TensorFlow", "Keras", "Streamlit"],
    liveLink: "",
    codeLink:
      "https://github.com/Tharunkunamalla/Project-3_Labmentix_Brain_Tumor_Img_cls",
  },
  {
    id: 14,
    title: "PhonePe Transactions Insights",
    description:
      "EDA on PhonePe data using Pandas, visualized with Matplotlib. Shows transaction volume, types, and geographic distribution. Focus on data wrangling, visualization, and trends extraction. Deployed via Streamlit for interactive exploration.",
    image: "/assets/phonepe.png",
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    liveLink: "",
    codeLink:
      "https://github.com/Tharunkunamalla/Project-2-Labementix-PhonePe_Transaction_Insights",
  },
  {
    id: 15,
    title: "Shopper spectrum - Customer Segmentation",
    description:
      "Clustering shoppers using K-means based on demographics and spending patterns. Visualized with Seaborn and deployed via Streamlit for real-time interaction and insights. Targeted towards marketing teams for behavior analysis.",
    image: "/assets/shopper1.png",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Streamlit",
    ],
    liveLink: "https://shopperspectrum-recommendation-ai.streamlit.app/",
    codeLink:
      "https://github.com/Tharunkunamalla/Project-4-Shopper_spectrum-segmentation",
  },
  {
    id: 16,
    title: "Multi class fish classification",
    description:
      "Multi-class classification of fish species using 5 pre-trained CNN models. Streamlit UI to upload fish image and receive prediction. Includes data augmentation and model comparison metrics. Visualizes results with Matplotlib.",
    image: "/assets/fish1.png",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "Streamlit",
      "5 pre-trained models",
    ],
    liveLink: "",
    codeLink:
      "https://github.com/Tharunkunamalla/project-5-Multiclass-fish-classification.git",
  },
];

export const allProjects = [...webProjects, ...machineLearningProjects];
export const visibleProjects = allProjects.slice(0, 6);
