import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { z } from 'zod';

const { object } = await generateText({
  model: google("gemini-2.5-flash"),
  prompt: 'Generate a lasagna recipe.',
  output: z.object({
      recipe: z.object({
        name: z.string(),
        ingredients: z.array(z.string()),
        steps: z.array(z.string()),
      }),
    }),
});

console.log(JSON.stringify(object, null, 2));