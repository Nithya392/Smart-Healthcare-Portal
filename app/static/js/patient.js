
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
