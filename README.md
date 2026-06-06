# @module-federation/vite callable export repro

This repository is a minimal two-app TypeScript reproduction for a host-exposed
React hook being wrapped by the React remote proxy in `@module-federation/vite`.

## Apps

- `vite-host` runs on <http://localhost:5175>
- `vite-remote` runs on <http://localhost:5176>

The host exposes:

- `viteViteHost/useEmployeeAccess`

The host owns `useEmployeeAccess()` state through an employee dropdown. The
remote imports that exposed hook with a normal static import and calls it during
render.

Both projects use TypeScript source, TypeScript Vite config files, strict
`tsconfig.json` settings, and ambient declarations for federated imports.

## Run

Install dependencies in each app if needed:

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

Open <http://localhost:5175>.

## Expected

An exposed hook module should behave like the original module export:

```js
import { useEmployeeAccess } from 'viteViteHost/useEmployeeAccess';

const { selectedEmployee } = useEmployeeAccess();
```

The call should invoke the real host implementation and return the current
employee access state from the host provider.

## Actual

Because this is a React project, `@module-federation/vite` creates a remote
proxy for remote imports. The generated proxy calls remote default exports with:

```js
React.createElement(fn, args[0])
```

instead of:

```js
fn.apply(this, args)
```

That is valid for component-like default exports, but it changes normal
callable exports such as hooks:

```js
const { selectedEmployee } = useEmployeeAccess();
```

In the browser this throws because the federated call returns `undefined`/`null`
instead of the hook result while the remote module is proxied/pending. The build
still succeeds.

Open the browser console. The remote logs the imported `useEmployeeAccess`
symbol, but the host-side hook implementation log does not fire before the
remote render crashes.
