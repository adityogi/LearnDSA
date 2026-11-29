/*
 * 020 Logical Operators Exam Eligibility
 * ---------------------------------------
 * Goal: Combine boolean conditions using AND (&&), OR (||), and NOT (!).
 *
 * Key Concepts:
 * - && is true only when BOTH sides are true.
 * - || is true when AT LEAST ONE side is true.
 * - ! flips true to false and false to true.
 *
 * Sample Input:
 * 80 75
 *
 * Expected Output:
 * Eligible for exam: true
 * Needs academic support: false
 */

#include <iostream>

int main() {
    int marks = 0;
    int attendance = 0;

    std::cout << "Enter your marks (0-100): ";
    if (!(std::cin >> marks)) return 1;
    std::cout << "Enter your attendance percentage (0-100): ";
    if (!(std::cin >> attendance)) return 1;

    if (marks < 0 || marks > 100 || attendance < 0 || attendance > 100) {
        std::cout << "Please enter marks and attendance between 0 and 100.\n";
        return 1;
    }

    const bool hasPassingMarks = marks >= 40;
    const bool hasRequiredAttendance = attendance >= 75;
    const bool canTakeExam = hasPassingMarks && hasRequiredAttendance;
    const bool needsSupport = (marks < 40) || (attendance < 75);
    const bool attendanceMissing = !hasRequiredAttendance;

    std::cout << std::boolalpha;
    std::cout << "Passing marks (>= 40): " << hasPassingMarks << '\n';
    std::cout << "Required attendance (>= 75%): " << hasRequiredAttendance << '\n';
    std::cout << "Eligible for exam (AND): " << canTakeExam << '\n';
    std::cout << "Needs academic support (OR): " << needsSupport << '\n';
    std::cout << "Attendance requirement NOT met (NOT): " << attendanceMissing << '\n';

    return 0;
}
