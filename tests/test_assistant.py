
from app.smart_features.healthcare_assistant import (
    answer_question,
    get_available_faq_categories
)


def test_appointment_question():
    result = answer_question("How can I book an appointment?")
    assert "book an appointment" in result.lower()


def test_registration_question():
    result = answer_question("How can I register?")
    assert "register" in result.lower()


def test_login_question():
    result = answer_question("How can I login?")
    assert "log in" in result.lower()


def test_doctor_question():
    result = answer_question("How can I find a doctor?")
    assert "doctors" in result.lower()


def test_cancellation_question():
    result = answer_question("How can I cancel my appointment?")
    assert "cancel" in result.lower()


def test_support_question():
    result = answer_question("How can I contact support?")
    assert "support" in result.lower()


def test_empty_question():
    result = answer_question("")
    assert "enter a question" in result.lower()


def test_invalid_question():
    result = answer_question("What is the weather?")
    assert "could not find an answer" in result.lower()


def test_invalid_input_type():
    result = answer_question(None)
    assert "valid text question" in result.lower()


def test_faq_categories():
    categories = get_available_faq_categories()

    assert "appointment" in categories
    assert "registration" in categories
    assert "login" in categories
    assert len(categories) == 7
