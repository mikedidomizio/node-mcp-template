import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

export async function addTwoNumbers({ a, b }: { a: number; b: number }) {
  return {
    content: [
      {
        type: 'text' as const,
        text: String(a + b),
      },
    ],
  }
}

export function createServer() {
  const server = new McpServer({
    name: 'basic addition',
    version: '1.0.0',
  })

  server.registerTool(
    'add_two_numbers',
    {
      description: 'Adds two numbers',
      inputSchema: {
        a: z.number().describe('First number to add'),
        b: z.number().describe('Second number to add'),
      },
    },
    addTwoNumbers,
  )

  return server
}

export async function startServer() {
  const server = createServer()
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error('MCP Server running on stdio')
}

const isMain =
  typeof __filename !== 'undefined' &&
  process.argv[1] !== undefined &&
  __filename === process.argv[1]

if (isMain) {
  startServer().catch((error) => {
    console.error('Fatal error in main():', error)
    process.exit(1)
  })
}
