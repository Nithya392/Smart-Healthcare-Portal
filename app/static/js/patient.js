
// =============================================
// SMARTCARE PATIENT PORTAL
// Complete Patient JavaScript
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // COMMON VALIDATION FUNCTIONS
    // =========================================

    function localDateString(date = new Date()) {
        return new Date(
            date.getTime() - date.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];
    }

    function showFeedback(messageBox, message, type) {
        messageBox.textContent = message;
        messageBox.className = "form-feedback " + type;
        messageBox.hidden = false;
    }

    function showError(messageBox, field, message) {
        field.classList.add("field-invalid");
        field.setAttribute("aria-invalid", "true");
        showFeedback(messageBox, message, "error");
        field.focus();
    }

    function clearFeedback(form, messageBox) {
        form.querySelectorAll(".field-invalid").forEach(function (field) {
            field.classList.remove("field-invalid");
            field.removeAttribute("aria-invalid");
        });

        messageBox.hidden = true;
    }

    function attachFeedbackReset(form, messageBox) {

        function resetField(event) {
            event.target.classList.remove("field-invalid");
            event.target.removeAttribute("aria-invalid");
            messageBox.hidden = true;
        }

        form.addEventListener("input", resetField);
        form.addEventListener("change", resetField);
    }

    function validEmail(field) {
        return field.value.trim() !== "" &&
               !field.validity.typeMismatch;
    }

    function passwordScore(password) {
        return [
            password.length >= 8,
            /[A-Z]/.test(password),
            /[a-z]/.test(password),
            /[0-9]/.test(password),
            /[^A-Za-z0-9\s]/.test(password)
        ].filter(Boolean).length;
    }


    // =========================================
    // 1. DOCTOR SEARCH AND FILTER
    // =========================================

    const doctorSearch =
        document.getElementById("doctorSearch");

    const specializationFilter =
        document.getElementById("specializationFilter");

    const searchDoctors =
        document.getElementById("searchDoctors");

    if (doctorSearch && specializationFilter && searchDoctors) {

        function filterDoctors() {

            const searchValue =
                doctorSearch.value.toLowerCase().trim();

            const selectedSpecialization =
                specializationFilter.value.toLowerCase();

            const doctors =
                document.querySelectorAll(".doctor-item");

            let visibleCount = 0;

            doctors.forEach(function (doctor) {

                const name =
                    (doctor.dataset.name || "").toLowerCase();

                const specialization =
                    (doctor.dataset.specialization || "").toLowerCase();

                const matchesName =
                    name.includes(searchValue);

                const matchesSpecialization =
                    !selectedSpecialization ||
                    specialization === selectedSpecialization;

                const visible =
                    matchesName && matchesSpecialization;

                doctor.style.display = visible ? "" : "none";

                if (visible) {
                    visibleCount++;
                }
            });

            const doctorCount =
                document.getElementById("doctorCount");

            const noDoctors =
                document.getElementById("noDoctors");

            if (doctorCount) {
                doctorCount.textContent =
                    visibleCount +
                    (visibleCount === 1
                        ? " Doctor Found"
                        : " Doctors Found");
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

        specializationFilter.addEventListener(
            "change",
            filterDoctors
        );

        filterDoctors();
    }


    // =========================================
    // 2. LOGIN FORM VALIDATION
    // =========================================

    const loginForm =
        document.getElementById("loginForm");

    if (loginForm) {

        const email =
            document.getElementById("loginEmail");

        const password =
            document.getElementById("loginPassword");

        const message =
            document.getElementById("loginMessage");

        const showPassword =
            document.getElementById("showLoginPassword");

        showPassword.addEventListener("change", function () {

            password.type =
                showPassword.checked ? "text" : "password";
        });

        attachFeedbackReset(loginForm, message);

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            clearFeedback(loginForm, message);

            if (!validEmail(email)) {

                showError(
                    message,
                    email,
                    "Please enter a valid email address."
                );

                return;
            }

            if (!password.value.trim()) {

                showError(
                    message,
                    password,
                    "Please enter your password."
                );

                return;
            }

            showFeedback(
                message,
                "Login details validated. Actual authentication requires backend integration.",
                "info"
            );
        });
    }


    // =========================================
    // 3. REGISTRATION FORM VALIDATION
    // =========================================

    const registrationForm =
        document.getElementById("registrationForm");

    if (registrationForm) {

        const name =
            document.getElementById("registerName");

        const email =
            document.getElementById("registerEmail");

        const phone =
            document.getElementById("registerPhone");

        const dob =
            document.getElementById("registerDob");

        const gender =
            document.getElementById("registerGender");

        const password =
            document.getElementById("password");

        const confirmPassword =
            document.getElementById("confirmPassword");

        const terms =
            document.getElementById("terms");

        const message =
            document.getElementById("registerMessage");

        const strengthBar =
            document.getElementById("passwordStrengthBar");

        const strengthText =
            document.getElementById("passwordStrength");

        const showPassword =
            document.getElementById("showRegisterPassword");

        dob.max = localDateString();

        attachFeedbackReset(registrationForm, message);

        showPassword.addEventListener("change", function () {

            const type =
                showPassword.checked ? "text" : "password";

            password.type = type;
            confirmPassword.type = type;
        });

        password.addEventListener("input", function () {

            const value = password.value;

            const score = passwordScore(value);

            strengthBar.style.width =
                value ? (score * 20) + "%" : "0%";

            if (!value) {

                strengthText.textContent =
                    "Password strength: Not entered";

                strengthBar.style.backgroundColor = "#CBD5E1";

            } else if (score <= 2) {

                strengthText.textContent =
                    "Password strength: Weak";

                strengthBar.style.backgroundColor = "#DC2626";

            } else if (score <= 4) {

                strengthText.textContent =
                    "Password strength: Moderate";

                strengthBar.style.backgroundColor = "#D97706";

            } else {

                strengthText.textContent =
                    "Password requirements met";

                strengthBar.style.backgroundColor = "#16A34A";
            }
        });

        registrationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            clearFeedback(registrationForm, message);

            if (name.value.trim().length < 2) {

                showError(
                    message,
                    name,
                    "Please enter your full name."
                );

                return;
            }

            if (!validEmail(email)) {

                showError(
                    message,
                    email,
                    "Please enter a valid email address."
                );

                return;
            }

            if (!/^[0-9]{10}$/.test(phone.value.trim())) {

                showError(
                    message,
                    phone,
                    "Please enter a valid 10-digit phone number."
                );

                return;
            }

            if (!dob.value || dob.value > localDateString()) {

                showError(
                    message,
                    dob,
                    "Please enter a valid date of birth."
                );

                return;
            }

            if (!gender.value) {

                showError(
                    message,
                    gender,
                    "Please select a gender option."
                );

                return;
            }

            if (passwordScore(password.value) !== 5) {

                showError(
                    message,
                    password,
                    "Password must contain at least 8 characters, uppercase, lowercase, a number and a special character."
                );

                return;
            }

            if (password.value !== confirmPassword.value) {

                showError(
                    message,
                    confirmPassword,
                    "Passwords do not match."
                );

                return;
            }

            if (!terms.checked) {

                showError(
                    message,
                    terms,
                    "Please select the terms agreement checkbox."
                );

                return;
            }

            showFeedback(
                message,
                "Registration details validated successfully. No account has been created. Backend integration is pending.",
                "success"
            );
        });
    }


    // =========================================
    // 4. APPOINTMENT BOOKING VALIDATION
    // =========================================

    const appointmentForm =
        document.getElementById("appointmentForm");

    if (appointmentForm) {

        const name =
            document.getElementById("patientName");

        const email =
            document.getElementById("patientEmail");

        const doctor =
            document.getElementById("doctorSelect");

        const date =
            document.getElementById("appointmentDate");

        const time =
            document.getElementById("appointmentTime");

        const message =
            document.getElementById("bookingMessage");

        date.min = localDateString();

        attachFeedbackReset(appointmentForm, message);

        function appointmentDateTime(dateValue, timeValue) {

            const match =
                timeValue.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/i);

            if (!match) {
                return null;
            }

            let hours = Number(match[1]);

            const minutes = Number(match[2]);

            const period = match[3].toUpperCase();

            if (hours < 1 || hours > 12 || minutes > 59) {
                return null;
            }

            hours = hours % 12;

            if (period === "PM") {
                hours += 12;
            }

            const [year, month, day] =
                dateValue.split("-").map(Number);

            return new Date(
                year,
                month - 1,
                day,
                hours,
                minutes,
                0
            );
        }

        appointmentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            clearFeedback(appointmentForm, message);

            if (name.value.trim().length < 2) {

                showError(
                    message,
                    name,
                    "Please enter the patient's full name."
                );

                return;
            }

            if (!validEmail(email)) {

                showError(
                    message,
                    email,
                    "Please enter a valid email address."
                );

                return;
            }

            if (!doctor.value) {

                showError(
                    message,
                    doctor,
                    "Please select a doctor."
                );

                return;
            }

            if (!date.value || date.value < localDateString()) {

                showError(
                    message,
                    date,
                    "Please select today or a future date."
                );

                return;
            }

            if (!time.value) {

                showError(
                    message,
                    time,
                    "Please select an appointment time."
                );

                return;
            }

            const selectedDateTime =
                appointmentDateTime(date.value, time.value);

            if (
                !selectedDateTime ||
                Number.isNaN(selectedDateTime.getTime()) ||
                selectedDateTime <= new Date()
            ) {

                showError(
                    message,
                    time,
                    "Please select an appointment time in the future."
                );

                return;
            }

            showFeedback(
                message,
                "Appointment request validated for " +
                doctor.value + " on " +
                date.value + " at " +
                time.value +
                ". Availability and confirmation require backend integration.",
                "success"
            );
        });
    }


    // =========================================
    // 5. PATIENT PROFILE MANAGEMENT
    // =========================================

    const profileForm =
        document.getElementById("profileForm");

    if (profileForm) {

        const nameInput =
            document.getElementById("profileName");

        const phoneInput =
            document.getElementById("profilePhone");

        const dobInput =
            document.getElementById("profileDob");

        const profileMessage =
            document.getElementById("profileMessage");

        dobInput.max = localDateString();

        function showProfileMessage(message, type) {

            profileMessage.textContent = message;

            profileMessage.className =
                "profile-message " + type;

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

            document.getElementById(
                "profileDisplayName"
            ).textContent = name;

            document.getElementById(
                "profileHeading"
            ).textContent = name;

            document.getElementById(
                "profileInitials"
            ).textContent = initials;

            document.getElementById(
                "profileLargeInitials"
            ).textContent = initials;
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

            if (dob && dob > localDateString()) {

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
    }


    // =========================================
    // 6. APPOINTMENT HISTORY MANAGEMENT
    // =========================================

    const historyList =
        document.getElementById("historyList");

    if (historyList) {

        const historySearch =
            document.getElementById("historySearch");

        const historyCount =
            document.getElementById("historyCount");

        const historyEmpty =
            document.getElementById("historyEmpty");

        const filterButtons =
            document.querySelectorAll(".history-filter");

        const clearFilters =
            document.getElementById("clearHistoryFilters");

        let activeFilter = "all";

        function demoDate(offset) {

            const date = new Date();

            date.setDate(date.getDate() + offset);

            return new Intl.DateTimeFormat("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            }).format(date);
        }

        // Fictional appointment records.
        // Replace with authenticated API data
        // during backend integration.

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

            document.getElementById(
                "historyTotal"
            ).textContent = appointments.length;

            document.getElementById(
                "historyUpcoming"
            ).textContent =
                appointments.filter(function (appointment) {
                    return appointment.category === "upcoming";
                }).length;

            document.getElementById(
                "historyCompleted"
            ).textContent =
                appointments.filter(function (appointment) {
                    return appointment.category === "completed";
                }).length;

            document.getElementById(
                "historyCancelled"
            ).textContent =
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
                createTextElement(
                    "h5",
                    "",
                    appointment.doctor
                )
            );

            info.appendChild(
                createTextElement(
                    "p",
                    "",
                    appointment.specialization
                )
            );

            info.appendChild(
                createTextElement(
                    "small",
                    "",
                    appointment.id
                )
            );

            const dateInfo = document.createElement("div");

            dateInfo.className = "history-record-date";

            dateInfo.appendChild(
                createTextElement(
                    "strong",
                    "",
                    appointment.date
                )
            );

            dateInfo.appendChild(
                createTextElement(
                    "span",
                    "",
                    appointment.time
                )
            );

            const allowedStatuses = [
                "confirmed",
                "pending",
                "completed",
                "cancelled"
            ];

            const status =
                appointment.status.toLowerCase();

            const statusClass =
                allowedStatuses.includes(status)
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

            const filteredAppointments =
                appointments.filter(function (appointment) {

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
                });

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

                button.classList.toggle(
                    "active",
                    selected
                );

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
    }

});

// =============================================
// END OF SMARTCARE PATIENT JAVASCRIPT
// =============================================
