# Phase 7 - DevOps Automation

Date: 2026-12-01
Status: Completed and verified.

## 1. Objective

Implement an automated CI/CD pipeline for the
professional portfolio website using GitHub Actions.

## 2. Technologies

- Git and GitHub
- GitHub Actions
- YAML
- Python 3.12
- Node.js 22
- GitHub Pages
- SHA-256
- OIDC deployment authorization

## 3. CI/CD Architecture

Developer push or pull request
    -> GitHub Actions
    -> Website validation
    -> JavaScript and Python syntax checks
    -> Validation gate
    -> Website artifact packaging
    -> GitHub Pages deployment
    -> Production smoke testing

Deployment is restricted to the main branch
and excluded from pull request workflows.

## 4. Implementation Files

- .github/workflows/deploy.yml
- scripts/validate_site.py
- scripts/build_site.py
- scripts/smoke_test.py
- .gitignore

Generated build output is stored in dist/
and excluded from Git version control.

## 5. Workflow Jobs

1. Validate Website
2. Package Website
3. Deploy to GitHub Pages
4. Production Smoke Test

## 6. First Successful Pipeline

Workflow: Portfolio CI/CD
Run: 1
Commit: 2b68636
Trigger: Push to main
Status: Success

### Verified Metrics

- Total workflow duration: 56 seconds
- Successful jobs: 4/4
- Validation checks: 154/154
- Failed validation checks: 0
- Packaged files: 60
- Build directory size: 4.07 MiB
- Deployment artifacts: 1
- Production smoke tests: 56/56
- Failed smoke tests: 0
- Combined validation and smoke checks: 210/210

### Individual Job Durations

- Validate Website: 6 seconds
- Package Website: 16 seconds
- Deploy to GitHub Pages: 12 seconds
- Production Smoke Test: 9 seconds

JavaScript and Python syntax checks also passed.

## 7. Security Implementation

- Read-only repository permissions by default.
- Deployment-specific pages and id-token permissions.
- OIDC-based deployment authorization.
- Main-branch deployment restriction.
- Pull request validation without deployment.
- Selective public website artifact packaging.
- Workflow concurrency and execution timeouts.
- No manually configured deployment secrets required.

## 8. Failure Handling Verification

Test branch: test/ci-validation
Test commit: 44949ba

An intentionally missing required profile image
was used to test the automated quality gate.

### Local Failure Test

- Missing required image detected.
- Validation returned exit code 1.
- Original image restored.

### Remote Failure Test

- Validate Website: Failed as expected.
- Package Website: Skipped.
- Deploy to GitHub Pages: Skipped.
- Production Smoke Test: Skipped.
- Test branch deployment: None.

### Post-Test Verification

- Validation: 154/154 passed.
- Packaged files: 60.
- Build size: 4.07 MiB.
- Production smoke tests: 56/56 passed.

## 9. Troubleshooting

### Problem 1: Git push rejected

Symptom:
GitHub rejected workflow file updates.

Root cause:
Personal Access Token lacked workflow permission.

Solution:
Updated token authorization and retried the push.

Result:
Push successful and repository synchronized.

### Problem 2: Node.js runtime deprecation warnings

Symptom:
Four runtime warnings appeared during the first
successful GitHub Actions workflow.

Root cause:
Older reusable actions targeted Node.js 20.

Solution:
Retrieved official release versions and inspected
their action.yml runtime declarations.

Updated action versions:

- checkout: v7.0.1
- setup-python: v7.1.0
- setup-node: v7.1.0
- configure-pages: v6.0.0
- upload-pages-artifact: v5.0.0
- deploy-pages: v5.0.1

Result:
Workflow versions updated successfully.
All four pipeline jobs passed.
Node.js 20 deprecation warnings resolved.

### Problem 3: Initial failure simulation passed

Symptom:
The first intentional HTML modification did not
trigger a validation failure.

Root cause:
Not conclusively established.

Solution:
Used a missing required image to demonstrate
a deterministic validation failure.

Result:
Local and remote failure detection verified.

## 10. Known Limitations

- Automatic rollback is not implemented.
- Mandatory branch protection is not verified.
- Static validation is not full browser automation.
- Accessibility checks do not establish WCAG compliance.
- Smoke tests cover 56 of the 60 packaged files.
- External services are not comprehensively tested.
- Action versions are release tags, not immutable SHAs.
- Previous mobile performance limitations remain.

## 11. Manual Rollback Procedure

If a faulty deployment reaches production:

1. Identify the problematic commit.
2. Revert the commit using git revert.
3. Push the revert commit to main.
4. Allow the CI/CD pipeline to redeploy.
5. Verify the production smoke test results.

This procedure is documented but has not been
practically tested against production.

## 12. Next Phase

Phase 8 - Final Review and Documentation.

## 13. Final Verification

- Validate Website: Passed.
- Package Website: Passed.
- Deploy to GitHub Pages: Passed.
- Production Smoke Test: Passed.
- Node.js 20 deprecation warnings: Absent.
- README workflow badge: Passing.
- Test pull request: Closed without merging.
- Test branch: Deleted.

Final user-confirmed checklist: 8/8 passed.
