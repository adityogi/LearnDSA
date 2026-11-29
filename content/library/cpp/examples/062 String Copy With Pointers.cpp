/*
 * 062 String Copy With Pointers
 * ------------------------------
 * Goal: Copy characters via pointers and understand why the trailing '\0' matters.
 *
 * Key Concepts:
 * - C-strings terminate at '\0'. Forgetting '*dst = '\0';' causes garbage reads!
 * - Always pass buffer capacity to avoid writing past array bounds.
 */

#include <iostream>

void copyCString(const char* src, char* dst, size_t capacity) {
    if (capacity == 0) return;
    size_t i = 0;
    while (src[i] != '\0' && i + 1 < capacity) {
        dst[i] = src[i];
        i++;
    }
    dst[i] = '\0'; // Crucial: always null-terminate the destination
}

int main() {
    const char original[] = "Hello C++";
    char copied[32];

    copyCString(original, copied, sizeof(copied));
    std::cout << "Original: " << original << '\n';
    std::cout << "Copied:   " << copied << '\n';
    return 0;
}
