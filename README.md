# SauceDemo - Playwright Automation Testing

## Project Overview

An independent end-to-end automation testing project for
the SauceDemo e-commerce application using Playwright
and TypeScript.

## Application Under Test

https://www.saucedemo.com/

## Tools and Technologies

- Playwright
- TypeScript
- Node.js
- VS Code
- Git and GitHub

## Test Coverage

| Module | Test Cases |
| --- | ---: |
| Login | 5 |
| Product Inventory | 3 |
| Shopping Cart | 3 |
| Checkout | 3 |
| Logout | 1 |
| Total | 15 |

## Cross-Browser Testing

- Chromium
- Firefox
- WebKit

## Test Execution Results

- Unique Test Cases: 15
- Total Test Executions: 45
- Passed: 45
- Failed: 0
- Flaky: 0
- Skipped: 0
- Pass Rate: 100%
- Execution Time: 33.2 seconds
- Execution Date: December 2, 2026

## Key Features

- Positive and negative testing
- End-to-end workflow validation
- Reusable test hooks
- Functional assertions
- Cross-browser testing
- Parallel test execution
- HTML test reporting

## Installation

    npm ci
    npx playwright install

## Run All Tests

    npx playwright test

## Run Chromium Tests

    npx playwright test --project=chromium

## View HTML Report

    npx playwright show-report

## Project Structure

    tests/
        login.spec.ts
        inventory.spec.ts
        cart.spec.ts
        checkout.spec.ts
        logout.spec.ts
    playwright.config.ts
    package.json
    package-lock.json
    README.md

## Author

Asna Sherin A
Freelance QA Tester

## Disclaimer

This is an independent QA portfolio project using
a publicly available demo application.
It is not a commercial client project.