# Project Rules for AI Agents

## Project Overview

Lib for Angular 20, TypeScript 5.8.
`@bitfiber/ng/rx` is an Angular-specific extension of `@bitfiber/rx`,
designed to implement reactive state management and asynchronous dataflow in Angular applications.

Peer dependencies: `@angular/core ^20.0.0`, `@angular/forms ^20.0.0`, `@angular/router ^20.0.0`,
`@bitfiber/utils ^1.1.2`, `@bitfiber/rx ^1.3.2`.

## Commands

- `ng test ng` — run tests
- `ng lint ng` — run linter
- `npm run ng:build` — build the library (runs lint → test → copy-to-dist sequentially)

## Dependencies & Aliases

- `@bitfiber/utils` provides `copy`, `isFunction`, `BfError`, `PickType` and other shared
  utilities.

## Language & Formatting

- All code, comments, commit messages, documentation — English only.
- ESLint with `@stylistic/eslint-plugin` handles formatting.
- Single quotes, semicolons, 120 column limit, 2-space indent.
- Always use `const`. Use `let` only when reassignment is truly needed. Never use `var`.
- No magic values. Extract to named constants (e.g. `const MAX_FILE_SIZE = 10 * 1024 * 1024`).
- LF line endings.

## Import Order

Imports are grouped, separated by blank lines, in this order:

1. Angular imports (`@angular/*`)
2. Third-party libraries and project aliases (`rxjs`, `@bitfiber/*`)
3. Relative imports (`./`, `../`)

## Naming Conventions

- Boolean variables and fields: prefix with `is`, `has`, or `can` (e.g. `isLoading`, `hasAccess`,
  `canEdit`).
- Global constants: `UPPER_SNAKE_CASE` (e.g. `MAX_FILE_SIZE`).
- Local constants inside functions/methods: `camelCase`.

## Class Member Order

All classes (components, services, directives, stores, etc.) follow this order:

1. Public, protected, and private fields (group by purpose, not strictly by access modifier)
2. Getters and setters
3. Constructor
4. Lifecycle hooks (`ngOnInit`, `ngOnDestroy`, etc.)
5. Public methods
6. Protected methods
7. Private methods

## Privacy & Access Modifiers

- Use ECMAScript private fields (`private field`, or `#field`) and private methods (
  `private method()`, or `#method()`) for all private members. Never use `private _field`,
  `private _method()`.
- Use `readonly` wherever possible.

## File Naming

- Barrel exports via `index.ts` in subfolders (`sources/`, `groups/`, etc.).
- File and folder use matching kebab-case names: `signal-state/signal-state.ts`.
- Spec file co-located: `form-source/form-source.spec.ts`.
- Complex modules split specs into `tests/` subfolder:
  `signal-state/tests/state.transmit.spec.ts`.

## Project Structure

### Rx Lib (`package/src/`)

| Folder     | Purpose |
|------------|---------|
| `sources/` | desc    | |
| `states/`  | desc    |
| `groups/`  | desc    |
| `store/`   | desc    |

## Architecture

### Key Interfaces

- `DataSource<T>` — `$`, `get()`, `set(value)`, `remove()`. Single-value reactive source.
- `StoreHooks` — `beforeStoreInit`, `afterStoreInit`, `beforeStoreComplete`,
  `afterStoreComplete`. Implemented by `Store` subclasses.

### Lifecycle

All store items follow: **define** → `markAsReady()` → `initialize()` → `complete()`.

- `NgStore` subclass defines items as fields, calls `markAsReady()` after all definitions.
- `store.initialize()` triggers `beforeStoreInit` → inits all items → `afterStoreInit`.
- `store.complete()` triggers `beforeStoreComplete` → completes all items →
  `afterStoreComplete`.

## Code Patterns

### Factory Functions

Every public class has a companion factory: `signalState(initialValue)`,
`routeFiltersGroup(settings, onInit?)`, `routeGroup(settings, onInit?)`,
`asyncSignalGroup(onInit?, fallbackValue?)`.
Factories accept an optional `onInit` callback invoked just before initialization.

### Active Group Context

When a `Group`/`Store` is open (between construction and `markAsReady()`), newly created
emitters and states auto-register into it via a module-level `activeGroup` variable.
This is why items must be defined as class fields — construction order matters.

### State as Callable

`signalState()` factory returns `StateType<T> = SignalState<T> & StateGetter<T>`.
The instance is both an object with methods and a callable function:
`myState()` returns current value,
`myState.set(v)` updates it. Achieved via `Object.setPrototypeOf` in the constructor.

### Async State Batching

`SignalState.setValue()` batches synchronous updates via `queueMicrotask`. Only the final value
after all sync changes is emitted to subscribers. The start value is compared with the end
value using the configured comparison function.

### Fluent API

Emitters and states support method chaining: `.receive()`, `.select()`, `.zip()`, `.wait()`,
`.transmit()`, `.tap()`, `.effect()`, `.manage()`, `.useLazyEmission()`, `.connect()`,
`.compareBy()`. Wiring is done inside `onInit` callbacks.

## Error Handling

Use `BfError` from `@bitfiber/utils` with a `code` string. Format:
`bf_ng_rx_<ClassName>_<methodName>_<number>`.
Example: `bf_ng_rx_NgStore_initialize_1`.

## Testing

- Jasmine + Karma.
- Spec files are co-located with source files.
- `describe` names follow `@bitfiber/ng/rx/<area>/<feature>` (e.g.
  `@bitfiber/ng/rx/signalState/transmit`).
- Async tests use `done` callback with `setTimeout`/`queueMicrotask` for timing-sensitive
  state emission checks.
- Complex modules (emitter, state, store) split specs by concern into a `tests/` subfolder
  with naming `<module>.<concern>.spec.ts` (e.g. `siggnal-state.transmit.spec.ts`).

## Documentation

- Exported functions and classes have JSDoc with `@template`, `@param`, `@returns`.
- Internal methods marked with `@internal` JSDoc tag and `eslint-disable-next-line
  @typescript-eslint/naming-convention` where prefixed with `_`.

## Intentional Design Decisions (Do Not "Fix")

- **`activeGroup` module-level variable** — safe because all store/group construction is
  synchronous within a single call stack. Do not refactor into context objects or
  `AsyncLocalStorage`.
