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

    async selectRequesterName(requester: string){
        await this.requesterNameLookup.click()
            const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(28);

            for (let page = 1; page <= 20; page++) {
                const rowCount = await rows.count();

                console.log(`Lookup ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const requesterCell = row.getByText(requester, { exact: true });

                    console.log(`row ${i}: ${requesterCell}`);

                    if (await requesterCell.count () > 0 ) {
                        await row.getByRole('checkbox').check();
                        await this.selectBtn.click();
                        return;
                    }
                }

                if (
                    await nextPageBtn.count() === 0 || 
                    !(await nextPageBtn.isEnabled())
                ){
                    throw new Error(
                        `Requester "${requester}" not found. Check the logged rows and next button locator.`
                    );
                }

                await nextPageBtn.click();
            }

        throw new Error(`Stopped after 20 pages looking for ${requester}`)
    }

    async selectProject(project: string){
        await this.projectLookup.click()
            const rows = this.page.locator('tr');
            const nextPageBth = this.page.getByRole('button').nth(15);

            for (let page = 1; page <= 20; page++){
                const rowCount = await rows.count();

                console.log(`Lookup page ${page}: ${rowCount} rows`)

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const projectCell = row.getByText( project, {exact: true});

                    console.log(`Row ${i}: ${projectCell}`);

                    if (await projectCell.count() > 0) {
                        await row.getByRole('checkbox').check();
                        await this.selectBtn.click();
                        return;
                    }
                }
                if ( 
                    await nextPageBth.count() === 0 ||
                    !(await nextPageBth.isEnabled())
                ){
                    throw new Error(
                        `Project "${project}" not found. Check the logged rows and Next button locator.`
                    );
                }

                await nextPageBth.click();
            }
        throw new Error(`Stopped after 20 pages looking for ${project}`)
    }
    async selectChecker(checker: string){
        await this.checkedByLookup.click()
            const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(15)

            for (let page = 1; page <= 20; page++) {
                const rowCount = await rows.count();

                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(1);
                    const checkerCell = row.getByText(checker, {exact: true});

                    console.log(`Row ${i}: ${checkerCell}`);

                    if (await checkerCell.count() > 0){
                        await row.getByRole('checkbox').check();
                        await this.selectBtn.click();
                        return;
                    }
                }
                if (
                    await nextPageBtn.count() ===0 ||
                    !(await nextPageBtn.isEnabled())
                ){
                    throw new Error(
                        `Checker "${checker}" not found. Check the logged rows and next button locator.`
                    );
                }
                await nextPageBtn.click();
            }
        throw new Error(`Stopped after 20 pages for looking ${checker}.`)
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