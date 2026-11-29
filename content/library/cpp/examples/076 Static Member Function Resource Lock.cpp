/*
 * 076 Static Member Function Resource Lock
 * -----------------------------------------
 * Goal: Manage a class-wide shared resource lock using static member functions.
 *
 * Key Concepts:
 * - Static functions can be called WITHOUT an object: ResourceLock::acquire().
 * - They can also be called through an object: ob2.acquire().
 */

#include <iostream>

class ResourceLock {
    static bool inUse;

public:
    static bool acquire() {
        if (inUse) return false;
        inUse = true;
        return true;
    }

    void release() {
        inUse = false;
    }
};

bool ResourceLock::inUse = false;

int main() {
    ResourceLock ob1, ob2;

    if (ResourceLock::acquire()) std::cout << "ob1 acquired resource.\n";
    if (!ResourceLock::acquire()) std::cout << "ob2 denied: resource busy.\n";

    ob1.release();
    if (ob2.acquire()) std::cout << "ob2 acquired resource after release!\n";

    return 0;
}
