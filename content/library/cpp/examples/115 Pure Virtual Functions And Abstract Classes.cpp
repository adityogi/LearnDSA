/*
 * 115 Pure Virtual Functions And Abstract Classes
 * ------------------------------------------------
 * Goal: Define an interface contract using an abstract base class (= 0).
 *
 * Key Concepts:
 * - A pure virtual function ('virtual void draw() const = 0;') has no implementation
 *   and makes the class ABSTRACT—you cannot instantiate it directly.
 * - Every concrete derived class MUST override all pure virtual methods.
 */

#include <iostream>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0; // Pure virtual method
    virtual void describe() const = 0;
};

class Rectangle : public Shape {
    double width, height;

public:
    Rectangle(double w, double h) : width(w), height(h) {}
    double area() const override { return width * height; }
    void describe() const override {
        std::cout << "Rectangle (" << width << "x" << height << ") area = " << area() << '\n';
    }
};

class Circle : public Shape {
    double radius;

public:
    explicit Circle(double r) : radius(r) {}
    double area() const override { return 3.14159 * radius * radius; }
    void describe() const override {
        std::cout << "Circle (r=" << radius << ") area = " << area() << '\n';
    }
};

int main() {
    // Shape s; // Illegal: cannot instantiate abstract class Shape
    Rectangle rect(4.0, 5.0);
    Circle circ(3.0);

    const Shape* shapes[] = {&rect, &circ};
    for (const Shape* s : shapes) {
        s->describe();
    }
    return 0;
}
