import { Locator, Page } from '@playwright/test';

export class ItemsTableComponent {
    readonly page: Page;
    readonly itemsTable: Locator;
    readonly itemsRows: Locator;
    readonly itemsLookup: Locator;
    readonly particularInput: Locator;
    readonly QTYInput: Locator;
    readonly UOMField: Locator;
    readonly discountInput: Locator;
    readonly trashIcon: Locator;
    readonly selectBtn: Locator;
    readonly addRowBtn: Locator;

    constructor (page: Page) {
        this.page = page;
        this.itemsTable = page.locator('table');
        this.itemsRows = this.itemsTable.locator('tbody tr');

        this.itemsLookup = page.getByRole('button').filter({ hasText: /^$/ }).nth(4);
        this.particularInput = page.getByPlaceholder('Enter particulars');
        this.QTYInput = page.locator('input.mantine-NumberInput-input');
        this.UOMField = page.locator('');
        this.discountInput = page.getByRole('columnheader', { name: 'Discount' })
        this.trashIcon = page.getByRole('button').nth(11);
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });
        this.addRowBtn = page.getByRole('button', { name: 'Add Row' });
        
    }

    getRow(index: number): Locator {
        return this.itemsRows.nth(index);
    }

    getItemLookup(index: number): Locator {
        return this.getRow(index).getByRole('button').first();
    }

    getParticularInput(index: number): Locator {
        return this.getRow(index).getByPlaceholder('Enter particulars');
    }

    getQTYInput(index: number): Locator {
        return this.getRow(index).locator('input.mantine-NumberInput-input');
    }

    getDiscountInput(index: number): Locator {
        return this.getRow(index).getByRole('columnheader', { name: 'Discount' })
    }

    getUOMField(index: number): Locator {
        return this.getRow(index).locator('');
    }

    getTrashIcon(index: number): Locator {
        return this.getRow(index).getByRole('button').nth(11);
    }

    async addRow() {
        await this.addRowBtn.click();
    }

    async selectItems(index: number, item: string): Promise<void> {
        await this.getItemLookup(index).click();

        // TODO: Replace with a locator scoped to the lookup table
        const rows = this.page.locator(' tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 1; i <= rowCount; i++) {
                const row = await rows.nth(i);
                const itemCell = row.getByText(item, {exact: true});

                if (await itemCell.count() > 0) {
                    console.log(`Item "${item}" found on page ${page}`)

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click();
                    return;
                }

        }

        const nextPageBtn = this.page.getByRole('button', {
            name: String(page + 1),
            exact: true
        });

        if (
            !(await nextPageBtn.isVisible()) ||
            !(await nextPageBtn.isEnabled())
        ) {
            break;
        }

        await nextPageBtn.click();

        page++
    }
    throw new Error(
        `Items "${item}" not found after searching ${page} pages`
    );
}

    // async fillQuantity(index: number, quantity: number): Promise<void>{
    //     const qtyCell = this.getRow(index).getByRole('cell').nth(4);

    //     await qtyCell.click();
    //     await qtyCell.locator('input').fill(String(quantity))
    // }

    async fillQuantity(index: number,  quantity: Number): Promise <void>{
        const header = await this.itemsTable
            .getByRole('columnheader')
            .allTextContents();
        const qtyIndex = header.findIndex(header => header.trim() === 'Qty')

        if ( qtyIndex === -1 ){
            throw new Error('QTY column was not found in the Items table.')
        }

        const qtyCell = this.getRow(index).getByRole('cell').nth(qtyIndex);
        await qtyCell.click();
        await qtyCell.locator('input').fill(String(quantity));
    }
    async fillDiscount(index: number,  discount: Number): Promise <void>{
        const header = await this.itemsTable
            .getByRole('columnheader')
            .allTextContents();
        const discountIndex = header.findIndex(header => header.trim() === 'Discount')

        if ( discountIndex === -1 ){
            throw new Error('Discount column was not found in the Discount table.')
        }

        const discountCell = this.getRow(index).getByRole('cell').nth(discountIndex);
        await discountCell.click();
        await discountCell.locator('input').fill(String(discount));
    }
    async fillParticular(index: number, particular: string) {
        await this.getParticularInput(index).fill(particular);
    }
    async getRowCount(): Promise<number> {
        return await this.itemsRows.count();
    }
}