/**
 * Portfolio project cards.
 *
 * Each entry is rendered by src/components/project-card.js. Optional `interval`
 * on an image mirrors Bootstrap's data-bs-interval attribute.
 */
export const projects = [
  {
    id: "hotel-review-system",
    title: "HOTEL REVIEW SYSTEM MICROSERVICE",
    description:
      "Microservice application enabling seamless CRUD operations across user, hotel, and rating services via a unified API Gateway with Netflix Eureka for service discovery.",
    role: "Solo",
    duration: "5 days",
    images: ["./img/hotel-micro/1.jpg", "./img/hotel-micro/2.jpg"],
    techStack: [
      "Java.svg",
      "MySQL.svg",
      "MongoDB.svg",
      "PostgresSQL.svg",
      "Spring.svg",
      "IntelliJ IDEA.svg",
    ],
    links: {
      view: "https://github.com/Gaurav000001/Hotel-Review-System-Microservice",
      github: "https://github.com/Gaurav000001/Hotel-Review-System-Microservice",
    },
  },
  {
    id: "boat-lifestyle",
    title: "BOAT LIFESTYLE",
    description:
      "Boat LifeStyle: An e-commerce hub for boat lifestyle enthusiasts. Find a variety of music-related products and tech gadgets. Enjoy features like real-time search, user authentication, and seamless cart management for an effortless shopping experience.",
    role: "Solo",
    duration: "10 days",
    images: [
      "./img/boat/1.png",
      "./img/boat/2.png",
      "./img/boat/3.png",
      "./img/boat/4.png",
      "./img/boat/5.png",
    ],
    techStack: [
      "HTML5.svg",
      "CSS3.svg",
      "Sass.svg",
      "Bootstrap.svg",
      "JavaScript.svg",
    ],
    links: {
      view: "https://saurav-boat.vercel.app/",
      github: "https://github.com/Saurabh8657/Saurav_Boat",
    },
  },
  {
    id: "asos-clone",
    title: "ASOS Clone",
    description:
      "ASOS Online Shopping: Your go-to e-commerce destination for fashion enthusiasts. Discover a wide range of clothing, accessories, and beauty products. Enjoy features like real-time search, user authentication, and seamless cart management for an effortless shopping experience.",
    role: "Solo",
    duration: "5 days",
    images: [
      "./img/ASOS-Clone/1.png",
      "./img/ASOS-Clone/2.png",
      "./img/ASOS-Clone/3.png",
    ],
    techStack: ["HTML5.svg", "CSS3.svg", "JavaScript.svg", "GitHub.svg"],
    links: {
      view: "https://hilarious-sundae-583cc6.netlify.app/",
      github: "https://github.com/Gaurav000001/ASOS-Clone",
    },
  },
  {
    id: "pharmeasy-clone",
    title: "PharmEasy Clone",
    description:
      "PharmEasy: Your one-stop solution for online pharmacy needs. Explore a diverse range of prescription drugs, over-the-counter medications, healthcare products, and diagnostic tests. Enjoy features like real-time search, user authentication, and seamless order management for a hassle-free healthcare experience.",
    role: "Team Lead",
    duration: "5 days",
    images: [
      "./img/PharmEasy-Clone/1.png",
      "./img/PharmEasy-Clone/2.png",
      "./img/PharmEasy-Clone/3.png",
      "./img/PharmEasy-Clone/4.png",
    ],
    techStack: ["HTML5.svg", "CSS3.svg", "JavaScript.svg", "GitHub.svg"],
    links: {
      view: "https://venerable-lebkuchen-08deda.netlify.app/",
      github: "https://github.com/Gaurav000001/PharmEasy-Clone",
    },
  },
  {
    id: "tender-management-cli",
    title: "Tender Management CLI",
    description:
      "A C.L.I. Based Application for Tender Management, which allows users to Place a Bid for any Open Tender, browse his/her bid history, Update their profile, change their password, and Delete a Bid, Using Java with J.D.B.C. and MySQL database.",
    role: "Team Lead",
    duration: "5 days",
    images: [{ src: "./img/Tender-Management/1.jpg", interval: 1000 }],
    techStack: ["Java.svg", "MySQL.svg", "GitHub.svg"],
    links: {
      view: "https://github.com/Gaurav000001/Tender-Management-CLI",
      github: "https://github.com/Gaurav000001/Tender-Management-CLI",
    },
  },
  {
    id: "amusement-park",
    title: "Amusement Park",
    description:
      "An RESTful web service that allows customers to book any available activity and generate relative bills as a ticket. It allows the Admin to do CRUD Operations for Activity Management, Also been capable of showing suggestions of activity to users.",
    role: "Team Lead",
    duration: "5 days",
    images: [{ src: "./img/Amusement-Park/amusement_park_project.jpg", interval: 1000 }],
    techStack: ["Java.svg", "Spring.svg", "MySQL.svg", "GitHub.svg"],
    links: {
      view: "https://github.com/Gaurav000001/Kentaki-Amusement-Park",
      github: "https://github.com/Gaurav000001/Kentaki-Amusement-Park",
    },
  },
  {
    id: "benacademy",
    title: "Benacademy",
    description: "Developed an educational management platform incorporating Generative AI.",
    role: "Team Lead",
    duration: "5 days",
    images: [{ src: "./img/Benacademy/benacademy_logo.png", interval: 1000 }],
    techStack: ["Python.svg", "Django.svg", "MySQL.svg", "GitHub.svg"],
    links: {
      view: "https://github.com/Gaurav000001/Benacademy",
      github: "https://github.com/Gaurav000001/Benacademy",
    },
  },
  {
    id: "portfolio",
    title: "Portfolio",
    description:
      "Experience the fusion of creativity and precision in my portfolio projects, where I demonstrate mastery of HTML, CSS, SCSS, and intricate transition and animation effects. Crafted with meticulous attention to detail, these projects exemplify pixel-perfect design. Join me on my journey through Figma, where innovation thrives, and unparalleled user experiences come to life.",
    role: "Solo Project",
    duration: "2 days",
    images: [
      { src: "./img/Portfolio/1.png", interval: 1000 },
      { src: "./img/Portfolio/2.png", interval: 500 },
      { src: "./img/Portfolio/3.png", interval: 500 },
      { src: "./img/Portfolio/4.png", interval: 500 },
    ],
    techStack: [
      "HTML5.svg",
      "CSS3.svg",
      "Sass.svg",
      "JavaScript.svg",
      "Bootstrap.svg",
    ],
    links: {
      view: "https://gaurav000001.github.io/",
      github: "https://github.com/gaurav000001/gaurav000001.github.io",
    },
  },
];
