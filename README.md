# TypeScript Express REST API Template

A minimal, production-ready REST API template built with TypeScript, Express, and Node.js.

## Features

- ✨ **TypeScript** – strict type-checking and modern ES modules
- 🚀 **Express** – lightweight web framework
- ✅ **Zod** – runtime schema validation for environment variables
- 🏥 **Healthcheck** – Kubernetes-ready liveness probe at `/health`
- 🐳 **Docker** – multi-stage build with Alpine Linux
- 📝 **Error Handling** – centralized error middleware with proper HTTP status codes
- 📊 **Logging** – simple structured logging with configurable levels
- 📦 **Environment Config** – validated configuration via `.env`

## Quick Start

### Prerequisites

- Node.js 18+ or Docker

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   Server runs on `http://localhost:3000`

4. **Test healthcheck:**
   ```bash
   curl http://localhost:3000/health
   ```

### Build for Production

```bash
npm run build
npm start
```

## Docker

### Build and Run

```bash
docker-compose up --build
```

Server will be available at `http://localhost:3000`

### For Local Development with Hot Reload

Uncomment the `volumes` and `command` sections in `docker-compose.yaml`:

```yaml
volumes:
  - .:/app
  - /app/node_modules
command: npm run dev
```

Then run:
```bash
docker-compose up
```

## Environment Variables

Configure via `.env` file (see `.env.example` for template):

| Variable  | Default | Description                                  |
|-----------|---------|----------------------------------------------|
| PORT      | 3000    | Server port                                  |
| NODE_ENV  | development | Environment (development, production, test) |
| LOG_LEVEL | info    | Log level (debug, info, warn, error)        |

## Project Structure

```
src/
├── index.ts              # Entry point, server startup
├── app.ts               # Express app configuration
├── config.ts            # Environment variable validation
├── routes/
│   └── health.ts        # Healthcheck endpoint
├── middleware/
│   └── errorHandler.ts  # Centralized error handling
└── utils/
    └── logger.ts        # Structured logging
```

## API Endpoints

### Health Check

```http
GET /health
```

**Response (200 OK):**
```json
{
  "status": "ok",
  "uptime": 42,
  "timestamp": "2024-02-09T12:00:00.000Z"
}
```

## Scripts

```bash
npm run dev     # Start with hot reload (tsx watch)
npm run build   # Compile TypeScript to dist/
npm start       # Run compiled JavaScript
npm run lint    # Type check without emitting
```

## Error Handling

Errors are caught by the centralized error handler and return:

```json
{
  "status": "error",
  "statusCode": 400,
  "message": "Bad Request",
  "timestamp": "2024-02-09T12:00:00.000Z"
}
```

## Extending the Template

### Adding Routes

Create a new file in `src/routes/` and import it in `src/app.ts`:

```typescript
import customRoutes from './routes/custom.js';
app.use('/api/custom', customRoutes);
```

### Adding Middleware

Add middleware in `src/app.ts` before route handlers:

```typescript
app.use(helmet());  // example: security headers
```

### Adding Validation

Use Zod schemas in route handlers:

```typescript
import { z } from 'zod';

const RequestSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

// In route handler:
const parsed = RequestSchema.safeParse(req.body);
if (!parsed.success) {
  return res.status(400).json({ error: parsed.error });
}
```

## License

MIT
