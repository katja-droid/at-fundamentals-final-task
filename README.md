# Automation Testing Fundamentals Final Task

## Task description
"Inventory Logic" Flow

**Focus:** Data validation, sorting algorithms, and state management.

**Launch URL:** [https://www.saucedemo.com/](https://www.saucedemo.com/)

**UC-1 Sorting Validation:**
- Login with standard_user.
- Select "Price (low to high)" from the sort dropdown.
- Validation: Scrape the prices of all items on the page and programmatically verify that the array is sorted correctly in ascending order.

**UC-2 Cart State Logic:**
- Add two different items to the cart.
- Verify the cart badge shows "2".
- Remove one item via the "Remove" button on the Inventory page.
- Verify the cart badge updates to "1".

**Technical Requirements:**
- **Tool**: WebDriverIO.
- **Browsers**: Firefox, Edge (Run in Parallel).
- **Pattern**: Page Object Model (POM).
- **Locators**: XPath (Focus on text-based selection).
- **Parametrization**: Use Data Provider for the items being added/removed.
- **Documentation**: Add a README.md explaining the sorting validation logic.

## Project Structure
- `src/po/pages`: Page Object patterns for Login and Inventory.
- `src/po/components`: UI components logically separated (e.g., Header).
- `src/tests`: Automated test suites implementing Given-When-Then BDD structured scenarios.
- `data`: Separate data providers for item parametrization.
- `wdio.conf.js`: Configuration handling parallel capabilities and runners.

## Setup and Execution
Install project dependencies:
```bash
npm install
```

Execute tests (Edge and Firefox run in parallel):
```bash
npm test
```
