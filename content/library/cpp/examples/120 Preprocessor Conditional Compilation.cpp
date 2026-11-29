/*
 * 120 Preprocessor Conditional Compilation
 * -----------------------------------------
 * Goal: Understand #define, #ifdef, #ifndef, #if, #undef, and built-in macros.
 *
 * Key Concepts:
 * - Preprocessor directives (#...) run BEFORE compilation begins.
 * - #ifdef / #if defined(...) selectively include or skip blocks of code.
 * - __LINE__ and __FILE__ expand to the current source line number and filename.
 * - For constants, prefer 'constexpr' over '#define' so the compiler checks types.
 */

#include <iostream>

#define MAX_LIMIT 100
#define FEATURE_ENABLED 1

int main() {
#if MAX_LIMIT > 99
    std::cout << "Compiled with MAX_LIMIT > 99 (" << MAX_LIMIT << ").\n";
#endif

#ifdef FEATURE_ENABLED
    std::cout << "Feature flag is ON.\n";
#else
    std::cout << "Feature flag is OFF.\n";
#endif

#undef FEATURE_ENABLED
#ifndef FEATURE_ENABLED
    std::cout << "After #undef, FEATURE_ENABLED is no longer defined.\n";
#endif

    std::cout << "This message is on line " << __LINE__
              << " of file: " << __FILE__ << '\n';
    return 0;
}
