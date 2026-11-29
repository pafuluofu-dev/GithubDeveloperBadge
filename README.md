# GithubDeveloperBadge

A React and TypeScript starter for a GitHub developer badge, rebuilt with Vite.

## Requirements

- Node.js 22.12 or newer
- npm

## Getting started

```sh
npm ci
npm run dev
```

Create a production build and serve it locally with:

```sh
npm run build
npm run preview
```

## App features

- Search GitHub users by username using the GitHub REST API.
- View a user's avatar, profile details, and repository/follower statistics.
- Start with a sample profile; unsuccessful searches show a "No results" message.

## Project contents

- React 18 and TypeScript
- Vite with the React plugin
- Sass modules and the existing component generator/templates

The app entry point is `src/App.tsx`. GitHub profile data is mapped to the
display model in `src/utils/extract-local-user.ts`.

## GitHub Pages

The GitHub Actions workflow builds and deploys `main` to GitHub Pages on each
push. The Vite base path is configured for the `GithubDeveloperBadge`
repository.

When opened in VS Code, the included automatic task watches saved project
changes and commits and pushes them after five minutes without further edits.
To run it manually, use `npm run auto-publish`.