import {Page, Locator} from "@playwright/test";

export default class creationGoodsReceiptsPage {
    readonly page: Page;
    readonly documentNoField: Locator;
    readonly goodsReceiptsDate: Locator;
    readonly statusField: Locator;
    readonly purchaseOrderNoLookup: Locator;
    readonly purchaseReturnNoLookup: Locator;
    readonly supplierField: Locator;
    readonly consigneeField: Locator;
    readonly warehouseLookup: Locator;
    readonly countryOfOriginField: Locator;
    readonly billOfLadingInput: Locator;
    readonly commercialInvoiceNoField: Locator;
    readonly referenceNoInput: Locator;
    readonly checkedByLookup: Locator;
    readonly remarksInput: Locator
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;

    constructor (page: Page) {
        this.page = page;
        this.documentNoField = page.getByRole('textbox', { name: 'Document No.' });
        this.goodsReceiptsDate = page.getByRole('textbox', { name: 'Goods Receipts Date *' });
        this.statusField = page.getByRole('textbox').nth(4);
        this.purchaseOrderNoLookup = page.getByPlaceholder('Select purchase order no.');
        this.purchaseReturnNoLookup = page.getByPlaceholder('Select purchase return no.');
        this.supplierField = page.getByRole('textbox', { name: 'Supplier' });
        this.consigneeField = page.getByRole('textbox', { name: 'Consignee' });
        this.warehouseLookup = page.getByPlaceholder('Select warehouse');
        this.countryOfOriginField = page.getByRole('textbox', { name: 'Country of Origin' });
        this.billOfLadingInput = page.getByPlaceholder('Enter bill of lading');
        this.commercialInvoiceNoField = page.getByPlaceholder('Enter commercial invoice no.');
        this.referenceNoInput = page.getByPlaceholder('Enter reference no.');
        this.checkedByLookup = page.getByPlaceholder('Select checker');
        this.remarksInput = page.getByPlaceholder('Enter remarks');
        this.closeBtn = page.getByRole('button', { name: 'CLOSE' });
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });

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
            page++;
        }
        throw new Error(
            `Purchase Order No "${purchaseOrderNo}" not found after searching ${page} pages.`
        );
    }

    async selectPurchaseReturnNo(purchaseReturnNo: string): Promise<void> {
        await this.purchaseReturnNoLookup.click();
        const rows = this.page.locator('tbody tr');
        let page = 1;  

        while (true) {
            const rowCount = await rows.count();
            console.log(`Lookup page ${page}: ${rowCount} rows`);
            
            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const purchaseReturnNoCell = row.getByText(purchaseReturnNo, { exact: true });
                if (await purchaseReturnNoCell.count() > 0) {
                    console.log(`Purchase Return No "${purchaseReturnNo}" found on page ${page}`);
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
            `Purchase Return No "${purchaseReturnNo}" not found after searching ${page} pages.`
        );
    }

    async selectWarehouse(warehouse: string){
        await this.warehouseLookup.click();
        await this.page.$(`text=${warehouse}`).then(option => option?.click());
    }

    async inputBillOfLading(billOfLading: string | number){
        await this.billOfLadingInput.fill(String(billOfLading));
    }

    async inputReferenceNo(referenceNo: string | number){
        await this.referenceNoInput.fill(String(referenceNo));
    }

    async inputRemarks(remarks: string){
        await this.remarksInput.fill(remarks);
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