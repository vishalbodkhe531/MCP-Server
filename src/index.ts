    import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Create MCP server
const server = new McpServer({
    name: "demo-mcp",
    version: "1.0.0",
});

// Register a tool
server.tool(
    "add_numbers",
    "Add two numbers together",
    {
        a: z.number().describe("First number"),
        b: z.number().describe("Second number"),
    },
    async ({ a, b }) => {
        return {
            content: [
                {
                    type: "text",
                    text: `Total is: ${a + b}`,
                },
            ],
        };
    }
);


// Start server with STDIO transport
async function main(){
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

main().catch((error)=>{
    console.error("Error starting server:", error);
    process.exit(1);
})

