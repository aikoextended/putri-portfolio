export type Media = {
  type: "image" | "video";
  src: string;
  alt?: string;
};

export type Project = {
  title: string;
  categorySlug: string;
  slug: string;
  image: string;
  description: string;
  technologies: string[];
  github: string;
  media: Media[];
};

export const projects: Project[] = [
  {
    title: "Earthquake Simulation",
    categorySlug: "augmented-reality",
    slug: "earthquake-simulation",
    image: "/images/projects/ar-earthquake-simulation.png",
    description: "Developed an AR-based earthquake evacuation simulation using Unity and YOLO11 to detect secondary hazards and provide real-time safety guidance. Integrated 3D AR shelter instructions and QR-based positioning to guide users along multi-floor evacuation routes to the building exit, using Unity Sentis for model integration.",
    technologies: ["Python", "YOLO11", "Unity", "C#", "AR Foundation", "ARCore"],
    github: "https://intip.in/EarthquakeSimulation",
    media: [
      { type: "image", src: "/images/projects/ar-earthquake-simulation.png" },
      { type: "video", src: "/videos/projects/ar-earthquake-simulation.mp4" },
    ],
  },
  {
    title: "Cook Buddy",
    categorySlug: "mobile-app",
    slug: "cook-buddy",
    image: "/images/projects/mobile-cook-buddy.png",
    description: "Developed CookBuddy, a voice-controlled cooking assistant app using Android Studio and Figma, following the Design Thinking process. Designed and implemented the Home section, including recipe lists, step-by-step cooking instructions, and cooking history, with voice commands enabling hands-free recipe navigation for a more convenient cooking experience.",
    technologies: ["Kotlin", "Firebase"],
    github: "https://github.com/aikoextended/IMK-FP-Cook-Buddy",
    media: [
      { type: "image", src: "/images/projects/mobile-cook-buddy.png" },
    ],
  },
  {
    title: "Temperature Forecasting Based on CNN-BiLSTM with an Attention Mechanism Using AWOS Tarakan Weather Data",
    categorySlug: "research",
    slug: "forecasting-temperature",
    image: "/images/projects/research-kerja-praktik.png",
    description: "Weather forecasts, especially air temperature predictions, are crucial for agriculture, disaster mitigation, and energy planning. However, the complexity of meteorological time-series data poses accuracy challenges. This study proposes a hybrid CNN-BiLSTM-Attention model to improve short- to long-term temperature forecasts. The dataset from the Tarakan Weather Station AWOS (11,104 rows, January 2023 – April 2024) was processed with median imputation for missing values, outlier detection via IQR and rolling median, and normalization. The model was evaluated over 96, 192, 336, and 720-hour horizons, compared to baselines (LSTM, BiLSTM, MLP, Transformer, Informer) using MAE, MSE, and CORR. Results: CNN-BiLSTM-Attention outperformed, with an average MSE reduction of 2.68% and a CORR improvement of 0.25% over BiLSTM, despite a slight decline at 192 hours. The model effectively captured local-global patterns.",
    technologies: ["Python", "Pytorch", "Time-Series", "Deep Learning"],
    github: "http://repository.its.ac.id/id/eprint/128732",
    media: [
      { type: "image", src: "/images/projects/research-kerja-praktik.png" },
    ],
  },
  {
    title: "Development of an Augmented Reality-Based Earthquake Evacuation Simulation Using YOLO11 with a Multi-Floor Wayfinding Feature",
    categorySlug: "research",
    slug: "earthquake-evacuation-ar",
    image: "/images/projects/research-final-project.png",
    description: "Earthquakes are natural disasters that can cause casualties due to both direct impacts and secondary hazards, such as falling or shattered objects. Education regarding sheltering under tables and evacuation procedures is still commonly delivered through conventional methods that are less interactive. This study develops an Android-based earthquake simulation application that utilizes Augmented Reality (AR) technology to detect secondary hazard objects and guide users through multi-floor evacuation without relying on a Global Positioning System (GPS). The application was developed using Unity 6 with AR Foundation and ARCore, and employs the YOLO11 object detection model trained to recognize four object classes: Bookshelf, Glass, Table, and Window. The model was converted into ONNX format and executed through the Unity Inference Engine for real-time inference. The multi-floor wayfinding feature was implemented using QR Codes as spatial reference points and AR Anchors to maintain the stability of evacuation markers. The application was evaluated through three methods to assess its functionality, educational effectiveness, and usability. Black-box testing across thirty test scenarios achieved an average success rate of 97.75%. Educational effectiveness was evaluated using the Normalized Gain (N-Gain) method, resulting in an average score of 0.48, which falls into the Medium category. Usability testing using the System Usability Scale (SUS) yielded an average score of 81.17, corresponding to Grade A with a percentile rank of 90-95. These results indicate that the developed application successfully fulfills its objectives as a functional, effective, and user-friendly earthquake preparedness simulation and educational tool.",
    technologies: ["Python", "YOLO11", "Unity", "C#", "AR Foundation", "ARCore", "Sentis"],
    github: "http://repository.its.ac.id/id/eprint/137161",
    media: [
      { type: "image", src: "/images/projects/research-final-project.png" },
    ],
  },
  {
    title: "Storybook with AR Interactive",
    categorySlug: "augmented-reality",
    slug: "storybook-interactive",
    image: "/images/projects/ar-storyboard.png",
    description: "Developed “Assemble Castle,” an Augmented Reality puzzle game using 8th Wall as part of an interactive children’s storybook. Created 3D assets and implemented interactive object assembly using transparent visual markers to guide users in building a castle, combining 3D modeling, storytelling, and AR interaction.",
    technologies: ["8th Wall", "JavaScript"],
    github: "https://github.com/aikoextended/RX-FP-Storybook-Interactive/tree/castle",
    media: [
      { type: "image", src: "/images/projects/ar-storyboard.png" },
    ],
  },
  {
    title: "Plant AR",
    categorySlug: "augmented-reality",
    slug: "plant-ar",
    image: "/images/projects/ar-plantar.png",
    description: "Developed PLANT AR, an Augmented Reality educational application for eighth-grade students based on the 2013 Curriculum, focusing on plant structures. Designed to visualize microscopic plant structures through interactive 3D AR objects, providing an engaging and immersive learning experience.",
    technologies: ["Unity", "C#", "AR Foundation"],
    github: "https://intip.in/PlantAR",
    media: [
      { type: "image", src: "/images/projects/ar-plantar.png" },
      { type: "video", src: "/videos/projects/ar-plantar.mp4" },
    ],
  },
  {
    title: "STAR: Simple Atom",
    categorySlug: "augmented-reality",
    slug: "star-atom",
    image: "/images/projects/ar-star.png",
    description: "Developed STAR (Simple Atom Augmented Reality), an educational Augmented Reality application designed to introduce atomic theory through interactive 3D visualizations. Presented five atomic models: Dalton, Thomson, Rutherford, Bohr, and Quantum Mechanical Model to enhance students' understanding of atomic structure.",
    technologies: ["Unity", "C#", "AR Foundation"],
    github: "https://intip.in/SimpleAtomAR",
    media: [
      { type: "image", src: "/images/projects/ar-star.png" },
    ],
  },
  {
    title: "BMKG: Generate Log",
    categorySlug: "mobile-app",
    slug: "generate-log",
    image: "/images/projects/mobile-log-generate.png",
    description: "Developed a mobile-based attendance logging application for BMKG, automating attendance record generation and integrating Telegram Bot API to automatically send attendance logs to a designated Telegram group, improving attendance monitoring and reporting efficiency.",
    technologies: ["Kotlin", "Android", "API Telegram"],
    github: "https://github.com/aikoextended/KP-GenerateLogApp",
    media: [
      { type: "image", src: "/images/projects/mobile-log-generate.png" },
    ],
  },
  {
    title: "Re-Design Starbucks App",
    categorySlug: "mobile-app",
    slug: "redesign-starbucks",
    image: "/images/projects/mobile-starbucks.png",
    description: "Redesigned the Starbucks Indonesia mobile application with a user-friendly interface, focusing on improved navigation, intuitive interactions, and a more seamless user experience through UI/UX design principles.",
    technologies: ["Kotlin", "Android"],
    github: "https://github.com/aikoextended/PPB-RedesignStarbucks",
    media: [
      { type: "image", src: "/images/projects/mobile-starbucks.png" },
    ],
  },
  {
    title: "Dice Roller",
    categorySlug: "mobile-app",
    slug: "dice-roller",
    image: "/images/projects/mobile-dice-roller.png",
    description: "Developed a simple Dice Roller application that simulates rolling dice with randomized results, providing an interactive and user-friendly experience for digital dice-based games.",
    technologies: ["Kotlin", "Android"],
    github: "https://github.com/aikoextended/PPB-Button-Component",
    media: [
      { type: "image", src: "/images/projects/mobile-dice-roller.png" },
    ],
  },
  {
    title: "Anime Riview Management - Laravel",
    categorySlug: "website",
    slug: "anime-review-laravelr",
    image: "/images/projects/web-anime-laravel.png",
    description: "Developed an Anime Review Management System using Laravel for both front-end and back-end development, providing features to manage anime information and user reviews through an integrated web application.",
    technologies: ["PHP", "Laravel", "MySQL"],
    github: "https://github.com/aikoextended/PBKK-ETS-laravel",
    media: [
      { type: "image", src: "/images/projects/web-anime-laravel.png" },
    ],
  },
  {
    title: "Anime Riview Manageement - Golang",
    categorySlug: "website",
    slug: "anime-review-golang",
    image: "/images/projects/web-anime-golang.png",
    description: "Developed an Anime Review Management System using Go (Golang) with the Gin framework for back-end development and Next.js for front-end development, creating a web application for managing anime information and user reviews.",
    technologies: ["Go", "Gin", "Next.js", "MySQL"],
    github: "https://github.com/aikoextended/PBKK-EAS-go",
    media: [
      { type: "image", src: "/images/projects/web-anime-golang.png" },
    ],
  },
  {
    title: "Cook Buddy",
    categorySlug: "ui-ux-design",
    slug: "cook-buddy-design",
    image: "/images/projects/design-cook-buddy.png",
    description: "Designed CookBuddy, an AI-powered recipe application UI/UX featuring speech recognition for hands-free cooking and calorie tracking. Created user flows and interactive prototypes for voice-controlled recipe navigation and AI-based food scanning to estimate calorie and nutritional content, focusing on an intuitive and user-friendly cooking experience.",
    technologies: ["Figma", "Design Thinking", "User Centered Design"],
    github: "https://intip.in/PutrisPortfolio",
    media: [
      { type: "image", src: "/images/projects/design-cook-buddy.png" },
    ],
  },
  {
    title: "ShopAR",
    categorySlug: "ui-ux-design",
    slug: "shop-ar",
    image: "/images/projects/design-shopar.png",
    description: "Designed ShopAR, a UI/UX concept for an AR-powered e-commerce application that enables users to browse, buy, and visualize products in their surroundings using Augmented Reality. Focused on creating intuitive navigation and seamless shopping interactions to enhance the online shopping experience.",
    technologies: ["Figma", "Design Thinking"],
    github: "https://intip.in/PutrisPortfolio",
    media: [
      { type: "image", src: "/images/projects/design-shopar.png" },
    ],
  },
  {
    title: "Saku Muslim",
    categorySlug: "ui-ux-design",
    slug: "saku-muslim",
    image: "/images/projects/design-saku-muslim.png",
    description: "Designed Saku Muslim, an all-in-one Islamic mobile application UI/UX that integrates Quran reading, prayer schedules, prayer and fasting tracking, daily dhikr, and Qibla direction features. Focused on creating an intuitive and accessible user experience to support users in managing their daily religious activities.",
    technologies: ["Figma", "Design Thinking"],
    github: "https://intip.in/PutrisPortfolio",
    media: [
      { type: "image", src: "/images/projects/design-saku-muslim.png" },
    ],
  },
  {
    title: "Kantin Informatika",
    categorySlug: "ui-ux-design",
    slug: "kantin-informatika",
    image: "/images/projects/design-kantin-informatika.png",
    description: "Designed Kantin Informatika, a UI/UX concept for a food ordering application aimed at reducing queues at food stalls. Incorporated features for browsing menus, placing orders, and tracking order status in real time, providing a more convenient and efficient food ordering experience.",
    technologies: ["Figma", "Design Thinking", "User Centered Design"],
    github: "https://intip.in/PutrisPortfolio",
    media: [
      { type: "image", src: "/images/projects/design-kantin-informatika.png" },
    ],
  },
  {
    title: "Veggie Slash",
    categorySlug: "game",
    slug: "veggie-slash",
    image: "/images/projects/game-veggie.png",
    description: "Developed Veggie Slash, an interactive arcade game inspired by Fruit Ninja, featuring vegetable-slashing mechanics using swipe gestures. Designed to deliver an engaging gameplay experience through fast-paced interactions, scoring systems, and reflex-based challenges.",
    technologies: ["Construct-3"],
    github: "https://intip.in/ViggieSlash",
    media: [
      { type: "image", src: "/images/projects/game-veggie.png" },
    ],
  },
  {
    title: "Pac-Meng",
    categorySlug: "game",
    slug: "pac-meng",
    image: "/images/projects/game-pac-meng.png",
    description: "Developed Pacmeng, an arcade maze game inspired by Pac-Man, featuring a cat as the main character and chickens as ghost enemies. Introduced a distinctive visual design with customized characters and gameplay elements while retaining the classic maze navigation and collectible mechanics.",
    technologies: ["Construct-3"],
    github: "https://intip.in/PacMeng",
    media: [
      { type: "image", src: "/images/projects/game-pac-meng.png" },
    ],
  },
  {
    title: "Checkers Multiplayer",
    categorySlug: "game",
    slug: "checkers-multiplayer",
    image: "/images/projects/game-checkers.png",
    description: "Developed Checkers Multiplayer, a network-based checkers game using Python and Pygame with a TCP/IP client-server architecture. Enabled two players to compete remotely over a network through a graphical interface, demonstrating multiplayer networking and game development concepts.",
    technologies: ["Python", "Pygame"],
    github: "https://github.com/aikoextended/Progjar-Tugas-EAS",
    media: [
      { type: "image", src: "/images/projects/game-checkers.png" },
    ],
  },
  {
    title: "Robin Saves the Cat",
    categorySlug: "game",
    slug: "robin-saves",
    image: "/images/projects/game-robin-cat.png",
    description: "Developed Robin Saves the Cat, a maze-solving game where players navigate through labyrinths to rescue a cat by finding the shortest path to the destination. Focused on maze navigation and shortest-path algorithms to create an engaging puzzle-solving experience.",
    technologies: ["Python", "Pygame"],
    github: "https://github.com/aikoextended/PAA-Quiz2",
    media: [
      { type: "image", src: "/images/projects/game-robin-cat.png" },
    ],
  },
  {
    title: "Object Modeling: Scarlett Perfume",
    categorySlug: "3d-modeling",
    slug: "scarlett-parfume",
    image: "/images/projects/3d-parfume1.png",
    description: "Created a 3D model of Scarlett Cotton Candy perfume, focusing on detailed object modeling, realistic texturing, lighting setup, and rendering to achieve a visually appealing and realistic product visualization.",
    technologies: ["Blender"],
    github: "https://github.com/aikoextended",
    media: [
      { type: "image", src: "/images/projects/3d-parfume1.png" },
      { type: "image", src: "/images/projects/3d-parfume2.png" },
    ],
  },
  {
    title: "Room Modeling: Toilet",
    categorySlug: "3d-modeling",
    slug: "toilet",
    image: "/images/projects/3d-toilet.png",
    description: "Created a realistic 3D model of a real-world toilet interior, focusing on architectural modeling, detailed texturing, lighting setup, and rendering to accurately visualize the space and its interior elements.",
    technologies: ["Blender"],
    github: "https://github.com/aikoextended",
    media: [
      { type: "image", src: "/images/projects/3d-toilet.png" },
    ],
  },
  {
    title: "Commercial Animation: ITS Orange",
    categorySlug: "3d-modeling",
    slug: "its-orange",
    image: "/images/projects/3d-animasi.png",
    description: "Created a 3D commercial animation for ITS Orange, featuring dynamic product movements, including dropping an orange into water, pouring water, and rotating product shots. Focused on animation techniques, object movement, and visual presentation to create an engaging promotional video.",
    technologies: ["Blender"],
    github: "https://github.com/aikoextended",
    media: [
      { type: "image", src: "/images/projects/3d-animasi.png" },
      { type: "video", src: "/videos/projects/3d-animasi.mp4" },
    ],
  },
  {
    title: "Apotek Sejahtera Database System",
    categorySlug: "others",
    slug: "apotek-sejahtera-database",
    image: "/images/projects/others-apotek-database.png",
    description: "Developed an integrated Pharmacy Management Database System for Apotek Sejahtera to manage product inventory, employees, customers, suppliers, purchases, and sales transactions. Implemented features for stock monitoring, medicine expiration tracking, and customer transaction history to improve data accuracy and operational efficiency.",
    technologies: ["SQL", "Database Design", "Microsoft Access"],
    github: "https://intip.in/DrugstoreDatabase",
    media: [
      { type: "image", src: "/images/projects/others-apotek-database.png" },
    ],
  },
];
