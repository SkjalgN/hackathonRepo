# Simple Opal Tool Service (TypeScript)

This service exposes a single simple tool using the Optimizely Opal Tools SDK.

Tool: word-count - Counts words in a given text.

## Development

npm install
npm run dev

Discovery endpoint: http://localhost:3000/discovery

## Tool Endpoint
POST /tools/word-count

### Example
curl -X POST http://localhost:3000/tools/word-count \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello world from Opal tools"}'

Response:
{
  "wordCount": 5,
  "words": ["Hello","world","from","Opal","tools"]
}
