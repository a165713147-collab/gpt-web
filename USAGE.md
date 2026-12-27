# API cost calculator

A small, dependency-free browser tool for estimating API costs. The application is local-only; it makes no network requests and never asks for an API key.

## Run

Open `index.html` in a modern browser. Enter token counts, input/output prices in USD per million tokens, and monthly request volume. Prices shown initially are illustrative, not live quotes.

## Formula

- Cost per request = input tokens / 1,000,000 × input price + output tokens / 1,000,000 × output price.
- Monthly estimate = cost per request × monthly requests.

Caching discounts, tool fees, taxes and provider-specific billing are not included.

## Test

Install Node.js 18 or newer and run:

```sh
node calculator.test.js
```

The tests verify the sample calculation, zero usage, invalid values, fractional usage and overflow handling.

## Files

- `index.html`: Accessible, responsive form and result display.
- `styles.css`: Layout and light/dark colors.
- `calculator.js`: Cost calculation and browser rendering.
- `calculator.test.js`: Standalone unit tests.
