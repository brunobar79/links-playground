# Links Playground

A simple web app for testing universal links and deeplinks behavior in different webviews (e.g., Twitter webview, in-app browsers, etc.).

## Features

- **Link Input**: Enter any URL to test
- **Target Options**: Choose between different link targets (_self, _blank, _parent, _top)
- **Trigger Methods**: Test with either:
  - `<a href>` (standard anchor tag)
  - `location.href` (JavaScript navigation)

## Usage

1. Enter a URL in the text field
2. Select your desired target option
3. Choose a trigger method
4. Click "Test Link" to see how the link behaves

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Deployment

This app is automatically deployed to GitHub Pages when changes are pushed to the `main` branch.

## Live Demo

Visit the live app at: https://brunobar79.github.io/links-playground/

