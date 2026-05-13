// author: SanjanaZ
const { test, expect } = require('@playwright/test');

const baseURL = 'https://eventhub.rahulshettyacademy.com';
const apiURL = 'https://api.eventhub.rahulshettyacademy.com/api';

const User1 = { email: 'sanjanazgd@gmail.com', password: 'Sanjana@09' };
const User2 = { email: 'achintya@gmail.com', password: 'Achintya@09' };

//Login function to be used across tests
async function login(page, user) {
    // Navigate to the login page and perform login
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("#email").fill(user.email);
    await page.locator("#password").fill(user.password);
    await page.locator("#login-btn").click({ force: true });
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
    await page.goto("https://eventhub.rahulshettyacademy.com/events");
}

test("User2 should not see User1's booking", async ({ page, request }) => {

    //login with user1 and generate token
    const user1Res = await request.post(`${apiURL}/auth/login`, {

        data: { email: 'sanjanazgd@gmail.com', password: 'Sanjana@09' }

    });

    expect(user1Res.ok()).toBeTruthy();
    const { token } = await user1Res.json();

    //create a booking for user1 pass token in header and create booking fot event
    const bookingRes = await request.post(`${apiURL}/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
        data: {
            eventId: 25601, //eventID
            customerName: 'User1',
            customerEmail: User1.email,
            customerPhone: '9999999999',
            quantity: 1,
        },
    });
    expect(bookingRes.ok()).toBeTruthy();

    const bookingIDUser1 = (await bookingRes.json()).data.id;


    //Login with user2 and verify that user1's booking is not visible to user2
    await login(page, User2);
    await page.goto(`${baseURL}/bookings/${bookingIDUser1}`, { waitUntil: 'networkidle' });

    await expect(page.getByText('Access Denied')).toBeVisible();
    await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();


});