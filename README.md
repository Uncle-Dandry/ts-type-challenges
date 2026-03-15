# ts-type-challenges

Minimal workspace for solving TypeScript type challenges locally.

## Stack

- TypeScript
- `tsc --noEmit` for type-checking only

## Setup

```bash
npm install
```

## Scripts

```bash
npm run check
npm run check:watch
```

`check` runs `tsc --noEmit`, so nothing is compiled to JavaScript. The command only verifies types.

## How to use

1. Create or open a challenge file, for example `easy/pick.ts`.
2. Paste the task statement, your solution, and test cases.
3. Run `npm run check`.
4. Fix type errors until the file passes.

## Suggested workflow

- Keep one challenge per file.
- Start with easy tasks: `Pick`, `Readonly`, `Exclude`, `Awaited`.
- Use editor hovers heavily: most progress comes from inspecting inferred types.
- If a challenge gets messy, create helper types instead of writing everything inline.

## Notes

- This repo is configured in strict mode.
- `noEmit` is enabled in `tsconfig.json`.
- The goal here is practice, not building a runtime app.
