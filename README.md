# ToonBoomKids Hosted MCP Server

This is a starter MCP server for the ToonBoomKids connector. It exposes five tools:
- create_kids_story
- create_cartoon_script
- create_animation_prompts
- create_voiceover
- create_10_second_scenes

The tools return structured writing instructions/content prompts to the connected AI client. They do not themselves render images, generate audio, or produce video files.

## Deploy on Render (one possible host)

1. Create a GitHub repository and upload all files in this folder.
2. Create a Render account and connect that repository.
3. Render can use `render.yaml`; alternatively create a Web Service with:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
4. Wait for deployment to finish. Render will provide a public HTTPS domain.
5. Your Hosted MCP Endpoint is:
   `https://YOUR-RENDER-SERVICE.onrender.com/mcp`
6. Open `https://YOUR-RENDER-SERVICE.onrender.com/` to check that the service reports status `running`.

## Important

- Replace `YOUR-RENDER-SERVICE` with the real service name provided by the host.
- Do not enter the example URL into the connector form. It will not work until deployed.
- Free hosting may sleep or have usage limits; verify the host's current plan and availability.
- This starter has no authentication. Before exposing private user data or paid features, add appropriate authentication, rate limits, logging controls and privacy disclosures.
- Review the code and test the MCP connection before submitting it for review.
- The privacy policy and terms on your website must accurately describe the services and data processing actually used.
