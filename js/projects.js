
const portfolioProjects = [
    {
        title: "Cloud-Native Task Manager",
        category: "Cloud & DevOps",
        icon: "cloud",
        description:
            "A containerized task management application integrating automated CI/CD, cloud infrastructure provisioning, Kubernetes deployment and monitoring.",
        technologies: [
            "AWS",
            "Docker",
            "Kubernetes",
            "Jenkins",
            "Terraform",
            "Prometheus",
            "Grafana"
        ],
        github:
            "https://github.com/shamiltech8/cloud-native-task-manager",
        image: null,
        highlights: [
            "Flask application with PostgreSQL database.",
            "Automated Jenkins CI/CD pipeline.",
            "Container image management using AWS ECR.",
            "Kubernetes deployment and service configuration.",
            "Infrastructure provisioning using Terraform.",
            "Monitoring using Prometheus and Grafana."
        ]
    },
    {
        title: "Server Health Monitor",
        category: "Systems & Monitoring",
        icon: "activity",
        description:
            "An automated server monitoring solution built with Bash and Python to track system health, generate reports and provide threshold-based alerts.",
        technologies: [
            "Linux",
            "Bash",
            "Python",
            "Cron",
            "Docker",
            "AWS"
        ],
        github:
            "https://github.com/shamiltech8/server-health-monitor",
        image: null,
        highlights: [
            "CPU, memory and disk utilization monitoring.",
            "System uptime and service health checks.",
            "Automated logging and report generation.",
            "Scheduled execution using Cron.",
            "Threshold-based alerting and log cleanup."
        ]
    },
    {
        title: "Ansible Automation with Jenkins",
        category: "Infrastructure Automation",
        icon: "workflow",
        description:
            "An infrastructure automation lab integrating Ansible and Jenkins for server configuration, application deployment and automated verification.",
        technologies: [
            "Ansible",
            "Jenkins",
            "AWS EC2",
            "Docker",
            "Nginx",
            "Linux"
        ],
        github:
            "https://github.com/shamiltech8/Ansible-jenkins-lab",
        image: null,
        highlights: [
            "Reusable Ansible roles and playbooks.",
            "Remote server configuration over SSH.",
            "Docker-based Nginx deployment.",
            "Jenkins integration for automation.",
            "Application and infrastructure verification."
        ]
    },
    {
        title: "IT Infrastructure & Service Operations",
        category: "IT Operations / Ongoing",
        icon: "server",
        description:
            "An ongoing practical infrastructure operations lab focused on IT service management, endpoint support, system administration and troubleshooting.",
        technologies: [
            "GLPI",
            "Windows",
            "PowerShell",
            "Linux",
            "Docker",
            "Networking"
        ],
        github:
            "https://github.com/shamiltech8/It-Infrastructure-Service-Operations",
        image: null,
        highlights: [
            "GLPI helpdesk and incident management.",
            "SLA assignment and automation.",
            "IT asset management and allocation.",
            "Windows hardware and OS diagnostics.",
            "PowerShell-based system administration."
        ]
    }
];


document.addEventListener("DOMContentLoaded", () => {

    let currentProject = 0;

    const card = document.getElementById("project-card");
    const visual = document.getElementById("project-visual");
    const category = document.getElementById("project-category");
    const name = document.getElementById("project-name");
    const description = document.getElementById("project-description");
    const technologies = document.getElementById("project-technologies");
    const github = document.getElementById("project-github");

    const previous = document.getElementById("project-prev");
    const next = document.getElementById("project-next");
    const indicators = document.getElementById("project-indicators");
    const counter = document.getElementById("project-counter");

    const details = document.getElementById("project-details");
    const dialog = document.getElementById("project-dialog");
    const dialogClose = document.getElementById("dialog-close");

    if (!card || !indicators || !dialog) {
        console.warn("Project carousel structure not found.");
        return;
    }


    function renderIcons() {

        if (window.lucide) {
            window.lucide.createIcons();
        }

    }


    function createIndicators() {

        portfolioProjects.forEach((project, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "project-indicator";

            button.setAttribute(
                "aria-label",
                `Show project ${index + 1}: ${project.title}`
            );

            button.addEventListener("click", () => {
                showProject(index);
            });

            indicators.appendChild(button);

        });

    }


    function showProject(index) {

        const total = portfolioProjects.length;

        currentProject = (index + total) % total;

        const project = portfolioProjects[currentProject];

        category.textContent = project.category;
        name.textContent = project.title;
        description.textContent = project.description;
        github.href = project.github;

        technologies.replaceChildren();

        project.technologies.forEach((technology) => {

            const tag = document.createElement("span");

            tag.className = "project-tech-tag";
            tag.textContent = technology;

            technologies.appendChild(tag);

        });


        visual.replaceChildren();

        if (project.image) {

            const image = document.createElement("img");

            image.src = project.image;
            image.alt = `${project.title} project screenshot`;
            image.className = "project-image";

            visual.appendChild(image);

        } else {

            const placeholder = document.createElement("div");
            placeholder.className = "project-placeholder";

            const icon = document.createElement("i");
            icon.setAttribute("data-lucide", project.icon);

            const label = document.createElement("span");
            label.textContent = "Project Visual";

            placeholder.append(icon, label);
            visual.appendChild(placeholder);

        }


        const buttons = indicators.querySelectorAll(
            ".project-indicator"
        );

        buttons.forEach((button, buttonIndex) => {

            const active = buttonIndex === currentProject;

            button.classList.toggle("active", active);

            if (active) {
                button.setAttribute("aria-current", "true");
            } else {
                button.removeAttribute("aria-current");
            }

        });


        counter.textContent =
            `${String(currentProject + 1).padStart(2, "0")} / ` +
            `${String(total).padStart(2, "0")}`;


        card.classList.remove("project-enter");

        void card.offsetWidth;

        card.classList.add("project-enter");

        renderIcons();

        console.log(
            `Active project: ${project.title}`
        );

    }


    previous.addEventListener("click", () => {
        showProject(currentProject - 1);
    });

    next.addEventListener("click", () => {
        showProject(currentProject + 1);
    });


    document.querySelector(".project-carousel")
        .addEventListener("keydown", (event) => {

            if (event.key === "ArrowLeft") {

                event.preventDefault();
                showProject(currentProject - 1);

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();
                showProject(currentProject + 1);

            }

        });


    details.addEventListener("click", () => {

        const project = portfolioProjects[currentProject];

        document.getElementById("dialog-title")
            .textContent = project.title;

        document.getElementById("dialog-description")
            .textContent = project.description;

        const highlights = document.getElementById(
            "dialog-highlights"
        );

        highlights.replaceChildren();

        project.highlights.forEach((highlight) => {

            const item = document.createElement("li");

            item.textContent = highlight;

            highlights.appendChild(item);

        });

        dialog.showModal();

    });


    dialogClose.addEventListener("click", () => {
        dialog.close();
    });


    createIndicators();

    showProject(0);

    console.log(
        `Portfolio projects loaded: ${portfolioProjects.length}`
    );

    console.log("Project carousel initialized successfully.");

});
