# Inheritance and virtual functions

**Why this stage:** Learn single inheritance first, understand the diamond ambiguity problem and `virtual` base classes, then compare `111` (without virtual) with `112` (with virtual).

**Ready to continue when:** You can explain a base class, a derived class, virtual dispatch, and pure virtual interfaces.

## How it works

Inheritance lets a derived class reuse and extend a base class. Calling a method through a `Base*` pointer normally uses static (compile-time) binding unless the method is declared `virtual`, which activates dynamic runtime polymorphism. Abstract classes with `= 0` pure virtual functions define shared interfaces.

## Study in this order

1. [096 Single Inheritance Public Basics.cpp](096%20Single%20Inheritance%20Public%20Basics.cpp) — Reuse fields and behavior from a base class inside a derived class.
2. [097 Public Inheritance And Private Members.cpp](097%20Public%20Inheritance%20And%20Private%20Members.cpp) — Access private base class data indirectly through inherited public getters.
3. [098 Private Inheritance Basics.cpp](098%20Private%20Inheritance%20Basics.cpp) — Observe how ': private Base' turns Base's public interface private in Derived.
4. [099 Protected Access Specifier.cpp](099%20Protected%20Access%20Specifier.cpp) — Share fields with derived classes while still hiding them from outside callers.
5. [100 Protected Inheritance Mode.cpp](100%20Protected%20Inheritance%20Mode.cpp) — See how ': protected Base' turns Base's public methods into protected members.
6. [101 Private Inheritance Blocking Derived.cpp](101%20Private%20Inheritance%20Blocking%20Derived.cpp) — See how private inheritance stops further subclasses from accessing Base members.
7. [102 Restoring Public Access With Using.cpp](102%20Restoring%20Public%20Access%20With%20Using.cpp) — Selectively re-expose specific Base members under 'public:' when inheriting privately.
8. [103 Multilevel Inheritance Student Result.cpp](103%20Multilevel%20Inheritance%20Student%20Result.cpp) — Chain three classes together: Student -> Exam -> Result (multilevel inheritance).
9. [104 Multiple Inheritance Basics.cpp](104%20Multiple%20Inheritance%20Basics.cpp) — Combine features from two independent base classes into one derived class.
10. [105 Hybrid Calculator Multiple Inheritance.cpp](105%20Hybrid%20Calculator%20Multiple%20Inheritance.cpp) — Combine a SimpleCalculator and ScientificCalculator into a HybridCalculator.
11. [106 Inheritance Ambiguity Resolution.cpp](106%20Inheritance%20Ambiguity%20Resolution.cpp) — Resolve ambiguity when two base classes define a method with the same name.
12. [107 Diamond Problem Without Virtual Base.cpp](107%20Diamond%20Problem%20Without%20Virtual%20Base.cpp) — Understand the "Diamond Problem" when two parent classes inherit from the same base.
13. [108 Virtual Base Class Student Result.cpp](108%20Virtual%20Base%20Class%20Student%20Result.cpp) — Solve the diamond problem cleanly using 'virtual public' inheritance.
14. [109 Constructor Order In Multiple Inheritance.cpp](109%20Constructor%20Order%20In%20Multiple%20Inheritance.cpp) — Observe exact construction and destruction order across inherited classes.
15. [110 Passing Arguments To Base Constructors.cpp](110%20Passing%20Arguments%20To%20Base%20Constructors.cpp) — Forward constructor arguments from a Derived class to Base constructors.
16. [111 Base Pointers Without Virtual.cpp](111%20Base%20Pointers%20Without%20Virtual.cpp) — See static (compile-time) binding when calling a non-virtual method via Base*.
17. [112 Virtual Functions Runtime Polymorphism.cpp](112%20Virtual%20Functions%20Runtime%20Polymorphism.cpp) — Use 'virtual' and 'override' for runtime polymorphism through a Base pointer.
18. [113 Virtual Functions Via Base Reference.cpp](113%20Virtual%20Functions%20Via%20Base%20Reference.cpp) — Achieve clean runtime polymorphism using a const Base& reference parameter.
19. [114 Polymorphism Course Items Demo.cpp](114%20Polymorphism%20Course%20Items%20Demo.cpp) — Store heterogeneous derived objects together via Base pointers in a vector.
20. [115 Pure Virtual Functions And Abstract Classes.cpp](115%20Pure%20Virtual%20Functions%20And%20Abstract%20Classes.cpp) — Define an interface contract using an abstract base class (= 0).
21. [116 Pure Virtual Functions Number Bases.cpp](116%20Pure%20Virtual%20Functions%20Number%20Bases.cpp) — Display the same integer in decimal, hexadecimal, and octal via pure virtual dispatch.

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
