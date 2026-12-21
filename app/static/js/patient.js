document.addEventListener("DOMContentLoaded", function() {

    // Doctor search and specialization filter
    const doctorSearch = document.getElementById("doctorSearch");
    const specializationFilter = document.getElementById("specializationFilter");
    const searchDoctors = document.getElementById("searchDoctors");

    if (doctorSearch && specializationFilter && searchDoctors) {

        function filterDoctors() {
            const searchValue = doctorSearch.value.toLowerCase().trim();
            const selectedSpecialization = specializationFilter.value.toLowerCase();

            const doctors = document.querySelectorAll(".doctor-item");
            let visibleCount = 0;

            doctors.forEach(function(doctor) {
                const name = doctor.dataset.name.toLowerCase();
                const specialization = doctor.dataset.specialization.toLowerCase();

                const matchesName = name.includes(searchValue);
                const matchesSpecialization =
                    !selectedSpecialization ||
                    specialization === selectedSpecialization;

                const visible = matchesName && matchesSpecialization;

                doctor.style.display = visible ? "" : "none";

                if (visible) visibleCount++;
            
    // Appointment booking form validation
    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {
        const dateInput = document.getElementById("appointmentDate");

        // Prevent selection of past dates
        const today = new Date();
        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localToday;

        appointmentForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const doctor = document.getElementById("doctorSelect").value;
            const date = dateInput.value;
            const time = document.getElementById("appointmentTime").value;

            if (!doctor || !date || !time) {
                alert("Please complete all required appointment details.");
                return;
            }

            const message = document.getElementById("bookingMessage");

            message.textContent =
                "Your appointment request for " + doctor +
                " on " + date + " at " + time +
                " has been prepared. Database booking will be enabled after backend integration.";

            message.hidden = false;
        });
    }
});

            document.getElementById("doctorCount").textContent =
                visibleCount + (visibleCount === 1 ? " Doctor Found" : " Doctors Found");

            document.getElementById("noDoctors").hidden = visibleCount !== 0;
        }

        searchDoctors.addEventListener("click", filterDoctors);

        doctorSearch.addEventListener("input", filterDoctors);

        specializationFilter.addEventListener("change", filterDoctors);
    }


    // Your existing JavaScript code goes here


    // Registration password confirmation
    const registrationForm = document.getElementById("registrationForm");

    if (registrationForm) {
        registrationForm.addEventListener("submit", function(event) {
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                event.preventDefault();
                alert("Passwords do not match. Please try again.");
            }
        });
    }

});