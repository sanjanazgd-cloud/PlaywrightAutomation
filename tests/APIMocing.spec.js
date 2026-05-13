// author: SanjanaZ
//Define Playwrite test and expect functions
const { test, expect } = require('@playwright/test');

//API response constants for testing
const SIX_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live',  category: 'Concert',    eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals',       category: 'Sports',     eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
    { id: 6, title: 'AI & ML Expo',    category: 'Conference',  eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};

const FOUR_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live',  category: 'Concert',    eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals',       category: 'Sports',     eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};

//Login function to be used across tests
async function login(page) {
    // Navigate to the login page and perform login
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("#email").fill("sanjanazgd@gmail.com");
    await page.locator("#password").fill("Sanjana@09");
    await page.locator("#login-btn").click({ force: true });
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
    await page.goto("https://eventhub.rahulshettyacademy.com/events");
    
}

//API mocking test for 6 event listing
test('Mock API response for event listing', async ({ page }) => {
    // Intercept the API call and mock the response with 6 events
    await page.route('**/api/events**', async (route) => {
        await route.fulfill({ 
            status: 200, 
            contentType: 'application/json', 
            body: JSON.stringify(SIX_EVENTS_RESPONSE), 
        });
    });
    // Perform login
    await login(page);

    const eventCards = page.locator('#event-card');
    // Assert that 6 event cards are displayed based on the mocked response
    await expect(await eventCards.first()).toBeVisible();
    await expect(await eventCards.count()).toBe(6);

    const bannerMsg = page.getByText(/sandbox holds up to/i);
    await expect(bannerMsg).toBeVisible();
    await expect(bannerMsg).toContainText('9 bookings');
});

//----test case 2 for 4 event listing
test('Mock API response for event listing with 4 events', async ({ page }) => {
    // Intercept the API call and mock the response with 4 events
    await page.route('**/api/events**', async (route) => {
        await route.fulfill({ 
            status: 200, 
            contentType: 'application/json', 
            body: JSON.stringify(FOUR_EVENTS_RESPONSE), 
        });
    });
    // Perform login
    await login(page);

    const eventCards = page.locator('#event-card');
    // Assert that 4 event cards are displayed based on the mocked response
    await expect(await eventCards.first()).toBeVisible();
    await expect(await eventCards.count()).toBe(4);

    const bannerMsg = page.getByText(/sandbox holds up to/i);
    await expect(bannerMsg).not.toBeVisible();
});
