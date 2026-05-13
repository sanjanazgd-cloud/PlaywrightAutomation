// author: SanjanaZ
const { test, expect } = require('@playwright/test');


test('Register user', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator("[href='#/auth/register']").click();
    await page.locator('#firstName').fill('Sanjana');
    await page.locator('#lastName').fill('Zagade');
    await page.locator('#userEmail').fill('sanjanazgd@gmail.com');
    await page.locator('#userMobile').fill('7798718289');
    await page.locator("[formcontrolname='occupation']").selectOption('Engineer');
    await page.locator("[formcontrolname='gender'][ value='Female']").click();
    await page.locator('#userPassword').fill('Sanjana@09');
    await page.locator('#confirmPassword').fill('Sanjana@09');
    await page.locator("[type=checkbox][formcontrolname='required']").click();
    await page.locator('[value="Register"]').click();
})

test('End to end flow from login to placeorder', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('sanjanazgd@gmail.com');
    await page.locator('#userPassword').fill('Sanjana@09');
    await page.locator('#login').click();

    await page.waitForLoadState('networkidle');
    const listOfProducts = await page.locator('.card-body');
    const count = await listOfProducts.count();
    for (let i = 0; i < count; i++) {
        if (await listOfProducts.nth(i).locator('b').textContent() === "ZARA COAT 3") {
            await listOfProducts.nth(i).locator("text= Add To Cart").click();
            break;

        }
    }
    const alert = await page.locator("text= Product Added To Cart").textContent();
    console.log(alert);
    await expect(alert.trim()).toBe('Product Added To Cart');
    await page.locator("[routerlink*='cart']").click();

    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    console.log(bool);
    expect(bool).toBeTruthy();

    await page.locator("button:has-text('Checkout')").click();
    await page.locator('div:has-text("CVV Code ") + input.txt').fill('123');
    await page.locator('div:has-text("Name on Card ") + input.txt').fill('Sanjana Zagade');
    await page.locator('[name="coupon"]').fill('rahulshettyacademy');
    await page.locator('button:has-text("Apply Coupon")').click();
    await page.locator("p:has-text('* Coupon Applied')").waitFor();
    const boolCoupon = await page.locator("p:has-text('* Coupon Applied')").isVisible();
    await expect(boolCoupon).toBeTruthy();

    await page.locator('[placeholder="Select Country"]').pressSequentially("India");
    await page.locator('.ta-results').waitFor();
    const countryOptions = await page.locator('.ta-item');
    const countCountry = await countryOptions.count();

    for (let i = 0; i < countCountry; i++) {
        if (await countryOptions.nth(i).textContent() === " India") {
            await countryOptions.nth(i).click();
            break;
        }
    }




    await page.locator('.action__submit').click();
    await page.locator("h1:has-text('Thankyou for the order.')").waitFor();
    const boolMessage = await page.locator("h1:has-text('Thankyou for the order.')").isVisible();
    await expect(boolMessage).toBeTruthy();

    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("Actual Order ID: " + orderId);

    await page.locator('button:has-text("  ORDERS")').click();

    const orderIdListFromMyOrders = page.locator("tbody tr th");

    const countOrderId = await orderIdListFromMyOrders.count();
    for (let i = 0; i < countOrderId; i++) {
        console.log("xyz");
        const currentOrderId = await orderIdListFromMyOrders.nth(i).textContent();
        console.log("Current Order ID: " + currentOrderId);
        if (orderId.includes(currentOrderId)) {
            console.log("pqr");
            //const expectedOrderId = await orderIdListFromMyOrders.nth(i).textContent();
            console.log("Expected Order ID: " + currentOrderId);
            await expect(orderId).toContain(currentOrderId);
            break;
        }
    }    

    //await page.pause();
})

