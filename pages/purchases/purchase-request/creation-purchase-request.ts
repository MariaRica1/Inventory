import { Page, Locator } from "@playwright/test";

export default class creationPurchaseRequestPage{
    readonly page: Page;
    readonly documentNoField: Locator
    readonly purchaseRequestDate: Locator;
    readonly statusField: Locator;
    readonly requesterNameLookup: Locator;
    readonly departmentField: Locator;
    readonly projectLookup: Locator;
    readonly costumerField: Locator;
    readonly requiredDate: Locator;
    readonly dateinput: Locator;
    readonly referenceNo: Locator;
    readonly checkedByLookup: Locator;
    readonly remarksInput: Locator;
    // readonly itemsLookup: Locator;
    // readonly particularInput: Locator;
    // readonly QTYInput: Locator;
    // readonly UOMField: Locator;
    // readonly trashIcon: Locator;
    readonly closeBtn: Locator;
    readonly selectBtn: Locator;
    readonly addRowBtn: Locator


    constructor (page :Page ){
        this.page = page;
        this.documentNoField = page.getByRole('textbox', { name: 'Document No.' });
        this.purchaseRequestDate = page.getByRole('textbox', { name: 'Purchase Request Date *' });
        this.statusField = page.getByRole('textbox').nth(4);
        this.requesterNameLookup = page.getByPlaceholder('Select requester name');
        this.departmentField = page.getByRole('textbox', { name: 'Department' })
        this.projectLookup = page.getByPlaceholder('Select project');
        this.costumerField = page.getByRole('textbox', { name: 'Customer' });
        this.requiredDate = page.getByText('Required Date *');
        this.dateinput = page.getByRole('textbox', { name: 'Required Date *' })
        this.referenceNo = page.getByPlaceholder('Enter reference no.');
        this.checkedByLookup = page.getByPlaceholder('Select checker');
        this.remarksInput = page.getByPlaceholder('Enter remarks');
        // this.itemsLookup = page.getByRole('button').filter({ hasText: /^$/ }).nth(4);
        // this.particularInput = page.getByPlaceholder('Enter particulars');
        // this.QTYInput = page.locator('input.mantine-NumberInput-input');
        // this.UOMField = page.locator('');
        // this.trashIcon = page.getByRole('button').nth(11);
        this.closeBtn = page.getByRole('button', { name: 'CLOSE' });
        this.selectBtn = page.getByRole('button', { name: 'SELECT' });
        this.addRowBtn = page.getByRole('button', { name: 'Add Row' });
    }

    async selectRequesterName(requester: string): Promise <void>{
        await this.requesterNameLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;

            while (true) {
                const rowCount = await rows.count();

                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(i)
                    const requesterCell = row.getByText(requester, { exact: true});

                    if (await requesterCell.count() > 0) {
                        console.log(`Requester "${requester}" found on page ${page}`);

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
            `Requester "${requester}" not found after searching ${page} pages.`
        );
    }

    async selectProject(project: string): Promise<void> {
        await this.projectLookup.click()
        const rows = this.page.locator ('tbody tr');
        let page = 1;

        while (true) {
            const rowCount = await rows.count();

            console.log(`Lookup page ${page}: ${rowCount} rows`);

            for ( let i = 0; i < rowCount; i++) {
                const row = rows.nth(i)
                const projectCell = row.getByText(project, {exact: true})

                if (await projectCell.count() > 0) {
                    console.log(`Project "${project}" found on page ${page}`)

                    await row.getByRole('checkbox').check();
                    await this.selectBtn.click();
                    return;
                }
            }
            const nextPageBtn = this.page.getByRole('button', {
                name: String(page + 1)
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
        throw new Error (
            `Project "${project}" not found after searching ${page} pages,`
        );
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

    async inputReferenceNo(referenceNo: string | number){
        await this.remarksInput.fill(referenceNo.toString());
    }

    async inputRemarks(remarks: string){
        await this.remarksInput.fill(remarks);
    }
       
       
    
    // async selectItem(item: string){
    //     await this.itemsLookup.click()
    //     await this.page
    //         .locator("tr")
    //         .filter({hasText: `${item}`})
    //         .getByRole('checkbox')
    //         .click();
    //     await this.selectBtn.click();
    // }

    // async inputQty(qty: number){
    //     await this.QTYInput.clear();
    //     await this.QTYInput.fill(qty.toString());
    // }

    // async InputRequiredDate(date: string){
    //     await this.requiredDate.click();
    //     await this.dateinput.fill(date);
    //     await this.dateinput.press('Enter');
    // }

}