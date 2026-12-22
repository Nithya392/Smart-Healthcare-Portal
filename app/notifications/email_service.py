
import os
import smtplib
from email.message import EmailMessage


def send_email(to_email, subject, body):
    """
    Sends an email notification using SMTP.
    SMTP settings must be provided through environment variables.
    """

    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_username = os.getenv("SMTP_USERNAME")
    smtp_password = os.getenv("SMTP_PASSWORD")
    sender_email = os.getenv("SMTP_FROM_EMAIL")

    if not all([smtp_host, smtp_username, smtp_password, sender_email]):
        raise ValueError("SMTP configuration is incomplete.")

    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = sender_email
    message["To"] = to_email
    message.set_content(body)

    try:
        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_username, smtp_password)
            server.send_message(message)

        return True

    except (smtplib.SMTPException, OSError) as error:
        print(f"Email sending failed: {error}")
        return False
