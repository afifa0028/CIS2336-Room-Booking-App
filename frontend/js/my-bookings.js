async function renderBookings() {
    const container = document.getElementById("bookings-list");
    const bookings = await getBookings();

    if (bookings.length === 0) {
        container.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    container.innerHTML = "";

    for (let booking of bookings) {
        const item = document.createElement("div");
        item.className = "booking-item";

        const heading = document.createElement("h3");
        heading.textContent = booking.roomId;

        const club = document.createElement("p");
        club.textContent = "Club: " + booking.clubName;

        const date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + booking.startTime + " - " + booking.endTime;

        const purpose = document.createElement("p");
        purpose.textContent = "Purpose: " + booking.purpose;

        const button = document.createElement("button");
        button.className = "cancel-btn";
        button.setAttribute("data-id", booking.id);
        button.textContent = "Cancel";

        button.addEventListener("click", () => {
            handleCancelClick(booking.id);
        });

        item.appendChild(heading);
        item.appendChild(club);
        item.appendChild(date);
        item.appendChild(time);
        item.appendChild(purpose);
        item.appendChild(button);

        container.appendChild(item);
    }
}

async function handleCancelClick(bookingId) {
    await deleteBooking(bookingId);
    await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);