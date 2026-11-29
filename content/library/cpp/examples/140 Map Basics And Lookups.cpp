/*
 * 140 Map Basics And Lookups
 * ---------------------------
 * Goal: Store sorted key-value pairs in std::map and look up keys safely with .find().
 *
 * Key Concepts:
 * - std::map<Key, Value> keeps keys sorted alphabetically/numerically in O(log n).
 * - Prefer m.find(key) != m.end() over m[key] when testing existence (m[key] inserts
 *   a default entry if the key was absent!).
 */

#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> marksMap;
    marksMap["Alice"] = 98;
    marksMap["Bob"] = 85;
    marksMap.insert({{"Charlie", 91}, {"Diana", 77}});

    std::cout << "Sorted entries (size=" << marksMap.size() << "):\n";
    for (const auto& [name, score] : marksMap) {
        std::cout << "  " << name << " -> " << score << '\n';
    }

    const std::string query = "Charlie";
    auto it = marksMap.find(query);
    if (it != marksMap.end()) {
        std::cout << "Found " << it->first << ": " << it->second << '\n';
    } else {
        std::cout << query << " not found.\n";
    }
    return 0;
}
