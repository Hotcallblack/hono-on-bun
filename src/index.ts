import { Hono } from "hono";

const app = new Hono();

const welcomeStrings = [
  `Hello Hono from Bun ${process.versions.bun}!`,
  "To learn more about Hono + Bun on Vercel, visit https://vercel.com/docs/frameworks/backend/hono",
];

app.get("/", (c) => {
  // Determine environment and set appropriate Speed Insights script URL
  const isDevelopment = process.env.NODE_ENV === "development";
  const scriptSrc = isDevelopment
    ? "https://va.vercel-scripts.com/v1/speed-insights/script.debug.js"
    : "/_vercel/speed-insights/script.js";

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hono on Bun - Vercel</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      max-width: 800px;
      margin: 50px auto;
      padding: 20px;
      line-height: 1.6;
    }
    h1 {
      color: #000;
    }
    p {
      color: #666;
    }
  </style>
  <!-- Vercel Speed Insights -->
  <script>
    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
  </script>
  <script defer src="${scriptSrc}" data-sdkn="@vercel/speed-insights" data-sdkv="2.0.0"></script>
</head>
<body>
  <h1>${welcomeStrings[0]}</h1>
  <p>${welcomeStrings[1]}</p>
</body>
</html>
  `;
  
  return c.html(html);
});

export default app;
