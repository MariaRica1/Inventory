import { Page, Locator } from "@playwright/test";

export default class customerPage {
    readonly page: Page;
    readonly customerCodeInput: Locator;
    readonly customerGroupLookup: Locator;
    readonly consigneeLookup: Locator;
    readonly registeredNameInput: Locator;
    readonly displayNameTickbox: Locator;
    readonly displayNameInput: Locator;
    readonly natureOfBusinessLookup: Locator;
    readonly salesTeamLookup: Locator;
    readonly defaultCurrencyDropdown: Locator;
    readonly creditLimitInput: Locator;
    readonly TINInput: Locator;
    readonly VATClassDropdown: Locator;
    readonly EWTLookup: Locator;
    readonly invoicingPreferenceDropdown: Locator;
    readonly customerTypeDropdown: Locator;
    readonly paymentTermsLookup: Locator;
    readonly statusDropdownL: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;


    constructor (page: Page){
        this.page = page;
        this.customerCodeInput = page.getByPlaceholder("C0001");
        this.customerGroupLookup = page.getByPlaceholder("Select customer group");
        this.consigneeLookup = page.getByPlaceholder("Select consignee");
        this.registeredNameInput = page.getByPlaceholder("Enter registered name");
        this.displayNameTickbox = page.locator("");
        this.displayNameInput = page.getByPlaceholder("Enter display name");
        this.natureOfBusinessLookup = page.getByPlaceholder("Select nature of business");
        this.salesTeamLookup = page.getByPlaceholder("Salect sales team");
        this.defaultCurrencyDropdown = page.locator("");
        this.creditLimitInput = page.getByPlaceholder("0.00");
        this.TINInput = page.getByPlaceholder("000-000-000-000");
        this.VATClassDropdown = page.getByPlaceholder("Select VAT Class");
        this.EWTLookup = page.getByPlaceholder("Select expanded withholding tax");
        this.invoicingPreferenceDropdown = page.getByPlaceholder("Select invoicing preference");
        this.customerTypeDropdown = page.getByPlaceholder("Select customer type");
        this.paymentTermsLookup = page.getByPlaceholder("Select payment terms");
        this.statusDropdownL = page.getByPlaceholder("Select Status");
        this.closeBtn = page.getByRole('button', { name: 'CLOSE' });
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });

    }

    async inputCustomerCode (custoemrCode: string | number){
        await this.customerCodeInput.fill(custoemrCode.toString())
    }

    async selectCustomerGroup (customerGroup: string): Promise <void>{
        await this.customerGroupLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i< rowCount; i++){
                const row = rows.nth(i)
                const customerGroupCell = row.getByText(customerGroup, {exact: true});

                if (await customerGroupCell.count() > 0 ) {
                    console.log(`Customer Group "${customerGroup}" found on page ${page}`)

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
            `Customer group "${customerGroup}" not found after seaching ${page} pages.`
        )
        
    }

    async selectConsignee (consignee: string): Promise <void>{
        await this.consigneeLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i< rowCount; i++){
                const row = rows.nth(i)
                const consigneeCell = row.getByText(consignee, {exact: true});

                if (await consigneeCell.count() > 0 ) {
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

    async inputRegisteredName (registeredName: string){
        await this.registeredNameInput.fill(registeredName);
    }

    async inputDisplayName (displayName: string){
        await this.displayNameInput.fill(displayName);
    }

    async selectNatureOfBusiness (natureOfBusiness: string): Promise <void>{
        await this.natureOfBusinessLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i< rowCount; i++){
                const row = rows.nth(i)
                const natureOfBusinessCell = row.getByText(natureOfBusiness, {exact: true});

                if (await natureOfBusinessCell.count() > 0 ) {
                    console.log(`Nature of Business "${natureOfBusiness}" foun on page ${page}`)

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
            `Nature of business "${natureOfBusiness}" not found after seaching ${page} pages.`
        )
        
    }

    async selectSalesTeam (salesTeam: string): Promise <void>{
        await this.natureOfBusinessLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i< rowCount; i++){
                const row = rows.nth(i)
                const salesTeamCell = row.getByText(salesTeam, {exact: true});

                if (await salesTeamCell.count() > 0 ) {
                    console.log(`Sales team "${salesTeam}" foun on page ${page}`)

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
            `Sales team "${salesTeam}" not found after seaching ${page} pages.`
        )
        
    }

    async selectDefaultCurrency (currency: string){
        await this.defaultCurrencyDropdown.click();
        await this.page.$(`text${currency}`).then(option => option?.click())
    }

    async inputCreditLimit (creditLimit : number) {
        await this.creditLimitInput.fill(creditLimit.toString());
    }

    async inputTIN (TIN: number) {
        await this.TINInput.fill(TIN.toString())
    }
    
    async selectVATClass (VATClass: string){
        await this.VATClassDropdown.click();
        await this.page.$(`text${VATClass}`).then(option => option?.click())
    }

    async selectEWT(EWT: string): Promise <void>{
        await this.EWTLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i< rowCount; i++){
                const row = rows.nth(i)
                const EWTCell = row.getByText(EWT, {exact: true});

                if (await EWTCell.count() > 0 ) {
                    console.log(`Nature of Business "${EWT}" found on page ${page}`)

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
            `EWT "${EWT}" not found after seaching ${page} pages.`
        )        
    }

    async selectInvoicingpreference(invoicingpreference: string){
        await this.invoicingPreferenceDropdown.click();
        await this.page.$(`text${invoicingpreference}`).then(option => option?.click());
    }

    async selectCustomerType(customerType: string){
        await this.customerTypeDropdown.click();
        await this.page.$(`text${customerType}`).then(option => option?.click());
    }
    async selectPaymentTerms(paymentTerms: string): Promise <void>{
        await this.paymentTermsLookup.click();
        const rows = this.page.locator('tbody tr')
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} page`)

            for(let i = 0; i< rowCount; i++){
                const row = rows.nth(i)
                const paymentTermsCell = row.getByText(paymentTerms, {exact: true});

                if (await paymentTermsCell.count() > 0 ) {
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

    async selectStatus(status: string){
        await this.statusDropdownL.click();
        await this.page.$(`text${status}`).then(option => option?.click());
    }
}