# Software Design

## Project

The Art of Becoming
Author: Baizakh Akku

## Architecture

The website uses a static client-side architecture.

HTML defines semantic content and page structure.
CSS manages responsive layouts and artistic presentation.
JavaScript manages navigation, language switching and gallery interactions.
A separate translation dictionary stores multilingual content.

No database, authentication or custom backend is required.

## Language Switching

English, Russian and Kazakh content is stored in translations.js.

The application updates visible text, document language,
page title and relevant accessibility labels.

The selected language is saved using browser localStorage.
English is the default language.

## Storage

Only the language preference is stored locally.
The website does not collect visitor information.

## Design Decision DD-01

Decision: Use vanilla HTML, CSS and JavaScript.

Advantages:
- Simple deployment.
- No build process.
- Fewer dependencies.
- Easy maintenance.

Trade-off:
- Interactive components must be implemented manually.

## Design Decision DD-02

Decision: Use a single-page website.

Advantages:
- Continuous storytelling experience.
- Simple navigation.
- Consistent language switching.

Trade-off:
- The page may become long.
- Images require optimization and lazy loading.

## Design Decision DD-03

Decision: Store translations separately from presentation.

Advantages:
- Easier translation maintenance.
- Consistent content across languages.
- Reduced duplication.

Trade-off:
- Translation keys require careful validation.

## Design Decision DD-04

Decision: Use original artistic elements instead of a generic template.

Advantages:
- Unique personal identity.
- Creative visual storytelling.
- Reduced dependence on external assets.

Trade-off:
- More design and responsive testing effort.

## Design Decision DD-05

Decision: Exclude authentication and personal-data collection.

Advantages:
- Smaller security attack surface.
- No password management.
- Simpler privacy requirements.

Trade-off:
- All published content must be suitable for public access.

## Visual Identity

Theme: The Art of Becoming

Color palette:
- Parchment: #E8DFCD
- Terracotta: #B85D36
- Forest green: #263D34
- Olive: #85876A
- Graphite: #252724

Design inspiration:
- Editorial magazines
- Vintage travel posters
- Artistic scrapbooks
- Paper collage compositions

Reference images are used for inspiration only.
They will not be copied into the deployed website.

## Reuse and Licensing

No third-party framework is currently planned.
All external assets must be documented before publication.

## Design Status

Initial design prepared.
Teacher approval is pending.
