# Lumen Archive – A Digital Literary Folio

**Author:** Francesca Marie Lisondra Saycon  
**Project Type:** Personal Literary Portfolio  
**Technology:** React + Vite

## About the Project

Lumen Archive is a digital literary folio created to preserve and showcase original writings, poetry, prose, reflections, fragments, and letters in an organized digital space.

Inspired by dark academia, literary archives, and the timelessness of written words, the website provides a reading experience that combines minimalist design with an atmosphere of nostalgia and elegance.

## Features

- Responsive website layout
- Dark and light theme toggle
- Literary collection categorized by writing type
- Category filtering
- Featured literary work
- Markdown-based content reader
- Author introduction and collection overview
- Contact form with input validation
- Name, email, and message validation
- Success feedback after valid form submission
- Responsive navigation
- Literary-inspired visual design

## Technologies Used

- React
- JavaScript
- Vite
- HTML5
- CSS3
- React Markdown
- Visual Studio Code

## Project Structure


lumen-archive/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/
│       ├── author/
│       │   └── author.jpg
│       ├── featured/
│       │   └── page-44.jpg
│       ├── hero/
│       │   └── hero pic.jpg
│       └── nav-logo.png
│
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── components/
│   │   ├── AboutSection.jsx
│   │   ├── ContactForm.jsx
│   │   ├── FeaturedSection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LiteratureSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── WorkCard.jsx
│   │   └── WorkReader.jsx
│   │
│   ├── data/
│   │   └── writings.js
│   │
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   └── variables.css
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js


## Installation and Setup

### Requirements

- Node.js
- npm
- Visual Studio Code or another code editor

### Steps

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Open the integrated terminal.
4. Install the required dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL provided by Vite in your browser.

## How to Use

1. Explore the homepage and introductory section.
2. Navigate to Literature to browse the collection.
3. Use the category dropdown to filter writings.
4. Select a literary work to open its reader view.
5. Visit Featured to explore the selected work, Page 44.
6. Read the About section to learn about the author and collection.
7. Use the contact form to enter a name, email address, and message.
8. Switch between dark and light themes using the theme toggle.

## Limitations

- The website does not use a backend or database.
- Literary works are stored in local JavaScript data files.
- The contact form performs client-side validation only.
- Submitted messages are not sent, stored, or transmitted.
- No user authentication or account system is implemented.
- The content is limited to writings manually added to the project.
- The website does not provide content management functionality.

## Disclaimer


## AI Disclosure

AI tools were used as an assistance tool during development for brainstorming, troubleshooting, code suggestions, styling improvements, and documentation preparation. The project design, content selection, implementation decisions, testing, and final modifications were reviewed and completed by the developer.

## Project Motto

*Verba manent.*

Words remain.
