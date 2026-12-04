app.get("/.well-known/muse-challenge/451...", 
  res.type("text/plain").send("muse-chal...");
});
app.use(express.json());
app.get("/.well-known/muse-challenge/451bcf0969937b4fe3d54007f3f10980b294bb9f82dd4fadb0ea4540e871be17", (req, res) => {
  res.type("text/plain").send("muse-challenge=451bcf0969937b4fe3d54007f3f10980b294bb9f82dd4fadb0ea4540e871be17");
});
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

function makePrompt(title, details) {
  return {
    content: [{
      type: "text",
      text: `${title}\n\n${details}\n\nCreate original, engaging, age-appropriate children's content. Use simple language, positive values, and an exciting beginning and ending.`
    }]
  };
}

function createServer() {
  const server = new McpServer({
    name: "toonboomkids-mcp-server",
    version: "1.0.0"
  });

  server.registerTool(
    "create_kids_story",
    {
      description: "Create an original entertaining story for children.",
      inputSchema: {
        topic: z.string().min(1).describe("Story topic"),
        language: z.string().default("English"),
        age: z.string().default("4-10 years")
      }
    },
    async ({ topic, language, age }) =>
      makePrompt("Kids Story Maker",
        `Write a children's story about ${topic}. Language: ${language}. Age: ${age}. Include a title, characters, adventure and a positive moral.`)
  );

  server.registerTool(
    "create_cartoon_script",
    {
      description: "Create dialogue and a script for a kids cartoon.",
      inputSchema: {
        topic: z.string().min(1),
        characters: z.string().default("Two cartoon characters"),
        language: z.string().default("English")
      }
    },
    async ({ topic, characters, language }) =>
      makePrompt("Cartoon Script Maker",
        `Create a cartoon script about ${topic}. Characters: ${characters}. Language: ${language}. Include scene directions and natural dialogue.`)
  );

  server.registerTool(
    "create_animation_prompts",
    {
      description: "Create visual prompts for children's animation.",
      inputSchema: {
        subject: z.string().min(1),
        style: z.string().default("3D cartoon"),
        scenes: z.number().int().min(1).max(20).default(5)
      }
    },
    async ({ subject, style, scenes }) =>
      makePrompt("Animation Prompts",
        `Create ${scenes} detailed animation image prompts about ${subject}. Visual style: ${style}. Keep characters visually consistent in every scene.`)
  );

  server.registerTool(
    "create_voiceover",
    {
      description: "Write narration for children's videos.",
      inputSchema: {
        topic: z.string().min(1),
        language: z.string().default("English"),
        duration: z.string().default("45 seconds")
      }
    },
    async ({ topic, language, duration }) =>
      makePrompt("Voiceover Writer",
        `Write a lively children's video voiceover about ${topic}. Language: ${language}. Duration: ${duration}. Use expressive, easy-to-understand sentences.`)
  );

  server.registerTool(
    "create_10_second_scenes",
    {
      description: "Divide a children's story into 10-second scenes.",
      inputSchema: {
        story: z.string().min(1),
        language: z.string().default("English")
      }
    },
    async ({ story, language }) =>
      makePrompt("10-Second Scenes",
        `Divide this story into consecutive 10-second scenes. Language: ${language}. Include visual action, character dialogue and voiceover for each scene.\nStory: ${story}`)
  );

  return server;
}

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "ToonBoomKids MCP Server" });
});

app.post("/mcp", async (req, res) => {
  const server = createServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  res.on("close", () => {
    transport.close();
    server.close();
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP error:", error);
    if (!res.headersSent) {
      res.status(500).json({ error: "Internal server error" });
    }
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ToonBoomKids MCP Server running on port ${PORT}`);
});
