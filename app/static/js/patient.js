
document.addEventListener("DOMContentLoaded", function () {

    // 1. Doctor search and specialization filter
    const doctorSearch = document.getElementById("doctorSearch");
    const specializationFilter = document.getElementById("specializationFilter");
    const searchDoctors = document.getElementById("searchDoctors");

    if (doctorSearch && specializationFilter && searchDoctors) {

        function filterDoctors() {
            const searchValue = doctorSearch.value.toLowerCase().trim();
            const selectedSpecialization = specializationFilter.value.toLowerCase();

            const doctors = document.querySelectorAll(".doctor-item");
            let visibleCount = 0;

            doctors.forEach(function (doctor) {
                const name = (doctor.dataset.name || "").toLowerCase();
                const specialization = (doctor.dataset.specialization || "").toLowerCase();

                const matchesName = name.includes(searchValue);

                const matchesSpecialization =
                    !selectedSpecialization ||
                    specialization === selectedSpecialization;

                const visible = matchesName && matchesSpecialization;

                doctor.style.display = visible ? "" : "none";

                if (visible) {
                    visibleCount++;
                }
            });

            const doctorCount = document.getElementById("doctorCount");
            const noDoctors = document.getElementById("noDoctors");

            if (doctorCount) {
                doctorCount.textContent =
                    visibleCount +
                    (visibleCount === 1 ? " Doctor Found" : " Doctors Found");
            }

            if (noDoctors) {
                noDoctors.hidden = visibleCount !== 0;
            }
        }

        searchDoctors.addEventListener("click", function (event) {
            event.preventDefault();
            filterDoctors();
        });

        doctorSearch.addEventListener("input", filterDoctors);
        specializationFilter.addEventListener("change", filterDoctors);

        filterDoctors();
    }


    // 2. Appointment booking form validation
    const appointmentForm = document.getElementById("appointmentForm");
    const dateInput = document.getElementById("appointmentDate");

    if (appointmentForm && dateInput) {

        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localToday;

        appointmentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const doctorSelect = document.getElementById("doctorSelect");
            const timeInput = document.getElementById("appointmentTime");

            if (!doctorSelect || !timeInput) {
                console.error("Appointment form fields are missing.");
                return;
            }

            const doctor = doctorSelect.value;
            const date = dateInput.value;
            const time = timeInput.value;

            if (!doctor || !date || !time) {
                alert("Please complete all required appointment details.");
                return;
            }

            if (date < localToday) {
                alert("Please select today or a future date.");
                return;
            }

            const message = document.getElementById("bookingMessage");

            if (message) {
                message.textContent =
                    "Your appointment request for " + doctor +
                    " on " + date + " at " + time +
                    " has been prepared. Database booking will be enabled after backend integration.";

                message.hidden = false;
            }
        });
    }


    // 3. Registration password confirmation
    const registrationForm = document.getElementById("registrationForm");

    if (registrationForm) {

        registrationForm.addEventListener("submit", function (event) {

            const password = document.getElementById("password");
            const confirmPassword = document.getElementById("confirmPassword");

            if (!password || !confirmPassword) {
                event.preventDefault();
                console.error("Registration password fields are missing.");
                return;
            }

            if (password.value !== confirmPassword.value) {
                event.preventDefault();
                alert("Passwords do not match. Please try again.");
                confirmPassword.focus();
            }
        });
    }

});


// =====================================
// PATIENT PROFILE MANAGEMENT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const profileForm = document.getElementById("profileForm");

    if (!profileForm) {
        return;
    }

    const nameInput = document.getElementById("profileName");
    const phoneInput = document.getElementById("profilePhone");
    const dobInput = document.getElementById("profileDob");
    const profileMessage = document.getElementById("profileMessage");

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dobInput.max = localToday;

    function showProfileMessage(message, type) {

        profileMessage.textContent = message;
        profileMessage.className = "profile-message " + type;
        profileMessage.hidden = false;
    }

    function updateProfileDisplay(name) {

        const initials = name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(function (word) {
                return word.charAt(0).toUpperCase();
            })
            .join("");

        document.getElementById("profileDisplayName").textContent = name;

        document.getElementById("profileHeading").textContent = name;

        document.getElementById("profileInitials").textContent = initials;

        document.getElementById("profileLargeInitials").textContent = initials;
    }

    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const dob = dobInput.value;

        if (name.length < 2) {

            showProfileMessage(
                "Please enter a valid full name.",
                "error"
            );

            nameInput.focus();
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {

            showProfileMessage(
                "Please enter a valid 10-digit phone number.",
                "error"
            );

            phoneInput.focus();
            return;
        }

        if (dob && dob > localToday) {

            showProfileMessage(
                "Date of birth cannot be in the future.",
                "error"
            );

            dobInput.focus();
            return;
        }

        nameInput.value = name;

        updateProfileDisplay(name);

        showProfileMessage(
            "Profile updated for this preview. Permanent saving requires backend integration.",
            "success"
        );
    });

    profileForm.addEventListener("input", function () {
        profileMessage.hidden = true;
    });

    profileForm.addEventListener("reset", function () {

        setTimeout(function () {

            updateProfileDisplay(nameInput.value);

            profileMessage.hidden = true;

        }, 0);
    });

});


// =====================================
// APPOINTMENT HISTORY MANAGEMENT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const historyList = document.getElementById("historyList");

    if (!historyList) {
        return;
    }

    const historySearch = document.getElementById("historySearch");
    const historyCount = document.getElementById("historyCount");
    const historyEmpty = document.getElementById("historyEmpty");

    const filterButtons = document.querySelectorAll(".history-filter");

    const clearFilters = document.getElementById("clearHistoryFilters");

    let activeFilter = "all";

    // Generate demonstration dates relative to today.
    function demoDate(offset) {

        const date = new Date();

        date.setDate(date.getDate() + offset);

        return new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(date);
    }

    // Fictional records for frontend testing only.
    // Replace with authenticated backend API data during integration.

    const appointments = [
        {
            id: "APT-1001",
            doctor: "Dr. Sharma",
            specialization: "Cardiology",
            date: demoDate(3),
            time: "10:00 AM",
            status: "Confirmed",
            category: "upcoming"
        },
        {
            id: "APT-1002",
            doctor: "Dr. Priya",
            specialization: "Dermatology",
            date: demoDate(5),
            time: "11:30 AM",
            status: "Pending",
            category: "upcoming"
        },
        {
            id: "APT-1003",
            doctor: "Dr. Kumar",
            specialization: "General Medicine",
            date: demoDate(-5),
            time: "09:00 AM",
            status: "Completed",
            category: "completed"
        },
        {
            id: "APT-1004",
            doctor: "Dr. Rao",
            specialization: "Neurology",
            date: demoDate(-7),
            time: "02:00 PM",
            status: "Cancelled",
            category: "cancelled"
        }
    ];

    function updateStatistics() {

        document.getElementById("historyTotal").textContent =
            appointments.length;

        document.getElementById("historyUpcoming").textContent =
            appointments.filter(function (appointment) {
                return appointment.category === "upcoming";
            }).length;

        document.getElementById("historyCompleted").textContent =
            appointments.filter(function (appointment) {
                return appointment.category === "completed";
            }).length;

        document.getElementById("historyCancelled").textContent =
            appointments.filter(function (appointment) {
                return appointment.category === "cancelled";
            }).length;
    }

    function createTextElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        element.textContent = text;

        return element;
    }

    function createAppointmentCard(appointment) {

        const card = document.createElement("article");

        card.className = "history-record";

        const avatar = createTextElement(
            "div",
            "history-doctor-avatar",
            "\u2695"
        );

        avatar.setAttribute("aria-hidden", "true");

        const info = document.createElement("div");

        info.className = "history-record-info";

        info.appendChild(
            createTextElement("h5", "", appointment.doctor)
        );

        info.appendChild(
            createTextElement("p", "", appointment.specialization)
        );

        info.appendChild(
            createTextElement("small", "", appointment.id)
        );

        const dateInfo = document.createElement("div");

        dateInfo.className = "history-record-date";

        dateInfo.appendChild(
            createTextElement("strong", "", appointment.date)
        );

        dateInfo.appendChild(
            createTextElement("span", "", appointment.time)
        );

        const allowedStatuses = [
            "confirmed",
            "pending",
            "completed",
            "cancelled"
        ];

        const status = appointment.status.toLowerCase();

        const statusClass = allowedStatuses.includes(status)
            ? status
            : "";

        const badge = createTextElement(
            "span",
            "status-badge " + statusClass,
            appointment.status
        );

        card.appendChild(avatar);
        card.appendChild(info);
        card.appendChild(dateInfo);
        card.appendChild(badge);

        return card;
    }

    function renderAppointments() {

        const searchValue = historySearch.value
            .trim()
            .toLowerCase();

        const filteredAppointments = appointments.filter(
            function (appointment) {

                const matchesFilter =
                    activeFilter === "all" ||
                    appointment.category === activeFilter;

                const searchableText = [
                    appointment.id,
                    appointment.doctor,
                    appointment.specialization,
                    appointment.status
                ].join(" ").toLowerCase();

                const matchesSearch =
                    searchableText.includes(searchValue);

                return matchesFilter && matchesSearch;
            }
        );

        historyList.replaceChildren();

        filteredAppointments.forEach(function (appointment) {

            historyList.appendChild(
                createAppointmentCard(appointment)
            );
        });

        historyCount.textContent =
            filteredAppointments.length +
            (filteredAppointments.length === 1
                ? " appointment found"
                : " appointments found");

        historyEmpty.hidden =
            filteredAppointments.length !== 0;
    }

    function selectFilter(filter) {

        activeFilter = filter;

        filterButtons.forEach(function (button) {

            const selected =
                button.dataset.filter === filter;

            button.classList.toggle("active", selected);

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );
        });

        renderAppointments();
    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectFilter(button.dataset.filter);
        });
    });

    historySearch.addEventListener(
        "input",
        renderAppointments
    );

    clearFilters.addEventListener("click", function () {

        historySearch.value = "";

        selectFilter("all");
    });

    updateStatistics();
    renderAppointments();

});
