# Object-Oriented Programming (OOP) & Classes in C++: Comprehensive Study Notes

**Reference Video:** [Object Oriented Programming (OOP) in C++ Course – freeCodeCamp.org](https://www.youtube.com/watch?v=wN0x9eZLix4)  
**Course Context:** Introduction to C++ Programming (`IS115AID` / `CS115AID` / `22PL15D`) – Units I, II, & III

---

The main idea behind the Object-Oriented Programming (OOP) paradigm is to structure software around **real-world entities ("objects")** rather than around a sequence of functions and logic.

Instead of keeping data and the functions that operate on that data separate (as in Procedure-Oriented Programming), OOP **bundles data (attributes/properties) and behavior (methods/functions) together** into self-contained units called **classes**.

### Core Goals of the OOP Paradigm

* **Modeling Real-World Entities:** Programs are designed by identifying real-world objects (such as a *Car* or a *Student*) and defining both their **attributes** (e.g., color, speed, roll number, marks) and their **methods** (e.g., drive, brake, compute average).


* **Data Security & Control (Encapsulation):** Data is hidden inside an object so external code cannot accidentally corrupt or directly modify it; it can only be accessed or updated through controlled, well-defined interfaces (public member functions).


* **Managing Complexity (Abstraction):** Users of an object only interact with high-level, essential features while the complex internal implementation details are hidden behind a simple interface.


* **Code Reusability & Extensibility (Inheritance):** New classes can inherit attributes and behaviors from existing base classes, allowing developers to extend functionality and model hierarchical relationships without rewriting common code.


* **Flexibility & Unified Interfaces (Polymorphism):** Different objects can respond to the same message or function call in their own specific ways, enabling extensible systems where new object types can be added seamlessly.



### How OOP Contrasts with Procedure-Oriented Programming (POP)

| Feature | Procedure-Oriented Programming (e.g., C) | Object-Oriented Programming (e.g., C++) |
| --- | --- | --- |
| **Primary Focus** | **Functions / Procedures** (the steps to perform a task) | **Objects / Data** (the entities being modeled) |
| **Data & Functions** | Kept separate; global data moves freely between functions | Bundled together inside a single unit (a class)

 |
| **Data Security** | Less secure; global data can be altered by any function | High security via access specifiers (`private`, `protected`, `public`)

 |
| **Design Approach** | Top-down approach | Bottom-up approach |

The four pillars of Object-Oriented Programming—**Encapsulation, Abstraction, Inheritance, and Polymorphism**—work together to make C++ software modular, secure, and extensible. Below is a deep dive into how each pillar works conceptually, how C++ implements it, and how it appears in your course assessments.

---

## 1. Encapsulation (Data Hiding & Controlled Access)

### Core Concept

**Encapsulation** is the mechanism that binds together **data (member variables)** and the **code (member functions)** that manipulates it into a single unit (a `class`), keeping both safe from outside interference and misuse.

In C++, class members are **`private` by default**. By marking data members as `private` and exposing only a controlled set of `public` member functions (commonly **getters** and **setters**), a class prevents external code from putting an object into an invalid state.

### C++ Implementation Example

```cpp
#include <iostream>
#include <string>
using namespace std;

class BankAccount {
private:
    string owner;
    double balance; // Hidden from direct external modification

public:
    BankAccount(string name, double initialBalance) {
        owner = name;
        balance = (initialBalance >= 0) ? initialBalance : 0;
    }

    // Controlled setter with validation logic
    void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    // Controlled getter
    double getBalance() const {
        return balance;
    }
};

int main() {
    BankAccount acc("Aarav", 1000.0);
    // acc.balance = -5000; // Compile-time Error: 'balance' is private
    acc.deposit(500.0);
    cout << "Current Balance: " << acc.getBalance() << endl; // 1500
    return 0;
}

```

* **Exam Note:** A classic exception to strict data hiding in C++ is a **`friend` function**, which is not a member of the class but is explicitly granted access to its `private` and `protected` members (often used when comparing attributes across two separate classes).



---

## 2. Abstraction (Hiding Complexity Behind a Simple Interface)

### Core Concept

**Abstraction** is the process of **hiding unnecessary internal implementation details and showing only essential features** to the user. While encapsulation focuses on *how* data is protected inside an object, abstraction focuses on *what* an object does from the outside.

In C++, abstraction is achieved in two ways:

1. **Header Files & Access Specifiers:** Exposing simple public method signatures (`deposit()`, `sort()`) while hiding complex algorithms in private helpers or `.cpp` implementation files.
2. **Abstract Classes & Pure Virtual Functions:** Defining a generalized interface (contract) that derived classes must implement.



### Pure Virtual Functions & Abstract Classes

A **pure virtual function** has no body in the base class and is declared by assigning `= 0`. Any class containing at least one pure virtual function becomes an **abstract class**:

* **Zero instances** of an abstract class can be created directly (`Shape s;` causes a compile error).


* Derived classes **must override** all pure virtual functions, or they also become abstract.



### C++ Implementation Example (Standard Exam Pattern: `SHAPE`)

This exact problem appears repeatedly across your CIE and SEE question papers:

```cpp
#include <iostream>
using namespace std;

// Abstract Base Class
class SHAPE {
public:
    // Pure virtual functions defining the interface contract
    virtual void readDimensions() = 0;
    virtual double computeArea() = 0;
    virtual ~SHAPE() {}
};

class CIRCLE : public SHAPE {
private:
    double radius;
public:
    void readDimensions() override {
        cout << "Enter radius: ";
        cin >> radius;
    }
    double computeArea() override {
        return 3.14159 * radius * radius;
    }
};

class RECTANGLE : public SHAPE {
private:
    double length, breadth;
public:
    void readDimensions() override {
        cout << "Enter length and breadth: ";
        cin >> length >> breadth;
    }
    double computeArea() override {
        return length * breadth;
    }
};

```

---

## 3. Inheritance (Code Reusability & Hierarchies)

### Core Concept

**Inheritance** allows a new class (**derived/child/subclass**) to acquire the properties and behaviors of an existing class (**base/parent/superclass**). It models an **"is-a"** relationship (e.g., a `Circle` *is a* `Shape`, a `Developer` *is an* `Employee`), eliminating duplicate code and enabling hierarchical design.

### Base Class Access Control Modes

When deriving a class (`class Derived : <mode> Base`), the access mode controls how inherited members appear inside `Derived`:

| Base Class Member | `public` Inheritance | `protected` Inheritance | `private` Inheritance *(Default)* |
| --- | --- | --- | --- |
| **`public`** | `public` | `protected` | `private` |
| **`protected`** | `protected` | `protected` | `private` |
| **`private`** | *Not directly accessible* | *Not directly accessible* | *Not directly accessible* |

* **Key Exam Rules:**
* `private` members of a base class are never directly accessible in a derived class (they can only be accessed via inherited `public`/`protected` base methods).


* The **`protected`** specifier exists specifically so base class members remain hidden from the outside world while staying directly accessible to derived classes.


* Base class constructors execute **before** derived class constructors (and destructors execute in reverse order); arguments are passed up using a member initializer list: `Derived(int x, int y) : Base(x) { ... }`.





### Types of Inheritance in C++

1. **Single Inheritance:** One derived class inherits from one base class ($A \rightarrow B$).
2. **Multilevel Inheritance:** A class is derived from another derived class ($A \rightarrow B \rightarrow C$).


3. **Multiple Inheritance:** One derived class inherits from two or more base classes ($A, B \rightarrow C$).


4. **Hierarchical Inheritance:** Multiple derived classes inherit from a single base class ($A \rightarrow B$ and $A \rightarrow C$).
5. **Hybrid Inheritance:** A combination of two or more types above. When two paths share a common ancestor (the **Diamond Problem**), C++ uses **`virtual` base classes** (`class B : virtual public A`) so only one shared copy of the base subobject is inherited.



---

## 4. Polymorphism (One Interface, Many Forms)

### Core Concept

**Polymorphism** (Greek for *"many forms"*) allows the same function name, operator, or base-class interface to behave differently depending on the context or the underlying object type.

C++ supports two distinct categories of polymorphism:

| Feature | Compile-Time (Static) Polymorphism | Run-Time (Dynamic) Polymorphism |
| --- | --- | --- |
| **Binding Time** | Early binding (resolved by compiler before execution) | Late binding (resolved at runtime via `vtable`) |
| **Mechanisms** | **Function Overloading**, **Operator Overloading**, Templates

 | **Function Overriding** using **`virtual` functions** and base pointers/references

 |
| **Execution Speed** | Faster (direct function call) | Slight overhead (pointer indirection at runtime) |
| **Flexibility** | Fixed at compile time | Extensible at runtime without modifying existing caller code |

### A. Compile-Time Polymorphism

1. **Function Overloading:** Multiple functions share the same name within the same scope but differ in the **number or types of parameters** (return type alone cannot distinguish overloaded functions).


```cpp
int sumnum(int a, int b) { return a + b; }
int sumnum(int a, int b, int c) { return a + b + c; }

```


2. **Operator Overloading:** Giving user-defined meanings to standard C++ operators (such as `+`, `++`, `==`, or `<<`) when applied to class objects.



### B. Run-Time Polymorphism (Virtual Functions)

When a **base class pointer** points to a **derived class object** (`SHAPE* ptr = new CIRCLE();`), calling a non-virtual function executes the *base* version (based on pointer type). Marking the base function with the **`virtual`** keyword tells C++ to look up the actual object type at runtime and execute the **derived class's overridden version**.

```cpp
int main() {
    SHAPE* shapes[2];
    shapes[0] = new CIRCLE();
    shapes[1] = new RECTANGLE();

    // Dynamic dispatch: invokes the derived implementation at runtime
    for (int i = 0; i < 2; i++) {
        shapes[i]->readDimensions();
        cout << "Area = " << shapes[i]->computeArea() << endl;
    }
    return 0;
}

```

---

### How the Four Pillars Work Together

* **Encapsulation** protects an object's internal state (`radius`, `balance`).


* **Abstraction** defines clean, simplified contracts (`SHAPE::computeArea()`).


* **Inheritance** lets specialized classes (`CIRCLE`, `RECTANGLE`) reuse and extend base structures.


* **Polymorphism** lets a single loop or function operate uniformly on an array of `SHAPE*` pointers while each object executes its own specialized behavior.

## Part 1: The "Why" & "What" — OOP from First Principles

### 1. Procedural Programming vs. Object-Oriented Programming
Before writing a single `class`, it is essential to understand *why* OOP was invented.

*   **Procedural-Oriented Programming (POP)** *(e.g., C)*:
    *   **Focus:** Logic and step-by-step functions (procedures).
    *   **Data Flow:** Data is often global or passed freely between functions. Any function can accidentally modify global data.
    *   **Limitation:** As programs grow into tens of thousands of lines, tracking which function changed which variable becomes chaotic.
*   **Object-Oriented Programming (OOP)** *(e.g., C++)*:
    *   **Focus:** **Data** and real-world entities (**Objects**).
    *   **Core Idea:** Instead of keeping data in one place and functions in another, **bundle the data and the functions that operate on that data together** into a single self-contained unit.
    *   **Analogy:** Think of a **Car**. A car has **attributes/state** (speed, fuel level, color) and **behaviors/actions** (accelerate, brake, refuel). You don't manually reach into the engine to squirt fuel into the cylinders—you press the gas pedal (an interface), and the car safely handles its internal state.

---

### 2. Classes vs. Objects (The Blueprint & The House)

| Concept | Definition | Real-World Analogy | Memory Allocation |
| :--- | :--- | :--- | :--- |
| **Class** | A user-defined data type that acts as a **blueprint** or template. It defines what attributes (variables) and behaviors (functions) an entity will have. | Architectural blueprint of a house. | **No memory** is allocated when a class is merely defined. |
| **Object** | An **instance** of a class. It is a concrete entity created from the blueprint with actual values in memory. | An actual physical house built from that blueprint (you can build 10 houses from 1 blueprint). | **Memory is allocated** when an object is instantiated (`Employee emp1;`). |

#### C++ `struct` vs. `class` (Crucial Exam Distinction)
In C++, `struct` and `class` are almost identical, with **one primary difference**:
1.  **Default Access Specifier:** Members of a `struct` are **`public`** by default; members of a `class` are **`private`** by default.
2.  **Default Inheritance:** `struct` inherits **`public`ly** by default; `class` inherits **`private`ly** by default.

---

## Part 2: Anatomy of a C++ Class & Constructors

### 1. Access Specifiers (Controlling Visibility)
Access specifiers enforce security and boundaries inside your code:
*   `private`: Accessible **only** inside the same class (and by `friend` functions/classes). *Default in a `class`.*
*   `public`: Accessible from **anywhere** outside the class using the dot operator (`.`).
*   `protected`: Accessible inside the same class **and inside derived (child) classes**, but hidden from the outside world (`main()`).

```cpp
#include <iostream>
#include <string>
using namespace std;

class Employee {
private: // Hidden data (Attributes)
    string Name;
    string Company;
    int Age;

public: // Accessible interface (Behaviors)
    // Member function (Method)
    void IntroduceYourself() {
        cout << "Name - " << Name << endl;
        cout << "Company - " << Company << endl;
        cout << "Age - " << Age << endl;
    }
};
```

---

### 2. Constructors & Destructors
Whenever you create an object (`Employee emp1;`), C++ invokes a special function called a **Constructor** to initialize it.

#### Rules of a Constructor:
1.  Has the **exact same name** as the class.
2.  Has **no return type** (not even `void`).
3.  Must be placed in the `public` section (usually) so objects can be created in `main()`.
4.  **Default Constructor Trap:** If you do not write *any* constructor, the compiler provides an empty default constructor. However, **the moment you define a parameterized constructor, the compiler stops generating the default constructor!**

#### Types of Constructors:
1.  **Default Constructor:** Takes no arguments (`Employee() { ... }`).
2.  **Parameterized Constructor:** Accepts arguments to initialize member variables at creation.
3.  **Copy Constructor:** Initializes a new object using an existing object of the same class (`Employee(const Employee &obj)`).

```cpp
class Employee {
private:
    string Name;
    string Company;
    int Age;

public:
    // Parameterized Constructor
    Employee(string name, string company, int age) {
        Name = name;
        Company = company;
        Age = age;
    }

    // Destructor (Runs automatically when object goes out of scope)
    ~Employee() {
        // Used to free dynamically allocated memory or close files
    }
};

int main() {
    // Calling the parameterized constructor
    Employee employee1 = Employee("Saldina", "YT-CodeBeauty", 25);
    // Shorthand syntax:
    Employee employee2("John", "Amazon", 35);
}
```

> **Exam Tip (Single-Parameter Constructors):** A constructor taking one parameter (e.g., `Box(int s)`) can be initialized in three ways:
> 1. `Box b1(10);` (Direct initialization)
> 2. `Box b2 = Box(10);` (Explicit call)
> 3. `Box b3 = 10;` (Implicit conversion, unless marked `explicit`)

---

## Part 3: The Four Pillars of OOP (Video Walkthrough + Deep Dive)

### Pillar 1: Encapsulation
*   **Definition:** Bundling data (attributes) and methods that operate on that data into a single unit (`class`), while **restricting direct access** to the internal data (`private`).
*   **How it works:** Keep member variables `private` and expose controlled **`public` Getters and Setters** (mutators and accessors).
*   **Why it matters:** Allows you to enforce **validation rules** before modifying data.

```cpp
class Employee {
private:
    string Name;
    int Age;

public:
    // Setter with validation rule
    void setAge(int age) {
        if (age >= 18) { // Validation: prevent invalid state
            Age = age;
        }
    }

    // Getter
    int getAge() {
        return Age;
    }
};
```

---

### Pillar 2: Abstraction
*   **Definition:** Hiding complex implementation details and showing **only the essential features** (interface) to the user.
*   **Encapsulation vs. Abstraction:**
    *   *Encapsulation* is **how** you hide data (using `private` access specifiers).
    *   *Abstraction* is **designing** a clean interface so the user doesn't need to know *how* the work happens internally (e.g., pressing a smartphone's camera button vs. understanding image signal processing).
*   **How C++ achieves Abstraction:**
    1.  Header files / public methods hiding internal logic.
    2.  **Abstract Classes & Pure Virtual Functions** (Contracts).

#### Abstract Class Example (From the Video):
An **Abstract Class** is a class that contains **at least one Pure Virtual Function**.
*   You **cannot instantiate** (create objects of) an abstract class.
*   Any class inheriting from it **must** implement the pure virtual function, or it also becomes abstract.

```cpp
// Abstract Class (Acts as a contract)
class AbstractEmployee {
    // Pure Virtual Function syntax: virtual return_type func() = 0;
    virtual void AskForPromotion() = 0;
};

// Concrete Class signing the contract
class Employee : public AbstractEmployee {
private:
    string Name;
    int Age;

public:
    Employee(string name, int age) : Name(name), Age(age) {}

    // Mandatory implementation of the pure virtual function
    void AskForPromotion() override {
        if (Age > 30)
            cout << Name << " got promoted!" << endl;
        else
            cout << Name << ", sorry NO promotion for you!" << endl;
    }
};
```

---

### Pillar 3: Inheritance
*   **Definition:** The mechanism by which a **Derived Class (Child/Subclass)** acquires the properties and behaviors of a **Base Class (Parent/Superclass)**.
*   **Purpose:** Code reusability and establishing an **"IS-A" relationship** (e.g., a `Developer` *is an* `Employee`; a `Teacher` *is an* `Employee`).

#### Base Class Access Control Modes (Crucial Exam Topic)
When `class Derived : <access_mode> Base`, how do permissions transfer?

| Base Class Member | `public` Inheritance | `protected` Inheritance | `private` Inheritance |
| :--- | :--- | :--- | :--- |
| **`public`** | `public` | `protected` | `private` |
| **`protected`** | `protected` | `protected` | `private` |
| **`private`** | *Not directly accessible* | *Not directly accessible* | *Not directly accessible* |

*(Note: `private` members of a base class are inherited in memory layout, but cannot be accessed directly by the derived class—only through `public`/`protected` base methods or `friend` declarations.)*

#### Passing Parameters to Base Class Constructors (Video Example):
When a derived class is created, the **Base class constructor executes first**, followed by the **Derived class constructor** (Destructors execute in reverse order).

```cpp
class Developer : public Employee {
public:
    string FavProgrammingLanguage;

    // Passing name & age up to the Employee base constructor
    Developer(string name, string company, int age, string favLang)
        : Employee(name, company, age) {
        FavProgrammingLanguage = favLang;
    }

    void FixBug() {
        // Can access Name directly if Name is 'protected' in Employee
        cout << getName() << " fixed bug using " << FavProgrammingLanguage << endl;
    }
};
```

#### Types of Inheritance in C++:
1.  **Single Inheritance:** `A -> B`
2.  **Multilevel Inheritance:** `A -> B -> C`
3.  **Multiple Inheritance:** `A, B -> C` *(One class inherits from two base classes)*
4.  **Hierarchical Inheritance:** `A -> B` and `A -> C` *(Used in the video: `Employee` -> `Developer` and `Employee` -> `Teacher`)*
5.  **Hybrid Inheritance:** Combination of two or more types (can cause the **Diamond Problem**, solved using `virtual` base classes).

---

### Pillar 4: Polymorphism
*   **Definition:** Derived from Greek (*poly* = many, *morph* = forms). It allows a single interface (function name, operator, or base pointer) to behave differently depending on the context or object type.

#### 1. Compile-Time Polymorphism (Static / Early Binding)
Resolved by the compiler *before* the program runs:
*   **Function Overloading:** Same function name, different number or types of parameters.
*   **Operator Overloading:** Giving special meaning to operators (like `+`, `++`, `<<`) for user-defined classes.

#### 2. Run-Time Polymorphism (Dynamic / Late Binding)
Resolved *while* the program is executing using **Base Class Pointers** and **`virtual` functions**.

*   **The Rule:** A pointer of a Base class (`Employee*`) can hold the memory address of a Derived class object (`&developer` or `&teacher`).
*   **Without `virtual`:** Calling `e1->Work()` executes the **Base class** version (Static binding based on pointer type).
*   **With `virtual`:** C++ checks the actual object type pointed to at runtime (via the **vtable / vptr** mechanism) and executes the **Derived class's overridden function**.

```cpp
class Employee {
protected:
    string Name;
public:
    Employee(string name) : Name(name) {}

    // Virtual function enables Run-Time Polymorphism
    virtual void Work() {
        cout << Name << " is checking email, task backlog, performing tasks..." << endl;
    }
};

class Developer : public Employee {
public:
    Developer(string name) : Employee(name) {}
    void Work() override {
        cout << Name << " is writing C++ code." << endl;
    }
};

class Teacher : public Employee {
public:
    Teacher(string name) : Employee(name) {}
    void Work() override {
        cout << Name << " is preparing a Computer Science lesson." << endl;
    }
};

int main() {
    Developer d("Saldina");
    Teacher t("Jack");

    // Base class pointers pointing to Derived class objects
    Employee* e1 = &d;
    Employee* e2 = &t;

    // Calls Developer::Work() and Teacher::Work() dynamically!
    e1->Work();
    e2->Work();

    return 0;
}
```

---

## Part 4: Additional Essential C++ OOP Concepts (For Exam Completeness)

While the video focuses on the 4 pillars, university exams (CIE & SEE) frequently test these supporting C++ features:

1.  **`static` Data Members & Member Functions:**
    *   A `static` variable inside a class is **shared across all objects** of that class (only one copy exists in memory). Must be defined outside the class using the scope resolution operator (`int Student::count = 0;`).
    *   A `static` member function can only access `static` members and can be called without creating an object (`Student::getCount()`).
2.  **`friend` Functions:**
    *   A non-member function declared with the `friend` keyword inside a class. It is granted access to the class's `private` and `protected` members (useful for comparing two different classes or binary operator overloading).
3.  **`inline` Functions:**
    *   Functions defined inside a class body are `inline` by default. Using the `inline` keyword requests the compiler to replace the function call with the actual code at compile time to reduce function-call overhead.
4.  **Virtual Destructors:**
    *   Whenever a class has `virtual` functions, its destructor should also be `virtual` (`virtual ~Employee() {}`) so that deleting a derived object through a base pointer properly calls the derived destructor first.

---

## Part 5: Classic Exam Practice Program (Abstract Class + Pure Virtual Functions)

*Problem Statement (Frequently asked as an 8–10 mark question):*  
Create an abstract class `SHAPE` with two pure virtual functions to read dimensions and compute area. Derive `CIRCLE` and `RECTANGLE` from `SHAPE` and demonstrate runtime polymorphism.

```cpp
#include <iostream>
using namespace std;

// Abstract Base Class
class SHAPE {
protected:
    double area;
public:
    virtual void readDimensions() = 0; // Pure virtual function
    virtual void computeArea() = 0;    // Pure virtual function
    void display() {
        cout << "Computed Area = " << area << endl;
    }
    virtual ~SHAPE() {}
};

class CIRCLE : public SHAPE {
private:
    double radius;
public:
    void readDimensions() override {
        cout << "Enter radius of circle: ";
        cin >> radius;
    }
    void computeArea() override {
        area = 3.14159 * radius * radius;
    }
};

class RECTANGLE : public SHAPE {
private:
    double length, breadth;
public:
    void readDimensions() override {
        cout << "Enter length and breadth of rectangle: ";
        cin >> length >> breadth;
    }
    void computeArea() override {
        area = length * breadth;
    }
};

int main() {
    SHAPE* ptr; // Base class pointer (Cannot instantiate SHAPE directly)

    CIRCLE c;
    RECTANGLE r;

    ptr = &c;
    ptr->readDimensions();
    ptr->computeArea();
    ptr->display();

    ptr = &r;
    ptr->readDimensions();
    ptr->computeArea();
    ptr->display();

    return 0;
}
```

---

## Quick Revision Checklist
- [ ] Can I explain **why** OOP encapsulates data with functions rather than keeping them separate like C?
- [ ] Do I know the difference between a **Class** (blueprint, 0 bytes) and an **Object** (instance, allocated memory)?
- [ ] Can I write the syntax for **Encapsulation** (private attributes + public getters/setters with validation)?
- [ ] Do I remember the syntax for a **Pure Virtual Function** (`virtual void func() = 0;`) and why it makes a class **Abstract**?
- [ ] Can I trace what happens when a **Base Class Pointer** (`Base* ptr = &derivedObj;`) calls a `virtual` vs. non-`virtual` function?