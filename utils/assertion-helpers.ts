import { expect, Locator, test } from '@playwright/test';

export async function expectVisibleWithText(
    locator: Locator,
    expectedText: string | RegExp,
    options?: { timeout?: number },
): Promise<void> {
    await test.step(
        `Expect ${locator} to be visible with text "${expectedText}"`,
        async () => {
            await expect(locator).toBeVisible(options);
            await expect(locator).toHaveText(expectedText, options);
        },
        { box: true },
    );
}
