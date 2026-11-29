/*
 * 073 Union With Member Functions
 * --------------------------------
 * Goal: Combine a union with member functions to inspect bytes cleanly.
 *
 * Key Concepts:
 * - Unions in C++ can have member functions.
 * - Here, unsigned short value and two-byte struct/array share the same 16 bits.
 */

#include <cstdint>
#include <iostream>

union WordBytes {
    uint16_t word;
    uint8_t bytes[2];

    void setWord(uint16_t v) { word = v; }
    void swapBytes() {
        uint8_t temp = bytes[0];
        bytes[0] = bytes[1];
        bytes[1] = temp;
    }
    void show() const {
        std::cout << "word = " << word
                  << " (bytes: " << static_cast<int>(bytes[0])
                  << ", " << static_cast<int>(bytes[1]) << ")\n";
    }
};

int main() {
    WordBytes wb{};
    wb.setWord(490); // 490 = 0x01EA
    wb.show();
    wb.swapBytes();
    wb.show();
    return 0;
}
