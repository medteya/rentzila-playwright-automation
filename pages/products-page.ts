import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';
import { MapComponent } from './components/map-component';

export class ProductsPage extends BasePage {
  public readonly url = process.env.PRODUCTS_URL!;
  public readonly map: MapComponent;

  constructor(page: Page) {
    super(page);
    this.map = new MapComponent(page);
  }

  public get mapContainer(): Locator {
    return this.page.locator('#map');
  }

  public get showAsListBtn(): Locator {
    return this.page.getByRole('button', { name: 'Показати список' });
  }

  getFilter(filterId: string) {
    return this.page.getByTestId(filterId);
  }

  public get resetFilters(): Locator {
    return this.page.getByTestId('resetFilters');
  }

  public get filtersPanel(): Locator {
    return this.page.locator('[class^=ResetFilters_filtersWrapper]');
  }

  public get constructionCategory(): Locator {
    return this.page
      .getByTestId('firstCategoryLabel')
      .getByText('Будівельна техніка');
  }

  public get municipalCategory(): Locator {
    return this.page
      .getByTestId('firstCategoryLabel')
      .getByText('Комунальна техніка');
  }

  public get warehouseCategory(): Locator {
    return this.page
      .getByTestId('firstCategoryLabel')
      .getByText('Складська техніка');
  }

  public get searchResultsText(): Locator {
    return this.page.locator('h1[class^="MapPagination_count"]');
  }

  public get listedAds(): Locator {
    return this.page.locator('[class^="ListPagination_unitsListCards"]');
  }

  public get showAsMapBtn(): Locator {
    return this.page.getByTestId('switch').getByRole('button');
  }

  public serviceFilter(name: string): Locator {
    return this.filtersPanel.getByText(name, { exact: true });
  }

  public categoryFilter(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  async waitForLoaded(): Promise<void> {
    await expect(this.map.mapWindow).toBeVisible({ timeout: 10000 });
    await expect(this.map.regions.first()).toBeVisible();
  }

  public get minPriceInput(): Locator {
    return this.page.locator('input[type="number"][data-testid="input"]');
  }

  public get maxPriceInput(): Locator {
    return this.page.locator('input[type="number"][data-testid="input2"]');
  }

  public get regionExpander(): Locator {
    return this.page
      .getByText('Областi', { exact: true })
      .locator('..')
      .getByTestId('filterCaption');
  }

  public get allUkraineRegionCheckbox(): Locator {
    return this.page.locator('#all');
  }

  public regionCheckbox(region: string): Locator {
    return this.page.getByTestId(region);
  }

  public selectedFilter(filterTestId: string): Locator {
    return this.resetFilters.locator('..').getByTestId(filterTestId);
  }

  async selectCategory(category: string): Promise<void> {
    await this.page
      .getByTestId('firstCategoryLabel')
      .getByText(category, { exact: true })
      .click();
  }

  async selectSubcategory(subcategory: string): Promise<void> {
    await this.page
      .getByTestId('checkLabel')
      .getByText(subcategory, { exact: true })
      .click();
  }
}