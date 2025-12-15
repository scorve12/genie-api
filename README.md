# Coffee Beans API

A comprehensive NestJS REST API for coffee bean management and survey questions, built with Prisma ORM and SQLite.

## Features

- Complete CRUD operations for coffee beans
- Complete CRUD operations for survey questions
- Image upload with validation (max 5MB, JPEG/JPG/PNG/WEBP)
- Prisma ORM with SQLite database
- Swagger API documentation
- Winston logging
- Environment configuration with @nestjs/config
- Health check endpoint
- Global error handling with ApiResponse format
- Data validation with class-validator
- CORS support

## Tech Stack

- **Framework**: NestJS 10.x
- **Database**: SQLite with Prisma ORM 5.x
- **Language**: TypeScript 5.x
- **File Upload**: Multer
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Logging**: Winston
- **Testing**: Jest

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Generate Prisma client:
```bash
npm run prisma:generate
```

4. Run database migrations:
```bash
npm run prisma:migrate
```

5. Seed the database:
```bash
npm run seed
```

## Running the Application

### Development
```bash
npm run start:dev
```

### Production
```bash
npm run build
npm run start:prod
```

The API will be available at:
- **API**: http://localhost:3000
- **Swagger Docs**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/health

## API Endpoints

### Coffee Beans
- `GET /api/beans` - Get all coffee beans
- `GET /api/beans/:id` - Get a coffee bean by ID
- `POST /api/beans` - Create a new coffee bean
- `PUT /api/beans/:id` - Update a coffee bean
- `DELETE /api/beans/:id` - Delete a coffee bean
- `POST /api/beans/upload` - Upload a coffee bean image

### Questions
- `GET /api/questions` - Get all questions (supports `?active=true` filter)
- `GET /api/questions/:id` - Get a question by ID
- `POST /api/questions` - Create a new question
- `PUT /api/questions/:id` - Update a question
- `DELETE /api/questions/:id` - Delete a question

### Health
- `GET /health` - Health check endpoint

## API Response Format

All endpoints return responses in the following format:

```typescript
{
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}
```

## Database

The application uses SQLite with Prisma ORM. The database file is located at `./database.sqlite`.

### Prisma Commands

- Generate client: `npm run prisma:generate`
- Run migrations: `npm run prisma:migrate`
- Open Prisma Studio: `npm run prisma:studio`
- Seed database: `npm run seed`

## Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts           # Root module
├── beans/                  # Coffee beans module
│   ├── beans.module.ts
│   ├── beans.controller.ts
│   ├── beans.service.ts
│   └── dto/
├── questions/              # Questions module
│   ├── questions.module.ts
│   ├── questions.controller.ts
│   ├── questions.service.ts
│   └── dto/
├── upload/                 # Upload module
│   ├── upload.module.ts
│   ├── upload.controller.ts
│   ├── upload.service.ts
│   └── config/
├── health/                 # Health check module
│   ├── health.module.ts
│   └── health.controller.ts
├── common/                 # Shared code
│   ├── filters/
│   ├── interceptors/
│   ├── interfaces/
│   └── types/
├── database/              # Database configuration
│   ├── database.module.ts
│   ├── prisma.service.ts
│   └── seeds/
└── config/                # Application configuration
    └── logger.config.ts
```

## Environment Variables

```env
NODE_ENV=development
PORT=3000
DATABASE_URL="file:./database.sqlite"
UPLOAD_PATH=./public/uploads/beans
MAX_FILE_SIZE=5242880
CORS_ORIGIN=http://localhost:3000,http://localhost:3002
```

## Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

## License

MIT
