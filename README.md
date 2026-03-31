# Quick Starter Node MCP Template

A quick start TypeScript template for building an MCP server with Node.

This template currently includes one example tool:

- `add_two_numbers` - adds two numbers and returns the result as text content.

## What is included

Built on top of the instructions provided [here](https://modelcontextprotocol.io/docs/develop/build-server#typescript),
but includes goodies like Vitest, Prettier, ESLint.

## Requirements

- Node.js 24

## Install

```bash
npm install
```

## Scripts

- `npm run dev` - run the MCP server directly from TypeScript with `tsx`
- `npm run build` - compile TypeScript to `dist/`
- `npm run test` - run unit tests with Vitest
- `npm run lint` - run ESLint
- `npm run open-config` - open/create Claude Desktop config file

## Run the server

For local development:

```bash
npm run dev
```

For compiled output:

```bash
npm run build
node ./dist/index.js
```

## Claude Desktop setup (example)

Open your Claude config:

```bash
npm run open-config
```

Then add an MCP server entry (update paths for your machine):

```json
{
  "mcpServers": {
	"add_two_numbers": {
	  "command": "node",
	  "args": ["/PATH/TO/PROJECT/dist/index.js"]
	}
  }
}
```

Build before launching Claude when using the `dist` entry above.

## Test

```bash
npm run test
```
