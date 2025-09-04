'use server';

/**
 * @fileOverview Fetches project details and enhances the description using AI.
 *
 * - getProjectDetails - A function to retrieve and enhance project details.
 * - ProjectDetailsInput - The input type for the getProjectDetails function.
 * - ProjectDetailsOutput - The return type for the getProjectDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {fetchProjectDetails} from '@/services/project-details';

const ProjectDetailsInputSchema = z.object({
  projectName: z.string().describe('The name of the project to retrieve details for.'),
});
export type ProjectDetailsInput = z.infer<typeof ProjectDetailsInputSchema>;

const ProjectDetailsOutputSchema = z.object({
  title: z.string().describe('The title of the project.'),
  description: z.string().describe('A detailed description of the project.'),
  tech: z.string().describe('The technologies used in the project.'),
  links: z.array(z.string()).describe('An array of URLs related to the project.'),
});
export type ProjectDetailsOutput = z.infer<typeof ProjectDetailsOutputSchema>;

export async function getProjectDetails(input: ProjectDetailsInput): Promise<ProjectDetailsOutput> {
  return projectDetailsFlow(input);
}

const scrapeLinksTool = ai.defineTool({
  name: 'scrapeLinks',
  description: 'Scrapes the content of multiple URLs and returns the combined text content.',
  inputSchema: z.object({
    urls: z.array(z.string()).describe('An array of URLs to scrape.'),
  }),
  outputSchema: z.string(),
}, async (input) => {
  const {
    JSDOM
  } = await import('jsdom');

  let allText = '';

  for (const url of input.urls) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        console.error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
        continue;
      }
      const html = await response.text();
      const dom = new JSDOM(html);
      const document = dom.window.document;

      // Extract all text content from the body
      const textContent = document.body.textContent || '';
      allText += textContent + '\n';
    } catch (error) {
      console.error(`Error scraping ${url}:`, error);
    }
  }

  return allText;
});

const projectDetailsPrompt = ai.definePrompt({
  name: 'projectDetailsPrompt',
  input: {schema: ProjectDetailsInputSchema},
  output: {schema: ProjectDetailsOutputSchema},
  tools: [scrapeLinksTool],
  prompt: `You are an expert software engineer tasked with describing software projects.

  Here are the available project details:
  Title: {{project.title}}
  Tech: {{project.tech}}
  Links: {{project.links}}
  Description: {{project.description}}

  Your goal is to provide a detailed and engaging description of the project.
  If the description is missing or insufficient, use the provided links to gather more information using the scrapeLinks tool.  If there are no links, or you are unable to determine further project details using the links, make the description more engaging and interesting based on the title, tech, and other available information.
  Focus on the project's purpose, functionality, and the value it provides to users.

  Ensure the description is well-written and easy to understand.

  Return the project details in the following format:
  {
    "title": "Project Title",
    "description": "Detailed description of the project.",
    "tech": "Technologies used in the project.",
    "links": ["URL1", "URL2"]
  }`,
});

const projectDetailsFlow = ai.defineFlow(
  {
    name: 'projectDetailsFlow',
    inputSchema: ProjectDetailsInputSchema,
    outputSchema: ProjectDetailsOutputSchema,
  },
  async input => {
    const project = await fetchProjectDetails(input.projectName);

    if (!project) {
      throw new Error(`Project not found: ${input.projectName}`);
    }

    let scrapedContent = '';
    if (project.links && project.links.length > 0) {
      scrapedContent = await scrapeLinksTool({urls: project.links});
    }

    const {
      output
    } = await projectDetailsPrompt({
      projectName: input.projectName,
      project: {
        ...project,
        description: project.description ?? scrapedContent,
      },
    });
    return output!;
  }
);

