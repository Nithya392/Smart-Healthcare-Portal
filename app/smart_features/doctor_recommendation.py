
"""
Smart Healthcare Portal
Member 5 - Smart Features

Doctor Recommendation System

This module recommends doctors based on:
1. Medical specialization
2. Doctor availability
3. Patient's preferred consultation type
4. Doctor's experience
"""


def recommend_doctors(
    doctors,
    specialization=None,
    available_only=True,
    consultation_type=None,
    min_experience=0
):
    """
    Recommend doctors based on patient requirements.

    Parameters:
        doctors (list): List of doctor dictionaries.
        specialization (str): Required medical specialization.
        available_only (bool): Show only available doctors.
        consultation_type (str): Online or Offline consultation.
        min_experience (int): Minimum doctor experience in years.

    Returns:
        list: List of recommended doctors.
    """

    recommended = []

    for doctor in doctors:

        # 1. Filter by medical specialization
        if specialization:
            doctor_specialization = doctor.get(
                "specialization", ""
            )

            if doctor_specialization.lower() != specialization.lower():
                continue

        # 2. Filter by availability
        if available_only:
            if not doctor.get("available", False):
                continue

        # 3. Filter by consultation type
        if consultation_type:
            doctor_consultation = doctor.get(
                "consultation_type", ""
            )

            if consultation_type.lower() != doctor_consultation.lower():
                continue

        # 4. Filter by minimum experience
        experience = doctor.get("experience", 0)

        if experience < min_experience:
            continue

        recommended.append(doctor)

    # Sort doctors by experience (highest first)
    recommended.sort(
        key=lambda doctor: doctor.get("experience", 0),
        reverse=True
    )

    return recommended


def get_recommendation_message(recommended_doctors):
    """
    Generate a message based on recommendation results.
    """

    if not recommended_doctors:
        return "No matching doctors found. Please try different search criteria."

    return f"{len(recommended_doctors)} suitable doctor(s) found."


# Example data for testing the recommendation system
if __name__ == "__main__":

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

    results = recommend_doctors(
        doctors,
        specialization="Cardiology",
        available_only=True,
        min_experience=5
    )

    print("Doctor Recommendation Results")
    print("--------------------------------")

    for doctor in results:
        print(
            doctor["name"],
            "-",
            doctor["specialization"],
            "-",
            doctor["experience"],
            "years experience"
        )

    print("--------------------------------")
    print(get_recommendation_message(results))
