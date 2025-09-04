# **App Name**: SultanOS Portfolio

## Core Features:

- Boot Sequence Simulation: Simulate a terminal boot sequence upon landing on the page to create an immersive retro experience.
- Command Interpretation: Process user-typed commands (`help`, `whoami`, `skills`, `projects`, `connect`, `clear`) to navigate and display relevant content.
- Profile Retrieval & Display: Retrieve and display the 'About Me' information upon the `whoami` command, animating the output to simulate data retrieval.
- Skillset Visualization: Dynamically visualize skills as progress bars when the `skills` command is entered.
- Project Listing and Detail View: List available projects and allow users to type a project name to view its details, including title, description, tech stack, and links. AI-powered descriptions using available links as a tool to fill out any details.
- Contact Information Display: Display contact information (email, LinkedIn, GitHub) with clickable links upon the `connect` command.
- Easter Egg Activation: Implement a hidden command (e.g., `matrix`) that triggers a fun animation as an easter egg.

## Style Guidelines:

- Primary color: Cyan (#00FFFF) to evoke a retro-futuristic, tech-focused aesthetic. This bright and vibrant hue pays homage to the glowing terminals of classic cyberpunk while retaining legibility and versatility.
- Background color: Very dark blue-gray (#191920) creates a stark contrast, reminiscent of vintage terminal screens, allowing the vibrant primary color to pop while maintaining readability.
- Accent color: Electric purple (#BF00FF) is an analogous hue with a contemporary spin, that highlights interactive elements and draws attention without overwhelming the visual hierarchy.
- Font: 'Source Code Pro' (monospace) for terminal-style text rendering; ensuring clarity and retro feel. Note: currently only Google Fonts are supported.
- Use simple, line-based icons to represent commands and sections, aligning with the minimalist terminal interface.
- Maintain a clean, command-line interface with clear, left-aligned text and a fixed-width container to mimic a terminal window.
- Incorporate subtle glitch and flicker animations on hover and command execution to enhance the retro-tech immersion.