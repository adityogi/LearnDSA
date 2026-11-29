/*
 * 093 Dynamic Array Of Objects
 * -----------------------------
 * Goal: Build a small shop list using a dynamic array of objects (and compare to std::vector).
 *
 * Key Concepts:
 * - When incrementing a pointer across an array, save the starting pointer in a separate
 *   variable so you can both re-iterate from the beginning and call delete[] safely!
 */

#include <iostream>

class ShopItem {
    int id = 0;

public:
    double price = 0.0;
    int qty = 0;

    void setData(int x, double y, int z) {
        id = x; price = y; qty = z;
    }

    void print() const {
        std::cout << "ID=" << id << ", price=" << price << ", qty=" << qty << '\n';
    }
};

int main() {
    const int count = 2;
    ShopItem* items = new ShopItem[count];

    items[0].setData(101, 12.5, 2);
    items[1].setData(102, 8.0, 3);

    double total = 0.0;
    std::cout << "Shopping list:\n";
    for (int i = 0; i < count; i++) {
        items[i].print();
        total += items[i].qty * items[i].price;
    }
    std::cout << "Total amount = " << total << '\n';

    delete[] items;
    return 0;
}
