# Phase 5 - Testing and Optimization

## Objective

Prepare the professional portfolio for public deployment
through functionality testing, responsive design review,
asset optimization, accessibility, SEO and security checks.

## 5.1 Functionality Audit

- Seven main website sections verified.
- 87 static checks passed.
- Nine browser console checks passed.
- 30 manual functionality checks confirmed.

## 5.2 Responsive and Cross-Browser Testing

- Eight viewport dimensions reviewed during testing.
- Microsoft Edge manual checks confirmed.
- Mobile responsive verification continued during final integration.
- Firefox, Safari and physical mobile devices were not fully tested.

## 5.3 Image and Asset Optimization

- Converted the professional portrait to WebP.
- Converted 19 project screenshots to lossless WebP.
- Preserved screenshot dimensions and pixel content.
- Image asset size reduced from 7.79 MiB to 3.75 MiB.
- Total image asset reduction: 51.86 percent.
- Removed obsolete PNG references and files.

## 5.4 Website Performance

### Desktop Baseline

- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 0.6 seconds
- LCP: 0.9 seconds
- TBT: 0 milliseconds
- CLS: 0.004

### Mobile Baseline

- Performance: 88
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 2.1 seconds
- LCP: 3.6 seconds
- TBT: 110 milliseconds
- CLS: 0

### Performance Improvements

- Removed the external Devicon font dependency.
- Downloaded 18 local SVG technology logos.
- Replaced 19 font-based icon elements.
- Configured lazy loading for technology and gallery images.
- Preserved eager loading and high priority for the portrait.

### Mobile Post-Optimization Result

- Performance: 79
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 3.4 seconds
- LCP: 4.2 seconds
- TBT: 50 milliseconds
- CLS: 0

The mobile performance target of 90 was not achieved.
The exact cause of the Lighthouse regression was not established.
Further performance tuning is deferred until deployment.

## 5.5 Accessibility

- Desktop and mobile Lighthouse accessibility scores: 100.
- Ten manual keyboard navigation checks confirmed.
- Semantic HTML, ARIA, focus management and reduced motion
  support included in final integration verification.
- Full WCAG compliance and screen-reader testing are not claimed.

## 5.6 SEO and Social Sharing

- 23 automated SEO checks passed.
- Configured canonical URL and descriptive metadata.
- Added Open Graph and Twitter Card metadata.
- Added JSON-LD Person structured data.
- Generated a 1200 x 630 JPEG social sharing image.
- Created robots.txt and sitemap.xml.
- Public indexing and social previews require deployment verification.

## 5.7 Content, CV and Security Review

- Professional content and privacy reviewed by the owner.
- Three approved one-page CVs integrated.
- SHA-256 checksums verified against approved source files.
- Only approved CV filenames permitted through Git ignore rules.
- Basic secret-pattern scan covered 34 text files.
- Zero matching secret patterns found.
- Devicon and Lucide license notices retained.
- Third-party resource documentation created.

The security scan does not constitute a full vulnerability
assessment or Git history audit.

## 5.8 Final Integration

### Final Desktop Lighthouse

- Performance: 95
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 1.2 seconds
- LCP: 1.2 seconds
- TBT: 0 milliseconds
- CLS: 0
- Speed Index: 1.2 seconds

All desktop performance targets were achieved.

### Git Integration

- Implementation commit: 5492695
- 72 files changed.
- Local and remote commit hashes matched.
- Working tree verified clean.
- Three approved public CVs tracked.

### Remaining Verification

- Final consolidated automated test output not submitted.
- Final browser integration checklist not submitted.
- Mobile performance target remains unmet.
- Outstanding checks will continue during deployment.

## Problems and Resolutions

### Large image assets

Resolved by converting the portrait and project screenshots
to WebP while preserving project screenshot quality.

### Large external icon font

Replaced the Devicon font dependency with local SVG logos.

### Whitespace errors

Removed trailing whitespace and unnecessary blank lines.

### CV version and publication eligibility

Updated the Linux administrator CV and explicitly allowed
the three approved CV files through Git ignore rules.

### Mobile Lighthouse regression

Recorded the measured regression without claiming a
performance improvement. Further analysis is deferred.

## Next Phase

Phase 6 - Website Deployment using GitHub Pages.
