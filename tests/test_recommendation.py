
from app.smart_features.doctor_recommendation import (
    recommend_doctors,
    get_recommendation_message
)


# Sample doctor information for testing
doctors = [
    {
        "name": "Dr. Sharma",
        "specialization": "Cardiology",
        "available": True,
        "consultation_type": "Online",
        "experience": 12
    },
    {
        "name": "Dr. Priya",
        "specialization": "Cardiology",
        "available": True,
        "consultation_type": "Offline",
        "experience": 8
    },
    {
        "name": "Dr. Kumar",
        "specialization": "Neurology",
        "available": True,
        "consultation_type": "Online",
        "experience": 15
    },
    {
        "name": "Dr. Mehta",
        "specialization": "Cardiology",
        "available": False,
        "consultation_type": "Online",
        "experience": 10
    }
]


def test_recommend_doctors_by_specialization():
    result = recommend_doctors(
        doctors,
        specialization="Cardiology"
    )

    assert len(result) == 2
    assert all(
        doctor["specialization"] == "Cardiology"
        for doctor in result
    )


def test_recommend_only_available_doctors():
    result = recommend_doctors(
        doctors,
        specialization="Cardiology",
        available_only=True
    )

    assert all(doctor["available"] for doctor in result)


def test_recommend_doctors_by_experience():
    result = recommend_doctors(
        doctors,
        specialization="Cardiology",
        min_experience=10
    )

    assert len(result) == 1
    assert result[0]["name"] == "Dr. Sharma"


def test_recommend_doctors_by_consultation_type():
    result = recommend_doctors(
        doctors,
        specialization="Cardiology",
        consultation_type="Online"
    )

    assert len(result) == 1
    assert result[0]["name"] == "Dr. Sharma"


def test_no_matching_doctors():
    result = recommend_doctors(
        doctors,
        specialization="Dermatology"
    )

    assert len(result) == 0


def test_recommendation_message():
    result = get_recommendation_message(
        recommend_doctors(
            doctors,
            specialization="Cardiology"
        )
    )

    assert result == "2 suitable doctor(s) found."


def test_no_doctor_message():
    result = get_recommendation_message([])

    assert "No matching doctors found" in result
