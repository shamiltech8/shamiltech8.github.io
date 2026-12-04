# Muhammed Shamil - Portfolio Architecture

## 1. Overview

A responsive professional portfolio showcasing
Cloud, DevOps, Linux and IT infrastructure projects,
with automated validation and production deployment.

## 2. System Architecture

```mermaid
flowchart TD
    A[Local Development] --> B[Git Repository]
    B --> C[GitHub]
    C --> D[GitHub Actions]
    D --> E[Validate Website]
    E --> F{Validation Passed?}
    F -->|No| G[Stop Pipeline]
    F -->|Yes| H{Eligible Main Branch Run?}
    H -->|No| I[Validation Complete]
    H -->|Yes| J[Package Website]
    J --> K[Upload Pages Artifact]
    K --> L[Deploy to GitHub Pages]
    L --> M[Production Smoke Testing]
    L --> N[Public HTTPS Website]
```

## 3. Technology Stack

Frontend:
HTML5, CSS3 and vanilla JavaScript.

Development:
Windows, WSL Ubuntu and VS Code.

Automation:
Python, Node.js, GitHub Actions and YAML.

Deployment:
GitHub Pages, HTTPS, DNS, CDN and OIDC.

## 4. Website Structure

1. Home
2. About
3. Skills
4. Projects
5. Experience
6. Education and Certifications
7. Contact

## 5. Repository Structure

- index.html: Website content and structure.
- css/: Styling and responsive layouts.
- js/: Navigation and project interactions.
- assets/: Images, icons, diagrams and CVs.
- scripts/: Automated validation and packaging.
- docs/: Architecture and project documentation.
- .github/workflows/: CI/CD configuration.
- licenses/: Third-party licenses.
- dist/: Generated deployment output, Git ignored.

## 6. CI/CD Pipeline

Workflow: .github/workflows/deploy.yml

Jobs:

1. Validate Website
2. Package Website
3. Deploy to GitHub Pages
4. Production Smoke Test

Pull requests execute validation without deployment.
Eligible main-branch runs execute the complete
pipeline after successful validation.

## 7. Automation Scripts

scripts/validate_site.py:
Checks required files, HTML structure, internal
links, assets, accessibility attributes and SEO.

scripts/build_site.py:
Packages public website files into dist/.

scripts/smoke_test.py:
Checks production HTTP responses, HTTPS and
SHA-256 file integrity.

## 8. Security and Deployment

- Read-only default workflow permissions.
- Deployment-specific Pages and OIDC permissions.
- Main-branch deployment restriction.
- Selective artifact packaging.
- Workflow concurrency and timeouts.
- HTTPS enforcement.
- No manually configured deployment secrets.

## 9. Verified Baseline Metrics

- Automated validation: 154/154 passed.
- Production smoke tests: 56/56 passed.
- Combined checks: 210/210 passed.
- Packaged files: 60.
- Build directory size: 4.07 MiB.
- First successful pipeline duration: 56 seconds.
- Intentional CI failure handling: Verified.

## 10. Design Decisions

Vanilla frontend technologies minimize unnecessary
framework dependencies.

GitHub Pages provides suitable static hosting.

Python standard-library automation keeps the
validation and packaging scripts lightweight.

WebP images and local SVG icons reduce asset size
and external dependencies.

## 11. Limitations

- Static website without a backend or database.
- Automatic rollback is not implemented.
- Mandatory branch protection is not verified.
- Comprehensive browser automation is not implemented.
- Further mobile performance optimization is possible.
- Full accessibility compliance is not established.

## 12. Public Website

https://shamiltech8.github.io/
