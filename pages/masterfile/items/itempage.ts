import { Page , Locator } from '@playwright/test'

export default class itemsPage{
    readonly page: Page;
    readonly itemCodeinput: Locator;
    readonly barcodeInput: Locator;
    readonly nameInput: Locator;
    readonly categoryLookup: Locator;
    readonly groupLookup: Locator;
    readonly subgroupLookup: Locator;
    readonly brandLookup: Locator;
    readonly colorInput: Locator;
    readonly weightInput: Locator;
    readonly gradeLookup: Locator;
    readonly productCodeInput: Locator;
    readonly supplierCodeInput: Locator;
    readonly UOMLookup: Locator;
    readonly inventoriableDropdown: Locator;
    readonly serializedDropdown: Locator;
    readonly flooringInput: Locator;
    readonly ceilingInput: Locator;
    readonly reorderQuantityInput: Locator;
    readonly unitCostInput: Locator;
    readonly unitPriceInput: Locator;
    readonly VATClassDropdown: Locator;
    readonly EWTClassLookUp: Locator;
    readonly selectButton: Locator;
    readonly closeButton: Locator;

    constructor ( page: Page){
        this.page = page;
        this.itemCodeinput = page.getByPlaceholder('Enter item code')
        this.barcodeInput = page.getByPlaceholder('Enter barcode')
        this.nameInput = page.getByPlaceholder('Enter name')
        this.categoryLookup = page.getByPlaceholder('Select category')
        this.groupLookup = page.getByPlaceholder('Select group')
        this.subgroupLookup = page.getByPlaceholder('Select subgroup' )
        this.brandLookup = page.getByPlaceholder('Select brand')
        this.colorInput = page.getByPlaceholder('Enter color/s')
        this.weightInput = page.getByRole('textbox', { name: '0.000' })
        this.gradeLookup = page.getByPlaceholder('Select grade')
        this.productCodeInput = page.getByPlaceholder('Enter product Code')
        this.supplierCodeInput = page.getByPlaceholder('Enter supplier item code' )
        this.UOMLookup = page.getByPlaceholder('Select unit of measurement')
        this.inventoriableDropdown = page.getByRole('textbox', { name: 'Inventoriable' })
        this.serializedDropdown = page.getByRole('textbox', { name: 'Serialized' })
        this.flooringInput = page.getByRole('textbox', { name: 'Flooring' })
        this.ceilingInput = page.getByRole('textbox', { name: 'Ceiling' })
        this.reorderQuantityInput = page.getByRole('textbox', { name: 'Reorder Quantity' })
        this.unitCostInput = page.getByRole('textbox', { name: 'Unit Cost' })
        this.unitPriceInput = page.getByText('Unit Price *')
        this.VATClassDropdown = page.getByPlaceholder('Select VAT class')
        this.EWTClassLookUp = page.getByPlaceholder('Select ewt class')
        this.selectButton = page.getByRole('button', { name: 'SELECT' })
        this.closeButton = page.getByRole('button', { name: 'CLOSE' })
    }

    async inputItemCode(itemcode: string){
        await this.itemCodeinput.fill(itemcode); 
    }
    async inputBarcode(barcode: number){
        await this.barcodeInput.fill(barcode.toString())
    }
    async inputName(name: string){
        await this.nameInput.fill(name)
    }
    async selectCategory(category: string): Promise<void> {
        await this.categoryLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const categoryCell = row.getByText(category, {exact: true});

                    if (await categoryCell.count() > 0){
                        console.log(`Category "${category}" found on page ${page}`)

                        await row.getByRole('checkbox').check();
                        await this.selectButton.click();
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
            `Category "${category}" not found after searching ${page} pages.`
        );
    }
    async selectGroup(group: string): Promise<void> {
        await this.groupLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const groupCell = row.getByText(group, {exact: true});

                    if (await groupCell.count() > 0){
                        console.log(`Group "${group}" found on page ${page}`)

                        await row.getByRole('checkbox').check();
                        await this.selectButton.click();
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
            `Group "${group}" not found after searching ${page} pages.`
        );
    }

    async selectSubgroup(subgroup: string): Promise<void> {
        await this.subgroupLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const subgroupCell = row.getByText(subgroup, {exact: true});

                    if (await subgroupCell.count() > 0){
                        console.log(`Subgroup "${subgroup}" found on page ${page}`)

                        await row.getByRole('checkbox').check();
                        await this.selectButton.click();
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
            `Subgroup "${subgroup}" not found after searching ${page} pages.`
        );
    }

    async selectBrand(brand: string): Promise<void> {
        await this.brandLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const brandCell = row.getByText(brand, {exact: true});

                    if (await brandCell.count() > 0){
                        console.log(`Brand "${brand}" found on page ${page}`)

                        await row.getByRole('checkbox').check();
                        await this.selectButton.click();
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
            `Brand "${brand}" not found after searching ${page} pages.`
        );
    }
    async inputColor(color: string){
        await this.colorInput.fill(color)
        await this.colorInput.press('Enter')
    }
    async inputWeight(weight: number){
        await this.weightInput.fill(weight.toString())
    } 
    async selectGrade(grade: string): Promise<void> {
        await this.gradeLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const gradeCell = row.getByText(grade, {exact: true});

                    if (await gradeCell.count() > 0){
                        console.log(`Checker "${grade}" found on page ${page}`)

                        await row.getByRole('checkbox').check();
                        await this.selectButton.click();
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
            `Grade "${grade}" not found after searching ${page} pages.`
        );
    }
    async inputProductCode(productcode: string){
        await this.productCodeInput.fill(productcode)
    }
    async inputSupplierCode(suppliercode: string){
        await this.supplierCodeInput.fill(suppliercode)
    }
    async selectUOM(UOM: string): Promise<void> {
        await this.UOMLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const UOMCell = row.getByText(UOM, {exact: true});

                    if (await UOMCell.count() > 0){
                        console.log(`UOM "${UOM}" found on page ${page}`)

                        await row.getByRole('checkbox').check();
                        await this.selectButton.click();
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
            `UOM "${UOM}" not found after searching ${page} pages.`
        );
    }
    async selectEWT(ewt: string): Promise<void> {
        await this.EWTClassLookUp.click();

        const rows = this.page.locator('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();

            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const ewtCell = row.getByText(ewt, { exact: true });

                if (await ewtCell.count() > 0) {
                    console.log(`EWT Class "${ewt}" found on page ${page}`);

                    await row.getByRole('checkbox').check();
                    await this.selectButton.click();
                    return;
                }
            }
            // Get the next page dynamically
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1),
                exact: true
            });
            // Check if the next page exists
            if (
                !(await nextPageBtn.isVisible()) ||
                !(await nextPageBtn.isEnabled())
            ) {
                break;
            }
            await nextPageBtn.click();
            // Wait for the lookup table to finish updating here
            page++;
        }

        throw new Error(
            `EWT Class "${ewt}" not found after searching ${page} pages.`
        );
    }
    async selectInventoriable(inventoriable: boolean) {
        await this.inventoriableDropdown.click();

        const option = inventoriable ? 'Yes' : 'No';

        await this.page.getByRole('option', { name: option, exact: true }).click();
    }
    async inputFlooring(flooring: number){
        await this.flooringInput.fill(flooring.toString())
    }
    async inputCeiling(ceiling: number){
        await this.ceilingInput.fill(ceiling.toString())
    }
    async inputReorderQuantity(reorderquantity: number){
        await this.reorderQuantityInput.fill(reorderquantity.toString())
    }
    async inputUnitCost(unitcost: number){
        await this.unitCostInput.fill(unitcost.toString())
    }
    async inputUnitPrice(unitprice: number){
        await this.unitPriceInput.fill(unitprice.toString())
    }
    async selectVATClass(vatclass: string){
        await this.VATClassDropdown.click()
        await this.page.$(`text=${vatclass}`).then(option => option?.click());
    }

}