
import { Locator, Page } from '@playwright/test';

export class ItemsTableComponent {
    readonly page: Page;

    // Main items table
    readonly itemsTable: Locator;
    readonly itemsRows: Locator;

    // General locators
    readonly itemsLookup: Locator;
    readonly particularInput: Locator;
    readonly QTYInput: Locator;

    // Column header locators
    readonly unitCostInput: Locator;
    readonly unitPriceInput: Locator;
    readonly totalCostInput: Locator;
    readonly totalPriceInput: Locator;
    readonly VATAmountField: Locator;
    readonly VATClassField: Locator;
    readonly EWTAmountField: Locator;
    readonly EWTClassLookup: Locator;
    readonly UOMField: Locator;
    readonly discountInput: Locator;
    readonly packagingQTYInput: Locator;

    // Row action locators
    readonly docIcon: Locator;
    readonly trashIcon: Locator;

    // Buttons and dropdowns
    readonly selectBtn: Locator;
    readonly closeBtn: Locator;
    readonly saveBtn: Locator;
    readonly secondaryUOMDropdown: Locator;
    readonly addRowBtn: Locator;

    constructor(page: Page, itemsTable?: Locator) {
        this.page = page;

        // Use the supplied table locator when the page contains multiple tables.
        // Otherwise, identify the table through its Qty column.
        this.itemsTable =
            itemsTable ??
            page.locator('table').filter({
                has: page.getByRole('columnheader', {
                    name: /^(Qty|QTY|Quantity)$/i
                })
            }).first();

        this.itemsRows = this.itemsTable.locator('tbody tr');

        // General locators
        this.itemsLookup = this.itemsRows.first().getByRole('button').first();
        this.particularInput = this.itemsTable.getByPlaceholder(
            'Enter particulars'
        );
        this.QTYInput = this.itemsTable.locator(
            'tbody tr input.mantine-NumberInput-input'
        );

        // Column headers
        this.unitCostInput = this.getColumnHeader('Unit Cost');
        this.unitPriceInput = this.getColumnHeader('Unit Price');
        this.totalCostInput = this.getColumnHeader('Total Cost');
        this.totalPriceInput = this.getColumnHeader('Total Price');

        this.VATAmountField = this.getColumnHeader('VAT');
        this.VATClassField = this.getColumnHeader('VAT Class');

        this.EWTAmountField = this.getColumnHeader('EWT Amount');
        this.EWTClassLookup = this.getColumnHeader('EWT Class');

        this.UOMField = this.getColumnHeader('UOM');
        this.discountInput = this.getColumnHeader('Discount');

        this.packagingQTYInput = this.getColumnHeader(
            /Packaging\s*(Qty|QTY|Quantity)/i
        );

        // Row actions
        this.docIcon = this.itemsRows.first().getByRole('button').nth(1);
        this.trashIcon = this.itemsRows.first().getByRole('button').last();

        // Buttons
        this.selectBtn = page.getByRole('button', {
            name: 'SELECT',
            exact: true
        });

        this.closeBtn = page.getByRole('button', {
            name: 'Close'
        });

        this.saveBtn = page.getByRole('button', {
            name: 'Save'
        });

        this.addRowBtn = page.getByRole('button', {
            name: 'Add Row'
        });

        this.secondaryUOMDropdown =
            this.itemsTable.getByPlaceholder('Select UOM');
    }

    // =========================================
    // TABLE HELPERS
    // =========================================

    private getColumnHeader(name: string | RegExp): Locator {
        return this.itemsTable.getByRole('columnheader', {
            name,
            exact: typeof name === 'string'
        });
    }

    private normalizeText(text: string): string {
        return text.replace(/\s+/g, ' ').trim().toLowerCase();
    }

    private async getColumnIndex(
        ...columnNames: string[]
    ): Promise<number> {
        const headers = await this.itemsTable
            .getByRole('columnheader')
            .allTextContents();

        const normalizedNames = columnNames.map(name =>
            this.normalizeText(name)
        );

        const columnIndex = headers.findIndex(header =>
            normalizedNames.includes(this.normalizeText(header))
        );

        if (columnIndex === -1) {
            throw new Error(
                `Column not found: ${columnNames.join(' / ')}`
            );
        }

        return columnIndex;
    }

    getRow(index: number): Locator {
        if (index < 0) {
            throw new Error('Row index cannot be negative.');
        }

        return this.itemsRows.nth(index);
    }

    private async getCell(
        index: number,
        ...columnNames: string[]
    ): Promise<Locator> {
        const columnIndex = await this.getColumnIndex(...columnNames);

        const cell = this.getRow(index)
            .getByRole('cell')
            .nth(columnIndex);

        if (await cell.count() === 0) {
            throw new Error(
                `Cell not found for row ${index + 1}, column ${columnNames.join(' / ')}`
            );
        }

        return cell;
    }

    async getQTYInput(index: number): Promise<Locator> {
        const cell = await this.getCell(index, 'Qty', 'QTY', 'Quantity');
        return cell.locator('input').first();
    }

    async getDiscountInput(index: number): Promise<Locator> {
        const cell = await this.getCell(index, 'Discount');
        return cell.locator('input').first();
    }

    async getUOMField(index: number): Promise<Locator> {
        return this.getCell(index, 'UOM', 'Unit of Measure');
    }

    getItemLookup(index: number): Locator {
        return this.getRow(index).getByRole('button').first();
    }

    getParticularInput(index: number): Locator {
        return this.getRow(index).getByPlaceholder(
            'Enter particulars'
        );
    }

    getDocIcon(index: number): Locator {
        return this.getRow(index).getByRole('button').nth(1);
    }

    getTrashIcon(index: number): Locator {
        return this.getRow(index).getByRole('button').last();
    }

    async getRowCount(): Promise<number> {
        return this.itemsRows.count();
    }

    // =========================================
    // GENERIC INPUT HELPER
    // =========================================

    private async fillColumn(
        index: number,
        columnNames: string[],
        value: string | number
    ): Promise<void> {
        const cell = await this.getCell(index, ...columnNames);

        let input = cell.locator(
            'input:not([type="hidden"]):not([type="checkbox"]), textarea, [contenteditable="true"]'
        ).first();

        // Some table cells become editable only after clicking.
        if (await input.count() === 0) {
            await cell.click();

            input = cell.locator(
                'input:not([type="hidden"]):not([type="checkbox"]), textarea, [contenteditable="true"]'
            ).first();
        }

        if (await input.count() === 0) {
            throw new Error(
                `Editable input not found in column "${columnNames.join(' / ')}", row ${index + 1}.`
            );
        }

        await input.fill(String(value));
    }

    // =========================================
    // ADD / REMOVE ROW
    // =========================================

    async addRow(): Promise<void> {
        await this.addRowBtn.click();
    }

    async removeRow(index: number): Promise<void> {
        await this.getTrashIcon(index).click();
    }

    // =========================================
    // FILL TABLE FIELDS
    // =========================================

    async fillParticular(
        index: number,
        particular: string
    ): Promise<void> {
        await this.getParticularInput(index).fill(particular);
    }

    async fillQuantity(
        index: number,
        quantity: number
    ): Promise<void> {
        await this.fillColumn(
            index,
            ['Qty', 'QTY', 'Quantity'],
            quantity
        );
    }

    async fillDiscount(
        index: number,
        discount: number
    ): Promise<void> {
        await this.fillColumn(
            index,
            ['Discount'],
            discount
        );
    }

    async fillUnitCost(
        index: number,
        unitCost: number
    ): Promise<void> {
        await this.fillColumn(
            index,
            ['Unit Cost'],
            unitCost
        );
    }

    async fillUnitPrice(
        index: number,
        unitPrice: number
    ): Promise<void> {
        await this.fillColumn(
            index,
            ['Unit Price'],
            unitPrice
        );
    }

    async fillPackagingQuantity(
        index: number,
        quantity: number
    ): Promise<void> {
        await this.fillColumn(
            index,
            ['Packaging Qty', 'Packaging QTY', 'Packaging Quantity'],
            quantity
        );
    }

    async fillVATAmount(
        index: number,
        amount: number
    ): Promise<void> {
        await this.fillColumn(
            index,
            ['VAT Amount', 'VAT'],
            amount
        );
    }

    async fillEWTAmount(
        index: number,
        amount: number
    ): Promise<void> {
        await this.fillColumn(
            index,
            ['EWT Amount'],
            amount
        );
    }

    // =========================================
    // DROPDOWN SELECTION
    // =========================================

    private async selectOptionFromCell(
        index: number,
        columnNames: string[],
        value: string,
        placeholder?: string
    ): Promise<void> {
        const cell = await this.getCell(index, ...columnNames);

        let dropdown: Locator;

        if (placeholder) {
            dropdown = cell.getByPlaceholder(placeholder).first();
        } else {
            dropdown = cell.getByRole('combobox').first();
        }

        if (await dropdown.count() === 0) {
            dropdown = cell.getByRole('button').first();
        }

        if (await dropdown.count() === 0) {
            dropdown = cell;
        }

        await dropdown.click();

        const option = this.page.getByRole('option', {
            name: value,
            exact: true
        }).last();

        if (await option.count() > 0) {
            await option.click();
            return;
        }

        // Fallback for dropdowns that do not use role="option".
        const optionText = this.page.getByText(value, {
            exact: true
        }).last();

        if (await optionText.count() > 0) {
            await optionText.click();
            return;
        }

        throw new Error(`Dropdown option "${value}" was not found.`);
    }

    async selectUOM(
        index: number,
        uom: string
    ): Promise<void> {
        await this.selectOptionFromCell(
            index,
            ['UOM', 'Unit of Measure'],
            uom,
            'Select UOM'
        );
    }

    async selectSecondaryUOM(
        index: number,
        uom: string
    ): Promise<void> {
        await this.selectOptionFromCell(
            index,
            ['Secondary UOM', 'Secondary Unit of Measure'],
            uom,
            'Select UOM'
        );
    }

    async selectVATClass(
        index: number,
        vatClass: string
    ): Promise<void> {
        await this.selectOptionFromCell(
            index,
            ['VAT Class'],
            vatClass
        );
    }

    // =========================================
    // LOOKUP HELPERS
    // =========================================

    private async getVisibleDialog(): Promise<Locator | undefined> {
        const dialogs = this.page.getByRole('dialog');
        const count = await dialogs.count();

        for (let i = count - 1; i >= 0; i--) {
            const dialog = dialogs.nth(i);

            if (await dialog.isVisible()) {
                return dialog;
            }
        }

        return undefined;
    }

    private async getActiveLookupTable(): Promise<Locator> {
        const dialog = await this.getVisibleDialog();

        if (dialog) {
            const dialogTable = dialog.locator('table').last();

            if (await dialogTable.count() > 0) {
                return dialogTable;
            }
        }

        // Fallback: lookup tables are usually added after the main table.
        const table = this.page.locator('table').last();

        if (await table.count() === 0) {
            throw new Error('Lookup table was not found.');
        }

        return table;
    }

    private async getNextPageButton(): Promise<Locator | undefined> {
        const dialog = await this.getVisibleDialog();
        const container = dialog ?? this.page.locator('body');

        const candidates: Locator[] = [
            container.getByRole('button', { name: /next/i }),
            container.locator('button[aria-label*="next" i]'),
            container.locator('button[title*="next" i]'),
            container.locator(
                'button:has(svg[class*="chevron-right"])'
            )
        ];

        for (const candidate of candidates) {
            if (await candidate.count() > 0) {
                const button = candidate.last();

                if (await button.isVisible()) {
                    return button;
                }
            }
        }

        // Fallback for pagination that only displays page numbers.
        const activePage = container.locator(
            'button[aria-current="page"], button[aria-current="true"]'
        );

        if (await activePage.count() > 0) {
            const currentPageText = (
                await activePage.last().innerText()
            ).trim();

            const currentPageNumber = Number(currentPageText);

            if (Number.isInteger(currentPageNumber)) {
                const nextPage = container.getByRole('button', {
                    name: String(currentPageNumber + 1),
                    exact: true
                });

                if (await nextPage.count() > 0) {
                    return nextPage.last();
                }
            }
        }

        return undefined;
    }

    private async selectLookupValue(
        lookupTrigger: Locator,
        value: string
    ): Promise<void> {
        await lookupTrigger.click();

        const maxPages = 100;
        let pagesVisited = 0;

        for (let pageNumber = 1; pageNumber <= maxPages; pageNumber++) {
            const lookupTable = await this.getActiveLookupTable();
            const rows = lookupTable.locator('tbody tr');
            const rowCount = await rows.count();

            pagesVisited = pageNumber;

            console.log(
                `Lookup page ${pageNumber}: ${rowCount} rows`
            );

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const matchingValue = row.getByText(value, {
                    exact: true
                });

                if (await matchingValue.count() === 0) {
                    continue;
                }

                console.log(
                    `"${value}" found on lookup page ${pageNumber}.`
                );

                const checkbox = row.getByRole('checkbox').first();

                if (await checkbox.count() > 0) {
                    await checkbox.check();
                } else {
                    // Fallback for lookups where selecting the row selects it.
                    await row.click();
                }

                const selectButton = this.page.getByRole('button', {
                    name: 'SELECT',
                    exact: true
                }).last();

                await selectButton.waitFor({
                    state: 'visible'
                });

                await selectButton.click();

                return;
            }

            // No match on the current page. Try the next page.
            const nextPageButton = await this.getNextPageButton();

            if (
                !nextPageButton ||
                !(await nextPageButton.isEnabled())
            ) {
                break;
            }

            await nextPageButton.click();
        }

        throw new Error(
            `"${value}" was not found after searching ${pagesVisited} lookup page(s).`
        );
    }

    // =========================================
    // ITEM LOOKUP
    // =========================================

    async selectItems(
        index: number,
        item: string
    ): Promise<void> {
        await this.selectLookupValue(
            this.getItemLookup(index),
            item
        );
    }

    // =========================================
    // EWT CLASS LOOKUP
    // =========================================

    async selectEWTClass(
        index: number,
        ewtClass: string
    ): Promise<void> {
        const cell = await this.getCell(index, 'EWT Class');

        let lookupButton = cell.getByRole('button').first();

        if (await lookupButton.count() === 0) {
            lookupButton = cell;
        }

        await this.selectLookupValue(
            lookupButton,
            ewtClass
        );
    }

    // =========================================
    // DOCUMENT / SAVE / CLOSE
    // =========================================

    async openDocument(index: number): Promise<void> {
        await this.getDocIcon(index).click();
    }

    async save(): Promise<void> {
        await this.saveBtn.click();
    }

    async close(): Promise<void> {
        await this.closeBtn.click();
    }
}
