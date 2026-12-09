import { Page, Locator } from "@playwright/test";

export default class employeePage{
    readonly page: Page;
    readonly employeeCodeInput: Locator;
    readonly lastnameInput: Locator;
    readonly firstnameInput: Locator;
    readonly middlenameInput: Locator;
    readonly suffixDropdown: Locator;
    readonly genderOption: Locator;
    readonly emailAddressInput: Locator;
    readonly mobileNoInput: Locator;
    readonly workPhoneNoInput: Locator;
    readonly branchLookup: Locator;
    readonly departmentLookup: Locator;
    readonly positionLookup: Locator;
    readonly selectButton: Locator;
    readonly closeButton: Locator;


    constructor (page: Page){
        this.page = page;
        this.employeeCodeInput = page.getByPlaceholder("Enter employee code");
        this.lastnameInput = page.getByPlaceholder("Enter last name");
        this.firstnameInput = page.getByPlaceholder("Enter first name");
        this.middlenameInput = page.getByPlaceholder("Enter middle name");
        this.suffixDropdown = page.getByLabel("Suffix");
        this.genderOption = page.getByLabel("Gender");
        this.emailAddressInput = page.getByPlaceholder("Enter email address");
        this.mobileNoInput = page.getByLabel("Mobile No.");
        this.workPhoneNoInput = page.getByLabel("Work Phone No.");
        this.branchLookup = page.getByPlaceholder("Select branch");
        this.departmentLookup = page.getByPlaceholder("Select department");
        this.positionLookup = page.getByPlaceholder("Select position");
        this.selectButton = page.getByRole('button', { name: 'SELECT' })
        this.closeButton = page.getByRole('button', { name: 'CLOSE' })

    }

    async inputEmployeeCode (employeeCode: string | number){
        await this.employeeCodeInput.fill(employeeCode.toString())
    }

    async inputLastname (lastname: string){
        await this.lastnameInput.fill(lastname);
    }

    async inputFirstname(firstname: string){
        await this.firstnameInput.fill(firstname);
    }

    async inputMiddlename(middlename: string){
        await this.middlenameInput.fill(middlename)
    }

    async selectSuffix (suffix: string){
        await this.suffixDropdown.click();
        await this.page.$(`text${suffix}`).then(option => option?.click())
    }

    async inputEmailAddress(emailAddres: string) {
        await this.emailAddressInput.fill(emailAddres)
    }

    async inputMobileNo(moobile: number){
        await this.mobileNoInput.fill(moobile.toString())
    }

    async inputWorkPhoneNo(workPhone: number){
        await this.workPhoneNoInput.fill(workPhone.toString())
    }

    async selectBranch(branch: string): Promise<void> {
        await this.branchLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const branchCell = row.getByText(branch, {exact: true});

                    if (await branchCell.count() > 0){
                        console.log(`Branch "${branch}" found on page ${page}`)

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
            `Branch "${branch}" not found after searching ${page} pages.`
        );
    }

    async selectDepartment(department: string): Promise<void> {
        await this.departmentLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const departmentCell = row.getByText(department, {exact: true});

                    if (await departmentCell.count() > 0){
                        console.log(`Department "${department}" found on page ${page}`)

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
            `Department "${department}" not found after searching ${page} pages.`
        );
    }

    async selectPosition(position: string): Promise<void> {
        await this.positionLookup.click()
            const rows = this.page.locator('tbody tr');
            let page = 1;
            
            while (true) {
                const rowCount = await rows.count();
                
                console.log(`Lookup page ${page}: ${rowCount} rows`);

                for (let i = 0; i < rowCount; i++) {
                    const row = rows.nth(i);
                    const positionCell = row.getByText(position, {exact: true});

                    if (await positionCell.count() > 0){
                        console.log(`Position "${position}" found on page ${page}`)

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
            `Position "${position}" not found after searching ${page} pages.`
        );
    }



}