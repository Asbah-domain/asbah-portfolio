// Project Data
const projectsData = [
    {
        id: 1,
        title: "Todo App with LocalStorage",
        description: "A feature-rich todo application with categories, priority levels, and persistent storage.",
        technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        category: "interactive",
        image: "📝",
        liveLink: "https://your-github.io/todo-app",
        githubLink: "https://github.com/your-username/todo-app"
    },
    {
        id: 2,
        title: "Weather App",
        description: "Real-time weather application with city search and weather forecasts using Weather API.",
        technologies: ["HTML", "CSS", "JavaScript", "API"],
        category: "api",
        image: "🌤️",
        liveLink: "https://your-github.io/weather-app",
        githubLink: "https://github.com/your-username/weather-app"
    },
    {
        id: 3,
        title: "Typing Speed Test",
        description: "Interactive typing speed test with timer, WPM calculation, and accuracy tracking.",
        technologies: ["HTML", "CSS", "JavaScript"],
        category: "interactive",
        image: "⌨️",
        liveLink: "https://your-github.io/typing-test",
        githubLink: "https://github.com/your-username/typing-test"
    },
    {
        id: 4,
        title: "E-commerce Shopping Cart",
        description: "Shopping cart system with add/remove items, quantity management, and total calculation.",
        technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        category: "webapp",
        image: "🛒",
        liveLink: "https://your-github.io/shopping-cart",
        githubLink: "https://github.com/your-username/shopping-cart"
    },
    {
        id: 5,
        title: "Quote Generator",
        description: "Random quote generator with copy to clipboard and social media sharing functionality.",
        technologies: ["HTML", "CSS", "JavaScript", "API"],
        category: "api",
        image: "💬",
        liveLink: "https://your-github.io/quote-generator",
        githubLink: "https://github.com/your-username/quote-generator"
    },
    {
        id: 6,
        title: "Kanban Board",
        description: "Interactive Kanban board with drag-and-drop functionality and task management.",
        technologies: ["HTML", "CSS", "JavaScript", "Drag & Drop API"],
        category: "interactive",
        image: "📊",
        liveLink: "https://your-github.io/kanban-board",
        githubLink: "https://github.com/your-username/kanban-board"
    }
];

// DOM Elements
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

// Render Projects
function renderProjects(filter = 'all') {
    projectsGrid.innerHTML = '';

    const filteredProjects = filter === 'all'
        ? projectsData
        : projectsData.filter(project => project.category === filter);

    filteredProjects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.classList.add('project-card');
        projectCard.innerHTML = `
            <div class="project-image">
                ${project.image}
            </div>
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech =>
            `<span class="tech-tag">${tech}</span>`
        ).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.liveLink}" target="_blank">Live Demo</a>
                    <a href="${project.githubLink}" target="_blank">GitHub</a>
                </div>
            </div>
        `;
        projectsGrid.appendChild(projectCard);
    });
}

// Filter Functionality
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Render filtered projects
        renderProjects(button.getAttribute('data-filter'));
    });
});

// Initial Render
renderProjects();