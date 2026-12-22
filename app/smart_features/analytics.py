
"""
Smart Healthcare Portal
Member 5 - Smart Features

Healthcare Analytics Module

Provides:
1. Total appointment count
2. Appointment status statistics
3. Monthly appointment statistics
4. Appointment completion rate
5. Analytics summary
"""

from collections import Counter, defaultdict
from datetime import datetime


def get_total_appointments(appointments):
    """Calculate the total number of appointments."""
    return len(appointments)


def get_appointment_status(appointments):
    """Calculate appointments grouped by status."""

    status_counts = Counter()

    for appointment in appointments:
        status = appointment.get("status", "Unknown")
        status_counts[status] += 1

    return dict(status_counts)


def get_monthly_appointments(appointments):
    """
    Calculate monthly appointment statistics.

    Expected appointment_date format: YYYY-MM-DD
    """

    monthly_counts = defaultdict(int)

    for appointment in appointments:

        appointment_date = appointment.get("appointment_date")

        if not appointment_date:
            continue

        try:
            date = datetime.strptime(
                appointment_date, "%Y-%m-%d"
            )

            month = date.strftime("%B %Y")
            monthly_counts[month] += 1

        except ValueError:
            continue

    return dict(monthly_counts)


def get_completion_rate(appointments):
    """Calculate the percentage of completed appointments."""

    total = len(appointments)

    if total == 0:
        return 0.0

    completed = sum(
        1 for appointment in appointments
        if appointment.get("status", "").lower() == "completed"
    )

    return round((completed / total) * 100, 2)


def get_analytics_summary(appointments):
    """Generate a complete appointment analytics report."""

    return {
        "total_appointments": get_total_appointments(appointments),
        "appointment_status": get_appointment_status(appointments),
        "monthly_appointments": get_monthly_appointments(appointments),
        "completion_rate": get_completion_rate(appointments)
    }


# Sample data for testing
if __name__ == "__main__":

    appointments = [
        {
            "patient": "Patient 1",
            "doctor": "Dr. Sharma",
            "status": "Completed",
            "appointment_date": "2026-12-01"
        },
        {
            "patient": "Patient 2",
            "doctor": "Dr. Kumar",
            "status": "Pending",
            "appointment_date": "2026-12-05"
        },
        {
            "patient": "Patient 3",
            "doctor": "Dr. Priya",
            "status": "Completed",
            "appointment_date": "2026-12-10"
        },
        {
            "patient": "Patient 4",
            "doctor": "Dr. Sharma",
            "status": "Cancelled",
            "appointment_date": "2026-12-15"
        },
        {
            "patient": "Patient 5",
            "doctor": "Dr. Kumar",
            "status": "Completed",
            "appointment_date": "2026-11-20"
        }
    ]

    report = get_analytics_summary(appointments)

    print("\n====================================")
    print(" SMART HEALTHCARE ANALYTICS REPORT")
    print("====================================")

    print("Total Appointments:",
          report["total_appointments"])

    print("\nAppointment Status:")
    for status, count in report["appointment_status"].items():
        print(status, ":", count)

    print("\nMonthly Appointments:")
    for month, count in report["monthly_appointments"].items():
        print(month, ":", count)

    print("\nAppointment Completion Rate:",
          report["completion_rate"], "%")

    print("====================================")
