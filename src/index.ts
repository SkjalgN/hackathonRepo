import express from 'express';
import { ToolsService, tool, ParameterType } from '@optimizely-opal/opal-tools-sdk';
import { v4 as uuidv4 } from 'uuid';

// Express setup
const app = express();
app.use(express.json());

// Initialize Opal Tools service
const toolsService = new ToolsService(app);

// Parameters interfaces
interface WordCountParameters { text: string; }
interface UuidParameters {}

// Tool implementations
async function wordCount(parameters: WordCountParameters) {
  const { text } = parameters;
  const trimmed = text.trim();
  const words = trimmed.length === 0 ? [] : trimmed.split(/\s+/);
  return {
    wordCount: words.length,
    words
  };
}

async function uuidGenerator(_parameters: UuidParameters) {
  return {
    uuid: uuidv4(),
    generatedAt: new Date().toISOString()
  };
}

// Register tools
tool({
  name: 'word-count',
  description: 'Counts words in provided text and returns list of words',
  parameters: [
    { name: 'text', type: ParameterType.String, description: 'Text to analyze', required: true }
  ]
})(wordCount);

tool({
  name: 'uuid-generator',
  description: 'Generates a random UUID v4',
  parameters: []
})(uuidGenerator);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Opal tools service running on port ${PORT}`);
  console.log(`Discovery endpoint: http://localhost:${PORT}/discovery`);
});
