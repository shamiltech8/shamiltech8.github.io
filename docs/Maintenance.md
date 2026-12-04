# Muhammed Shamil - Portfolio Maintenance Guide

## 1. Repository

https://github.com/shamiltech8/shamiltech8.github.io

## 2. Start Local Development

    git switch main
    git pull --ff-only origin main
    python3 -m http.server 8000

Open http://localhost:8000/

## 3. File Responsibilities

index.html:
Professional content and website sections.

css/style.css:
Main design and component styling.

css/responsive.css:
Responsive layouts.

css/project-details.css:
Project details styling.

css/project-details-responsive.css:
Responsive project details.

js/main.js:
Navigation and website interactions.

js/projects.js:
Project content, carousel and galleries.

assets/images/projects/:
Project screenshots and architecture diagrams.

assets/images/social-preview.jpg:
Social sharing preview.

assets/resumes/:
Role-specific CV documents.

scripts/:
Validation, packaging and smoke testing.

.github/workflows/deploy.yml:
CI/CD pipeline.

## 4. Update Professional Content

Edit index.html to update the professional title,
Home summary, About section, technical skills,
employment details, education and certifications.

Keep public information accurate and verifiable.

## 5. Update Projects

Edit js/projects.js and the relevant project
assets.

Update descriptions, technologies, screenshots,
architecture, verified metrics and limitations.

## 6. Update CVs

Replace the relevant PDF while retaining its name:

- assets/resumes/cloud-devops.pdf
- assets/resumes/linux-sysadmin.pdf
- assets/resumes/it-support.pdf

Review accuracy and privacy before publishing.

## 7. Standard Update Workflow

Make the required changes.

    python3 scripts/validate_site.py
    python3 scripts/build_site.py
    git diff --check
    git status --short

Stage only the intended files.

    git add <changed-files>
    git commit -m "Describe portfolio update"
    git push origin main

Wait for GitHub Actions to finish.
Verify the updated live website.

## 8. Troubleshooting

Validation failure:
Inspect the failed automated check.

Packaging failure:
Check required directories and files.

Deployment failure:
Check GitHub Pages configuration and permissions.

Smoke test failure:
Check deployment status, HTTP responses,
cache behavior and file checksum mismatches.

Authentication failure:
Check username, token validity and permissions.

Never publish authentication tokens.

## 9. Manual Rollback

Identify the faulty commit:

    git log --oneline -10

Revert the specific commit:

    git revert <faulty-commit>
    git push origin main

Verify CI/CD and the live website.

Do not force push for routine rollback.

Automatic rollback is not implemented.
Manual rollback is documented but not tested
against a faulty production release.

## 10. Maintenance Schedule

After each update:
- Validate content and website functionality.
- Verify successful deployment.

Monthly:
- Review external links.
- Review CV versions and project details.
- Check GitHub Actions warnings.

Quarterly:
- Review dependency versions.
- Review performance and accessibility.
- Review security and privacy.

## 11. Future Improvements

- Mobile performance optimization.
- Comprehensive browser automation.
- Required CI checks and branch protection.
- Immutable GitHub Actions version pinning.
- Improved release recovery procedures.
- Additional verified technical projects.
