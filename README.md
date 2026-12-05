# SauceDemo Playwright Tests

Automated tests for https://www.saucedemo.com using Playwright (JavaScript) and the Page Object Model.

## Install
npm install
npx playwright install chromium

## Run the tests
npx playwright test --project=chromium

## Open the HTML report
npx playwright show-report

## Tests
1. Valid login lands on the products page (logintest.spec.js)
2. locked_out_user cannot log in (lockoutuser.spec.js)
3. Unauthorized access to /inventory.html is refused (Unauthorized.spec.js)
4. Adding two products shows 2 in the cart and both names on the cart page (carttest.spec.js)
5. After logout the inventory page is not accessible (Logout.spec.js)
