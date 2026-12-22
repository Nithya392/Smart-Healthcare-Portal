
from app.smart_features.analytics import (
    get_total_appointments,
    get_appointment_status,
    get_monthly_appointments,
    get_completion_rate,
    get_analytics_summary
)


# Sample appointment data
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


def test_total_appointments():
    assert get_total_appointments(appointments) == 5


def test_appointment_status():
    result = get_appointment_status(appointments)

    assert result["Completed"] == 3
    assert result["Pending"] == 1
    assert result["Cancelled"] == 1


def test_monthly_appointments():
    result = get_monthly_appointments(appointments)

    assert result["December 2026"] == 4
    assert result["November 2026"] == 1


def test_completion_rate():
    assert get_completion_rate(appointments) == 60.0


def test_empty_appointments():
    assert get_total_appointments([]) == 0
    assert get_completion_rate([]) == 0.0


def test_analytics_summary():
    result = get_analytics_summary(appointments)

    assert result["total_appointments"] == 5
    assert result["completion_rate"] == 60.0
    assert result["appointment_status"]["Completed"] == 3


def test_invalid_date_is_ignored():
    data = [
        {
            "status": "Completed",
            "appointment_date": "invalid-date"
        }
    ]

    result = get_monthly_appointments(data)

    assert result == {}
