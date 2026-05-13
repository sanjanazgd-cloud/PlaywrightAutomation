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


test('API End to End Test', async ({ page, request }) => {

    await page.route(`**/api/events**`, async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                data: [
                    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
                    { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
                    { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
                    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
                    { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
                    { id: 6, title: 'AI & ML Expo', category: 'Conference', eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
                ],
                pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
            })
        });
    });

    //login and generate token
    const loginResponse = await request.post(`${apiURL}/auth/login`, {
        data: { email: 'sanjanazgd@gmail.com', password: 'Sanjana@09' }
    });

    await expect(loginResponse.ok()).toBeTruthy();
    const { token } = await loginResponse.json();

    console.log('Generated Token:', token);


    //create a booking for event
    const bookingResponse = await request.post(`${apiURL}/bookings`, {

        headers: { Authorization: `Bearer ${token}` },
        data: {
            eventId: 25601, //eventID
            customerName: 'User1',
            customerEmail: User1.email,
            customerPhone: '9999999999',
            quantity: 1,
        },
    });
    expect(bookingResponse.ok()).toBeTruthy();
    const bookingID = (await bookingResponse.json()).data.id;

    await login(page, User1);
    await page.pause();
    await page.goto(`${baseURL}/bookings/${bookingID}`, { waitUntil: 'networkidle' });
});
