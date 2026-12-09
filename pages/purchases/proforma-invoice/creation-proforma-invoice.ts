import {Page, Locator} from "@playwright/test"

export default class creationProformaInvoicePage{
    readonly page: Page;
    readonly documentNoField: Locator
    readonly proformaInvoiceDate: Locator;
    readonly statusField: Locator;
    readonly supplierLookup: Locator;
    readonly purchaseRequestNoLookup: Locator;
    readonly consigneeLookup: Locator;
    readonly paymentTermsLookup: Locator;
    readonly incotermsLookup: Locator;
    readonly countryOfOriginDropdown: Locator;
    readonly portNoInput: Locator;
    readonly currencyDropdown: Locator;
    readonly referenceNoInput: Locator;
    readonly checkedByLookup: Locator;
    readonly supplierNotesInput: Locator;
    readonly termsConditionInput: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;
    readonly addRowBtn: Locator

    constructor (page: Page){
        this.page = page;
        this.documentNoField = page.locator('');
        this.proformaInvoiceDate = page.locator('');
        this.statusField = page.locator('');
        this.supplierLookup = page.getByPlaceholder('Select supplier');
        this.purchaseRequestNoLookup = page.getByPlaceholder('Select purchase request no.');
        this.consigneeLookup = page.getByPlaceholder('Select consignee');
        this.paymentTermsLookup = page.getByPlaceholder('Select payment terms');
        this.incotermsLookup = page.getByPlaceholder('Select incoterms');
        this.countryOfOriginDropdown = page.getByPlaceholder('Select country of origin');
        this.portNoInput = page.getByPlaceholder('Enter port number');
        this.currencyDropdown = page.getByPlaceholder('Select currency');
        this.referenceNoInput = page.getByPlaceholder('Enter reference no.');
        this.checkedByLookup = page.getByPlaceholder('Select checker');
        this.supplierNotesInput = page.locator('');
        this.termsConditionInput = page.locator('');
        this.closeBtn = page.getByRole('button', { name: 'CLOSE' });
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });
        this.addRowBtn = page.getByRole('button', { name: 'Add Row' });
    }

    async selectSupplier(supplier: string): Promise <void>{
        await this.supplierLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i < rowCount; i++){
                const row = rows.nth(i)
                const supplierCell = row.getByText(supplier, {exact: true});

                if(await supplierCell.count() > 0) {
                    console.log(`Supplier "${supplier}" found on page ${page}`)

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click()
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            });
            if(
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn.isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            page++;
        }
        throw new Error(
            `Supplier "${supplier}" not found after seaching ${page} pages.`
        )
    }

    async selectRequestNo(request: string): Promise <void>{
        await this.purchaseRequestNoLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i < rowCount; i++){
                const row = rows.nth(i)
                const requestCell = row.getByText(request, {exact: true});

                if(await requestCell.count() > 0) {
                    console.log(`Purchase Request "${request}" found on page ${page}`)

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click()
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            });
            if(
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn.isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            page++;
        }
        throw new Error(
            `Purchase Request "${request}" not found after seaching ${page} pages.`
        )
    }

    async selectConsignee(consignee: string): Promise <void>{
        await this.consigneeLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i < rowCount; i++){
                const row = rows.nth(i)
                const consigneeCell = row.getByText(consignee, {exact: true});

                if(await consigneeCell.count() > 0) {
                    console.log(`Consignee "${consignee}" found on page ${page}`)

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click()
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            });
            if(
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn.isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            page++;
        }
        throw new Error(
            `Consignee "${consignee}" not found after seaching ${page} pages.`
        )
    }
    async selectPaymentTerms(paymentTerms: string): Promise <void>{
        await this.paymentTermsLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i < rowCount; i++){
                const row = rows.nth(i)
                const paymentTermsCell = row.getByText(paymentTerms, {exact: true});

                if(await paymentTermsCell.count() > 0) {
                    console.log(`Payment Terms "${paymentTerms}" found on page ${page}`)

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click()
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            });
            if(
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn.isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            page++;
        }
        throw new Error(
            `Payment Terms "${paymentTerms}" not found after seaching ${page} pages.`
        )
    }

    async selectIncoterms(incoterms: string): Promise <void>{
        await this.incotermsLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i < rowCount; i++){
                const row = rows.nth(i)
                const incotermsCell = row.getByText(incoterms, {exact: true});

                if(await incotermsCell.count() > 0) {
                    console.log(`Incoterms "${incoterms}" found on page ${page}`)

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click()
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            });
            if(
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn.isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            page++;
        }
        throw new Error(
            `Incoterms "${incoterms}" not found after seaching ${page} pages.`
        )
    }

    async selectCountryOrigin (country: string) {
        await this.countryOfOriginDropdown.click();
        await this.page.$(`text${country}`).then(option => option?.click());
    }
    
    async inputPortNo(portno: string | number) {
        await this.portNoInput.fill(portno.toString())
    }

    async selectCurrency (currency: string){
        await this.currencyDropdown.click();
        await this.page.$(`text${currency}`).then(option => option?.click())
    }

    async inputReference(reference: string | number){
        await this.referenceNoInput.fill(reference.toString())
    }
    async selectChecker(checker: string): Promise<void> {
        await this.checkedByLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const checkerCell = row.getByText(checker, {exact: true});

                    if (await checkerCell.count() > 0){
                        console.log(`Checker "${checker}" found on page ${page}`)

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

}