# Requirements Baseline

## Project Information

- Project: The Art of Becoming
- Author: Baizakh Akku
- University: Kazakh-British Technical University
- Major: Information Systems
- Year: 3
- Date: December 4, 2026

## Project Goal

Develop an original multilingual personal portfolio combining
education, software projects, artistic interests, international
experience and professional aspirations.

## Target Audience

- University lecturers and students
- Potential employers and recruiters
- People interested in technology and art

## Project Scope

The website will include:
- Personal introduction
- Education and academic subjects
- Software projects
- International competition experience
- Artwork gallery
- Music, cinema and literature interests
- Career plans and professional contacts

## Constraints

- Free hosting through InfinityFree
- No paid subscriptions or services
- English, Russian and Kazakh language support
- Responsive desktop and mobile layouts
- HTML, CSS and JavaScript implementation
- Original artistic design

## Exclusions

- User authentication
- Database and backend services
- Online payments
- Collection of visitor information
- Publication of private student records

## Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | Display personal introduction and biography. |
| FR-02 | Present education and academic subjects. |
| FR-03 | Support English, Russian and Kazakh languages. |
| FR-04 | Display Ponti-Man, Movie-Picker and Qayta-Onde projects. |
| FR-05 | Provide an interactive artwork gallery. |
| FR-06 | Present music, cinema, literature and personal interests. |
| FR-07 | Present Chem-E-Car 2026 participation with an official source. |
| FR-08 | Display career plans and professional contact links. |
| FR-09 | Remember the selected language locally. |
| FR-10 | Provide accessible section navigation. |

## Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | Support desktop and mobile screen sizes. |
| NFR-02 | Provide consistent and intuitive navigation. |
| NFR-03 | Support keyboard navigation and readable contrast. |
| NFR-04 | Protect private identifiers and academic records. |
| NFR-05 | Use HTTPS and avoid exposed secrets. |
| NFR-06 | Optimize images and loading performance. |
| NFR-07 | Maintain modular and readable source code. |
| NFR-08 | Respect reduced-motion accessibility preferences. |

## User Stories and Acceptance Criteria

### US-01 - Personal Introduction
As a visitor, I want to learn about Akku.

AC-01: Given the homepage, when I open the website,
then the personal introduction is displayed.

### US-02 - Language Selection
As a visitor, I want to choose my preferred language.

AC-02: Given any section, when I select EN, RU or KK,
then all essential content changes to that language.

AC-03: Given a selected language, when I reload the page,
then my language preference is preserved.

### US-03 - Projects
As a recruiter, I want to explore software projects.

AC-04: Given the projects section, when I select a project,
then its description is available.

### US-04 - Artwork
As an art enthusiast, I want to explore drawings.

AC-05: Given an available artwork, when I select it,
then an enlarged view opens.

### US-05 - Mobile Experience
As a mobile visitor, I want comfortable navigation.

AC-06: Given a mobile screen, when I open the website,
then content fits without horizontal scrolling.

### US-06 - Achievements
As a visitor, I want to verify academic achievements.

AC-07: Given the achievement section, when I select
the source link, then the official university article opens.

### US-07 - Contacts
As a visitor, I want to access professional profiles.

AC-08: Given the contact section, when I select a profile,
then the corresponding external profile opens.

### US-08 - Education
As a visitor, I want to understand Akku's academic background.

AC-09: Given the education section, when I browse it,
then the school, university and academic subjects are displayed.

### US-09 - Accessibility
As a keyboard user, I want to navigate the website.

AC-10: Given keyboard navigation, when I press Tab,
then interactive elements receive visible focus.

AC-11: Given reduced-motion preferences, when I open
the website, then non-essential animations are reduced.

### US-10 - Privacy and Security
As the website owner, I want my private information protected.

AC-12: Given the public website, when I inspect its content
and source files, then private identifiers and secrets are absent.

AC-13: Given the deployed website, when I open its public URL,
then it loads successfully through HTTPS.

## Project Risks

- Incomplete translations
- Copyright violations
- Exposure of personal information
- Large image files
- Hosting limitations
- Mobile layout problems
- Missing artwork assets
- Broken external links

## Requirements Status

Initial baseline prepared.
Teacher approval is pending.
