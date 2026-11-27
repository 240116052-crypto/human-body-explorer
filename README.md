
# Human Body Explorer

## Project Overview

Human Body Explorer is an interactive educational web application designed to help students explore human anatomy, understand body systems, and test their knowledge through interactive quizzes.

This project was developed for the PED 379 Web Programming Midterm 2 assignment.

## Main Features

### Interactive Anatomy
- Six interactive human organs
- Clickable anatomy hotspots
- Organ information cards
- Dynamic descriptions and interesting facts

### Body Systems
- Nervous System
- Circulatory System
- Respiratory System
- Digestive System
- Skeletal System
- Muscular System

### Anatomy Encyclopedia
- Wikipedia REST API integration
- Asynchronous article search
- Medical content filtering
- English, Kazakh, and Russian search support
- Loading, success, empty, and error states
- Interactive article modal
- Search input validation

### Interactive Quiz
- 315 question variants
- Seven topic categories
- Three difficulty levels
- Selection of 5, 10, or 15 questions
- Instant answer feedback
- Progress tracking
- Automatic score calculation
- Quiz restart functionality

### Form Validation
- Full name validation
- Topic selection validation
- Question count validation
- Difficulty selection validation
- Email validation
- Custom error and success messages

The newsletter is a demonstration feature.
No actual emails are sent.

### Responsive Design
- Desktop layout
- Tablet layout
- Mobile layout
- Responsive navigation
- CSS Grid and Flexbox
- Figma-to-Code implementation
- PerfectPixel visual comparison

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- REST API
- Fetch API
- JSON
- Async/Await
- DOM Manipulation
- Git and GitHub
- Figma
- PerfectPixel
- Visual Studio Code

## Project Structure

    Human Body Explorer/
    ├── assets/
    │   └── images/
    │       ├── anatomy-character.png
    │       ├── organs-sheet.png
    │       └── favicon.png
    ├── js/
    │   ├── anatomy.js
    │   ├── systems.js
    │   ├── data.js
    │   ├── api.js
    │   ├── quiz.js
    │   ├── validation.js
    │   └── newsletter.js
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── README.md
    ├── AGENTS.md
    └── .gitignore

## API Integration

The application uses the Wikipedia API to retrieve educational information about human anatomy and medical topics.

Primary REST API:

    https://en.wikipedia.org/w/rest.php/v1/search/page

Fallback API:

    https://en.wikipedia.org/w/api.php

API functionality includes:

- Asynchronous HTTP requests
- JSON response processing
- Medical article filtering
- Dynamic DOM rendering
- Exception handling
- Loading indicators
- Empty result handling
- Retry functionality

No API key is required.

## Installation and Setup

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open index.html using Live Server.
5. Explore the application in your browser.

An internet connection is required for encyclopedia searches.

## Design

The initial interface was designed using Figma and implemented using semantic HTML, CSS, and Vanilla JavaScript.

PerfectPixel was used to compare the implemented interface with the reference design.

Figma Design:
[Insert Figma link]

Live Website:
[Insert GitHub Pages link]

GitHub Repository:
[Insert repository link]

## Team Members

### Student 1
- Name:
- Student ID:
- Responsibilities:

### Student 2
- Name:
- Student ID:
- Responsibilities:

### Student 3
- Name:
- Student ID:
- Responsibilities:

## AI Usage Disclosure

AI tools, including ChatGPT and Figma AI, were used during project development.

AI assistance included:

- Brainstorming project ideas
- Generating initial design concepts
- Generating and improving HTML, CSS, and JavaScript code
- Debugging JavaScript functions
- Supporting REST API integration
- Improving form validation
- Generating quiz question variants
- Improving responsive layouts
- Resolving PerfectPixel alignment issues
- Preparing project documentation

The team is responsible for reviewing, testing, understanding, and explaining the final implementation.

## Educational Disclaimer

This application is intended for educational purposes only.

It does not provide professional medical advice, diagnosis, or treatment.

Encyclopedia content is retrieved from Wikipedia and attributed to its original source.

## Course Information

- Course: PED 379 — Web Programming
- Assignment: Midterm 2 Project
- University: SDU University
- Section: [Section number]
- Academic Year: 2026

