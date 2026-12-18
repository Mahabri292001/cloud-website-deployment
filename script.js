
// ==========================================
// ENTERPRISE CLOUD PORTFOLIO
// Main JavaScript File
// ==========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll("#nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

}


// 2. AUTOMATIC CURRENT YEAR

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 3. PROJECT INFORMATION

const projects = [
    {
        title: "Cloud Website Deployment",
        description: "Build and deploy a responsive enterprise portfolio website using cloud hosting services. Learn website development, version control and cloud deployment.",
        technology: "HTML, CSS, JavaScript, Git, GitHub, Microsoft Azure"
    },

    {
        title: "Cloud Monitoring Dashboard",
        description: "Create a cloud monitoring dashboard to understand resource utilization, application performance, availability and infrastructure health.",
        technology: "AWS, CloudWatch, Monitoring, Analytics"
    },

    {
        title: "Customer Churn Prediction",
        description: "Analyze customer data, identify churn patterns and develop a machine learning model to predict customers who may leave a business.",
        technology: "Python, Pandas, NumPy, Scikit-learn, Machine Learning"
    },

    {
        title: "AI Document Assistant",
        description: "Develop an AI-powered document assistant that processes uploaded documents and answers user questions using retrieval-based techniques.",
        technology: "Python, RAG, LLM, Embeddings, Vector Database"
    },

    {
        title: "AI Chatbot on Cloud",
        description: "Build an AI chatbot with an API backend and deploy it to a cloud environment for scalable access.",
        technology: "Python, FastAPI, REST API, Docker, Cloud"
    }
];


// 4. PROJECT DETAILS MODAL

const modal = document.getElementById("project-modal");

const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalTech = document.getElementById("modal-tech");

const closeModal = document.getElementById("close-modal");


// Open project details

if (modal && modalTitle && modalDescription && modalTech) {

    document.querySelectorAll(".details-btn").forEach(button => {

        button.addEventListener("click", () => {

            const projectIndex = Number(button.dataset.project);
            const project = projects[projectIndex];

            if (!project) {
                console.error("Project details not found.");
                return;
            }

            modalTitle.textContent = project.title;

            modalDescription.textContent = project.description;

            modalTech.textContent = "Technologies: " + project.technology;

            modal.classList.add("show");

        });

    });


    // Close using close button

    if (closeModal) {

        closeModal.addEventListener("click", () => {
            modal.classList.remove("show");
        });

    }


    // Close by clicking outside popup

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            modal.classList.remove("show");
        }

    });


    // Close using Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            modal.classList.remove("show");
        }

    });

}


// 5. CONSOLE MESSAGE

console.log("Enterprise Cloud Portfolio Loaded Successfully!");
