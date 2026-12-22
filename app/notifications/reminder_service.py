
from app.notifications.email_service import send_email


def send_appointment_reminder(patient_email, patient_name, doctor_name, appointment_date, appointment_time):
    """
    Sends an appointment reminder to a patient.
    """

    subject = "Appointment Reminder - Smart Healthcare Portal"

    body = f"""
Hello {patient_name},

This is a reminder about your upcoming healthcare appointment.

Doctor: {doctor_name}
Date: {appointment_date}
Time: {appointment_time}

Please log in to the Smart Healthcare Portal for more details.

Thank you,
Smart Healthcare Portal Team
"""

    return send_email(
        to_email=patient_email,
        subject=subject,
        body=body
    )
