# Classes, constructors, and object lifetime

**Why this stage:** Begin with public and private access in `068`. Constructors initialize objects cleanly; destructors clean up when objects leave scope.

**Ready to continue when:** You can define a class, encapsulate private state, write constructors, and explain `this` and operator overloading.

## How it works

After `068 Classes Public And Private Access.cpp`, read the local [OOP study notes](../../examples/object_oriented_programming_in_c_study_notes.md) alongside your practice.

A `class` bundles data with methods. `private` members protect invariants so only public methods can modify them. Constructors run automatically when objects are created, `static` members are shared across all instances, `friend` functions can inspect private fields intentionally, and destructors run when objects leave scope.

## Study in this order

1. [068 Classes Public And Private Access.cpp](068%20Classes%20Public%20And%20Private%20Access.cpp) — Write your first class with private data and public methods.
2. [069 Class Methods And String Validation.cpp](069%20Class%20Methods%20And%20String%20Validation.cpp) — Practice encapsulation by building a BinaryString class that validates.
3. [070 Class With Array Inventory Shop.cpp](070%20Class%20With%20Array%20Inventory%20Shop.cpp) — Store parallel item IDs and prices inside a Shop class using std::vector.
4. [071 Struct As Class With Access Specifiers.cpp](071%20Struct%20As%20Class%20With%20Access%20Specifiers.cpp) — See that a C++ struct can hold member functions and private sections too.
5. [072 Local Class Inside Function.cpp](072%20Local%20Class%20Inside%20Function.cpp) — Define a class scoped locally inside a single function.
6. [073 Union With Member Functions.cpp](073%20Union%20With%20Member%20Functions.cpp) — Combine a union with member functions to inspect bytes cleanly.
7. [074 Student Marks Class Practice.cpp](074%20Student%20Marks%20Class%20Practice.cpp) — Model a Student record with encapsulation, input validation, and computation.
8. [075 Static Class Data Members.cpp](075%20Static%20Class%20Data%20Members.cpp) — Share a single counter across ALL objects of a class using 'static'.
9. [076 Static Member Function Resource Lock.cpp](076%20Static%20Member%20Function%20Resource%20Lock.cpp) — Manage a class-wide shared resource lock using static member functions.
10. [077 Array Of Objects.cpp](077%20Array%20Of%20Objects.cpp) — Store and iterate over multiple objects inside a std::vector or array.
11. [078 Passing Objects To Functions.cpp](078%20Passing%20Objects%20To%20Functions.cpp) — Pass class objects as arguments to member and helper functions.
12. [079 Friend Function Complex Addition.cpp](079%20Friend%20Function%20Complex%20Addition.cpp) — Allow a non-member function access to private class data using 'friend'.
13. [080 Friend Class And Member Functions.cpp](080%20Friend%20Class%20And%20Member%20Functions.cpp) — Grant friendship to specific methods of another class (or the whole class),.
14. [081 Friend Function Across Two Classes.cpp](081%20Friend%20Function%20Across%20Two%20Classes.cpp) — Use a single friend function to combine private members from two classes.
15. [082 Friend Function Swap Private Data.cpp](082%20Friend%20Function%20Swap%20Private%20Data.cpp) — Swap private integer members between two separate classes via references.
16. [083 Returning Objects From Class Methods.cpp](083%20Returning%20Objects%20From%20Class%20Methods.cpp) — Construct and return an object from a factory/helper method.
17. [084 Default Constructor Basics.cpp](084%20Default%20Constructor%20Basics.cpp) — Automatically initialize objects when created using a default constructor.
18. [085 Parameterized Constructor.cpp](085%20Parameterized%20Constructor.cpp) — Pass custom initial values into an object when constructing it.
19. [086 Constructor Overloading.cpp](086%20Constructor%20Overloading.cpp) — Provide multiple constructors so objects can be built with 0, 1, or 2 arguments.
20. [087 Constructors With Default Arguments.cpp](087%20Constructors%20With%20Default%20Arguments.cpp) — Simplify overloaded constructors by giving parameters default values.
21. [088 Dynamic Initialization Via Overloaded Constructors.cpp](088%20Dynamic%20Initialization%20Via%20Overloaded%20Constructors.cpp) — Select the matching constructor overload dynamically based on runtime input type.
22. [089 Copy Constructor.cpp](089%20Copy%20Constructor.cpp) — Understand when a copy constructor runs vs copy assignment (=).
23. [090 Destructors And Object Lifetime.cpp](090%20Destructors%20And%20Object%20Lifetime.cpp) — Observe constructor and destructor timing across nested { } blocks.
24. [091 Member Initializer Lists.cpp](091%20Member%20Initializer%20Lists.cpp) — Initialize class fields cleanly with ': member(val)' and learn declaration order.
25. [092 Pointers To Objects And Arrow Operator.cpp](092%20Pointers%20To%20Objects%20And%20Arrow%20Operator.cpp) — Access objects via pointers using '->' and iterate a dynamic array cleanly.
26. [093 Dynamic Array Of Objects.cpp](093%20Dynamic%20Array%20Of%20Objects.cpp) — Build a small shop list using a dynamic array of objects (and compare to std::vector).
27. [094 The This Pointer.cpp](094%20The%20This%20Pointer.cpp) — Use 'this' to refer to the current object instance and resolve parameter shadowing.
28. [095 Operator Overloading Basics.cpp](095%20Operator%20Overloading%20Basics.cpp) — Teach custom classes to work with +, -, =, and prefix ++ operators.

## How to study

1. Read one file from top to bottom and predict its output before running it.
2. Compile it with `clang++ -std=c++17 -Wall -Wextra "FILE.cpp" -o /tmp/cpp_example` and run `/tmp/cpp_example`.
3. Copy it into [`../work/`](../work/README.md), modify something small, and verify your prediction.
4. Complete the matching lesson, inline coding verification, and mixed quiz in DSA Lab.
