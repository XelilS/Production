# B3 Production
This project is a real time issue tracker that fetches and displays issues from a GitLab repo. It also supports live updates via WebSockets using GitLab Webhooks.

## Live URL
[https://cscloud9-38.lnu.se](https://cscloud9-38.lnu.se)

Deployed on LNU provided VPS using Node.js, NGINX, and HTTPS via Certbot.

## Features

When a client connects, the server fetches the list of issues from the GitLab API using a personal access token and sends it to the frontend in JSON format.

The client renders the issue list using JavaScript and updates it.

The app uses Socket.IO to push live updates to connected clients when new issues are created/updated.

Webhook requests from GitLab are protected using a shared secret (`x-gitlab-token` header), which is validated on the server before applying the update.

Sensitive data like API tokens and webhook secrets are stored in a `.env`.

### Deployment
- Node.js app is managed with **PM2**
- **NGINX** acts as a reverse proxy
- Site is served with **HTTPS** via **Let's Encrypt Certbot**
- Node server only listens on internal port, not exposed publicly

## Secrets / Env. Variables

Environment variables are handled with `.env`:

GITLAB_TOKEN=xxx
GITLAB_PROJECT_ID=xxx
WEBHOOK_SECRET=xxx

| Package     | Purpose                                 |
| ----------- | --------------------------------------- |
| express     | Web server                              |
| dotenv      | Load environment variables              |
| axios       | HTTP requests to GitLab API             |
| socket.io   | WebSocket support                       |
| body parser | Parse JSON request bodies               |
| pm2         | Manage and keep app alive in production |
