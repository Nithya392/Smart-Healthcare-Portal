
"""
Smart Healthcare Portal
Member 5 - Smart Features

Healthcare FAQ Assistant

Provides general information about portal services.
Does not provide medical diagnosis or treatment advice.
"""


# FAQ DATABASE
FAQ_DATABASE = {

    "appointment": {
        "keywords": [
            "book appointment",
            "booking appointment",
            "appointment booking",
            "appointment"
        ],
        "answer": (
            "To book an appointment, log in to your account, "
            "select a doctor, choose an available date and time, "
            "and confirm your booking."
        )
    },

    "registration": {
        "keywords": [
            "registration",
            "register",
            "sign up",
            "create account"
        ],
        "answer": (
            "To register, open the registration page, enter "
            "your required details, and submit the registration form."
        )
    },

    "login": {
        "keywords": [
            "log in",
            "login",
            "sign in",
            "password"
        ],
        "answer": (
            "To log in, open the login page and enter your "
            "registered email address and password."
        )
    },

    "doctor": {
        "keywords": [
            "specialization",
            "specialist",
            "doctors",
            "doctor"
        ],
        "answer": (
            "You can view available doctors and search for them "
            "based on their medical specialization."
        )
    },

    "cancel": {
        "keywords": [
            "cancel appointment",
            "cancellation",
            "cancel",
            "reschedule"
        ],
        "answer": (
            "To cancel an appointment, log in to your account, "
            "open your appointments section, and select the "
            "cancellation option if available."
        )
    },

    "prescription": {
        "keywords": [
            "prescription",
            "medicine record"
        ],
        "answer": (
            "You can view prescriptions provided by your doctor "
            "through the patient dashboard, if this feature is enabled."
        )
    },

    "contact": {
        "keywords": [
            "contact",
            "support",
            "assistance",
            "help"
        ],
        "answer": (
            "For additional assistance, please contact the "
            "healthcare portal administrator or support team."
        )
    }
}


def answer_question(user_question):
    """
    Finds the correct FAQ answer.

    Cancellation and rescheduling questions receive priority
    over general appointment questions.
    """

    # Validate input
    if not isinstance(user_question, str):
        return "Please enter a valid text question."

    question = user_question.lower().strip()

    if not question:
        return "Please enter a question."

    # PRIORITY 1: Cancellation and rescheduling
    cancellation_keywords = [
        "cancel",
        "cancellation",
        "reschedule"
    ]

    if any(word in question for word in cancellation_keywords):
        return FAQ_DATABASE["cancel"]["answer"]

    # PRIORITY 2: Match remaining FAQ categories
    matches = []

    for category, faq in FAQ_DATABASE.items():

        if category == "cancel":
            continue

        for keyword in faq["keywords"]:

            if keyword in question:
                matches.append(
                    (len(keyword), faq["answer"])
                )

    # Select the most specific matching keyword
    if matches:

        matches.sort(
            key=lambda item: item[0],
            reverse=True
        )

        return matches[0][1]

    # No matching question found
    return (
        "Sorry, I could not find an answer to your question. "
        "Please contact the portal support team."
    )


def get_available_faq_categories():
    """
    Returns all available FAQ categories.
    """

    return list(FAQ_DATABASE.keys())


# MAIN PROGRAM
if __name__ == "__main__":

    print("===================================")
    print(" SMART HEALTHCARE FAQ ASSISTANT")
    print("===================================")

    print("Ask a question about the healthcare portal.")
    print("Type 'exit' to close the assistant.")

    while True:

        question = input("\nYou: ")

        if question.lower().strip() == "exit":

            print(
                "Assistant: Thank you for using our portal!"
            )

            break

        response = answer_question(question)

        print("Assistant:", response)
