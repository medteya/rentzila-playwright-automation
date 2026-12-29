import { test, expect } from '../../fixtures/fixtures';
import { categories } from '../../test-data/categories';

test.describe('C545 Filtering by category', () => {
    for (const category of categories) {
        test(`should filter products by category: ${category.name}`, async ({ productsPageViaMap: productsPage }) => {
            await productsPage.selectCategory(category.name);
            await expect(productsPage.selectedFilter(category.filterTestId)).toBeVisible();
            await productsPage.resetFilters.click();
            await expect(productsPage.selectedFilter(category.filterTestId)).toHaveCount(0);
        });
    }

    for (const category of categories) {
        for (const subcategory of category.subcategories ?? []) {
            test(`should filter products by category and subcategory: ${category.name} - ${subcategory.name}`, async ({ productsPageViaMap: productsPage }) => {
                await productsPage.selectCategory(category.name);
                await productsPage.selectSubcategory(subcategory.name);
                await expect(productsPage.selectedFilter(subcategory.filterTestId)).toBeVisible();
                await productsPage.resetFilters.click();
                await expect(productsPage.selectedFilter(subcategory.filterTestId)).toHaveCount(0);
            });
        }
    }
});
