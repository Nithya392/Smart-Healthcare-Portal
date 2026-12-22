# Smart Healthcare Appointment and Patient Management Portal
# Member 5 – Software Testing Test Cases

## 1. Introduction

This document describes the test cases prepared for verifying the Smart Healthcare Portal's smart features, notifications, and application functionality.

## 2. Test Case Details

### TC001 – Doctor Recommendation by Specialization

- **Module:** Doctor Recommendation
- **Precondition:** Doctor records are available.
- **Steps:**
  1. Open the doctor recommendation feature.
  2. Enter a medical specialization.
  3. Request recommendations.
- **Expected Result:** Doctors matching the selected specialization should be recommended.
- **Actual Result:** Verified through automated test.
- **Status:** PASS

### TC002 – Doctor Availability

- **Module:** Doctor Recommendation
- **Precondition:** Doctor availability information is available.
- **Steps:**
  1. Request doctor recommendations.
  2. Apply the availability filter.
- **Expected Result:** Only available doctors should be recommended.
- **Actual Result:** Verified through automated test.
- **Status:** PASS

### TC003 – Healthcare FAQ Assistant

- **Module:** Healthcare Assistant
- **Precondition:** FAQ assistant is available.
- **Steps:**
  1. Enter a question about appointment booking.
  2. Submit the question.
- **Expected Result:** The assistant should return the relevant FAQ answer.
- **Actual Result:** Verified through automated test.
- **Status:** PASS

### TC004 – Appointment Cancellation Question

- **Module:** Healthcare Assistant
- **Precondition:** FAQ assistant is available.
- **Steps:**
  1. Enter "How can I cancel my appointment?"
  2. Submit the question.
- **Expected Result:** The assistant should return cancellation instructions.
- **Actual Result:** Cancellation instructions returned.
- **Status:** PASS

### TC005 – Invalid FAQ Input

- **Module:** Healthcare Assistant
- **Precondition:** FAQ assistant is available.
- **Steps:**
  1. Submit an unsupported question.
  2. Observe the response.
- **Expected Result:** The assistant should display a suitable fallback response.
- **Actual Result:** Verified through automated test.
- **Status:** PASS

### TC006 – Appointment Reminder

- **Module:** Notifications
- **Precondition:** Reminder function is available.
- **Steps:**
  1. Provide appointment information to the reminder function.
  2. Execute the reminder function.
- **Expected Result:** The reminder function should execute successfully.
- **Actual Result:** Verified through automated test.
- **Status:** PASS

### TC007 – Total Appointment Count

- **Module:** Analytics
- **Precondition:** Appointment data is available.
- **Steps:**
  1. Provide appointment records.
  2. Execute the total appointment function.
- **Expected Result:** The system should return the correct appointment count.
- **Actual Result:** Returned 5 appointments for the sample dataset.
- **Status:** PASS

### TC008 – Appointment Status Statistics

- **Module:** Analytics
- **Precondition:** Appointment records contain status information.
- **Steps:**
  1. Provide appointment records.
  2. Execute the appointment status function.
- **Expected Result:** The system should count completed, pending, and cancelled appointments correctly.
- **Actual Result:** Completed: 3, Pending: 1, Cancelled: 1.
- **Status:** PASS

### TC009 – Monthly Appointment Statistics

- **Module:** Analytics
- **Precondition:** Appointment records contain valid dates.
- **Steps:**
  1. Provide appointment records.
  2. Execute monthly appointment statistics.
- **Expected Result:** Appointments should be grouped by month and year.
- **Actual Result:** December 2026: 4, November 2026: 1.
- **Status:** PASS

### TC010 – Appointment Completion Rate

- **Module:** Analytics
- **Precondition:** Appointment records contain status information.
- **Steps:**
  1. Provide appointment records.
  2. Execute the completion rate function.
- **Expected Result:** The system should calculate the percentage of completed appointments correctly.
- **Actual Result:** 60%.
- **Status:** PASS

### TC011 – Empty Appointment Records

- **Module:** Analytics
- **Precondition:** No appointment records are available.
- **Steps:**
  1. Provide an empty appointment list.
  2. Execute the analytics functions.
- **Expected Result:** Total appointments should be 0 and completion rate should be 0%.
- **Actual Result:** Verified through automated test.
- **Status:** PASS

### TC012 – Invalid Appointment Date

- **Module:** Analytics
- **Precondition:** An appointment has an invalid date.
- **Steps:**
  1. Provide an appointment with an invalid date.
  2. Execute monthly statistics.
- **Expected Result:** Invalid dates should be ignored without crashing the function.
- **Actual Result:** Verified through automated test.
- **Status:** PASS

## 3. Automated Testing Summary

- Testing framework: Pytest
- Programming language: Python
- Total automated tests executed: 25
- Passed: 25
- Failed: 0

**Overall Result:** All 25 currently implemented automated tests passed.

## 4. Pending Integration and System Tests

The following tests require integration with the complete team application:

1. Frontend and backend integration.
2. Actual email delivery using configured SMTP.
3. Appointment booking with real database records.
4. Analytics using actual appointment records.
5. User authentication and authorization.
6. Responsive interface testing.

## 5. Conclusion

The automated tests confirm that the implemented doctor recommendation, healthcare FAQ assistant, appointment reminder function, and analytics modules pass their current unit tests. Further integration and system testing will be performed after the complete application is integrated.