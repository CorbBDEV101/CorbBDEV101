# InternBridge mock platform

This repository contains a single-page React mockup that demonstrates what a new user would see when exploring the fictional **InternBridge** internship placement platform. The component is self-contained and uses lightweight UI shims so it can render without additional design libraries.

## How to use

1. Install React and framer-motion in your app (or swap the shimmed `Icon` component for your preferred icon set):
   ```bash
   npm install react react-dom framer-motion
   ```
2. Copy `src/InternBridgeMock.tsx` into your project and import the default export wherever you want to show the mock platform.
3. Render the component in a React root:
   ```tsx
   import InternBridgeMock from "./src/InternBridgeMock";

   export default function App() {
     return <InternBridgeMock />;
   }
   ```

No backend is required—the experience is entirely front-end and uses in-memory sample data for schools, employers, and the matching engine.
