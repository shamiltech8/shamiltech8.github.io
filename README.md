# Muhammed Shamil | Cloud & DevOps Portfolio

[![Portfolio CI/CD](https://github.com/shamiltech8/shamiltech8.github.io/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/shamiltech8/shamiltech8.github.io/actions/workflows/deploy.yml)

A responsive professional portfolio showcasing hands-on
implementations in cloud infrastructure, DevOps, Linux
administration, automation and IT infrastructure operations.

## Live Website

https://shamiltech8.github.io/

![Portfolio Preview](assets/images/social-preview.jpg)

## Features

- Responsive seven-section professional website.
- Four interactive technical project showcases.
- Nineteen project screenshots.
- Four project architecture diagrams.
- Three role-specific downloadable CVs.
- Vertical navigation and responsive layouts.
- Keyboard navigation and accessibility features.
- Automated CI/CD and production verification.
- SEO metadata and social sharing preview.

## Featured Projects

| Project | Technologies |
|---|---|
| Cloud-Native Task Manager | AWS, Docker, Kubernetes, Jenkins, Terraform, Prometheus, Grafana |
| Server Health Monitor | Bash, Python, Linux, Docker |
| Ansible Automation with Jenkins | Ansible, Jenkins, AWS EC2, SSH |
| IT Infrastructure & Service Operations | GLPI, Windows, PowerShell, Docker |

The IT Infrastructure & Service Operations project
remains in progress.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Automation | Python, Node.js |
| Version Control | Git, GitHub |
| CI/CD | GitHub Actions, YAML |
| Hosting | GitHub Pages |
| Security | HTTPS, OIDC, SHA-256 |
| Development | VS Code, WSL Ubuntu |

## CI/CD Architecture

```mermaid
flowchart LR
    A[Git Push] --> B[Validate Website]
    B --> C[Package Website]
    C --> D[Deploy to GitHub Pages]
    D --> E[Production Smoke Test]
```

Pull requests execute validation without deployment.
Eligible main-branch runs execute the complete pipeline
after successful validation.

## Verified Engineering Results

| Metric | Recorded Result |
|---|---|
| Automated validation | 154/154 passed |
| Production smoke tests | 56/56 passed |
| Combined checks | 210/210 passed |
| CI/CD jobs | 4/4 successful |
| Packaged files | 60 |
| Build directory size | 4.07 MiB |
| First successful workflow | 56 seconds |
| Image asset reduction | 51.86% |
| Intentional CI failure handling | Verified |

These are historical verified baseline results.

## Performance

| Lighthouse Category | Desktop Score |
|---|---|
| Performance | 95 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

The latest recorded mobile performance score was 79.

These are historical local measurements, not continuous
production monitoring results.

## Run Locally

```bash
git clone https://github.com/shamiltech8/shamiltech8.github.io.git
cd shamiltech8.github.io
python3 -m http.server 8000
```

Open http://localhost:8000/

## Automated Validation

```bash
python3 scripts/validate_site.py
python3 scripts/build_site.py
```

After the matching build has been deployed:

```bash
python3 scripts/smoke_test.py
```

The smoke test verifies production HTTP responses,
HTTPS and SHA-256 file integrity.

## Documentation

- [System Architecture](docs/Architecture.md)
- [Project Showcase](docs/Phase-4-Log.md)
- [Testing and Optimization](docs/Phase-5-Log.md)
- [Website Deployment](docs/Phase-6-Log.md)
- [DevOps Automation](docs/Phase-7-Log.md)
- [Final Project Review](docs/Phase-8-Log.md)
- [Maintenance Guide](docs/Maintenance.md)
- [Third-Party Notices](THIRD_PARTY_NOTICES.md)

## Known Limitations

- Further mobile performance optimization.
- Comprehensive browser automation.
- Full accessibility compliance testing.
- Mandatory branch protection not verified.
- Automatic rollback not implemented.

## Author

Muhammed Shamil

Cloud & DevOps Engineer

- Portfolio: https://shamiltech8.github.io/
- GitHub: https://github.com/shamiltech8
- LinkedIn: https://www.linkedin.com/in/muhammed-shamil-kt
- Email: mohdshamil.dev@gmail.com
