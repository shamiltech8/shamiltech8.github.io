
const portfolioProjects = [

    {
        title: "Cloud-Native Task Manager",
        architecture: "assets/images/projects/cloud-native-task-manager/architecture/cloud-native-architecture.svg",

        category: "Cloud Infrastructure & DevOps",
        icon: "cloud",

        description:
            "An end-to-end DevOps project demonstrating automated application delivery, container orchestration, AWS infrastructure management, security hardening and observability.",

        technologies: [
            "AWS",
            "Docker",
            "Kubernetes",
            "Jenkins",
            "Terraform",
            "Prometheus",
            "Grafana",
            "Python",
            "Flask",
            "PostgreSQL",
            "Nginx",
            "Linux"
        ],

        github:
            "https://github.com/shamiltech8/cloud-native-task-manager",

        image:
            "assets/images/projects/cloud-native-task-manager/screenshots/jenkins-pipeline.webp",

        imageAlt:
            "Jenkins CI/CD pipeline execution for the Cloud-Native Task Manager",

        status: "Implemented and validated in a lab",

        overview:
            "A Flask and PostgreSQL task management application built to demonstrate the complete DevOps lifecycle, from application development and automated testing to container deployment, infrastructure automation, monitoring and troubleshooting.",

        metrics: [
            {
                value: "8",
                label: "CI/CD Pipeline Stages"
            },
            {
                value: "3/3",
                label: "Available Flask Replicas"
            },
            {
                value: "4/4",
                label: "Passing Automated Tests"
            },
            {
                value: "4",
                label: "Grafana Dashboards"
            },
            {
                value: "6",
                label: "Prometheus Alert Rules"
            },
            {
                value: "1.28s",
                label: "Recorded Test Duration"
            }
        ],

        highlights: [
            "Developed a Flask application with PostgreSQL, SQLAlchemy and Gunicorn.",

            "Implemented an eight-stage Jenkins CI/CD pipeline for automated testing, image publishing and deployment.",

            "Published versioned Docker images to Amazon ECR using build numbers and Git commit identifiers.",

            "Deployed three Flask replicas to Kubernetes using Minikube, with successful rollout verification.",

            "Managed AWS EC2, ECR and security group resources through Terraform with encrypted S3 remote state and state locking.",

            "Implemented Prometheus monitoring and four Grafana dashboards covering application, container, Linux and Kubernetes metrics.",

            "Configured six Prometheus alert rules and verified Flask instance failure detection.",

            "Applied container hardening using a non-root user, read-only filesystem, dropped capabilities and restricted privilege escalation.",

            "Validated four automated tests against an isolated PostgreSQL test database."
        ],

        workflow: [
            "GitHub Source Code",
            "Jenkins Checkout",
            "Project Check",
            "Install Dependencies",
            "Start CI Database",
            "Execute pytest",
            "Build Docker Image",
            "Push Image to Amazon ECR",
            "Deploy to Kubernetes"
        ],

        screenshots: [
            {
                src: "assets/images/projects/cloud-native-task-manager/screenshots/jenkins-pipeline.webp",
                title: "Jenkins CI/CD Pipeline",
                description:
                    "Automated application build, testing, image publishing and deployment workflow."
            },
            {
                src: "assets/images/projects/cloud-native-task-manager/screenshots/kubectl-pods.webp",
                title: "Kubernetes Deployment",
                description:
                    "Application workload, pod readiness and deployment verification in Minikube."
            },
            {
                src: "assets/images/projects/cloud-native-task-manager/screenshots/grafana-dashboard.webp",
                title: "Application Monitoring",
                description:
                    "Application metrics visualized through Grafana dashboards."
            },
            {
                src: "assets/images/projects/cloud-native-task-manager/screenshots/grafana-kubernetes.webp",
                title: "Kubernetes Monitoring",
                description:
                    "Kubernetes workload and resource monitoring."
            },
            {
                src: "assets/images/projects/cloud-native-task-manager/screenshots/prometheus-targets.webp",
                title: "Prometheus Targets",
                description:
                    "Monitoring target discovery and scrape health verification."
            },
            {
                src: "assets/images/projects/cloud-native-task-manager/screenshots/prometheus-alert-firing.webp",
                title: "Failure Detection and Alerting",
                description:
                    "Verified Prometheus alert firing during a controlled application failure."
            }
        ],

        challenges: [
            {
                title: "Expired Amazon ECR Authentication",
                problem:
                    "Kubernetes pods encountered ImagePullBackOff because the ECR authorization token had expired.",
                solution:
                    "Added an automated ECR image-pull secret refresh process to the Jenkins deployment workflow.",
                result:
                    "Successfully restored image authentication and verified three available Flask replicas."
            },
            {
                title: "Jenkins Pipeline Syntax Failure",
                problem:
                    "Jenkins rejected a Docker build stage placed outside the declarative stages block.",
                solution:
                    "Inspected console logs and corrected the Jenkinsfile stage structure.",
                result:
                    "Jenkins accepted the pipeline structure and executed the Docker build stage."
            },
            {
                title: "PostgreSQL Connectivity Failure",
                problem:
                    "Local pytest execution could not resolve the Kubernetes PostgreSQL service hostname.",
                solution:
                    "Configured Kubernetes port forwarding and an isolated PostgreSQL test database.",
                result:
                    "All four automated tests passed in a recorded execution time of 1.28 seconds."
            },
            {
                title: "Inconsistent Prometheus Metrics",
                problem:
                    "Scraping application metrics through a load-balanced endpoint caused inconsistent collection.",
                solution:
                    "Configured direct scraping of individual Flask containers through dedicated local ports.",
                result:
                    "Removed random load-balancer routing from the application metrics collection path."
            }
        ],

        security: [
            "Non-root application container using UID 10001.",
            "Read-only root filesystem.",
            "Disabled privilege escalation.",
            "Dropped Linux capabilities.",
            "Kubernetes Secrets for sensitive configuration.",
            "NetworkPolicy restricting PostgreSQL access.",
            "Authenticated Amazon ECR image pulls.",
            "Manual approval before Terraform apply."
        ],

        limitations: [
            "Kubernetes deployment runs locally using Minikube, not Amazon EKS.",
            "Terraform infrastructure automation is a separate workflow.",
            "Ansible configuration management is documented as a separate lab.",
            "Prometheus alert firing was verified; Alertmanager notification delivery is not claimed.",
            "Recorded metrics represent historical lab validation, not live production performance."
        ]
    },


    {
        title: "Server Health Monitor",
        architecture: "assets/images/projects/server-health-monitor/architecture/monitoring-architecture.svg",

        category: "Systems Monitoring & Automation",
        icon: "activity",

        description:
            "An automated Linux monitoring solution built with Bash and Python to collect system metrics, check service availability, generate health reports and support containerized execution.",

        technologies: [
            "Linux",
            "Bash",
            "Python",
            "psutil",
            "JSON",
            "Docker",
            "Docker Compose",
            "Git"
        ],

        github:
            "https://github.com/shamiltech8/server-health-monitor",

        image:
            "assets/images/projects/server-health-monitor/screenshots/python-monitor.webp",

        imageAlt:
            "Python-based Linux server health monitoring output",

        status: "Implemented in a lab",

        overview:
            "A Linux system monitoring project containing two independent implementations using Bash scripting and modular Python programming. The project demonstrates resource monitoring, service inspection, configurable thresholds, structured logging, health report generation and containerization.",

        metrics: [
            {
                value: "2",
                label: "Monitoring Implementations"
            },
            {
                value: "5",
                label: "Core Monitoring Categories"
            },
            {
                value: "2",
                label: "Container Execution Methods"
            }
        ],

        highlights: [
            "Developed two independent monitoring implementations using Bash and Python.",

            "Collected CPU, memory, disk, uptime and selected service health information.",

            "Implemented Linux process inspection and internet connectivity checks in Bash scripts.",

            "Built a modular Python monitoring application using psutil.",

            "Implemented configurable monitoring thresholds through JSON configuration.",

            "Generated timestamped logs and structured system health reports.",

            "Implemented log cleanup functionality in Bash and Python.",

            "Containerized the Python monitoring application using Docker.",

            "Configured Docker Compose for repeatable container execution.",

            "Maintained project source code and technical documentation using Git and GitHub."
        ],

        workflow: [
            "Execute Monitoring Script",
            "Load Monitoring Configuration",
            "Collect System Resource Metrics",
            "Check Selected Services",
            "Write Timestamped Logs",
            "Generate Health Report",
            "Perform Log Cleanup",
            "Complete Monitoring Cycle"
        ],

        screenshots: [
            {
                src: "assets/images/projects/server-health-monitor/screenshots/python-monitor.webp",
                title: "Python System Monitoring",
                description:
                    "Modular Python monitoring implementation displaying system resource and service health information."
            },
            {
                src: "assets/images/projects/server-health-monitor/screenshots/bash-monitor.webp",
                title: "Bash System Monitoring",
                description:
                    "Linux shell scripts collecting system information and displaying health monitoring output."
            },
            {
                src: "assets/images/projects/server-health-monitor/screenshots/docker-run.webp",
                title: "Docker Container Execution",
                description:
                    "Execution of the containerized Python monitoring application."
            },
            {
                src: "assets/images/projects/server-health-monitor/screenshots/docker-compose.webp",
                title: "Docker Compose Execution",
                description:
                    "Building and executing the monitoring application using Docker Compose."
            }
        ],

        challenges: [
            {
                title: "Modular Monitoring Design",
                problem:
                    "Different system resources and services require different monitoring checks.",
                solution:
                    "Organized the Python implementation into dedicated CPU, memory, disk, uptime and service monitoring modules.",
                result:
                    "Established a modular monitoring application with separate monitoring responsibilities."
            },
            {
                title: "Monitoring Configuration",
                problem:
                    "Monitoring thresholds need to be configurable for different system environments.",
                solution:
                    "Implemented JSON-based configuration and a dedicated configuration loader.",
                result:
                    "Monitoring thresholds can be adjusted through the configuration file."
            },
            {
                title: "Repeatable Application Execution",
                problem:
                    "Application dependencies and runtime environments can differ between systems.",
                solution:
                    "Packaged the Python monitor using Docker and configured Docker Compose.",
                result:
                    "Provided container-based execution methods for the monitoring application."
            },
            {
                title: "Monitoring Output Management",
                problem:
                    "Monitoring results need to be recorded and organized for later inspection.",
                solution:
                    "Implemented timestamped logging, report generation and log cleanup functionality.",
                result:
                    "Produced structured monitoring output with dedicated log and report locations."
            }
        ],

        security: [],

        limitations: [
            "The current monitor executes one monitoring cycle and then exits.",

            "Continuous or scheduled monitoring is not configured in the current documented implementation.",

            "An email alert module exists, but successful SMTP delivery has not been verified.",

            "Docker containers do not automatically have access to host systemd services.",

            "The current Docker Compose configuration does not persist logs and reports through host volume mounts.",

            "AWS deployment, CI/CD and Prometheus integration remain future improvements."
        ]
    },

    {
        title: "Ansible Automation with Jenkins",
        architecture: "assets/images/projects/ansible-jenkins/architecture/ansible-architecture.svg",

        category: "Infrastructure Automation & Configuration Management",
        icon: "workflow",

        description:
            "An infrastructure automation project integrating Jenkins and Ansible to configure Linux servers, verify AWS EC2 connectivity and automate Docker application health checks.",

        technologies: [
            "Ansible",
            "Jenkins",
            "AWS EC2",
            "Linux",
            "Docker",
            "Nginx",
            "SSH",
            "YAML",
            "Git"
        ],

        github:
            "https://github.com/shamiltech8/Ansible-jenkins-lab",

        image: "assets/images/projects/ansible-jenkins/architecture/ansible-architecture.svg",

        imageAlt:
            "Jenkins and Ansible infrastructure automation architecture",

        status: "Implemented and validated in a lab",

        overview:
            "A hands-on infrastructure automation project demonstrating how Jenkins executes Ansible playbooks to inspect and configure an AWS EC2 Linux server. The implementation uses SSH authentication, reusable Ansible roles, configuration file management and automated Docker Nginx verification.",

        metrics: [
            {
                value: "8",
                label: "Jenkins Pipeline Stages"
            },
            {
                value: "2",
                label: "Reusable Ansible Roles"
            },
            {
                value: "7",
                label: "Successful Final Verification Tasks"
            },
            {
                value: "0",
                label: "Final Verification Task Failures"
            }
        ],

        highlights: [
            "Integrated Ansible playbook execution into an eight-stage Jenkins pipeline.",

            "Implemented Ansible syntax validation and local automation testing.",

            "Automated SSH connectivity checks against an AWS EC2 Linux server.",

            "Automated remote hostname, operating system and disk space inspection.",

            "Verified the existence and running state of a Docker Nginx container.",

            "Implemented Ansible-managed configuration file creation and verification.",

            "Organized server inspection and application verification into two reusable Ansible roles.",

            "Practiced controlled failure simulation and recovery using Ansible block, rescue and always.",

            "Used Jenkins-managed SSH credentials and enabled SSH host-key verification.",

            "Recorded seven successful tasks and zero failures in the final verification playbook."
        ],

        workflow: [
            "Check Git and Ansible Tools",
            "Validate Playbook Syntax",
            "Run Local Ansible Automation",
            "Test EC2 SSH Connectivity",
            "Inspect EC2 Server",
            "Verify Docker Nginx",
            "Configure EC2 with Ansible",
            "Run Final Project Verification"
        ],

        screenshots: [],

        challenges: [
            {
                title: "Jenkins Pipeline Structure",
                problem:
                    "The Jenkins pipeline required syntax corrections during the integration of Ansible automation.",
                solution:
                    "Corrected the Jenkinsfile structure and separated automation into defined pipeline stages.",
                result:
                    "Established an eight-stage pipeline for local and remote automation."
            },
            {
                title: "Secure Remote Server Authentication",
                problem:
                    "Jenkins required authenticated SSH access to execute Ansible tasks on the EC2 server.",
                solution:
                    "Integrated Jenkins SSH credentials and enabled SSH host-key checking.",
                result:
                    "Established credential-managed remote server connectivity."
            },
            {
                title: "Unnecessary Privilege Escalation",
                problem:
                    "Elevated permissions were unnecessary for application verification tasks.",
                solution:
                    "Removed unnecessary privilege escalation from Nginx verification and restricted elevated access to configuration file creation.",
                result:
                    "Reduced the scope of privileged automation tasks."
            },
            {
                title: "Reusable Automation Design",
                problem:
                    "Server inspection and application verification required repeatable automation.",
                solution:
                    "Organized the implementation into server_setup and app_verify roles.",
                result:
                    "The final verification playbook recorded seven successful tasks and zero failures."
            },
            {
                title: "Failure Handling Practice",
                problem:
                    "Automation workflows need to handle task failures predictably.",
                solution:
                    "Created separate local playbooks for controlled failure simulation and block, rescue and always handling.",
                result:
                    "Established dedicated playbooks for practicing failure and recovery behavior."
            }
        ],

        security: [
            "Jenkins-managed SSH credentials.",
            "SSH host-key verification.",
            "Restricted privilege escalation.",
            "Private keys and credentials excluded from portfolio content."
        ],

        limitations: [
            "The project verifies an existing EC2 server rather than provisioning cloud infrastructure.",

            "The Jenkins pipeline verifies an existing Docker Nginx container rather than deploying it.",

            "Failure and recovery playbooks are separate local practice exercises.",

            "Seven successful tasks and zero failures refer to the recorded final verification playbook.",

            "No original implementation screenshots were captured. Architecture diagrams and repository documentation are used as supporting evidence.",

            "This is a hands-on automation lab, not a production-audited infrastructure service."
        ]
    },


    {
        title: "IT Infrastructure & Service Operations",
        architecture: "assets/images/projects/it-infrastructure-operations/architecture/infrastructure-architecture.svg",

        category: "Infrastructure & Systems Operations",
        icon: "server",

        description:
            "An ongoing simulated business IT infrastructure project integrating centralized service management, Windows administration, endpoint diagnostics, identity and access management, and secure file-sharing operations.",

        technologies: [
            "GLPI",
            "Windows",
            "PowerShell",
            "Linux",
            "Docker",
            "Docker Compose",
            "MariaDB",
            "NTFS",
            "SMB",
            "Git"
        ],

        github:
            "https://github.com/shamiltech8/It-Infrastructure-Service-Operations",

        image:
            "assets/images/projects/it-infrastructure-operations/screenshots/glpi-ticket-management.webp",

        imageAlt:
            "GLPI helpdesk and incident management implementation",

        status: "In Progress",

        overview:
            "A hands-on IT infrastructure project simulating the technology environment of Desert Bay Trading LLC, a fictional business with 20–30 simulated employees. The project combines centralized IT service management, Windows endpoint administration, infrastructure troubleshooting, local identity management and secure departmental resource access.",

        metrics: [
            {
                value: "5",
                label: "Initial Helpdesk Workflows"
            },
            {
                value: "5",
                label: "Knowledge Base Articles"
            },
            {
                value: "3",
                label: "Local Employee Accounts"
            },
            {
                value: "3",
                label: "Departmental Security Groups"
            },
            {
                value: "15",
                label: "Recorded Security Audit Events"
            },
            {
                value: "4",
                label: "Documented Incident Cases"
            }
        ],

        highlights: [
            "Deployed a centralized GLPI helpdesk with MariaDB using Docker Compose.",

            "Configured employee accounts, technicians, support groups, profiles and permissions.",

            "Implemented IT asset inventory management and simulated employee laptop allocation.",

            "Configured and verified automatic Time to Own and Time to Resolve SLA assignment.",

            "Practiced incident management, service requests, escalation and knowledge base documentation.",

            "Performed Windows hardware diagnostics covering CPU, memory, storage, battery and device drivers.",

            "Investigated Windows boot configuration, recovery environment and application reliability.",

            "Performed file backup and restoration with SHA256 integrity verification.",

            "Practiced virtual printer and Windows Print Spooler troubleshooting.",

            "Implemented local Windows user administration and departmental security groups using PowerShell.",

            "Investigated Windows authentication and account management events through security auditing.",

            "Implemented group-based NTFS permissions, SMB sharing and Access-Based Enumeration.",

            "Tested authorized and unauthorized departmental resource access.",

            "Documented controlled incident diagnosis, resolution and verification through GLPI.",

            "Currently expanding Windows application management and administration capabilities."
        ],

        workflow: [
            "Receive Simulated Employee Incident",
            "Create and Categorize GLPI Ticket",
            "Assign Technician and SLA",
            "Investigate System or Access Issue",
            "Identify Root Cause",
            "Apply Corrective Action",
            "Verify System or Access Recovery",
            "Document Resolution in GLPI"
        ],

        screenshots: [
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/glpi-ticket-management.webp",
                title: "Centralized IT Service Management",
                description:
                    "GLPI helpdesk environment demonstrating simulated incident and service request management."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/glpi-asset-management.webp",
                title: "IT Asset Management",
                description:
                    "Centralized inventory of simulated business computer assets."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/glpi-sla-automation.webp",
                title: "SLA Assignment Automation",
                description:
                    "GLPI configuration for automated service-level assignment."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/windows-hardware-diagnostics.webp",
                title: "Windows Hardware Diagnostics",
                description:
                    "PowerShell-based inspection of Windows system hardware and resource health."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/windows-backup-recovery.webp",
                title: "Backup and Recovery",
                description:
                    "File backup and restoration practice with integrity verification."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/windows-security-audit.webp",
                title: "Windows Security Auditing",
                description:
                    "Security event inspection covering authentication and account management activities."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/ntfs-access-management.webp",
                title: "Departmental Access Management",
                description:
                    "Group-based NTFS permissions for simulated business departments."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/smb-share-configuration.webp",
                title: "SMB File Sharing",
                description:
                    "Windows SMB share configuration with departmental access permissions and Access-Based Enumeration."
            },
            {
                src: "assets/images/projects/it-infrastructure-operations/screenshots/glpi-permission-incident.webp",
                title: "Access Incident Resolution",
                description:
                    "GLPI documentation of a controlled departmental file access incident."
            }
        ],

        challenges: [
            {
                title: "Windows Application Reliability — INC-0021",
                problem:
                    "Application reliability issues required investigation of Windows system and application events.",
                solution:
                    "Investigated system behavior using Event Viewer, Reliability Monitor and hardware diagnostic tools.",
                result:
                    "Completed the investigation. Final application repair remains unconfirmed."
            },
            {
                title: "Printer Service Troubleshooting — INC-0022",
                problem:
                    "A simulated printer incident required investigation of Windows printing functionality.",
                solution:
                    "Inspected printer queues and troubleshot the Windows Print Spooler service.",
                result:
                    "Resolved the simulated printer incident using a virtual printer environment."
            },
            {
                title: "Windows Authentication Failure — INC-0023",
                problem:
                    "A simulated employee was unable to authenticate using a local Windows account.",
                solution:
                    "Investigated account status and group membership, identified the intentionally disabled account and re-enabled it.",
                result:
                    "Verified successful alternate-user authentication through RUNAS and Windows Security Event ID 4624."
            },
            {
                title: "Departmental File Access Denied — INC-0024",
                problem:
                    "A Finance employee could not access authorized departmental files after security group membership was intentionally removed.",
                solution:
                    "Investigated access permissions, restored departmental group membership and established a fresh authentication session.",
                result:
                    "Restored authorized access while maintaining restrictions on unauthorized resources."
            }
        ],

        security: [
            "Standard employee accounts without direct administrator membership.",
            "Departmental security groups for role-based access management.",
            "Secure password input during account administration.",
            "Group-based least-privilege NTFS permissions.",
            "SMB share permissions and Access-Based Enumeration.",
            "Windows authentication and account management event auditing.",
            "Authorized and unauthorized resource access verification.",
            "SHA256 integrity verification during file restoration."
        ],

        limitations: [
            "The organization and employee identities are fictional and represent a controlled technical lab.",

            "Windows installation was studied conceptually because of available hardware resources.",

            "Windows diagnostics were performed on the existing Windows host.",

            "Printer troubleshooting used virtual printers rather than physical printing equipment.",

            "SMB access testing was performed using the same Windows host.",

            "Full Windows desktop sign-in was not tested during the authentication incident.",

            "The security audit metric represents the documented November 25 lab session.",

            "Windows Application Management remains in progress.",

            "Networking, Active Directory, Group Policy, Microsoft 365, Intune and cloud operations are planned future implementations."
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
            image.alt = project.imageAlt || `${project.title} project visual`;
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



    // ========================================
    // EXPANDED PROJECT DETAILS
    // ========================================

    const get = (id) => document.getElementById(id);

    const tabs = Array.from(
        dialog.querySelectorAll(".detail-tab")
    );

    const panels = Array.from(
        dialog.querySelectorAll(".detail-panel")
    );

    const detailBody = get("detail-body");
    const viewer = get("project-image-viewer");

    let viewerTrigger = null;

    function element(tag, className, text) {

        const node = document.createElement(tag);

        if (className) {
            node.className = className;
        }

        if (text !== undefined) {
            node.textContent = text;
        }

        return node;
    }

    function setTab(tabName, focusTab = false) {

        tabs.forEach((tab) => {

            const active = tab.dataset.tab === tabName;

            tab.classList.toggle("active", active);

            tab.setAttribute(
                "aria-selected",
                String(active)
            );

            tab.tabIndex = active ? 0 : -1;

            if (active && focusTab) {
                tab.focus();
            }

        });

        panels.forEach((panel) => {

            panel.hidden =
                panel.id !== `panel-${tabName}`;

        });

        detailBody.scrollTop = 0;
    }

    tabs.forEach((tab, index) => {

        tab.addEventListener("click", () => {
            setTab(tab.dataset.tab);
        });

        tab.addEventListener("keydown", (event) => {

            let nextIndex;

            switch (event.key) {

                case "ArrowRight":
                    nextIndex = (index + 1) % tabs.length;
                    break;

                case "ArrowLeft":
                    nextIndex =
                        (index - 1 + tabs.length) % tabs.length;
                    break;

                case "Home":
                    nextIndex = 0;
                    break;

                case "End":
                    nextIndex = tabs.length - 1;
                    break;

                default:
                    return;
            }

            event.preventDefault();
            event.stopPropagation();

            setTab(
                tabs[nextIndex].dataset.tab,
                true
            );

        });

    });


    // Render reusable lists

    function renderList(id, items, fallback = "") {

        const container = get(id);

        container.replaceChildren();

        if (!items || !items.length) {

            if (fallback) {
                container.appendChild(
                    element("li", "", fallback)
                );
            }

            return;
        }

        items.forEach((item) => {

            container.appendChild(
                element("li", "", item)
            );

        });

    }


    // Full-size image viewer

    function openImage(src, title, description, trigger) {

        viewerTrigger = trigger || document.activeElement;

        get("viewer-title").textContent = title;

        get("viewer-image").src = src;
        get("viewer-image").alt = title;

        get("viewer-description").textContent =
            description || "";

        get("viewer-original").href = src;

        viewer.showModal();

        renderIcons();
    }

    get("viewer-close").addEventListener("click", () => {
        viewer.close();
    });

    viewer.addEventListener("close", () => {

        get("viewer-image").removeAttribute("src");

        if (viewerTrigger && dialog.open) {
            viewerTrigger.focus();
        }

        viewerTrigger = null;

    });


    // Render metrics

    function renderMetrics(project) {

        const container = get("detail-metrics");

        container.replaceChildren();

        (project.metrics || []).forEach((metric) => {

            const card = element("div", "detail-metric");

            card.append(
                element("span", "metric-value", metric.value),
                element("span", "metric-label", metric.label)
            );

            container.appendChild(card);

        });

    }


    // Render technologies

    function renderTechnologies(project) {

        const container = get("detail-technologies");

        container.replaceChildren();

        project.technologies.forEach((technology) => {

            container.appendChild(
                element(
                    "span",
                    "project-tech-tag",
                    technology
                )
            );

        });

    }


    // Render screenshot gallery

    function renderGallery(project) {

        const container = get("detail-gallery");

        container.replaceChildren();

        const screenshots = project.screenshots || [];

        if (!screenshots.length) {

            get("detail-gallery-description").textContent =
                "Original screenshots are not available for this lab.";

            const empty = element("div", "gallery-empty");

            const icon = element("i");

            icon.setAttribute("data-lucide", "image-off");

            empty.append(
                icon,
                element("h5", "", "No original screenshots"),
                element(
                    "p",
                    "",
                    "Review the architecture diagram, documented results and source repository for implementation details."
                )
            );

            container.appendChild(empty);

            return;
        }

        get("detail-gallery-description").textContent =
            `${screenshots.length} original implementation screenshots. Select an image to view it at a larger size.`;

        screenshots.forEach((screenshot) => {

            const card = element("article", "gallery-card");

            const button = element(
                "button",
                "gallery-image-button"
            );

            button.type = "button";

            button.setAttribute(
                "aria-label",
                `Enlarge ${screenshot.title}`
            );

            const image = element("img");

            image.src = screenshot.src;
            image.alt = screenshot.title;
            image.loading = "lazy";
            image.decoding = "async";

            const expand = element(
                "span",
                "image-expand-label",
                "Enlarge"
            );

            const icon = element("i");

            icon.setAttribute("data-lucide", "maximize-2");

            expand.prepend(icon);

            button.append(image, expand);

            button.addEventListener("click", () => {

                openImage(
                    screenshot.src,
                    screenshot.title,
                    screenshot.description,
                    button
                );

            });

            const information = element(
                "div",
                "gallery-card-content"
            );

            information.append(
                element("h5", "", screenshot.title),
                element("p", "", screenshot.description)
            );

            card.append(button, information);

            container.appendChild(card);

        });

    }


    // Render troubleshooting case studies

    function renderChallenges(project) {

        const container = get("detail-challenges");

        container.replaceChildren();

        (project.challenges || []).forEach((challenge) => {

            const card = element(
                "article",
                "challenge-card"
            );

            card.appendChild(
                element("h5", "", challenge.title)
            );

            const fields = [
                ["Problem", challenge.problem],
                ["Solution", challenge.solution],
                ["Result", challenge.result]
            ];

            fields.forEach(([label, value]) => {

                if (!value) {
                    return;
                }

                const field = element(
                    "div",
                    "challenge-field"
                );

                field.append(
                    element(
                        "span",
                        "challenge-label",
                        label
                    ),
                    element("p", "", value)
                );

                card.appendChild(field);

            });

            container.appendChild(card);

        });

    }


    // Open selected project details

    details.addEventListener("click", () => {

        const project = portfolioProjects[currentProject];

        get("detail-project-number").textContent =
            `PROJECT / ${String(currentProject + 1).padStart(2, "0")}`;

        get("dialog-title").textContent = project.title;

        get("detail-category").textContent =
            project.category;

        const status = get("detail-status");

        status.textContent =
            project.status || "Lab implementation";

        status.classList.toggle(
            "is-ongoing",
            /in progress|ongoing/i.test(project.status || "")
        );

        get("dialog-description").textContent =
            project.overview || project.description;

        get("detail-github").href = project.github;

        renderMetrics(project);

        renderTechnologies(project);

        renderList(
            "dialog-highlights",
            project.highlights
        );

        renderList(
            "detail-workflow",
            project.workflow
        );

        renderList(
            "detail-security",
            project.security,
            "No dedicated security implementation has been documented for this project."
        );

        renderList(
            "detail-limitations",
            project.limitations
        );

        const architecture = get("detail-architecture");

        architecture.src = project.architecture;

        architecture.alt =
            `${project.title} architecture diagram`;

        get("architecture-preview").onclick = () => {

            openImage(
                project.architecture,
                `${project.title} — Architecture`,
                "Documented lab architecture and technical workflow.",
                get("architecture-preview")
            );

        };

        renderGallery(project);

        renderChallenges(project);

        setTab("overview");

        document.documentElement.classList.add(
            "project-modal-open"
        );

        dialog.showModal();

        detailBody.scrollTop = 0;

        renderIcons();

        console.log(
            `Project details opened: ${project.title}`
        );

    });


    // Close project details and restore focus

    dialogClose.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("close", () => {

        if (viewer.open) {
            viewer.close();
        }

        document.documentElement.classList.remove(
            "project-modal-open"
        );

        details.focus();

    });


    // Prevent dialog keyboard events from changing carousel

    dialog.addEventListener("keydown", (event) => {

        if (
            event.key === "ArrowLeft" ||
            event.key === "ArrowRight"
        ) {
            event.stopPropagation();
        }

    });

    console.log("Expanded project details initialized.");

    createIndicators();

    showProject(0);

    console.log(
        `Portfolio projects loaded: ${portfolioProjects.length}`
    );

    console.log("Project carousel initialized successfully.");

});
