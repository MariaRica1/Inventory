import { Page, Locator } from "@playwright/test";

export default class creationSupplierCreditsPage {
    readonly page: Page;
    readonly documentNoField: Locator;
    readonly supplierLookup: Locator;
    readonly consigneeLookup: Locator;
    readonly currencyDropdown: Locator;
    readonly referenceNoInput: Locator;
    readonly checkedByLookup: Locator;
    readonly remarksInput: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;



    constructor(page: Page) {
        this.page = page;
        this.documentNoField = page.getByRole('textbox', { name: 'Document No.' });
        this.supplierLookup = page.getByPlaceholder('Select supplier');
        this.consigneeLookup = page.getByPlaceholder('Select consignee');
        this.currencyDropdown = page.getByRole('combobox', { name: 'Currency' });
        this.referenceNoInput = page.getByRole('textbox', { name: 'Reference No.' });
        this.checkedByLookup = page.getByPlaceholder('Select checked by');
        this.remarksInput = page.getByRole('textbox', { name: 'Remarks' });
        this.closeBtn = page.getByRole('button', { name: 'Close' });
        this.selectBtn = page.getByRole('button', { name: 'Select' });
    }

    async selectSupplier(supplier: string): Promise<void> {
        await this.supplierLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const supplierCell = row.getByText(supplier, { exact: true });

                if (await supplierCell.count() > 0) {
                    console.log(`Supplier "${supplier}" found on page ${page}`);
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
            page++;
        }
        throw new Error(
            `Supplier "${supplier}" not found after searching ${page} pages.`
        )
    }

    async selectConsignee(consignee: string): Promise<void> {
        await this.consigneeLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const consigneeCell = row.getByText(consignee, { exact: true });

                if (await consigneeCell.count() > 0) {
                    console.log(`Consignee "${consignee}" found on page ${page}`);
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
            page++;
        }
        throw new Error(
            `Consignee "${consignee}" not found after searching ${page} pages.`
        )
    }

    async selectCurrency(currency: string){
        await this.currencyDropdown.click();
        await this.page.$(`text${currency}`).then(option => option?.click());
    }

    async inputReferenceNo(referenceNo: string | number){
        await this.referenceNoInput.fill(String(referenceNo));
    }

    async selectChecker(checker: string): Promise<void> {
        await this.checkedByLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const checkerCell = row.getByText(checker, { exact: true });

                if (await checkerCell.count() > 0) {
                    console.log(`Checker "${checker}" found on page ${page}`);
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
            page++;
        }
        throw new Error(
            `Checker "${checker}" not found after searching ${page} pages.`
        );
    }

    async inputRemarks(remarks: string){
        await this.remarksInput.fill(remarks);
    }
            
}