/*
 * 070 Class With Array Inventory Shop
 * ------------------------------------
 * Goal: Store parallel item IDs and prices inside a Shop class using std::vector.
 *
 * Key Concepts:
 * - Replacing fixed-capacity arrays with std::vector avoids arbitrary limits.
 * - Always initialize member totals in the class (e.g., double total = 0.0;).
 */

#include <iostream>
#include <vector>

class Shop {
    std::vector<int> itemIds;
    std::vector<double> itemPrices;

public:
    void addItem(int id, double price) {
        itemIds.push_back(id);
        itemPrices.push_back(price);
    }

    void displayReceipt() const {
        double total = 0.0;
        for (size_t i = 0; i < itemIds.size(); i++) {
            std::cout << "Item #" << itemIds[i] << " -> $" << itemPrices[i] << '\n';
            total += itemPrices[i];
        }
        std::cout << "Total amount = $" << total << '\n';
    }
};

int main() {
    Shop store;
    store.addItem(101, 4.50);
    store.addItem(102, 12.00);
    store.addItem(103, 3.25);
    store.displayReceipt();
    return 0;
}
