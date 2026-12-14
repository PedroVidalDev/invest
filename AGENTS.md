# AGENTS.md — Invest Engineering Guidelines and Project Standards

This file defines the architectural patterns, code organization standards, and workflow guidelines that any AI agent must follow when working in this repository.

---

## 1. Repository Overview

- **`backend/`** — Java 21 + Spring Boot 4 API and scheduled jobs (`Spring WebMVC`, `Spring Data JPA`, `PostgreSQL`, `Flyway`, `Spring Security` + `java-jwt`, `Redis` cache, `Spring Mail`, `Spotless`).
- **`frontend/`** — Web application in Next.js 16 (App Router, static export `output: 'export'`) + React 19 + TypeScript + Tailwind CSS v4 (`ESLint` + `Prettier`).
- **Root tooling** — `Husky` pre-commit hook (`.husky/pre-commit`) running Spotless on staged Java files and ESLint (`--fix --max-warnings=0`) on staged frontend files; GitHub Actions CI (`.github/workflows/ci.yml`).

---

## 2. General Principles (Mandatory)

1. **Readability above all:** write simple, explicit, easy-to-read code. Avoid over-engineering, premature abstractions, and unnecessary complexity — excessive complexity increases review friction and causes merge conflicts.
2. **Single responsibility:** every module, layer, class, function, and component must have a clear, well-defined role. Never mix transport, domain logic, persistence, and presentation in the same place.
3. **Surgical changes:** modify only what is necessary for the task scope. Avoid broad refactorings outside the requested objective.
4. **Validation before finishing:**
   - Backend: `cd backend && ./mvnw test`, `./mvnw compile`, and `./mvnw spotless:check` (or `./mvnw spotless:apply` to format)
   - Frontend: `cd frontend && npx tsc --noEmit`, `npm run lint`, and `npm run build`
5. **Git workflow:** organize small, clear commits by responsibility using Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`). Note that `.husky/pre-commit` auto-formats staged files and aborts the commit if any file changes — re-stage formatted files and commit again. Prepare commits locally, but **do not run `git push`** without explicit user validation (unless requested).
6. **Backend-side filtering, search, and pagination:** filters, sorting, search, and pagination over collections that grow over time or are paginated (e.g., operations, instruments, alerts, users) must be executed **in the backend (SQL/PostgreSQL via JPA)** — never simulated in memory over partial pages in the frontend. In the frontend, apply `debounce` on search inputs and discard out-of-order responses (`requestIdRef` or `AbortController`). Local filtering/transformation in the frontend is only acceptable for small, closed sets that are already 100% loaded on screen or purely visual toggles over a slice already filtered by the backend (e.g., metric displayed on a chart).

---

## 3. Backend — Hexagonal Architecture (Ports & Adapters) and DDD (`backend/`)

The backend is organized by **feature / bounded-context module** under `com.backend.invest.<module>` (`auth`, `binance`, `cache`, `email`, `health`, `instrument`, `operation`, `token`, `user`, `userAlert`, `userinstrument`, `userpreference`), following **Hexagonal Architecture (Ports & Adapters)** and **Domain-Driven Design (DDD)**.

Ubiquitous domain language: `User`, `UserPreference`, `Instrument`, `UserInstrument`, `Operation`, `UserAlert`, `Token`, `Email`, `CryptoPrice`, `CryptoConvertResult`.

Strict dependency direction (always inward toward the pure domain):

```text
adapter/in (web controllers, schedulers, dtos)
    │
    ▼
domain/port/in (*UseCase, command/*Command)
    │
    ▼
domain/service (*Service) ──► domain/ (entities, enums, exceptions)
    │
    ▼
domain/port/out (*Port)
    ▲
    │
adapter/out (persistence JPA, rest, security, smtp, template, notification)
```

Dependencies between layers are wired exclusively in `adapter/config/*BeanConfig`.

**Never invert this flow.** Everything under `domain/` must remain framework-agnostic pure Java — **never** import Spring (`@Service`, `@Component`, `@Autowired`), JPA/Hibernate (`@Entity`, `@Table`), or HTTP/Servlet types inside `domain/`.

### 3.1 Responsibility of Each Package Inside a Module

- **`adapter/in/web/` and `adapter/in/web/dto/`**
  - Focused REST controllers split by action/responsibility (e.g., `*CreateController`, `*QueryController`, `*UpdateController`, `*DeleteController`).
  - Depend **only** on inbound use-case interfaces (`domain/port/in/*UseCase`).
  - Always extract the authenticated user ID from `@AuthenticationPrincipal String userId` for user-owned endpoints — never trust a user ID provided by the client payload or query parameters.
  - Define HTTP contracts as Java `record`s (`*Request` with `.toCommand()`, `*Response` / `*SummaryResponse` with `.from(Domain)`).
  - Map domain exceptions to HTTP responses via module-scoped `@RestControllerAdvice` (`*ExceptionHandler`).
  - **Never** implement business rules, domain calculations, or JPA queries in controllers.

- **`adapter/in/scheduler/`**
  - Scheduled entry points (`@Scheduled`, e.g., `UserAlertScheduler`) that delegate exclusively to inbound `*UseCase` interfaces.

- **`adapter/config/`**
  - Spring `@Configuration` classes (`*BeanConfig`, `SecurityConfig`, `CacheConfig`) that wire domain services as `@Bean`s by injecting outbound port implementations.

- **`domain/`**
  - Pure domain entities (e.g., `User`, `UserAlert`, `Operation`), value enums (`ThemeType`, `LanguageType`, `DisplayCurrencyType`, `AlertCondition`, `OperationType`, `InstrumentType`, `IndexerType`), and domain-specific exceptions in `domain/exception/`.
  - Encapsulate entity state transitions and invariants in expressive behavior methods on the entity itself (e.g., `user.toggleActive()`, `user.verify()`).

- **`domain/port/in/` and `domain/port/in/command/`**
  - Segregated inbound use-case interfaces (`Create*UseCase`, `*QueryUseCase`, `Update*UseCase`, `Delete*UseCase`, etc.) and immutable command `record`s (`Create*Command`, `Update*Command`).

- **`domain/service/`**
  - Core business rules, domain invariants, semantic validations, and orchestration across ports.
  - Implements inbound `*UseCase` interfaces and depends solely on outbound `*Port` interfaces (or other domain ports/use cases).
  - When a module has distinct workflows, split them into cohesive services (e.g., `UserAlertService` for CRUD and `UserAlertMonitorService` for alert evaluation) instead of creating giant classes.

- **`domain/port/out/`**
  - Outbound port interfaces (`*RepositoryPort`, `PasswordEncoderPort`, `TokenProviderPort`, `TokenNotifierPort`, `EmailSenderPort`, `EmailRendererPort`, `BinanceMarketDataPort`, `BinanceConvertPort`, `AlertActionPort`).

- **`adapter/out/`**
  - Concrete outbound implementations:
    - `persistence/`: `*JpaEntity` (mapped via `from(Domain)` and `toDomain()`), `*JpaSpringRepository` (`JpaRepository`), and `*JpaRepository` implementing `*RepositoryPort`.
    - `rest/`, `security/`, `smtp/`, `template/`, `notification/`: external integrations (Binance API, JWT/BCrypt, SMTP mail, HTML templates).
  - **Never** leak `*JpaEntity` or external REST DTOs outside `adapter/out/`.

### 3.2 Backend Standards: Migrations, Security, Formatting & Testing

- **Database migrations (`backend/src/main/resources/db/migration/`):** `spring.jpa.hibernate.ddl-auto=validate` is enabled. Every schema change must be introduced via a new sequential Flyway migration (`V<N>__description.sql`). Never edit already-applied migrations or reuse version numbers.
- **Security and secrets:** Never hardcode credentials, tokens, or encryption keys — configure them via environment variables / `application.properties`. Sensitive user credentials (such as Binance API keys and secrets) must be encrypted at rest (`BinanceApiKeyEncryptor`, AES-256-GCM) and masked in API responses (`BinanceApiKeyMasker`).
- **Readability and formatting:** Prefer short methods, linear flow with *early returns* or explicit domain exceptions, and expressive domain names. Code style follows Google Java Style (`backend/google-style.xml`, 2-space indentation), enforced by Spotless.
- **Unit testing (`backend/src/test/`):** Test domain services directly with JUnit 5 and lightweight in-memory fakes/stubs implementing outbound ports (no Spring context needed for pure domain tests, following `TokenServiceTest` and `EmailServiceTest`).

---

## 4. Frontend — Folder Architecture (`frontend/`)

The frontend follows a clean, predictable top-level folder architecture under `frontend/` (resolved via the `@/*` path alias in `frontend/tsconfig.json`). Every concern lives in its own directory so routing, screens, shared UI, global state, access guards, API clients, and browser persistence stay strictly separated:

```text
frontend/
├── app/                                  # Next.js App Router entry points (thin route shells only)
│   ├── globals.css                       # Tailwind CSS v4 @theme tokens and base styles
│   ├── layout.tsx                        # Root layout and global context providers
│   ├── page.tsx                          # Home route (delegates to screens/)
│   ├── login/page.tsx                    # Public route -> <Login />
│   └── dashboard/page.tsx                # Protected route -> <AuthGuard><Dashboard /></AuthGuard>
├── screens/                              # Full screen/page modules (PascalCase fractal folders)
│   ├── Login/
│   │   ├── index.tsx
│   │   ├── types.ts
│   │   ├── helpers.ts
│   │   └── components/
│   │       ├── LoginForm/
│   │       └── VerificationCodeForm/
│   ├── Register/
│   ├── Dashboard/
│   ├── Operations/
│   ├── Alerts/
│   └── Account/
├── components/                           # Shared UI primitives & cross-screen domain components
│   ├── Button/
│   │   ├── index.tsx
│   │   ├── types.ts
│   │   └── consts.ts
│   ├── TextInput/
│   ├── PageHeader/
│   ├── ErrorBanner/
│   ├── SuccessBanner/
│   └── SectionDivider/
├── contexts/                             # Global React Contexts (PascalCase folders)
│   └── AuthContext/
│       ├── index.tsx                     # createContext + useAuthContext() hook
│       ├── provider.tsx                  # <AuthProvider> state & orchestration
│       └── types.ts                      # Context, provider, and session types
├── guards/                               # Client-side route/access guards (PascalCase folders)
│   └── AuthGuard/
│       ├── index.tsx                     # Redirects unauthenticated users to /login
│       └── types.ts
├── services/                             # HTTP client & typed API modules per backend domain
│   ├── client.ts                         # Base HTTP client, auth header injection, error handling
│   ├── auth.ts
│   ├── user.ts
│   ├── userPreference.ts
│   ├── instrument.ts
│   ├── userInstrument.ts
│   ├── operation.ts
│   ├── userAlert.ts
│   ├── binance.ts
│   └── token.ts
├── storage/                              # Encapsulated browser storage helpers (localStorage/sessionStorage)
│   └── authToken.ts                      # Namespaced keys (e.g. invest@token), save/get/remove/decode
├── utils/                                # Shared pure utilities (currency, locale, date, formatting)
└── public/                               # Static assets served as-is (images, icons, favicons)
```

### 4.1 Responsibility of Each Top-Level Folder

- **`app/`**
  - Contains Next.js App Router files (`layout.tsx`, `globals.css`, `<route>/page.tsx`) exclusively.
  - Route `page.tsx` files must remain thin shells that render the corresponding screen from `screens/` (wrapped in a guard from `guards/` when authentication is required).
  - **Never create a `frontend/pages/` folder:** Next.js reserves a root `pages/` directory for the legacy Pages Router and attempts to compile every `.ts`/`.tsx` file inside it (including `types.ts`, `helpers.ts`, `consts.ts`) as a route, breaking `npm run build`. Always place screen/page modules in `frontend/screens/`.
- **`screens/`**
  - Holds full-screen modules organized in `PascalCase` folders (`Login/`, `Register/`, `Dashboard/`, `Operations/`, `Alerts/`, `Account/`, etc.), each following the fractal structure in Section 5.
  - Subcomponents exclusive to a single screen stay nested under `screens/<ScreenName>/components/`.
- **`components/`**
  - Holds reusable UI primitives (`Button/`, `TextInput/`, `ErrorBanner/`, `SuccessBanner/`, `PageHeader/`, `SectionDivider/`, etc.) and domain components shared across two or more screens.
  - Shared components must never import from `screens/`.
- **`contexts/`**
  - Houses global React Contexts (`AuthContext/`, `ThemeContext/`, `PreferencesContext/`, etc.).
  - Every context lives in its own `PascalCase` folder split into:
    - `index.tsx` — creates the context and exports its `use<Name>Context()` hook (throwing an error if consumed outside the provider).
    - `provider.tsx` — implements `<Name>Provider`, managing global state and coordinating with `services/` and `storage/`.
    - `types.ts` — declares context value, provider props, and related contracts.
- **`guards/`**
  - Houses client-side route guards (`AuthGuard/`, `GuestGuard/`, etc.), each in a `PascalCase` folder with `index.tsx` and `types.ts`.
  - Required because `output: 'export'` produces static assets where Next.js server middleware is unavailable.
- **`services/`**
  - Centralizes the HTTP client (`client.ts`) and typed API modules aligned with backend bounded contexts (`auth.ts`, `operation.ts`, `userAlert.ts`, `binance.ts`, etc.).
  - Screens and components must never hardcode backend URLs or duplicate raw `fetch` logic inline.
- **`storage/`**
  - Encapsulates all `localStorage` / `sessionStorage` access behind typed functions and namespaced keys (e.g., `invest@token` in `storage/authToken.ts` exporting `saveAuthToken`, `getAuthToken`, `removeAuthToken`, `decodeAuthToken`).
  - Guard browser storage safely for static prerendering (`typeof window !== 'undefined'`) and avoid raw `localStorage` calls inside `screens/` or `components/`.
- **`utils/`**
  - Shared, framework-agnostic pure utility functions (currency/number/date formatting, parsers, validation helpers).
- **`public/`**
  - Static assets (images, SVGs, favicons) referenced directly by path.

### 4.2 Frontend Dependency Flow

Keep imports flowing in a single direction to prevent circular dependencies and tight coupling:

```text
app/        ──►  guards/, contexts/ (providers), screens/
screens/    ──►  components/, contexts/, services/, utils/
guards/     ──►  contexts/
contexts/   ──►  services/, storage/
services/   ──►  storage/, utils/
components/ ──►  utils/ (and other shared components/ only)
```

---

## 5. Frontend — Component and Screen Organization Pattern (`frontend/`)

Each screen (`frontend/screens/`) or shared component (`frontend/components/`) must be organized in its **own `PascalCase` folder** (e.g., `Dashboard/`, `Operations/`, `AlertFormModal/`, `Button/`), avoiding monolithic files that mix JSX, state, helper logic, constants, and subcomponents in the same `.tsx`. Prefer named exports (`export const Button = ...`) for screens, components, contexts, and guards, reserving `export default` for Next.js `app/` route files (`page.tsx`, `layout.tsx`).

### 5.1 File Structure at the Component Root

Inside the component folder, each responsibility is isolated in a standardized file or subfolder (create only the files needed for that scope):

- **`index.tsx`** — **Presentation and composition:** contains the visual structure (JSX) and direct orchestration of subcomponents, consuming state and actions from `hooks/` (or keeping a few simple local states/small effects inline when a dedicated hook is not warranted).
- **`types.ts`** — **Types and contracts:** declares `Props` interfaces/types, hook return contracts, and data structures specific to that scope.
- **`consts.ts`** — **Constants:** stores static values, fixed configurations, Tailwind variant class maps, options, labels, and immutable mappings.
- **`helpers.ts`** — **Pure helper functions:** holds data transformations, error formatting, validations, filters, and calculations without side effects or React lifecycle dependencies.
- **`hooks/`** — **Custom hooks (`useComponentName.ts` or `.tsx`):** encapsulates non-trivial state (`useState`, `useReducer`), effects (`useEffect`), routing, and API service calls (`frontend/services/`), exposing a clean, typed interface to `index.tsx`. Do **not** create a dedicated hook just for a few simple local states or small `useEffect`s — keep those directly in `index.tsx` to avoid unnecessary indirection.
- **`<component-name>.test.tsx` (or `tests/`)** — **Tests:** a single test file lives at the component root; multiple `.test.ts` / `.test.tsx` files are grouped inside `tests/` at that component's root.
- **`components/`** — **Internal subcomponents:** holds child components used exclusively by the parent component.

### 5.2 Fractal Structure in `components/`

Every subcomponent inside `components/` follows **the exact same structure** as the main component, ensuring predictability at any depth:

- Each subcomponent has its own `PascalCase` folder inside `components/` with its `index.tsx` and, as needed, its own `types.ts`, `consts.ts`, `helpers.ts`, `hooks/`, and even a nested `components/` subfolder when it has exclusive children.
- A subcomponent only lives in the `components/` folder of the parent that actually renders it (e.g., a modal exclusive to one screen lives in that screen's `components/`, not in another route).

### 5.3 Example Component Directory Tree

```text
ComponentName/
├── index.tsx                        # Main JSX and composition
├── types.ts                         # Props and state contracts
├── consts.ts                        # Static constants and configurations
├── helpers.ts                       # Pure supporting functions
├── tests/                           # Test folder (when there are multiple .test files)
│   ├── component-name.test.tsx
│   └── component-name-rules.test.ts
├── hooks/
│   └── useComponentName.ts          # State, service calls, and component actions
└── components/
    ├── SimpleSubcomponent/
    │   ├── index.tsx
    │   ├── types.ts
    │   └── helpers.ts
    └── ComplexSubcomponent/
        ├── index.tsx
        ├── types.ts
        ├── consts.ts
        ├── helpers.ts
        ├── hooks/
        │   └── useComplexSubcomponent.ts
        └── components/
            └── InnerItem/
                ├── index.tsx
                ├── types.ts
                ├── consts.ts
                └── helpers.ts
```

### 5.4 Cohesion and Maintenance Rules (Frontend)

1. **Single responsibility per file:** `index.tsx` must not declare loose utility functions, long configuration constants, or multiple components in the same file. Small, self-contained local UI state or tiny `useEffect`s may stay in `index.tsx`; extract to `hooks/` only when state, effects, or service orchestration meaningfully grow.
2. **Avoid over-componentizing:** do not extract trivial UI elements (such as a simple button or small static block) into separate components/folders just for the sake of splitting. Extract a component when it is **reused** or when it encapsulates **substantial self-contained logic or visual complexity** that would clutter the parent `index.tsx` and make debugging harder.
3. **Zero dead exports:** only export what is actually consumed by other files in the folder or externally.
4. **Scope locality:** types, constants, helpers, hooks, and subcomponents stay as close as possible to where they are used; only promote them to the parent folder when shared among siblings.
5. **Global vs. local scope:** shared UI lives in `frontend/components/`, global state in `frontend/contexts/`, route protection in `frontend/guards/`, API clients in `frontend/services/`, browser persistence in `frontend/storage/`, and shared pure utilities in `frontend/utils/` — never loose inside a specific screen or route.
6. **Legacy code:** older files that deviate from this standard should be progressively aligned when modified, without rewriting files unrelated to the task.

### 5.5 Invest-Specific Conventions (Frontend)

- **Theme and Visuals (`frontend/app/globals.css`):**
  - Use Tailwind CSS v4 with the semantic `@theme` tokens defined in `frontend/app/globals.css` (`primary`, `hover`, `infobg`, `dark`, `secondary`, `background`, `success`, `success-bg`, `success-highlight`, `warning`, `warning-highlight`, `warning-bg`, `error`, `error-bg`, `font-sans`).
  - Avoid hardcoding arbitrary hex colors outside `@theme` tokens, and keep components compatible with both **Light** and **Dark** themes (aligned with backend `ThemeType`).
  - Prioritize clean, high-readability financial surfaces, reserving semantic status colors (`success`, `warning`, `error`) for gains/losses, alerts, and operational feedback.
- **Formatting and Linting (`.prettierrc.json`, `frontend/eslint.config.mjs`):**
  - Follow the project's Prettier/ESLint rules: single quotes (`'` in TS and JSX), no semicolons, trailing commas (`all`), 80-character print width, 2-space indentation, and zero ESLint warnings (`--max-warnings=0`).
