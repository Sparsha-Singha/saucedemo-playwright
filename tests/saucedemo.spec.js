const { test, expect } = require('@playwright/test');

test('User login, add product, verify cart, logout', async ({ page }) => {

  // Navigate to SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

//   // Check homepage loaded
//   await expect(page.locator('.title')).toHaveText('Products');

  // Add first product to cart
  const productName = await page.locator('.inventory_item_name').first().textContent();
  await page.locator('button:has-text("Add to cart")').first().click();

  // Open cart
  await page.click('.shopping_cart_link');

  // Verify product in cart
  const cartItemName = await page.locator('.inventory_item_name').textContent();
  expect(cartItemName).toBe(productName);

  // Logout
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');

  // Verify logout success
  await expect(page.locator('#login-button')).toBeVisible();
});
