# shamiltech8.github.io

[![Portfolio CI/CD](https://github.com/shamiltech8/shamiltech8.github.io/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/shamiltech8/shamiltech8.github.io/actions/workflows/deploy.yml)

Personal Cloud &amp; DevOps engineering portfolio showcasing hands-on projects, infrastructure automation, system administration and technical skills.

## Interactive Project Showcase

The portfolio includes four technical project showcases:

| Project | Implementation status | Screenshots | Architecture |
|---|---|---:|---:|
| Cloud-Native Task Manager | Lab implementation | 6 | Yes |
| Server Health Monitor | Lab implementation | 4 | Yes |
| Ansible Automation with Jenkins | Lab implementation | 0 | Yes |
| IT Infrastructure & Service Operations | In progress | 9 | Yes |

### Showcase Features

- Interactive project carousel with manual navigation.
- Reusable project detail dialog.
- Five information tabs: Overview, Architecture, Gallery,
  Troubleshooting and Security.
- Technical metrics and implementation highlights.
- Four custom SVG architecture diagrams.
- Nineteen original implementation screenshots.
- Full-size screenshot and architecture viewer.
- Documented challenges, solutions and limitations.
- Direct links to project source repositories.
- Responsive layouts and keyboard navigation.

### Integration Verification

- HTML structure and internal navigation verified.
- All 23 project assets verified.
- Local asset HTTP responses returned status 200.
- 18 desktop browser checks completed.
- 10 responsive browser checks completed.
- Project assets reviewed for public publication.

All projects represent documented hands-on lab implementations.
The IT Infrastructure & Service Operations project remains in progress.

## Live Website

**Portfolio:** https://shamiltech8.github.io/

Hosted on GitHub Pages with enforced HTTPS.

### Deployment Verification

| Verification | Result |
|---|---|
| Public URL, HTTPS and DNS | 8/8 passed |
| Manual browser verification | 10/10 passed |
| Public file integrity | 56/56 passed |
| Git synchronization | Verified |

Public file integrity was validated using HTTP status
checks and SHA-256 checksum comparison.

Deployment documentation: [Phase 6 Log](docs/Phase-6-Log.md)

## Automated CI/CD Pipeline

The portfolio uses a custom GitHub Actions pipeline
for automated validation, artifact packaging,
GitHub Pages deployment and production verification.

### Pipeline Architecture

Push / Pull Request
-> Validate
-> Package
-> Deploy
-> Smoke Test

Production deployment is restricted to the main branch.

### Verified Pipeline Metrics

| Metric | Result |
|---|---|
| Successful pipeline jobs | 4/4 |
| Automated validation | 154/154 passed |
| Production smoke tests | 56/56 passed |
| Combined checks | 210/210 passed |
| Packaged files | 60 |
| Build directory size | 4.07 MiB |
| First successful workflow duration | 56 seconds |
| Intentional CI failure detection | Verified |

### Failure Handling

An intentional missing-file test verified that
validation failures prevent downstream deployment jobs.

Production file integrity is verified using
HTTP status checks and SHA-256 checksums.

Detailed documentation: [Phase 7 Log](docs/Phase-7-Log.md)
