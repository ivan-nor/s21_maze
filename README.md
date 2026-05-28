# S21_Maze_JS

## Deploy to GitHub Pages

Repository is configured for Pages at `https://ivan-nor.github.io/s21_maze/`.

### Automatic deploy (recommended)

- Push to `main`.
- Workflow `.github/workflows/deploy.yml` builds the app and publishes `dist` to GitHub Pages.

### GitHub settings (one-time)

1. Open repository `Settings -> Pages`.
2. In `Build and deployment`, set `Source` to `GitHub Actions`.

### Manual deploy from local machine

```bash
npm install
npm run deploy
```
