import { Page, Locator } from "@playwright/test";

export default class creationPurchaseOrderPage{
    readonly page: Page;
    readonly documentNoField: Locator;
    readonly statusField: Locator;
    readonly proformaInvoiceNoLookup: Locator;
    readonly supplierLookup: Locator;
    readonly consigneeLookup: Locator;
    readonly paymentTermsLookup: Locator;
    readonly incotermsLookup: Locator;
    readonly countryOfOriginLookup: Locator;
    readonly billOfLadingInput: Locator;
    readonly portNoInput: Locator;
    readonly containerNoInput: Locator;
    readonly currencyDropdown: Locator;
    readonly commercialInvoiceNoInput: Locator;
    readonly referenceNoInput: Locator;
    readonly checkedByLookup: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;


    constructor ( page: Page ) {
        this.page = page;
        this.documentNoField = page.getByRole('textbox', { name: 'Document No.' });
        this.statusField = page.getByRole('textbox').nth(4);
        this.proformaInvoiceNoLookup = page.getByPlaceholder('Select proforma invoice no.' );
        this.supplierLookup = page.getByPlaceholder('Select supplier');
        this.consigneeLookup = page.getByPlaceholder('Select consignee');
        this.paymentTermsLookup = page.getByPlaceholder('Select payment terms');
        this.incotermsLookup = page.getByPlaceholder('Select incoterms');
        this.countryOfOriginLookup = page.getByPlaceholder('Select country of origin');
        this.billOfLadingInput = page.getByPlaceholder('Enter bill of lading');
        this.portNoInput = page.getByPlaceholder('Enter port number');
        this.containerNoInput = page.getByPlaceholder('Enter container no.');
        this.currencyDropdown = page.getByPlaceholder('Select currency');
        this.commercialInvoiceNoInput = page.getByPlaceholder('Enter commercial invoice no.');
        this.referenceNoInput = page.getByPlaceholder('Enter reference no.');
        this.checkedByLookup = page.getByPlaceholder('Select checker');
        this.closeBtn = page.getByRole('button', { name: 'CLOSE' });
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });

    }

    async selectProformaInvoiceNo(proformaInvoiceNo: string): Promise<void> {
        await this.proformaInvoiceNoLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1; 

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);  

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const proformaInvoiceNoCell = row.getByText(proformaInvoiceNo, { exact: true });
                if (await proformaInvoiceNoCell.isVisible()) {
                    await proformaInvoiceNoCell.click();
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
        throw new Error(`Proforma Invoice No "${proformaInvoiceNo}" not found after searching ${page} pages.`);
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

                if (await supplierCell.isVisible()) {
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
        throw new Error(`Supplier "${supplier}" not found after searching ${page} pages.`);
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
                if (await consigneeCell.isVisible()) {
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
        throw new Error(`Consignee "${consignee}" not found after searching ${page} pages.`);
    }
    async selectPaymentTerms(paymentTerms: string): Promise<void> {
        await this.paymentTermsLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const paymentTermsCell = row.getByText(paymentTerms, { exact: true });
                if (await paymentTermsCell.isVisible()) {
                    console.log(`Payment Terms "${paymentTerms}" found on page ${page}`);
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
        throw new Error(`Payment Terms "${paymentTerms}" not found after searching ${page} pages.`);
    }
    async selectIncoterms(incoterms: string): Promise<void> {
        await this.incotermsLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;   

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);
            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const incotermsCell = row.getByText(incoterms, { exact: true });
                if (await incotermsCell.isVisible()) {
                    console.log(`Incoterms "${incoterms}" found on page ${page}`);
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
        throw new Error(`Incoterms "${incoterms}" not found after searching ${page} pages.`);
    }
    
    async selectCountryOfOrigin(country: string){
        await this.countryOfOriginLookup.click();
        await this.page.$(`text=${country}`).then(option => option?.click());
    }

    async inputBillOfLading(billOfLading: string | number){
        await this.billOfLadingInput.fill(String(billOfLading));
    }

    async inputPortNo(portNo: string | number){
        await this.portNoInput.fill(String(portNo));
    }
    async inputContainerNo(containerNo: string | number){
        await this.containerNoInput.fill(String(containerNo));
    }

    async selectCurrency(currency: string){
        await this.currencyDropdown.click();
        await this.page.$(`text=${currency}`).then(option => option?.click());
    }

    async inputCommercialInvoiceNo(commercialInvoiceNo: string | number){
        await this.commercialInvoiceNoInput.fill(String(commercialInvoiceNo));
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
                if (await checkerCell.isVisible()) {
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
}