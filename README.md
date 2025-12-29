# Chronologicon Engine

### Using Docker

```bash
docker compose up --build
```

The API will be available at `http://localhost:3000`

### Manual Setup

1. Install dependencies:
```bash
npm install
```

2. Set up your database in `.env`:
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/chronologicon"
```

3. Run migrations:
```bash
npm run migrate
```

4. Start the server:
```bash
npm start
```