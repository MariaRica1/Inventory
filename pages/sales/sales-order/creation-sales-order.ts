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
    async selectCustomer(customer: string){
        await this.customerLookup.click()
        const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(15)

            for (let page = 1; page <= 20; page++){
                const rowCount = await rows.count()

                console.log(`Lookup page ${page}: ${rowCount} rows`)

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(i)
                    const customerCell = row.getByText(customer, {exact: true})

                    console.log(`Row ${i}: ${customerCell}`);

                    if(await customerCell.count() > 0){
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
                        `Customer "${customer}" not found. Check logged rows and next button locator.`
                    );
                }
                await nextPageBtn.click()
            }

        throw new Error(`Stopped after 20 pages looking for ${customer}`)
    }

    async selectSalesTeam(salesTeam: string){
        await this.salesTeamLookup.click()
        const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(26)

            for (let page = 1; page <= 20; page++){
                const rowCount = await rows.count()

                console.log(`Lookup page ${page}: ${rowCount} rows`)

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(i)
                    const salesTeamCell = row.getByText(salesTeam, {exact: true})

                    console.log(`Row ${i}: ${salesTeamCell}`);

                    if(await salesTeamCell.count() > 0){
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
                        `Sales Team "${salesTeam}" not found. Check logged rows and next button locator.`
                    );
                }
                await nextPageBtn.click()
            }

        throw new Error(`Stopped after 20 pages looking for ${salesTeam}`)
    }
    async selectSalesPerson(salesPerson: string){
        await this.salesPersonLookup.click()
        const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(30)

            for (let page = 1; page <= 20; page++){
                const rowCount = await rows.count()

                console.log(`Lookup page ${page}: ${rowCount} rows`)

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(i)
                    const salesPersonCell = row.getByText(salesPerson, {exact: true})

                    console.log(`Row ${i}: ${salesPersonCell}`);

                    if(await salesPersonCell.count() > 0){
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
                        `Sales Person "${salesPerson}" not found. Check logged rows and next button locator.`
                    );
                }
                await nextPageBtn.click()
            }

        throw new Error(`Stopped after 20 pages looking for ${salesPerson}`)
    }

    async selectConsignee(consignee: string){
        await this.consingneeLookup.click()
        const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(25)

            for (let page = 1; page <= 20; page++){
                const rowCount = await rows.count()

                console.log(`Lookup page ${page}: ${rowCount} rows`)

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(i)
                    const consigneeCell = row.getByText(consignee, {exact: true})

                    console.log(`Row ${i}: ${consigneeCell}`);

                    if(await consigneeCell.count() > 0){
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
                        `Consignee "${consignee}" not found. Check logged rows and next button locator.`
                    );
                }
                await nextPageBtn.click()
            }

        throw new Error(`Stopped after 20 pages looking for ${consignee}`)
    }

    async selectOrderDestination(orderDestination: string){
        await this.orderDestinationDropdown.click();
        await this.page.$(`text=${orderDestination}`).then(option => option?.click())
    }

    async selectDeliveryMethod(deliveryMethod: string){
        await this.deliveryMethodDropdown.click();
        await this.page.$(`text=${deliveryMethod}`).then(option => option?.click())
    }

    async selectPaymentTerms(paymentTerms: string){
        await this.paymentTermsLookup.click()
        const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(25)

            for (let page = 1; page <= 20; page++){
                const rowCount = await rows.count()

                console.log(`Lookup page ${page}: ${rowCount} rows`)

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(i)
                    const paymentTermsCell = row.getByText(paymentTerms, {exact: true})

                    console.log(`Row ${i}: ${paymentTermsCell}`);

                    if(await paymentTermsCell.count() > 0){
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
                        `Payment terms "${paymentTerms}" not found. Check logged rows and next button locator.`
                    );
                }
                await nextPageBtn.click()
            }

        throw new Error(`Stopped after 20 pages looking for ${paymentTerms}`)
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

    async selectCheckedBy(checker: string){
        await this.checkedByLookup.click()
        const rows = this.page.locator('tr');
            const nextPageBtn = this.page.getByRole('button').nth(15)

            for (let page = 1; page <= 20; page++){
                const rowCount = await rows.count()

                console.log(`Lookup page ${page}: ${rowCount} rows`)

                for (let i = 0; i < rowCount; i++){
                    const row = rows.nth(i)
                    const checkerCell = row.getByText(checker, {exact: true})

                    console.log(`Row ${i}: ${checkerCell}`);

                    if(await checkerCell.count() > 0){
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
                        `Checked By "${checker}" not found. Check logged rows and next button locator.`
                    );
                }
                await nextPageBtn.click()
            }

        throw new Error(`Stopped after 20 pages looking for ${checker}`)
    }
}

