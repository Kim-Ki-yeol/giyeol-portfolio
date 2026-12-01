# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and technical interviewers at companies hiring for Cloud, DevOps, or AI engineering roles. Their first priority is to identify the candidate's field and profile; next they inspect relevant project work and the candidate's actual contribution.

## Product Purpose

An employment portfolio for 김기열. It presents real project work, responsibilities, implementation details, architecture, troubleshooting, education, credentials, awards, and contact links. Success means a reviewer can understand the candidate and verify the evidence without searching through unrelated material.

## Positioning

The portfolio is grounded in documented team projects and the IssueFlow AI personal project. It exposes real architecture, links, demonstrations, roles, and troubleshooting rather than unsupported proficiency claims or invented outcomes.

## Operating Context

Visitors may scan the site quickly on a desktop or phone, then spend time reading project details. The site is Korean-first with established English technical names, and offers dedicated pages plus direct GitHub, original-image, and video links.

## Capabilities and Constraints

- Static Vite site using vanilla JavaScript, CSS, ES modules, and hash-based routes.
- Dedicated Home, About, Projects, project detail, Skills, Experience, and Contact pages. Troubleshooting is presented within project detail pages.
- Preserve project filtering, image-original links, GitHub links, video links, mobile navigation, and GitHub Pages compatibility.
- Keep all five projects, classified as four main projects and one personal project.
- Preserve the existing source data, profile photo, architecture images, screenshots, award scans, and video URLs.
- Do not migrate frameworks, add unnecessary dependencies, connect new APIs, or deploy.
- No invented skills, credentials, employment history, testimonials, statistics, or results.

## Brand Commitments

- Keep the candidate name Giyeol / 김기열 and the Cloud / DevOps / AI focus.
- User-selected palette: Butter Cream `#FAF8EF`, Soft Butter Yellow `#F3E7AF`, Deep Brown `#453B32`, Muted Brown `#91816D`, Warm Beige `#DED6C4`. Secondary text may be darkened only as needed for readable contrast.
- Preserve the existing profile photograph and supplied project assets.

## Evidence on Hand

- `src/data/profile.js`: identity, skills, education, awards, certifications, and contact information.
- `src/data/projects.js`: project records, roles, timelines, implementation details, outcomes, architecture images, videos, and repository links.
- `src/data/troubleshooting.js`: documented issues, causes, solutions, results, and lessons.
- `public/assets/`: existing profile photo, architecture diagrams, and award images.
- No verified employment history or independent proficiency ratings are present; do not fabricate them.

## Product Principles

- Make the candidate's target field and identity immediately understandable.
- Let original project evidence and the candidate's actual role lead project pages.
- Keep facts easy to scan, verify, and revisit through dedicated routes.
- Express personality through composition and craft, not invented claims or filler.

## Accessibility & Inclusion

Maintain readable contrast, keyboard-accessible navigation and links, visible focus, meaningful image alt text, reduced-motion support, and responsive layouts without horizontal overflow.
