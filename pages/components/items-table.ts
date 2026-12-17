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

    // Column-header locators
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
    readonly lineTotalField: Locator;

    // Row-action locators (first row defaults; use getter methods for other rows)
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

        // Prefer passing the exact items table when the page contains multiple tables.
        this.itemsTable = itemsTable ?? page.locator('table').filter({
            has: page.locator('th, [role="columnheader"]').filter({
                hasText: /^\s*(Qty|QTY|Quantity)\s*$/i
            })
        }).first();

        this.itemsRows = this.itemsTable.locator('tbody tr');

        // General locators
        this.itemsLookup = this.itemsRows.first().getByRole('button').first();
        this.particularInput = this.itemsTable.getByPlaceholder('Enter particulars');
        this.QTYInput = this.itemsTable.locator(
            'tbody tr input.mantine-NumberInput-input'
        );

        // Column headers
        this.unitCostInput = this.getColumnHeader('Unit Cost');
        this.unitPriceInput = this.getColumnHeader('Unit Price');
        this.totalCostInput = this.getColumnHeader('Total Cost');
        this.totalPriceInput = this.getColumnHeader('Total Price');
        this.VATAmountField = this.getColumnHeader(/^(VAT|VAT Amount)$/i);
        this.VATClassField = this.getColumnHeader('VAT Class');
        this.EWTAmountField = this.getColumnHeader('EWT Amount');
        this.EWTClassLookup = this.getColumnHeader('EWT Class');
        this.UOMField = this.getColumnHeader(/^(UOM|Unit of Measure)$/i);
        this.discountInput = this.getColumnHeader('Discount');
        this.packagingQTYInput = this.getColumnHeader(
            /^Packaging\s*(Qty|QTY|Quantity)$/i
        );
        this.lineTotalField = this.getColumnHeader(
            /^(Line Total|Line Amount)$/i
        );

        // Row actions
        this.docIcon = this.itemsRows.first().getByRole('button').nth(1);
        this.trashIcon = this.itemsRows.first().getByRole('button').last();

        // Buttons
        this.selectBtn = page.getByRole('button', {
            name: 'SELECT',
            exact: true
        });
        this.closeBtn = page.getByRole('button', { name: 'Close' });
        this.saveBtn = page.getByRole('button', { name: 'Save' });
        this.addRowBtn = page.getByRole('button', { name: 'Add Row' });
        this.secondaryUOMDropdown = this.itemsTable.getByPlaceholder('Select UOM');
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

    private normalizeText(value: string): string {
        return value.replace(/\s+/g, ' ').trim().toLowerCase();
    }

    private async getColumnIndex(...columnNames: string[]): Promise<number> {
        const headers = await this.itemsTable
            .getByRole('columnheader')
            .allTextContents();

        const acceptedNames = columnNames.map(name => this.normalizeText(name));
        const index = headers.findIndex(header =>
            acceptedNames.includes(this.normalizeText(header))
        );

        if (index === -1) {
            throw new Error(`Column not found: ${columnNames.join(' / ')}`);
        }

        return index;
    }

    getRow(index: number): Locator {
        if (!Number.isInteger(index) || index < 0) {
            throw new Error(`Invalid row index: ${index}. Use a zero-based index.`);
        }
        return this.itemsRows.nth(index);
    }

    private async getCell(index: number, ...columnNames: string[]): Promise<Locator> {
        const columnIndex = await this.getColumnIndex(...columnNames);
        const cell = this.getRow(index).getByRole('cell').nth(columnIndex);

        if (await cell.count() === 0) {
            throw new Error(
                `Cell not found in row ${index + 1}, column ${columnNames.join(' / ')}.`
            );
        }

        return cell;
    }

    getItemLookup(index: number): Locator {
        return this.getRow(index).getByRole('button').first();
    }

    getParticularInput(index: number): Locator {
        return this.getRow(index).getByPlaceholder('Enter particulars');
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

    getDocIcon(index: number): Locator {
        return this.getRow(index).getByRole('button').nth(1);
    }

    getTrashIcon(index: number): Locator {
        return this.getRow(index).getByRole('button').last();
    }

    async getRowCount(): Promise<number> {
        return this.itemsRows.count();
    }

    // Read a cell's displayed value. Handles text and input-based calculated fields.
    private async readCellValue(index: number, ...columnNames: string[]): Promise<string> {
        const cell = await this.getCell(index, ...columnNames);
        const input = cell.locator('input, textarea').first();

        if (await input.count() > 0) {
            return input.inputValue();
        }

        return (await cell.innerText()).trim();
    }

    async getLineTotal(index: number): Promise<string> {
        return this.readCellValue(index, 'Line Total', 'Line Amount');
    }

    async getTotalCost(index: number): Promise<string> {
        return this.readCellValue(index, 'Total Cost');
    }

    async getTotalPrice(index: number): Promise<string> {
        return this.readCellValue(index, 'Total Price');
    }

    async getVATAmount(index: number): Promise<string> {
        return this.readCellValue(index, 'VAT Amount', 'VAT');
    }

    async getEWTAmount(index: number): Promise<string> {
        return this.readCellValue(index, 'EWT Amount');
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
        const inputSelector =
            'input:not([type="hidden"]):not([type="checkbox"]), textarea, [contenteditable="true"]';
        let input = cell.locator(inputSelector).first();

        if (await input.count() === 0) {
            await cell.click();
            input = cell.locator(inputSelector).first();
        }

        if (await input.count() === 0) {
            throw new Error(
                `Editable input not found in row ${index + 1}, column ${columnNames.join(' / ')}.`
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

    async fillParticular(index: number, particular: string): Promise<void> {
        await this.getParticularInput(index).fill(particular);
    }

    async fillQuantity(index: number, quantity: number): Promise<void> {
        await this.fillColumn(index, ['Qty', 'QTY', 'Quantity'], quantity);
    }

    async fillDiscount(index: number, discount: number): Promise<void> {
        await this.fillColumn(index, ['Discount'], discount);
    }

    async fillUnitCost(index: number, unitCost: number): Promise<void> {
        await this.fillColumn(index, ['Unit Cost'], unitCost);
    }

    async fillUnitPrice(index: number, unitPrice: number): Promise<void> {
        await this.fillColumn(index, ['Unit Price'], unitPrice);
    }

    async fillPackagingQuantity(index: number, quantity: number): Promise<void> {
        await this.fillColumn(
            index,
            ['Packaging Qty', 'Packaging QTY', 'Packaging Quantity'],
            quantity
        );
    }

     async fillVATAmount(index: number, amount: number): Promise<void> {
        await this.fillColumn(index, ['VAT Amount', 'VAT'], amount);
    }

    async fillEWTAmount(index: number, amount: number): Promise<void> {
        await this.fillColumn(index, ['EWT Amount'], amount);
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

        const optionText = this.page.getByText(value, { exact: true }).last();
        if (await optionText.count() > 0) {
            await optionText.click();
            return;
        }

        throw new Error(`Dropdown option "${value}" was not found.`);
    }

    async selectUOM(index: number, uom: string): Promise<void> {
        await this.selectOptionFromCell(
            index,
            ['UOM', 'Unit of Measure'],
            uom,
            'Select UOM'
        );
    }

    async selectSecondaryUOM(index: number, uom: string): Promise<void> {
        await this.selectOptionFromCell(
            index,
            ['Secondary UOM', 'Secondary Unit of Measure'],
            uom,
            'Select UOM'
        );
    }

    async selectVATClass(index: number, vatClass: string): Promise<void> {
        await this.selectOptionFromCell(index, ['VAT Class'], vatClass);
    }

    // =========================================
    // LOOKUP HELPERS
    // =========================================

    private async getVisibleDialog(): Promise<Locator | undefined> {
        const dialogs = this.page.getByRole('dialog');

        for (let index = await dialogs.count() - 1; index >= 0; index--) {
            const dialog = dialogs.nth(index);
            if (await dialog.isVisible()) {
                return dialog;
            }
        }

        return undefined;
    }

    private async getActiveLookupTable(): Promise<Locator> {
        const dialog = await this.getVisibleDialog();

        if (dialog) {
            const dialogTables = dialog.locator('table');
            if (await dialogTables.count() > 0) {
                return dialogTables.last();
            }
        }

        // Fallback for lookup panels that are not exposed with role="dialog".
        const tables = this.page.locator('table');
        if (await tables.count() < 2) {
            throw new Error('Lookup table was not found.');
        }
        return tables.last();
    }

    private async getNextPageButton(): Promise<Locator | undefined> {
        const dialog = await this.getVisibleDialog();
        const container = dialog ?? this.page.locator('body');

        // Prefer accessible names; these are more stable than button indexes.
        const selectors = [
            container.getByRole('button', { name: /next page|next/i }),
            container.locator('button[aria-label*="next" i]'),
            container.locator('button[title*="next" i]')
        ];

        for (const candidate of selectors) {
            const count = await candidate.count();
            for (let index = count - 1; index >= 0; index--) {
                const button = candidate.nth(index);
                if (await button.isVisible()) {
                    return button;
                }
            }
        }

        // Some pagination controls use only numbered buttons. Find the active
        // page and then locate the following number (when it is rendered).
        const activePage = container.locator(
            'button[aria-current="page"], button[aria-current="true"], [aria-current="page"]'
        ).last();

        if (await activePage.count() > 0) {
            const currentPage = Number((await activePage.innerText()).trim());
            if (Number.isInteger(currentPage)) {
                const nextNumber = container.getByRole('button', {
                    name: String(currentPage + 1),
                    exact: true
                }).last();
                if (await nextNumber.count() > 0 && await nextNumber.isVisible()) {
                    return nextNumber;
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

        const maxPages = 100; // Safety limit to prevent an endless pagination loop.
        let pagesVisited = 0;

        for (let pageNumber = 1; pageNumber <= maxPages; pageNumber++) {
            const lookupTable = await this.getActiveLookupTable();
            const rows = lookupTable.locator('tbody tr');
            const rowCount = await rows.count();
            pagesVisited = pageNumber;

            console.log(`Lookup page ${pageNumber}: ${rowCount} rows`);

            for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
                const row = rows.nth(rowIndex);
                const matchingValue = row.getByText(value, { exact: true });

                if (await matchingValue.count() === 0) {
                    continue;
                }

                console.log(`"${value}" found on lookup page ${pageNumber}.`);

                const checkbox = row.getByRole('checkbox').first();
                if (await checkbox.count() > 0) {
                    await checkbox.check();
                } else {
                    await row.click();
                }

                const selectButton = this.page.getByRole('button', {
                    name: 'SELECT',
                    exact: true
                }).last();

                await selectButton.waitFor({ state: 'visible' });
                await selectButton.click();
                return;
            }

             const nextPageButton = await this.getNextPageButton();
            if (!nextPageButton || !(await nextPageButton.isEnabled())) {
                break;
            }

            // Capture the current rows so we can verify that pagination moved.
            const previousRows = await rows.allTextContents();
            await nextPageButton.click();

            // Wait for the lookup results to change. This avoids immediately
            // reading the previous page while an asynchronous request is pending.
            try {
                await this.page.waitForFunction(
                    ({ tableSelector, previous }) => {
                        const tables = Array.from(document.querySelectorAll(tableSelector));
                        const table = tables[tables.length - 1];
                        if (!table) return false;
                        const current = Array.from(table.querySelectorAll('tbody tr'))
                            .map(row => row.textContent?.replace(/\s+/g, ' ').trim() ?? '');
                        return current.join('|') !== previous.join('|');
                    },
                    { tableSelector: 'table', previous: previousRows },
                    { timeout: 5000 }
                );
            } catch {
                // Some paginators update the page state without changing row text.
                // The next loop iteration will still attempt the lookup.
            }
        }

        throw new Error(
            `"${value}" was not found after searching ${pagesVisited} lookup page(s).`
        );
    }

    // =========================================
    // ITEM LOOKUP
    // =========================================

    async selectItems(index: number, item: string): Promise<void> {
        await this.selectLookupValue(this.getItemLookup(index), item);
    }

    // =========================================
    // EWT CLASS LOOKUP
    // =========================================

    async selectEWTClass(index: number, ewtClass: string): Promise<void> {
        const cell = await this.getCell(index, 'EWT Class');
        let lookupButton = cell.getByRole('button').first();

        if (await lookupButton.count() === 0) {
            lookupButton = cell;
        }

        await this.selectLookupValue(lookupButton, ewtClass);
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
