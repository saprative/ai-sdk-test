import { streamText } from 'ai';
import { google } from "@ai-sdk/google";

const { textStream } = streamText({
  model: google("gemini-2.5-flash"),
  prompt: 'Write a poem about embedding models.',
});

for await (const textPart of textStream) {
  console.log(textPart);
}