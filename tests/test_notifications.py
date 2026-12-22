
from unittest.mock import patch

from app.notifications.reminder_service import send_appointment_reminder


@patch("app.notifications.reminder_service.send_email")
def test_send_appointment_reminder(mock_send_email):

    mock_send_email.return_value = True

    result = send_appointment_reminder(
        patient_email="patient@example.com",
        patient_name="Test Patient",
        doctor_name="Dr. Sharma",
        appointment_date="25 December 2026",
        appointment_time="10:30 AM"
    )

    assert result is True

    mock_send_email.assert_called_once()

    print("Appointment reminder test passed!")
