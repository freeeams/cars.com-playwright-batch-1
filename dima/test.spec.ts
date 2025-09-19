import { expect, test } from '@playwright/test'
import { HomepageTitle } from '../dima/homepage.ts'
test('homepage title test', async ({ page }) => {
    await page.goto('https://www.cars.com/')
    let newHomepageTitle = new HomepageTitle(page)
    newHomepageTitle.expectedMessage('Imagine the possibilities')
})
