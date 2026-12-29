
# Backend Models and Validation
## Smart Healthcare Portal

### 1. SQLAlchemy Models

1. User
2. Patient
3. Doctor
4. Department
5. Appointment
6. DoctorSchedule
7. Prescription
8. MedicalRecord
9. Notification

### 2. Validation Rules

1. Email must be valid and unique.
2. Password must be securely hashed.
3. Required fields cannot be empty.
4. Appointment date must be valid.
5. Doctor must be available before booking.
6. Duplicate bookings must be prevented.
7. Patient, doctor and admin roles must have proper access permissions.
8. Foreign keys must refer to existing records.
