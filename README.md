# Vite Module Federation Hook Repro

Minimal React + TypeScript repro for an exposed hook that behaves differently with static import vs dynamic import.

## What This Shows

- `vite-host` exposes one hook: `viteViteHost/useEmployeeAccess`.
- `vite-host` owns the hook state and renders `vite-remote` inside the provider.
- `vite-remote` calls the exposed hook during render.
- `npm run build` works for both apps.
- In the browser, static import fails, while dynamic import works.

## Run

Install dependencies in both apps:

```sh
cd vite-host
npm install

cd ../vite-remote
npm install
```

Start both apps in separate terminals:

```sh
cd vite-host
npm run dev
```

```sh
cd vite-remote
npm run dev
```

Open:

```txt
http://localhost:5175
```

## Failing Case

```tsx
import { useEmployeeAccess } from 'viteViteHost/useEmployeeAccess';

export default function RemoteApp() {
  const { selectedEmployee } = useEmployeeAccess();
  return <pre>{JSON.stringify(selectedEmployee, null, 2)}</pre>;
}
```

## Working Case

```ts
const { useEmployeeAccess } = await import('viteViteHost/useEmployeeAccess');
```

## Versions

- `@module-federation/vite`: `1.16.4`
- `vite`: `8.0.10`
- `react`: `19.2.4`
- `react-dom`: `19.2.4`
- `typescript`: `5.9.3`
