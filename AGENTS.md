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

## 4. Frontend — Component and Page Organization Pattern (`frontend/`)

Next.js App Router entry points in `frontend/app/` (`page.tsx`, `layout.tsx`) must stay thin, delegating visual composition and logic to dedicated components.

Each screen/page (`frontend/screens/`) or shared domain component (`frontend/components/`) must be organized in its **own `PascalCase` folder** (e.g., `Dashboard/`, `Operations/`, `AlertFormModal/`), avoiding monolithic files that mix JSX, state, helper logic, constants, and subcomponents in the same `.tsx`. Use the `@/*` path alias configured in `frontend/tsconfig.json`.

### 4.1 File Structure at the Component Root

Inside the component folder, each responsibility is isolated in a standardized file or subfolder (create only the files needed for that scope):

- **`index.tsx`** — **Presentation and composition:** contains the visual structure (JSX) and direct orchestration of subcomponents, consuming state and actions from `hooks/` (or keeping a few simple local states/small effects inline when a dedicated hook is not warranted).
- **`types.ts`** — **Types and contracts:** declares `Props` interfaces/types, hook return contracts, and data structures specific to that scope.
- **`consts.ts`** — **Constants:** stores static values, fixed configurations, options, labels, and immutable mappings.
- **`helpers.ts`** — **Pure helper functions:** holds data transformations, formatting, filters, and calculations without side effects or React lifecycle dependencies.
- **`hooks/`** — **Custom hooks (`useComponentName.ts` or `.tsx`):** encapsulates non-trivial state (`useState`, `useReducer`), effects (`useEffect`), routing, and API service calls (`frontend/services/`), exposing a clean, typed interface to `index.tsx`. Do **not** create a dedicated hook just for a few simple local states or small `useEffect`s — keep those directly in `index.tsx` to avoid unnecessary indirection.
- **`<component-name>.test.tsx` (or `tests/`)** — **Tests:** a single test file lives at the component root; multiple `.test.ts` / `.test.tsx` files are grouped inside `tests/` at that component's root.
- **`components/`** — **Internal subcomponents:** holds child components used exclusively by the parent component.

### 4.2 Fractal Structure in `components/`

Every subcomponent inside `components/` follows **the exact same structure** as the main component, ensuring predictability at any depth:

- Each subcomponent has its own `PascalCase` folder inside `components/` with its `index.tsx` and, as needed, its own `types.ts`, `consts.ts`, `helpers.ts`, `hooks/`, and even a nested `components/` subfolder when it has exclusive children.
- A subcomponent only lives in the `components/` folder of the parent that actually renders it (e.g., a modal exclusive to one screen lives in that screen's `components/`, not in another route).

### 4.3 Example Directory Tree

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

### 4.4 Cohesion and Maintenance Rules (Frontend)

1. **Single responsibility per file:** `index.tsx` must not declare loose utility functions, long configuration constants, or multiple components in the same file. Small, self-contained local UI state or tiny `useEffect`s may stay in `index.tsx`; extract to `hooks/` only when state, effects, or service orchestration meaningfully grow.
2. **Avoid over-componentizing:** do not extract trivial UI elements (such as a simple button or small static block) into separate components/folders just for the sake of splitting. Extract a component when it is **reused** or when it encapsulates **substantial self-contained logic or visual complexity** that would clutter the parent `index.tsx` and make debugging harder.
3. **Zero dead exports:** only export what is actually consumed by other files in the folder or externally.
4. **Scope locality:** types, constants, helpers, hooks, and subcomponents stay as close as possible to where they are used; only promote them to the parent folder when shared among siblings.
5. **Global vs. local scope:** components shared across more than one screen live in `frontend/components/`, API clients live in `frontend/services/`, and shared pure utilities live in `frontend/utils/` — never loose inside a specific screen or route.
6. **Legacy code:** older files that deviate from this standard should be progressively aligned when modified, without rewriting files unrelated to the task.

### 4.5 Invest-Specific Conventions (Frontend)

- **Theme and Visuals (`frontend/app/globals.css`):**
  - Use Tailwind CSS v4 with the semantic `@theme` tokens defined in `frontend/app/globals.css` (`primary`, `hover`, `infobg`, `dark`, `secondary`, `background`, `success`, `success-bg`, `success-highlight`, `warning`, `warning-highlight`, `warning-bg`, `error`, `error-bg`, `font-sans`).
  - Avoid hardcoding arbitrary hex colors outside `@theme` tokens, and keep components compatible with both **Light** and **Dark** themes (aligned with backend `ThemeType`).
  - Prioritize clean, high-readability financial surfaces, reserving semantic status colors (`success`, `warning`, `error`) for gains/losses, alerts, and operational feedback.
- **Internationalization and Currency Formatting:**
  - Design UI copy and value formatting to respect user preferences (`LanguageType`: `PT_BR`, `EN_US`, `DE_DE`, `EN_GB`, `ZH_CN`; `DisplayCurrencyType`: `BRL`, `USD`, `EUR`, `GBP`, `CNY`). Avoid hardcoding currency symbols or locale-specific number/date formats inline.
- **Static Export Compatibility (`frontend/next.config.ts`):**
  - The app builds with `output: 'export'` (packaged as static assets in CI). Do **not** use Next.js server-runtime features incompatible with static export (e.g., Route Handlers, Server Actions, dynamic SSR without `generateStaticParams`, or unconfigured `next/image` optimization).
  - Add `'use client'` explicitly to components and hooks that use React state, effects, browser APIs, or event handlers.
- **Formatting and Linting (`.prettierrc.json`, `frontend/eslint.config.mjs`):**
  - Follow the project's Prettier/ESLint rules: single quotes (`'` in TS and JSX), no semicolons, trailing commas (`all`), 80-character print width, 2-space indentation, and zero ESLint warnings (`--max-warnings=0`).
