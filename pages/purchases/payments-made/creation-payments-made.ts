import { Page, Locator } from "@playwright/test";

export default class creationPaymentsMadePage {
    readonly page: Page;
    readonly documentNoField: Locator;
    readonly paymentsMadeDateField: Locator;
    readonly statusField: Locator;
    readonly payeeLookup: Locator;
    readonly paymentMethodDropdown: Locator;
    readonly bankAccountLookup: Locator;
    readonly checkNoInput: Locator;
    readonly checkDateField: Locator;
    readonly referenceNoInput: Locator;
    readonly checkedByLookup: Locator;
    readonly remarksInput: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.documentNoField = page.getByRole('textbox', { name: 'Document No.' });
        this.paymentsMadeDateField = page.getByRole('textbox', { name: 'Payments Made Date *' });
        this.statusField = page.getByRole('textbox').nth(4);
        this.payeeLookup = page.getByPlaceholder('Select payee');
        this.paymentMethodDropdown = page.getByPlaceholder('Select payment method');
        this.bankAccountLookup = page.getByPlaceholder('Select bank account');
        this.checkNoInput = page.getByPlaceholder('Enter check no.');
        this.checkDateField = page.getByRole('textbox', { name: 'Check Date' });
        this.referenceNoInput = page.getByPlaceholder('Enter reference no.');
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
                (await nextPageBtn.isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            page++;
        }
        throw new Error(`Payee "${payee}" not found after searching ${page} pages.`);
    }

    async selectPaymentMethod(paymentMethod: string){
        await this.paymentMethodDropdown.click();
        await this.page.$(`text${paymentMethod}`).then(option => option?.click());
    }

    async selectBankAccount(bankAccount: string): Promise<void> {
        await this.bankAccountLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);
            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const bankAccountCell = row.getByText(bankAccount, { exact: true });
                if (await bankAccountCell.count() > 0) {
                    console.log(`Bank Account "${bankAccount}" found on page ${page}`);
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
        throw new Error(`Bank Account "${bankAccount}" not found after searching ${page} pages.`);
    }

    async inputCheckNo(checkNo: string | number){
        await this.checkNoInput.fill(String(checkNo));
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
        throw new Error(`Checker "${checker}" not found after searching ${page} pages.`);
    }

    async inputRemarks(remarks: string){
        await this.remarksInput.fill(remarks);
    }
}