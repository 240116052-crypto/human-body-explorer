
# AGENTS.md

## Project Information

Project Name: Human Body Explorer
Course: PED 379 — Web Programming
Assignment: Midterm 2 Project

## Project Purpose

Human Body Explorer is an educational web application that helps students learn about human anatomy, body systems, and medical terminology through interactive content and quizzes.

## Technology Requirements

- Use semantic HTML5.
- Use external CSS3 stylesheets.
- Use Vanilla JavaScript ES6+.
- Use JavaScript modules.
- Use CSS Grid and Flexbox.
- Use Fetch API for asynchronous requests.
- Use async/await and try/catch for API integration.
- Do not introduce additional frameworks or libraries without instructor approval.
- Do not use Tailwind CSS or Bootstrap.

## Design Requirements

- Preserve the original Figma design.
- Maintain PerfectPixel visual alignment.
- Preserve the existing color palette.
- Use Nunito and Poppins fonts.
- Maintain consistent spacing and typography.
- Support desktop, tablet, and mobile screens.
- Do not modify working layouts unnecessarily.
- Preserve existing anatomy illustrations and assets.

## Project Architecture

- index.html: Semantic HTML structure.
- styles.css: All visual and responsive styles.
- app.js: Main application initialization.
- js/anatomy.js: Interactive organs and hotspots.
- js/systems.js: Interactive body systems.
- js/data.js: Anatomy and body system information.
- js/api.js: Wikipedia API integration.
- js/quiz.js: Quiz questions, logic, and scoring.
- js/validation.js: Client-side form validation.
- js/newsletter.js: Newsletter validation and footer interactions.

## JavaScript Rules

- Use meaningful variable and function names.
- Use const and let instead of var.
- Use addEventListener for event handling.
- Avoid inline JavaScript event handlers.
- Keep JavaScript functionality modular.
- Avoid unnecessary global variables.
- Preserve existing HTML IDs and class names.
- Do not duplicate event listeners.
- Use textContent for external API text.
- Handle errors gracefully.
- Add clear comments for important functions.

## API Requirements

- Use the Wikipedia REST API as the primary search API.
- Use the MediaWiki Action API as a fallback.
- Process JSON responses.
- Display loading, success, empty, and error states.
- Filter unrelated encyclopedia search results.
- Support medical and anatomical search terms.
- Preserve multilingual search support.
- Provide source attribution.
- Open article details inside the website.
- Prevent outdated requests from replacing newer results.

## Form Validation Requirements

- Validate all required fields.
- Validate the student's full name.
- Validate topic selection.
- Validate question count.
- Validate difficulty selection.
- Validate newsletter email format.
- Display custom error messages.
- Display success feedback when appropriate.
- Use preventDefault to control form submission.
- Do not send newsletter emails.
- Do not collect unnecessary personal information.

## Quiz Requirements

- Preserve all existing quiz question variants.
- Support 5, 10, and 15 questions.
- Support Easy, Medium, and Hard difficulty levels.
- Support all seven quiz topic categories.
- Prevent duplicate answers to the same question.
- Display correct and incorrect answer feedback.
- Update the quiz progress indicator.
- Calculate final scores and percentages accurately.
- Allow users to restart the quiz.

## Accessibility Requirements

- Provide alternative text for meaningful images.
- Use explicit labels for form inputs.
- Use accessible button elements.
- Maintain visible keyboard focus.
- Use aria-label where necessary.
- Use aria-live for dynamic status messages.
- Support keyboard navigation.
- Respect reduced motion preferences.

## Security Requirements

- Never commit passwords or private credentials.
- Never expose secret API keys.
- Do not commit .env files.
- Do not execute untrusted API content.
- Render external text safely.
- Use secure HTTPS API endpoints.
- Avoid unnecessary collection of user data.

## Git and GitHub Rules

- Use meaningful commit messages.
- Make incremental commits for completed tasks.
- Preserve the contribution history of each team member.
- Review changes before committing.
- Do not commit unnecessary temporary files.
- Keep README.md updated.
- Do not rewrite team contribution history.

## Testing Requirements

Before completing a change, verify:

- Interactive anatomy hotspots work.
- All six organ cards are displayed.
- All six body systems work.
- API search returns relevant results.
- Loading and error states work.
- Article modals open and close correctly.
- Quiz questions and scoring work.
- Form validation works.
- Newsletter validation works.
- Mobile navigation works.
- Responsive layouts remain functional.
- PerfectPixel alignment remains consistent.

## AI Usage Rules

AI tools may assist with:

- Planning and brainstorming.
- Code suggestions and explanations.
- Debugging.
- Refactoring.
- Design improvements.
- Test case preparation.
- Documentation.

All AI-generated code must be reviewed and understood by the team.

Students must be able to explain the implementation during the individual oral defense.

Do not introduce unnecessary complexity or technologies that are outside the course requirements.

Document actual AI assistance in README.md.

## Educational Content

The application is intended for educational purposes only.

Medical information must not be presented as professional diagnosis or treatment.

Wikipedia content must include appropriate source attribution.

## Final Rule

Do not break existing working functionality.

Preserve the project design, course requirements,
and maintainability when making any changes.
