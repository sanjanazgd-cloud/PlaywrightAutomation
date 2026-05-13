// author: SanjanaZ
const { test, expect } = require('@playwright/test');

async function login(page) {
    // Navigate to the login page and perform login
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("#email").fill("sanjanazgd@gmail.com");
    await page.locator("#password").fill("Sanjana@09");
    await page.locator("#login-btn").click({ force: true });
}

async function cancelBooking(page, bookingReference) {
    await page.locator("#nav-bookings").click();
    const allBookingCards = page.locator("#booking-card");
    await allBookingCards.first().waitFor();
    const bookingCount = await allBookingCards.count();
    console.log("Total bookings: " + bookingCount); 
    for (let j = 0; j < bookingCount; j++) {
        if (await allBookingCards.nth(j).locator(".booking-ref").textContent() === bookingReference) {
            await allBookingCards.nth(j).locator("#cancel-booking-btn").click();
            await page.locator("button:has-text('Yes, cancel it')").click();
            break;
        }   
    }
}

test('Login', async ({ page }) => {
    // Perform login and verify that the home page is visible
    await login(page);

    //Assert home page to title is visible
    const homePage = page.locator("h1:has-text('Discover & Book')");
    await expect(homePage).toBeVisible();
})

test('Create a new event', async ({ page }) => {
    // Perform login
    await login(page);

    // Click on events page
    await page.locator("#nav-events").click();

    // Click on create event button
    await page.locator("[href='/admin/events'] button").click();

    // Fill in the event details and submit the form
    await page.locator("#event-title-input").fill("Sanjana's Birthday Bash "+Date.now());
    await page.locator("[placeholder='Describe the event…']").fill("Join us for a fun-filled birthday celebration with music, food, and games!");
    await page.locator("#category").selectOption("Concert");
    await page.locator("#city").fill("Pune");
    await page.locator("#venue").fill("The Grand Ballroom");
    await page.locator("[id='event-date-&-time']").fill("2026-06-09T18:00");
    await page.locator("[id='price-($)']").fill("50");
    await page.locator("#total-seats").fill("50");
    await page.locator("[type='submit']").click();

})

test('Find event card and capture seat', async ({ page }) => {
    // Perform login
    await login(page);
    // Click on events page
    await page.locator("#nav-events").click();

    //Get all the events and find the event card with title "Sanjana's Birthday Bash"
    const allEvents = page.locator("#event-card");
    await allEvents.first().waitFor();
    const count = await allEvents.count();
    console.log("Total events: " + count);

    let seatsBeforeBooking;
    for (let i = 0; i < count; i++) {
        const eventTitle = await allEvents.nth(i).locator("h3").textContent();
        console.log(eventTitle);
        if (eventTitle.trim() === "Sanjana's Birthday Bash") {

            await expect(await allEvents.nth(i).locator("h3").textContent()).toBe("Sanjana's Birthday Bash");

            seatsBeforeBooking = await allEvents.locator(".text-emerald-600").nth(i).textContent();
            console.log("Seats before booking: " + parseInt(seatsBeforeBooking, 10));

            await allEvents.nth(i).locator("#book-now-btn").click();
            break;
        }
    }
    const ticketCount = await page.locator("#ticket-count").textContent();
    expect(ticketCount.trim()).toBe("1");

    await page.locator("#customerName").fill("Sanjana Zagade");
    await page.locator("#customer-email").fill("sanjanazgd@gmail.com");
    await page.locator("#phone").fill("7765432109");
    await page.locator("#confirm-booking").click();

    await page.locator(".booking-ref").waitFor();
    const bookingReference = await page.locator(".booking-ref").textContent();
    console.log("Booking Reference: " + bookingReference);
    await expect(bookingReference).toBeTruthy();

    await page.locator("#nav-bookings").click();
    const allBookingCards = page.locator("#booking-card");

    await allBookingCards.first().waitFor();
    const bookingCount = await allBookingCards.count();
    console.log("Total bookings: " + bookingCount);
    for (let j = 0; j < bookingCount; j++) {
        if (await allBookingCards.nth(j).locator(".booking-ref").textContent() === bookingReference) {
            const bookedEventTitle = await allBookingCards.nth(j).locator("h3").textContent();  
            await expect(bookedEventTitle.trim()).toBe("Sanjana's Birthday Bash");
            break;
        }
    }


//verify reduction in booking seats count after booking
await page.locator("#nav-events").click();
await allEvents.first().waitFor();

 for (let i = 0; i < count; i++) {

        const eventTitle = await allEvents.nth(i).locator("h3").textContent();
        console.log(eventTitle);

        if (eventTitle.trim() === "Sanjana's Birthday Bash") {
          
            const seatsAfterBooking = await allEvents.locator(".text-emerald-600").nth(i).textContent();
            console.log("Seats after booking: " + parseInt(seatsAfterBooking, 10));
            console.log("Seats before booking: " + parseInt(seatsBeforeBooking, 10));
            expect(parseInt(seatsAfterBooking, 10)).toBe(parseInt(seatsBeforeBooking, 10) - 1);
            break;
        }
    }   

    //clean up - cancel the booking
    await cancelBooking(page, bookingReference);
})

