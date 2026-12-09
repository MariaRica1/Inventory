import { Page, Locator } from "@playwright/test";

export default class creationBillsPage {
    readonly page: Page;
    readonly documentNoField: Locator;
    readonly billsDateField: Locator;
    readonly statusField: Locator;
    readonly payeeLookup: Locator;
    readonly payeeTypeDropdown: Locator;
    readonly purchaseOrderNoLookup: Locator;
    readonly consigneeField: Locator;
    readonly commercialInvoiceNoField: Locator;
    readonly currencyField: Locator;
    readonly referenceNoField: Locator;
    readonly checkedByLookup: Locator
    readonly remarksInput: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.documentNoField = page.getByRole('textbox', { name: 'Document No.' });
        this.billsDateField = page.getByRole('textbox', { name: 'Bills Date *' });
        this.statusField = page.getByRole('textbox').nth(4);
        this.payeeLookup = page.getByPlaceholder('Select payee');
        this.payeeTypeDropdown = page.getByPlaceholder('Select payee type');
        this.purchaseOrderNoLookup = page.getByPlaceholder('Select purchase order no');
        this.consigneeField = page.getByRole('textbox', { name: 'Consignee' });
        this.commercialInvoiceNoField = page.getByRole('textbox', { name: 'Commercial Invoice No.' });
        this.currencyField = page.getByRole('textbox', { name: 'Currency' });
        this.referenceNoField = page.getByPlaceholder('Reference No.');
        this.checkedByLookup = page.getByPlaceholder('Select checked by');
        this.remarksInput = page.getByPlaceholder('Enter remarks');
        this.closeBtn = page.getByRole('button', { name: 'Close' });
        this.selectBtn = page.getByRole('button', { name: 'Select' });
    }

    async selectPayee(payee: string): Promise<void> {
        await this.payeeLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const payeeCell = row.getByText(payee, { exact: true });

                if (await payeeCell.count() > 0) {
                    console.log(`Payee "${payee}" found on page ${page}`);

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
            `Payee "${payee}" not found after searching ${page} pages.`
        );
    }

    async selectPayeeType(payeeType: string){
        await this.payeeTypeDropdown.click();
        await this.page.$(`text=${payeeType}`).then(option => option?.click())
    }

    async selectPurchaseOrderNo(purchaseOrderNo: string): Promise<void> {
        await this.purchaseOrderNoLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const purchaseOrderNoCell = row.getByText(purchaseOrderNo, { exact: true });

                if (await purchaseOrderNoCell.count() > 0) {
                    console.log(`Purchase Order No "${purchaseOrderNo}" found on page ${page}`);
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
            `Purchase Order No "${purchaseOrderNo}" not found after searching ${page} pages.`
        );
    }

    async inputReferenceNo(referenceNo: string | number){
        await this.referenceNoField.fill(String(referenceNo));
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
            page++
        }
        throw new Error(
            `Checker "${checker}" not found after searching ${page} pages.`
        );
    }

    async inputRemarks(remarks: string){
        await this.remarksInput.fill(remarks);
    }

}