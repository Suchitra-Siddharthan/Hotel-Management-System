document.addEventListener("DOMContentLoaded", function () {
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let checkins = JSON.parse(localStorage.getItem("checkins")) || [];
    let history = JSON.parse(localStorage.getItem("history")) || [];

    // Register Customer
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;

            if (customers.some(c => c.email === email)) {
                alert("Customer already registered!");
                return;
            }

            customers.push({ name, email });
            localStorage.setItem("customers", JSON.stringify(customers));
            alert("Registration Successful!");
            registerForm.reset();
        });
    }

    // Book a Room
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let email = document.getElementById("bookingEmail").value;
            let roomType = document.getElementById("roomType").value;

            if (!customers.some(c => c.email === email)) {
                alert("You must be registered to book a room.");
                return;
            }

            if (bookings.some(b => b.email === email)) {
                alert("You have already booked a room.");
                return;
            }

            bookings.push({ email, roomType, status: "Booked" });
            localStorage.setItem("bookings", JSON.stringify(bookings));
            alert("Room booked successfully!");
            bookingForm.reset();
        });
    }

    // Cancel Booking
    const cancelForm = document.getElementById("cancelForm");
    if (cancelForm) {
        cancelForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let email = document.getElementById("cancelEmail").value;

            let index = bookings.findIndex(b => b.email === email);
            if (index === -1) {
                alert("No booking found for this email.");
                return;
            }

            bookings.splice(index, 1);
            localStorage.setItem("bookings", JSON.stringify(bookings));
            alert("Booking cancelled successfully!");
            cancelForm.reset();
        });
    }

    // Check-In
    const checkinForm = document.getElementById("checkinForm");
    if (checkinForm) {
        checkinForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let email = document.getElementById("checkinEmail").value;

            let booking = bookings.find(b => b.email === email);
            if (!booking) {
                alert("You must have a booking to check-in.");
                return;
            }

            if (checkins.some(c => c.email === email)) {
                alert("You are already checked in.");
                return;
            }

            checkins.push({ email, roomType: booking.roomType });
            bookings = bookings.map(b => (b.email === email ? { ...b, status: "Checked-In" } : b));

            localStorage.setItem("bookings", JSON.stringify(bookings));
            localStorage.setItem("checkins", JSON.stringify(checkins));
            alert("Checked in successfully!");
            checkinForm.reset();
        });
    }

    // Check-Out
    const checkoutForm = document.getElementById("checkoutForm");
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let email = document.getElementById("checkoutEmail").value;

            let index = checkins.findIndex(c => c.email === email);
            if (index === -1) {
                alert("You are not checked in.");
                return;
            }

            checkins.splice(index, 1);
            localStorage.setItem("checkins", JSON.stringify(checkins));

            bookings = bookings.map(b => (b.email === email ? { ...b, status: "Checked-Out" } : b));
            localStorage.setItem("bookings", JSON.stringify(bookings));

            let booking = bookings.find(b => b.email === email);
            history.push({ email, roomType: booking.roomType, status: "Checked-Out", date: new Date().toLocaleString() });
            localStorage.setItem("history", JSON.stringify(history));

            alert("Checked out successfully!");
            checkoutForm.reset();
        });
    }

    // Admin Panel
    const registeredList = document.getElementById("registeredList");
    const bookedList = document.getElementById("bookedList");
    const checkinList = document.getElementById("checkinList");
    const historyList = document.getElementById("historyList");

    if (registeredList) {
        customers.forEach(c => {
            let li = document.createElement("li");
            li.textContent = `${c.name} (${c.email})`;
            registeredList.appendChild(li);
        });
    }

    if (bookedList) {
        bookings.forEach(b => {
            let li = document.createElement("li");
            li.textContent = `${b.email} - ${b.roomType} (${b.status})`;
            bookedList.appendChild(li);
        });
    }

    if (checkinList) {
        checkins.forEach(c => {
            let li = document.createElement("li");
            li.textContent = `${c.email} - ${c.roomType}`;
            checkinList.appendChild(li);
        });
    }

    if (historyList) {
        history.forEach(h => {
            let li = document.createElement("li");
            li.textContent = `${h.email} - ${h.roomType} (${h.status} on ${h.date})`;
            historyList.appendChild(li);
        });
    }

    // Booking History Page (Displays Booked, Checked-In, and Checked-Out Customers)
    const historyRecords = document.getElementById("historyRecords");
    if (historyRecords) {
        bookings.forEach(b => {
            let li = document.createElement("li");
            li.textContent = `${b.email} - ${b.roomType} (${b.status})`;
            historyRecords.appendChild(li);
        });

        history.forEach(h => {
            let li = document.createElement("li");
            li.textContent = `${h.email} - ${h.roomType} (${h.status} on ${h.date})`;
            historyRecords.appendChild(li);
        });
    }
});
document.addEventListener("DOMContentLoaded", function () {
    let clearDataBtn = document.getElementById("clearDataBtn");

    if (clearDataBtn) {
        clearDataBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to erase all records? This action cannot be undone!")) {
                localStorage.clear(); // Clears all stored records
                alert("All records have been erased!");
                location.reload(); // Refresh the page
            }
        });
    }
});
function goHome() {
    window.location.href = "index.html"; // Redirects to the home page
}
document.addEventListener("DOMContentLoaded", function () {
    const feedbackForm = document.getElementById("feedbackForm");
    const reviewsList = document.getElementById("reviewsList");

    // Load existing reviews from localStorage
    function loadReviews() {
        reviewsList.innerHTML = "";
        let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

        reviews.forEach(review => {
            const reviewDiv = document.createElement("div");
            reviewDiv.classList.add("review");
            reviewDiv.innerHTML = `
                <strong>${review.name}</strong>
                <span>${"⭐".repeat(review.rating)}</span>
                <p>${review.comments}</p>
            `;
            reviewsList.appendChild(reviewDiv);
        });
    }

    // Submit Feedback Form
    feedbackForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const rating = document.getElementById("rating").value;
        const comments = document.getElementById("comments").value;

        if (name && comments) {
            let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
            reviews.push({ name, rating: parseInt(rating), comments });

            localStorage.setItem("reviews", JSON.stringify(reviews));

            alert("Thank you for your feedback!");
            feedbackForm.reset();
            loadReviews();
        } else {
            alert("Please fill in all fields.");
        }
    });

    // Load Reviews on Page Load
    loadReviews();
});


