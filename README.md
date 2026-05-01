# Technical Interview Labs

## Development Setup

**Node version:** 24 (see `.nvmrc` / `.mise.toml`)

Install Node directly from https://nodejs.org/en/download, or use a version manager — either works:

**Using [mise](https://mise.jdx.dev/):**

```bash
mise install
npm install
```

**Using [nvm](https://github.com/nvm-sh/nvm#installing-and-updating):**

```bash
nvm use
npm install
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Watch mode — reloads on changes to `src/` and `db/` |
| `npm start` | Run once without watching |

### Accessing the API

The server runs on `http://localhost:3000`.

| Endpoint | Description |
|----------|-------------|
| `GET /patients/:id` | Fetch a patient by ID with their lab results |
