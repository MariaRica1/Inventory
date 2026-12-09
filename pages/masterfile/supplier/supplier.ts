import { Page, Locator } from "@playwright/test"

export default class supplierPage {
    readonly page: Page;
    readonly supplierCodeInput: Locator;
    readonly natureOfBusinessLookup: Locator;
    readonly registeredNameInput: Locator;
    readonly displayNameTickBox: Locator;
    readonly displayNameInput: Locator;
    readonly defaultCurrencyDropdown: Locator;
    readonly purchaseLimitInput: Locator;
    readonly TINInput: Locator;
    readonly VATClassDropdown: Locator;
    readonly EWTLookup: Locator;
    readonly supplierTypeDropdown: Locator;
    readonly paymentTermsLookup: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;


    constructor (page :Page) {
        this.page = page;
        this.supplierCodeInput = page.getByPlaceholder("Enter supplier code");
        this.natureOfBusinessLookup = page.getByPlaceholder("Select nature of business");
        this.registeredNameInput = page.getByPlaceholder("Enter registered name");
        this.displayNameTickBox = page.locator("")
        this.displayNameInput = page.getByPlaceholder("Enter display name");
        this.defaultCurrencyDropdown = page.locator("");
        this.purchaseLimitInput = page.locator("");
        this.TINInput = page.getByPlaceholder("000-000-000-000");
        this.VATClassDropdown = page.getByPlaceholder("Select VAT class");
        this.EWTLookup = page.getByPlaceholder("Select expanded withholding tax");
        this.supplierTypeDropdown = page.getByPlaceholder("Select supplier type");
        this.paymentTermsLookup = page.getByPlaceholder("Select payment terms");
        this.closeBtn = page.getByRole('button', { name: 'CLOSE' });
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });

    }

    async inputSupplierCode (supplierCode: string | number){
        await this.supplierCodeInput.fill(supplierCode.toString())
    }

    async selectNatureOfBusiness (natureOfBusiness: string): Promise <void> {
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
                    console.log(`Nature of Business "${natureOfBusiness}" found on page ${page}`)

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

    async inputRegisteredName (registeredName: string){
        await this.registeredNameInput.fill(registeredName)
    }

    async inputDisplayName (displayName: string){
        await this.displayNameInput.fill(displayName)
    }

    async selectDefaultCurrency (currency: string){
        await this.defaultCurrencyDropdown.click();
        await this.page.$(`text${currency}`).then(option => option?.click())
    }

    async inputPurchaseLimit (purchaseLimit: number){
        await this.purchaseLimitInput.fill(purchaseLimit.toString())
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

    async selectSupplierType (supplierType: string){
        await this.supplierTypeDropdown.click();
        await this.page.$(`text${supplierType}`).then(option => option?.click())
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
}