// SmartCare patient portal — local integration with Member 3 FastAPI.
document.addEventListener("DOMContentLoaded", async function () {
    const API_BASE = "http://127.0.0.1:8002";
    const TOKEN_KEY = "smartcare.patient.token";
    const EMAIL_KEY = "smartcare.patient.email";
    const byId = id => document.getElementById(id);
    const token = () => sessionStorage.getItem(TOKEN_KEY);
    const clearSession = () => {
        sessionStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(EMAIL_KEY);
    };
    const isPatientPage = /\/patient\//.test(location.pathname);
    function goToLogin() {
        clearSession();
        location.replace("../auth/login.html");
    }
    async function request(path, { method = "GET", body, authenticated = false } = {}) {
        const headers = { Accept: "application/json" };
        if (body !== undefined) headers["Content-Type"] = "application/json";
        if (authenticated) {
            if (!token()) { goToLogin(); throw new Error("Please log in again."); }
            headers.Authorization = "Bearer " + token();
        }
        let response;
        try {
            response = await fetch(API_BASE + path, {
                method, headers, cache: "no-store",
                ...(body !== undefined ? { body: JSON.stringify(body) } : {})
            });
        } catch {
            throw new Error("Cannot reach the backend. Check that FastAPI is running on port 8002.");
        }
        const data = await response.json().catch(() => null);
        if (!response.ok) {
            if (authenticated && (response.status === 401 || response.status === 403)) {
                goToLogin();
                throw new Error("Session expired or access denied. Please log in again.");
            }
            const detail = response.status >= 500 ? null : data?.detail;
            const message = typeof detail === "string" ? detail :
                Array.isArray(detail) ? detail.map(x => (x.loc?.at(-1) || "Field") + ": " + x.msg).join("; ") :
                "Request could not be completed (HTTP " + response.status + ").";
            throw new Error(message);
        }
        if (data === null) throw new Error("Unexpected backend response.");
        return data;
    }
    document.querySelectorAll(".logout-link").forEach(link =>
        link.addEventListener("click", clearSession));
    if (isPatientPage && !token()) { goToLogin(); return; }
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

        loginForm.addEventListener("submit", async function (event) {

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

            const submit = loginForm.querySelector("[type=submit]");
            if (submit.disabled) return;
            submit.disabled = true;
            try {
                const data = await request("/api/auth/login", {
                    method: "POST",
                    body: { email: email.value.trim(), password: password.value }
                });
                if (data.role !== "patient" || !data.token) {
                    throw new Error("This portal is for patient accounts.");
                }
                sessionStorage.setItem(TOKEN_KEY, data.token);
                sessionStorage.setItem(EMAIL_KEY, data.user?.email || email.value.trim());
                location.replace("../patient/dashboard.html");
            } catch (error) {
                clearSession();
                showFeedback(message, error.message, "error");
            } finally {
                submit.disabled = false;
            }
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

        registrationForm.addEventListener("submit", async function (event) {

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

            const username = document.getElementById("registerUsername");
            const address = document.getElementById("registerAddress");
            if (!/^[A-Za-z0-9_.-]{3,50}$/.test(username.value.trim())) {
                return showError(message, username, "Choose a username with 3–50 letters, numbers, underscores, dots or hyphens.");
            }
            if (!address.value.trim()) {
                return showError(message, address, "Please enter an address.");
            }
            const birth = dob.value.split("-").map(Number);
            const now = new Date();
            let age = now.getFullYear() - birth[0];
            if (now.getMonth()+1 < birth[1] ||
                (now.getMonth()+1 === birth[1] && now.getDate() < birth[2])) age--;
            if (!Number.isInteger(age) || age < 0 || age > 130) {
                return showError(message, dob, "Please enter a valid date of birth.");
            }
            const submit = registrationForm.querySelector("[type=submit]");
            if (submit.disabled) return;
            submit.disabled = true;
            try {
                await request("/register", {
                    method: "POST",
                    body: {
                        username: username.value.trim(), email: email.value.trim(),
                        password: password.value, full_name: name.value.trim(),
                        age, gender: gender.value, phone: phone.value.trim(),
                        address: address.value.trim()
                    }
                });
                showFeedback(message, "Account created successfully. Opening login…", "success");
                setTimeout(() => location.replace("login.html"), 1000);
                return;
            } catch (error) {
                showFeedback(message, error.message, "error");
                submit.disabled = false;
            }
        });
    }


    // Only authenticated patients may load patient pages.
    if (!isPatientPage) return;
    let patient;
    try {
        patient = await request("/api/patients/me", { authenticated: true });
        if (!Number.isInteger(Number(patient.patient_id))) throw new Error("Patient profile is unavailable.");
    } catch (error) {
        const area = byId("dashboardMessage") || byId("profileMessage") || byId("bookingMessage") || byId("noDoctors");
        if (area) {
            area.textContent = error.message;
            area.hidden = false;
        } else {
            const notice = document.createElement("p");
            notice.className = "alert alert-danger";
            notice.textContent = error.message;
            document.querySelector("main")?.prepend(notice);
        }
        return;
    }

    function initials(name) {
        return String(name || "").trim().split(/\s+/).slice(0, 2)
            .map(word => word.charAt(0).toUpperCase()).join("") || "—";
    }
    function text(id, value) {
        const el = byId(id);
        if (el) el.textContent = value == null || value === "" ? "—" : String(value);
    }
    function field(id, value) {
        const el = byId(id);
        if (el) el.value = value == null ? "" : String(value);
    }
    function element(tag, className, value) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (value != null) el.textContent = String(value);
        return el;
    }
    const email = sessionStorage.getItem(EMAIL_KEY) || "";
    const doctorLabel = doctor => doctor.full_name || doctor.doctor_name || doctor.name || "Doctor #" + doctor.doctor_id;
    const namedDoctor = doctor => doctorLabel(doctor) + " — " + (doctor.specialization || "Specialization not provided");
    function addOption(select, value, label) {
        const option = element("option", "", label);
        option.value = String(value);
        select.append(option);
    }

    if (byId("dashboardName")) {
        text("dashboardName", patient.full_name);
        text("dashboardInitials", initials(patient.full_name));
    }

    if (byId("profileForm")) {
        for (const id of ["profileDisplayName", "profileHeading"]) text(id, patient.full_name);
        for (const id of ["profileInitials", "profileLargeInitials"]) text(id, initials(patient.full_name));
        field("profileName", patient.full_name);
        field("profileEmail", email);
        field("profilePhone", patient.phone);
        field("profileAge", patient.age);
        field("profileGender", patient.gender);
        field("profileAddress", patient.address);
        byId("profileForm").addEventListener("submit", event => event.preventDefault());
    }

    if (byId("historyList")) {
        document.querySelectorAll(".history-panel button, .history-panel input").forEach(el => el.disabled = true);
        text("historyCount", "Live appointment history unavailable.");
    }

    // Actual doctor listing; do not invent attributes missing from Member 3's API.
    if (byId("doctorList")) {
        const list = byId("doctorList"), search = byId("doctorSearch");
        const filter = byId("specializationFilter"), empty = byId("noDoctors");
        const params = new URLSearchParams(location.search);
        let doctors;
        try {
            doctors = await request("/api/doctors");
            if (!Array.isArray(doctors)) throw new Error("Unexpected doctor list.");
        } catch (error) {
            text("doctorCount", "Unable to load");
            empty.textContent = error.message; empty.hidden = false;
            return;
        }
        [...new Set(doctors.map(d => d.specialization).filter(Boolean))].sort().forEach(spec =>
            addOption(filter, spec, spec));
        search.value = params.get("name") || "";
        if ([...filter.options].some(option => option.value === params.get("specialization"))) {
            filter.value = params.get("specialization");
        }
        function renderDoctors() {
            const query = search.value.trim().toLowerCase();
            const selected = filter.value;
            const matches = doctors.filter(d =>
                [doctorLabel(d), d.doctor_id, d.specialization, d.department].join(" ").toLowerCase().includes(query)
                && (!selected || d.specialization === selected));
            list.replaceChildren();
            for (const doctor of matches) {
                const column = element("div", "col-md-6 col-lg-4 doctor-item");
                const card = element("div", "doctor-card");
                card.append(element("div", "doctor-profile-icon", "⚕"),
                    element("span", "availability-tag", "Check schedule"),
                    element("h5", "", doctorLabel(doctor)),
                    element("p", "doctor-specialty", doctor.specialization || "Specialization not provided"),
                    element("p", "doctor-description", doctor.department ? "Department: " + doctor.department : "Department not provided"));
                if (doctor.phone) card.append(element("p", "doctor-description", "Phone: " + doctor.phone));
                const link = element("a", "btn book-doctor-btn", "Book Appointment");
                link.href = "appointments.html?doctor_id=" + encodeURIComponent(doctor.doctor_id);
                card.append(link); column.append(card); list.append(column);
            }
            text("doctorCount", matches.length + (matches.length === 1 ? " Doctor Found" : " Doctors Found"));
            empty.textContent = "No doctors match your search.";
            empty.hidden = matches.length !== 0;
        }
        search.addEventListener("input", renderDoctors);
        filter.addEventListener("change", renderDoctors);
        byId("searchDoctors").addEventListener("click", renderDoctors);
        renderDoctors();
    }

    if (byId("appointmentForm")) {
        const form = byId("appointmentForm"), doctor = byId("doctorSelect");
        const date = byId("appointmentDate"), time = byId("appointmentTime");
        const message = byId("bookingMessage"), submit = form.querySelector("[type=submit]");
        const reason = byId("appointmentReason");
        let busy = false, requestNumber = 0, available = new Set();
        field("patientName", patient.full_name);
        field("patientEmail", email);
        date.min = localDateString();
        function placeholder(select, label) {
            select.replaceChildren();
            addOption(select, "", label);
        }
        function updateSubmit() {
            submit.disabled = busy || !doctor.value || !date.value || !available.has(time.value);
        }
        function asTime(value) {
            const m = String(value || "").match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
            if (!m || +m[1] > 23 || +m[2] > 59 || +(m[3] || 0) > 59) return null;
            return m[1].padStart(2, "0") + ":" + m[2] + ":" + (m[3] || "00");
        }
        async function loadSlots({ preserveFeedback = false } = {}) {
            const seq = ++requestNumber;
            available = new Set();
            time.disabled = true;
            placeholder(time, "Choose doctor and date first");
            updateSubmit();
            if (!preserveFeedback) message.hidden = true;
            if (!doctor.value || !date.value || date.value < localDateString()) return;
            placeholder(time, "Loading available slots…");
            try {
                const slots = await request("/api/doctors/" + encodeURIComponent(doctor.value) + "/slots?date=" + encodeURIComponent(date.value));
                if (seq !== requestNumber) return;
                if (!Array.isArray(slots)) throw new Error("Unexpected schedule response.");
                placeholder(time, "Select time");
                for (const slot of slots) {
                    // Each backend schedule is one bookable interval. Use its start time.
                    if (String(slot.availability_status).toLowerCase() !== "available") continue;
                    const start = asTime(slot.start_time);
                    if (!start || available.has(start) || new Date(date.value + "T" + start) <= new Date()) continue;
                    available.add(start);
                    const end = asTime(slot.end_time);
                    addOption(time, start, start.slice(0,5) + (end ? " – " + end.slice(0,5) : ""));
                }
                time.disabled = available.size === 0 || busy;
                if (!available.size) {
                    placeholder(time, "No available slots");
                    if (!preserveFeedback) showFeedback(message, "No open slots for this doctor and date. Choose another date.", "info");
                }
            } catch (error) {
                if (seq !== requestNumber) return;
                placeholder(time, "Unable to load slots");
                if (!preserveFeedback) showFeedback(message, error.message, "error");
            }
            updateSubmit();
        }
        try {
            const doctors = await request("/api/doctors");
            if (!Array.isArray(doctors)) throw new Error("Unexpected doctor list.");
            placeholder(doctor, "Choose a doctor");
            for (const d of doctors) addOption(doctor, d.doctor_id, namedDoctor(d));
            if (!doctors.length) showFeedback(message, "No doctors have been added to the database.", "info");
            const requested = new URLSearchParams(location.search).get("doctor_id");
            if ([...doctor.options].some(option => option.value === requested)) doctor.value = requested;
        } catch (error) {
            placeholder(doctor, "Unable to load doctors");
            showFeedback(message, error.message, "error");
        }
        doctor.addEventListener("change", () => loadSlots());
        date.addEventListener("change", () => loadSlots());
        time.addEventListener("change", updateSubmit);
        form.addEventListener("submit", async event => {
            event.preventDefault();
            if (busy) return;
            if (!doctor.value || !date.value || !available.has(time.value)
                || new Date(date.value + "T" + time.value) <= new Date()) {
                showFeedback(message, "Choose a doctor, future date and available appointment time.", "error");
                return;
            }
            if (!reason.value.trim()) {
                showFeedback(message, "Please enter a reason for the appointment.", "error");
                reason.focus(); return;
            }
            const payload = {
                patient_id: Number(patient.patient_id), doctor_id: Number(doctor.value),
                appointment_date: date.value, appointment_time: time.value,
                reason: reason.value.trim()
            };
            busy = true; doctor.disabled = true; date.disabled = true; time.disabled = true; updateSubmit();
            try {
                const result = await request("/api/appointments", { method: "POST", authenticated: true, body: payload });
                if (!result.appointment_id) throw new Error("Booking response missing ID. Check with backend before trying again.");
                showFeedback(message, "Appointment #" + result.appointment_id + " booked. Status: " + (result.booking_status || "Pending") + ".", "success");
                reason.value = "";
            } catch (error) {
                showFeedback(message, error.message, "error");
            } finally {
                busy = false; doctor.disabled = false; date.disabled = false;
                await loadSlots({ preserveFeedback: true });
            }
        });
        updateSubmit();
    }
});
