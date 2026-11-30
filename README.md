
# Human Body Explorer

## Project Overview

Human Body Explorer is an interactive educational web application designed to help students explore human anatomy, understand body systems, and test their knowledge through interactive quizzes.

The application combines educational content, interactive illustrations, real-time API integration, and client-side form validation.

This project was developed for the PED 379 Web Programming Midterm 2 assignment at SDU University.

## Project Links

- Live Website: https://240116052-crypto.github.io/human-body-explorer/
- GitHub Repository: https://github.com/240116052-crypto/human-body-explorer
- Figma Design: https://www.figma.com/make/3i6fGk4LJuz9uAto3f47s2/Build-Human-Body-Explorer?t=aT7olwGeqPNpst8M-1

## Main Features

### 1. Interactive Anatomy

The application allows users to explore six major human organs:

- Brain
- Heart
- Lungs
- Stomach
- Liver
- Kidneys

Features include:

- Six interactive anatomy hotspots
- Six clickable organ cards
- Dynamic organ illustrations
- Detailed organ descriptions
- Interesting anatomical facts
- Dynamic color changes
- Active organ highlighting
- Encyclopedia integration

### 2. Body Systems

Users can explore six major human body systems:

- Nervous System
- Circulatory System
- Respiratory System
- Digestive System
- Skeletal System
- Muscular System

Each system includes:

- Interactive system cards
- Educational illustrations
- System descriptions
- Main organs and components
- Dynamic information panels

### 3. Did You Know?

The application presents interesting educational facts about the human body.

Examples include:

- Number of bones in the adult human body
- Approximate daily heartbeats
- Number of neurons in the human brain
- The largest organ of the human body

### 4. Anatomy Encyclopedia

The encyclopedia provides educational information using the Wikipedia API.

Features include:

- Real-time article search
- Medical and anatomical content filtering
- English, Kazakh, and Russian search support
- Correction of selected common spelling mistakes
- Popular search suggestions
- Dynamic article cards
- Article illustrations
- Interactive article modal
- Full article descriptions
- Wikipedia source attribution
- Retry functionality

The search interface supports four API states:

1. Loading state
2. Success state
3. Empty state
4. Error state

### 5. Interactive Anatomy Quiz

The quiz allows users to test their knowledge of human anatomy.

Quiz features include:

- 315 question variants
- Seven topic categories
- Three difficulty levels
- Selection of question count
- Interactive answer options
- Instant correct and incorrect answer feedback
- Progress tracking
- Automatic score calculation
- Percentage calculation
- Final results
- Restart functionality

Available question counts:

- 5 questions
- 10 questions
- 15 questions

Available difficulty levels:

- Easy
- Medium
- Hard

Available quiz categories:

- All Body Systems
- Human Organs
- Nervous System
- Circulatory System
- Respiratory System
- Digestive System
- Skeletal System
- Muscular System

All Body Systems is a combined quiz option covering the seven individual topic categories.

### 6. Client-Side Form Validation

The application includes custom JavaScript form validation.

Quiz form validation:

- Required full name
- Valid name format
- Required topic selection
- Question count selection
- Difficulty level selection
- Custom error messages
- Success feedback

Search form validation:

- Required search input
- Minimum input length
- Maximum input length
- Custom validation messages

Newsletter form validation:

- Required email address
- Valid email format
- Error messages
- Success messages

The newsletter is a demonstration feature.

No actual subscription emails are sent.

### 7. Responsive Web Design

The application supports:

- Desktop screens
- Tablet screens
- Mobile screens
- Responsive navigation
- Responsive card layouts
- Flexible grids
- Mobile-friendly forms

The original interface was designed using Figma.

PerfectPixel was used to compare the implementation with the reference design and improve visual alignment.

## Technologies Used

### Frontend

- Semantic HTML5
- CSS3
- Vanilla JavaScript ES6+
- CSS Grid
- Flexbox
- Media Queries
- CSS Variables
- CSS Animations

### JavaScript

- JavaScript Modules
- DOM Manipulation
- Event Listeners
- Functions
- Arrays
- Objects
- Conditional Statements
- Loops
- Async/Await
- Promises
- Fetch API
- JSON
- Try/Catch/Finally

### Development Tools

- Visual Studio Code
- Git
- GitHub
- GitHub Pages
- Figma
- PerfectPixel
- Live Server
- Chrome Developer Tools

### AI-Assisted Development

- ChatGPT
- Figma AI

## Project Structure

    human-body-explorer/
    |
    |-- assets/
    |   |-- images/
    |       |-- anatomy-character.png
    |       |-- organs-sheet.png
    |       |-- favicon.png
    |
    |-- js/
    |   |-- anatomy.js
    |   |-- api.js
    |   |-- data.js
    |   |-- newsletter.js
    |   |-- quiz.js
    |   |-- systems.js
    |   |-- validation.js
    |
    |-- index.html
    |-- styles.css
    |-- app.js
    |-- README.md
    |-- AGENTS.md
    |-- .gitignore

## File Responsibilities

### index.html

Contains the semantic structure of the application.

Includes:

- Header and navigation
- Home section
- Interactive anatomy section
- Body systems section
- Educational facts
- Anatomy encyclopedia
- Quiz section
- Footer

### styles.css

Contains the visual design of the application.

Includes:

- Color palette
- Typography
- Layouts
- Cards
- Buttons
- Animations
- Responsive design
- Form styling
- API result styling
- Modal styling

### app.js

Main JavaScript entry point.

Responsibilities:

- Import JavaScript modules
- Initialize application functionality
- Initialize interactive anatomy
- Initialize body systems
- Initialize encyclopedia
- Initialize quiz
- Initialize validation
- Initialize newsletter
- Handle mobile navigation

### anatomy.js

Handles:

- Organ card generation
- Interactive hotspots
- Organ selection
- Dynamic organ information
- Active card highlighting

### systems.js

Handles:

- Body system card generation
- Body system selection
- Dynamic information panels

### data.js

Contains educational information used by the application.

Includes:

- Organ names
- Organ descriptions
- Organ facts
- Body system information
- Visual color configurations

### api.js

Handles Wikipedia API integration.

Includes:

- API requests
- Search query preparation
- Medical content filtering
- JSON processing
- Loading states
- Error handling
- Empty results
- Dynamic article rendering
- Article modal functionality

### quiz.js

Handles:

- Quiz question variants
- Topic selection
- Difficulty selection
- Question count
- Question generation
- Answer checking
- Progress tracking
- Score calculation
- Final results
- Quiz restart

### validation.js

Handles client-side quiz form validation and custom feedback.

### newsletter.js

Handles newsletter email validation and footer interactions.

### AGENTS.md

Contains project-specific development instructions, coding rules, AI usage rules, security requirements, and testing guidelines.

### .gitignore

Excludes unnecessary files, temporary files, environment variables, and development dependencies from Git version control.

## REST API Integration

The application uses the Wikipedia API to retrieve educational anatomy and medical information.

### Primary REST API Endpoint

    https://en.wikipedia.org/w/rest.php/v1/search/page

### Fallback API Endpoint

    https://en.wikipedia.org/w/api.php

### API Workflow

1. The user enters a search term.
2. JavaScript validates the input.
3. The search query is prepared.
4. A loading indicator is displayed.
5. The application sends an asynchronous API request.
6. The API returns a JSON response.
7. Relevant medical articles are selected.
8. Results are dynamically displayed.
9. The user can open a full article.
10. Errors and empty results are handled.

The application uses keyword-based medical filtering to improve search relevance.

The filtering system is not guaranteed to identify every medical article correctly.

No private API key is required.

An internet connection is required for live encyclopedia searches.

## Installation and Local Setup

### Requirements

- Visual Studio Code
- A modern web browser
- Live Server extension
- Internet connection for API functionality

### Clone the Repository

    git clone https://github.com/240116052-crypto/human-body-explorer.git

### Open the Project

    cd human-body-explorer

Open the project folder in Visual Studio Code.

Right-click index.html and select:

    Open with Live Server

The application will open in your browser.

No npm installation is required.

No external JavaScript framework is required.

## Deployment

The application is deployed using GitHub Pages.

Deployment configuration:

- Hosting Platform: GitHub Pages
- Source: Deploy from a branch
- Branch: main
- Directory: / (root)
- HTTPS: Enabled

Live Website:

https://240116052-crypto.github.io/human-body-explorer/

## Accessibility

The application includes accessibility features such as:

- Semantic HTML elements
- Alternative image descriptions
- Explicit form labels
- Accessible buttons
- ARIA labels
- ARIA live regions
- Visible keyboard focus
- Keyboard-accessible controls
- Reduced motion support

## Security and Privacy

- No private API keys are included.
- No passwords are stored.
- No user account is required.
- Newsletter subscription is a demonstration.
- External API text is rendered using safe DOM methods.
- HTTPS endpoints are used.
- Environment files are excluded through .gitignore.

## Testing

The application includes the following testing areas:

### Interactive Anatomy

- Organ card visibility
- Hotspot selection
- Dynamic organ information
- Active card highlighting

### Body Systems

- System card selection
- Dynamic system information

### API Integration

- Valid medical search
- Multilingual search
- Loading state
- Successful API response
- Empty search results
- Invalid search input
- Network error handling
- Retry functionality
- Article modal functionality

### Quiz

- Five-question quiz
- Ten-question quiz
- Fifteen-question quiz
- Difficulty selection
- Topic selection
- Correct answer feedback
- Incorrect answer feedback
- Progress indicator
- Final score
- Quiz restart

### Form Validation

- Empty required fields
- Invalid input
- Valid input
- Custom feedback

### Responsive Design

- Desktop layout
- Tablet layout
- Mobile layout
- Mobile navigation

Core API and quiz functionality were manually tested during development.

## Team Members and Responsibilities

### Kyrgyzbay Zarina — 240116052

Role: UI/UX Designer, Frontend Developer & Project Leader

Responsible files:
- styles.css
- app.js
- README.md

Responsibilities:
- Figma UI/UX design
- CSS styling and animations
- PerfectPixel alignment
- Responsive web design
- JavaScript module integration
- Project documentation
- GitHub repository management
- GitHub Pages deployment

### Batyrkhanuly Bekzhan — 240116071

Role: HTML & Interactive Anatomy Developer

Responsible files:
- index.html
- js/anatomy.js
- js/systems.js
- js/data.js

Responsibilities:
- Semantic HTML5 structure
- Interactive anatomy hotspots
- Dynamic organ cards
- Body systems functionality
- Educational anatomy content
- Interactive component testing

### Baysalbayev Nurtolgan — 240116057

Role: API & JavaScript Developer

Responsible files:
- js/api.js
- js/quiz.js
- js/validation.js
- js/newsletter.js
- AGENTS.md

Responsibilities:
- Wikipedia REST API integration
- Encyclopedia search functionality
- Asynchronous API requests
- JSON data processing
- Quiz functionality
- Score calculation
- Client-side form validation
- Newsletter validation
- Error handling
- Development guidelines

## AI Usage Disclosure

AI-assisted development was used during the creation of this project.

AI tools used:

- ChatGPT
- Figma AI

AI assistance included:

- Brainstorming project ideas
- Creating initial design concepts
- Generating educational interface layouts
- Generating HTML code
- Generating CSS styles
- Generating JavaScript functionality
- Developing interactive anatomy features
- Developing quiz functionality
- Generating quiz question variants
- Supporting REST API integration
- Improving search relevance
- Developing client-side validation
- Debugging errors
- Improving responsive design
- Resolving PerfectPixel alignment issues
- Preparing project documentation
- Supporting Git and GitHub deployment

AI-generated suggestions and code were integrated into the project during development.

The team is responsible for reviewing, testing, understanding, and explaining the final implementation during the individual oral defense.

Any additional AI tools used by team members, including GitHub Copilot, must be documented according to their actual usage.

## Educational Disclaimer

Human Body Explorer is intended for educational purposes only.

The application does not provide professional medical advice, diagnosis, or treatment.

Medical and anatomical information retrieved from Wikipedia is attributed to its original source.

## References

- Wikipedia: https://www.wikipedia.org/
- MediaWiki REST API: https://www.mediawiki.org/wiki/API:REST_API
- MDN Web Docs: https://developer.mozilla.org/
- GitHub Pages: https://pages.github.com/
- Google Fonts: https://fonts.google.com/

## Course Information

- University: SDU University
- Course: PED 379 — Web Programming
- Assignment: Midterm 2 Project
- Section: 05
- Academic Year: 2026–2027
- Project Name: Human Body Explorer
