import { test, expect } from '../../../fixtures/baseTest';

test.describe('Creation of sales order', () => {
    test('As a user, I should be able to create a new sales order', async ({ loginAs, sidebar, buttons, datepicker, creationSalesOrder, itemsTable}) => {
        await loginAs('SuperUser');
        await sidebar.navigateTo('SALES');
        await sidebar.navigateTo('SALES ORDERS');
        await buttons.newButton.click();
        await creationSalesOrder.selectCustomer('Zhi-ssling Barbeque')
        // await creationSalesOrder.selectSalesTeam('ST0001')
        await creationSalesOrder.selectSalesPerson('EMP001')
        await creationSalesOrder.selectConsignee('C001')
        await creationSalesOrder.selectOrderDestination('CSW')
        await creationSalesOrder.selectDeliveryMethod('Pickup')
        await datepicker.selectDate('Jan 10, 2027')
        await creationSalesOrder.selectPaymentTerms('PT0001')
        await creationSalesOrder.selectVATClass('Zero Rated')
        await creationSalesOrder.inputReferenceNo('MJ14514')
        await creationSalesOrder.inputRemarks('REFTTT')
        await itemsTable.selectItems(0, 'HSR-ITM-0001');
        await itemsTable.fillParticular(0, 'Particulars for Item 1');
        await itemsTable.fillQuantity(0, 10);
        await itemsTable.fillDiscount(0, 50)
        //await itemsTable.addRow();
        // Add more items as needed
    })
})