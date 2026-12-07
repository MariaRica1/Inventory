import { Page, Locator} from '@playwright/test'

export class salesOrderPage{
    readonly page: Page;
    readonly customerLookup: Locator;
    readonly invoicingPreferenceField: Locator;
    readonly salesTeamLookup: Locator;
    readonly salesPersonLookup: Locator;
    readonly consingneeLookup: Locator;
    readonly orderDestinationDropdown: Locator;
    readonly deliveryMethodDropdown: Locator;
    readonly paymentTermsLookup: Locator;
    readonly VATClassDropdown: Locator;
    readonly referenceNoInput: Locator;
    readonly checkedByLookup: Locator;
    readonly remarksInput: Locator;
    readonly selectBtn: Locator
    readonly closeBtn: Locator;
    readonly addRowBtn: Locator;

    constructor ( page: Page){
        this.page = page;
        this.customerLookup = page.getByPlaceholder('Select customer');
        this.invoicingPreferenceField = page.getByRole('textbox', { name:  'Invoicing Preference'});
        this.salesTeamLookup = page.getByPlaceholder('Select sales team');
        this.salesPersonLookup = page.getByPlaceholder('Select sales person');
        this.consingneeLookup = page.getByPlaceholder('Consignee');
        this.orderDestinationDropdown = page.getByPlaceholder('Select order destination');
        this.deliveryMethodDropdown = page.getByPlaceholder('Select delivery method');
        this.paymentTermsLookup = page.getByPlaceholder('Select payment terms');
        this.VATClassDropdown = page.getByPlaceholder('Select VAT class');
        this.referenceNoInput = page.getByPlaceholder('Enter reference no.');
        this.checkedByLookup = page.getByPlaceholder('Select checker');
        this.remarksInput = page.getByPlaceholder('Enter remarks');
        this.closeBtn = page.getByRole('button', { name: 'CLOSE' });
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });
        this.addRowBtn = page.getByRole('button', { name: 'Add Row' });
    }
    async selectCustomer(customer: string): Promise<void> {
        await this.customerLookup.click()
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();

            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++){
                const row = rows.nth(i);
                const customerCell = row.getByText(customer, {exact: true});

                if (await customerCell.count() > 0) {
                    console.log(`Customer "${customer} found on page ${page}`);

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click();
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            });
            if(
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn .isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            page++;
        }
        throw new Error (
            `Customer "${customer}" not found after searching ${page} pages.`
        );
    }

    async selectSalesTeam(salesTeam: string): Promise<void> {
        await this.salesTeamLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true){
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++){
                const row = rows.nth(i);
                const salesTeamCell = row.getByText(salesTeam, {exact: true});

                if (await salesTeamCell.count () > 0) {
                    console.log(`Sales team "${salesTeam}" found on page ${page}`);
                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click();
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            })
            if(
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn.isEnabled())
            ){
                break;
            }
            await nextPageBtn.click();
        }
        throw new Error(
            `Sales Team "${salesTeam}" not found after searching ${page} pages.`
        );
    }
    async selectSalesPerson(salesPerson: string): Promise<void> {
        await this.salesPersonLookup.click()
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true){
            const rowCount = await rows.count();

            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++){
                const row = rows.nth(i);
                const salesPersonCell = row.getByText(salesPerson, {exact: true})

                if (await salesPersonCell.count() > 0){
                    console.log(`Sales Person "${salesPerson}" found on page ${page}`);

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
            `Sales Person "${salesPerson}" not found after searching ${page} pages.`
        )
    }

    async selectConsignee(consignee: string): Promise<void> {
        await this.consingneeLookup.click()
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while(true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++){
                const row = rows.nth(i)
                const consigeeCell = row.getByText(consignee, {exact: true})

                if (await consigeeCell.count() > 0) {
                    console.log(`Consignee "${consignee}" found on page ${page}`)
                   
                    await row.getByRole('checkbox').click();
                    await this.selectBtn.click()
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
        throw new Error (
            `Consignee "${consignee} not found after searching ${page} pages`
        )

    }

    async selectVATClass(vatclass: string){
        await this.VATClassDropdown.click()
        await this.page.$(`text=${vatclass}`).then(option => option?.click())
    }

    async inputReferenceNo (referenceNo: string){
        await this.referenceNoInput.fill(referenceNo)
    }

    async inputRemarks (remarks: string){
        await this.remarksInput.fill(remarks)
    }

    async selectCheckerBy(checker: string): Promise<void> {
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

