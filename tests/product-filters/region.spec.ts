import { test, expect } from '../../fixtures/fixtures';
import { expectVisibleWithText } from '../../utils/assertion-helpers';
import { regions, regionPairs } from '../../test-data/regions';
import { resultsCountLabel } from '../../test-data/results-count';

test.describe('C549 Filtering by region', () => {
    for (const region of regions) {
        test(`should select ${region}`, async ({ productsPageViaMap: productsPage }) => {
            const allUkraineRegionCheckbox = productsPage.allUkraineRegionCheckbox;
            const regionCheckbox = productsPage.regionCheckbox(region);
            await productsPage.regionExpander.click();
            await expect(allUkraineRegionCheckbox).toBeChecked();
            await regionCheckbox.check();
            await expect(regionCheckbox).toBeChecked();
            await expectVisibleWithText(productsPage.searchResultsText, resultsCountLabel);
            await expect(allUkraineRegionCheckbox).not.toBeChecked();
            await productsPage.resetFilters.click();
            await productsPage.regionExpander.click();
            await expect(allUkraineRegionCheckbox).toBeChecked();
            await expect(regionCheckbox).not.toBeChecked();
        });
    }

    for (const pair of regionPairs) {
        test(`should select ${pair.region1} and ${pair.region2}`, async ({ productsPageViaMap: productsPage }) => {
            const allUkraineRegionCheckbox = productsPage.allUkraineRegionCheckbox;
            const region1Checkbox = productsPage.regionCheckbox(pair.region1);
            const region2Checkbox = productsPage.regionCheckbox(pair.region2);
            await productsPage.regionExpander.click();
            await expect(allUkraineRegionCheckbox).toBeChecked();
            await region1Checkbox.check();
            await region2Checkbox.check();
            await expect(region1Checkbox).toBeChecked();
            await expect(region2Checkbox).toBeChecked();
            await expectVisibleWithText(productsPage.searchResultsText, resultsCountLabel);
            await expect(allUkraineRegionCheckbox).not.toBeChecked();
            await productsPage.resetFilters.click();
            await productsPage.regionExpander.click();
            await expect(allUkraineRegionCheckbox).toBeChecked();
            await expect(region1Checkbox).not.toBeChecked();
            await expect(region2Checkbox).not.toBeChecked();
        });
    }
});
