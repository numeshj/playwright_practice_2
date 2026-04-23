const { test, expect } = require("@playwright/test");

test("My first test ", async ({ page }) => {
  await page.goto('https://imi.games/');
  await expect(page).toHaveTitle(
    "Gamification Platform | Spin Wheel, Quiz & Reward Games | HTML5 Advergames & Playable Ads | IMI Games",
  );
});
