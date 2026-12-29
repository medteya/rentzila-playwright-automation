import { test as base, expect } from '@playwright/test';
import { MainPage } from '../pages/main-page';
import { ProductsPage } from '../pages/products-page';
import { CreateUnitPage } from '../pages/create-unit-page';
import { ProfilePage } from '../pages/profile-page';
import { TendersPage } from '../pages/tenders-page';

type Fixtures = {
    mainPage: MainPage;
    productsPage: ProductsPage;
    productsPageViaMap: ProductsPage;
    createUnitPage: CreateUnitPage;
    profilePage: ProfilePage;
    tendersPage: TendersPage;
};

export const test = base.extend<Fixtures>({
    page: async ({ page }, use) => {
        await page.addInitScript(() => {
            const hidePopup = () => {
                const style = document.createElement('style');
                style.textContent = '[data-testid="completeTenderRectangle"] { display: none !important; }';
                document.head.appendChild(style);
            };

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', hidePopup);
            } else {
                hidePopup();
            }
        });

        await use(page);
    },

    mainPage: async ({ page }, use) => {
        await use(new MainPage(page));
    },

    productsPage: async ({ page }, use) => {
        await use(new ProductsPage(page));
    },

    productsPageViaMap: async ({ mainPage, productsPage }, use) => {
        await mainPage.open();
        await expect(mainPage.showOnMap).toBeVisible();
        await mainPage.showOnMap.click();
        await productsPage.waitForLoaded();
        await use(productsPage);
    },

    createUnitPage: async ({ page }, use) => {
        await use(new CreateUnitPage(page));
    },

    profilePage: async ({ page }, use) => {
        await use(new ProfilePage(page));
    },

    tendersPage: async ({ page }, use) => {
        await use(new TendersPage(page));
    },
});

export { expect };
