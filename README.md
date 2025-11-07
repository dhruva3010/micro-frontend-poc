# Micro Frontend POC with Module Federation

This is a proof-of-concept demonstrating **Webpack Module Federation** across 3 separate React applications. Each application runs independently but can be composed together at runtime.

## Architecture Overview

```
┌─────────────────────────────────────────┐
│         Host App (Port 3000)            │
│         Shell/Container App             │
│                                         │
│  ┌─────────────┐   ┌─────────────┐    │
│  │ Remote App 1│   │ Remote App 2│    │
│  │ (Port 3001) │   │ (Port 3002) │    │
│  └─────────────┘   └─────────────┘    │
└─────────────────────────────────────────┘
```

### Applications

1. **host-app** (Port 3000) - The shell application that loads remote micro frontends
2. **remote-app-1** (Port 3001) - Interactive counter demo micro frontend
3. **remote-app-2** (Port 3002) - Task manager demo micro frontend

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Quick Start

### Installation

Each application needs its dependencies installed separately. Run the following commands:

```bash
# Install dependencies for host app
cd host-app
npm install

# Install dependencies for remote-app-1
cd ../remote-app-1
npm install

# Install dependencies for remote-app-2
cd ../remote-app-2
npm install
```

### Running the Applications

You need to run all three applications simultaneously. Open 3 separate terminal windows:

**Terminal 1 - Remote App 1:**
```bash
cd remote-app-1
npm start
```
Runs on http://localhost:3001

**Terminal 2 - Remote App 2:**
```bash
cd remote-app-2
npm start
```
Runs on http://localhost:3002

**Terminal 3 - Host App:**
```bash
cd host-app
npm start
```
Runs on http://localhost:3000

### Accessing the Application

Once all three applications are running, open your browser to:

**http://localhost:3000**

You should see the host application with navigation links to load the remote micro frontends.

## How Module Federation Works

### Host Application Configuration

The host app (`host-app/webpack.config.js`) is configured to consume remote applications:

```javascript
new ModuleFederationPlugin({
  name: 'host',
  remotes: {
    remoteApp1: 'remoteApp1@http://localhost:3001/remoteEntry.js',
    remoteApp2: 'remoteApp2@http://localhost:3002/remoteEntry.js',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
})
```

### Remote Applications Configuration

Each remote app exposes its components:

```javascript
new ModuleFederationPlugin({
  name: 'remoteApp1', // or 'remoteApp2'
  filename: 'remoteEntry.js',
  exposes: {
    './App': './src/App',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
})
```

### Dynamic Loading in Host App

The host app lazy loads remote components:

```javascript
const RemoteApp1Component = lazy(() => import('remoteApp1/App'));
const RemoteApp2Component = lazy(() => import('remoteApp2/App'));
```

## Key Features

- **Independent Deployment**: Each app can be developed, built, and deployed independently
- **Shared Dependencies**: React and React-DOM are shared across all apps (singleton pattern)
- **Runtime Integration**: Apps are loaded at runtime, not build time
- **Hot Module Replacement**: All apps support HMR for faster development
- **Standalone Operation**: Remote apps can run independently or be consumed by the host

## Project Structure

```
micro-frontend-poc/
├── host-app/
│   ├── src/
│   │   ├── App.jsx          # Main app with routing
│   │   ├── App.css
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js    # Module Federation config
│   └── package.json
├── remote-app-1/
│   ├── src/
│   │   ├── App.jsx          # Counter demo
│   │   ├── App.css
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js    # Exposes App component
│   └── package.json
├── remote-app-2/
│   ├── src/
│   │   ├── App.jsx          # Task manager demo
│   │   ├── App.css
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js    # Exposes App component
│   └── package.json
└── README.md
```

## Building for Production

To build all applications for production:

```bash
# Build host app
cd host-app
npm run build

# Build remote-app-1
cd ../remote-app-1
npm run build

# Build remote-app-2
cd ../remote-app-2
npm run build
```

The built files will be in the `dist/` directory of each application.

## Deployment Considerations

When deploying to production:

1. Deploy each app to separate domains/paths
2. Update the `remotes` configuration in host app's webpack.config.js to point to production URLs
3. Configure CORS headers on remote apps to allow host app to load them
4. Ensure all apps use consistent versions of shared dependencies

Example production config:

```javascript
remotes: {
  remoteApp1: 'remoteApp1@https://app1.example.com/remoteEntry.js',
  remoteApp2: 'remoteApp2@https://app2.example.com/remoteEntry.js',
}
```

## Troubleshooting

### Remote apps not loading

- Ensure all three apps are running
- Check browser console for CORS errors
- Verify the ports match the configuration (3000, 3001, 3002)

### Shared dependency version mismatch

- Make sure React versions are the same across all apps
- Check that `singleton: true` is set for shared dependencies

### Module not found errors

- Ensure the exposed module names match between webpack config and import statements
- Verify the `filename: 'remoteEntry.js'` is correct in remote apps

## Next Steps

To extend this POC:

- Add authentication and shared state management
- Implement error boundaries for better error handling
- Add more complex routing scenarios
- Explore sharing components/utilities between apps
- Add TypeScript support
- Implement CI/CD pipelines for independent deployments
- Add monitoring and analytics

## Resources

- [Webpack Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [Module Federation Examples](https://github.com/module-federation/module-federation-examples)
- [Micro Frontends](https://micro-frontends.org/)

## License

MIT
