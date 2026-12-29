
# Smart Healthcare Portal
## Initial API Specification

### 1. Authentication

- Method: POST
- Endpoint: /api/auth/login
- Purpose: Authenticate a user.

Request:
- email
- password

Response:
- message
- user details
- authentication token

### 2. Patients

- Method: GET
- Endpoint: /api/patients/me
- Purpose: Retrieve the logged-in patient's profile.

Request:
- Authentication token

Response:
- patient_id
- user_id
- date_of_birth
- gender
- phone
- address
- blood_group

### 3. Doctors

- Method: GET
- Endpoint: /api/doctors
- Purpose: List doctors and support search/filtering.

Request:
- specialization
- department_id

Response:
- doctor_id
- user_id
- department_id
- specialization
- qualification
- experience
- consultation_fee

### 4. Appointments

- Method: POST
- Endpoint: /api/appointments
- Purpose: Create an appointment request.

Request:
- patient_id
- doctor_id
- appointment_date
- appointment_time
- reason

Response:
- appointment_id
- booking_status
- message

### 5. Doctor Schedules

- Method: GET
- Endpoint: /api/doctors/{id}/slots
- Purpose: Retrieve a doctor's available appointment slots.

Request:
- doctor_id
- date

Response:
- schedule_id
- doctor_id
- available_date
- start_time
- end_time
- availability_status
