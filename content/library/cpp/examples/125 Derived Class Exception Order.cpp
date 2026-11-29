/*
 * 125 Derived Class Exception Order
 * ----------------------------------
 * Goal: Learn why derived-class catch blocks MUST come BEFORE base-class catch blocks.
 *
 * Key Concepts:
 * - Exception handlers are checked top-to-bottom.
 * - Because Derived IS-A Base, putting 'catch (const Base&)' first would intercept
 *   Derived exceptions too! Always catch by const reference, most specific first.
 */

#include <iostream>
#include <string>

class BaseError {
public:
    virtual ~BaseError() = default;
    virtual std::string what() const { return "BaseError"; }
};

class NetworkError : public BaseError {
public:
    std::string what() const override { return "NetworkError (specific)"; }
};

int main() {
    try {
        throw NetworkError();
    } catch (const NetworkError& err) { // Derived class FIRST
        std::cout << "Caught specific handler: " << err.what() << '\n';
    } catch (const BaseError& err) {    // Base class SECOND
        std::cout << "Caught general handler: " << err.what() << '\n';
    }
    return 0;
}
