# C++ Tools (Beginner Setup & Practice)

| Tool | Purpose | Platform | Link / Command |
| --- | --- | --- | --- |
| **Clang (`clang++`)** | Built-in C++17 compiler on macOS (via Xcode Command Line Tools) | macOS / Linux | `xcode-select --install` |
| **GCC (`g++`) / MinGW-w64** | Standard GNU C++ compiler (Linux default; via MSYS2 on Windows) | Windows / Linux | [MSYS2](https://www.msys2.org/) |
| **Visual Studio Code** | Lightweight editor with built-in terminal and C/C++ build tasks | All | [code.visualstudio.com](https://code.visualstudio.com/) |
| **Compiler Explorer (Godbolt)** | Run C++ snippets in the browser and compare compilers/standards | Web | [godbolt.org](https://godbolt.org/) |
| **Python Tutor (C++ Mode)** | Step through code line-by-line and visualize stack, pointers, and heap | Web | [pythontutor.com/cpp.html](https://pythontutor.com/cpp.html) |
| **cppreference** | Official C++ standard library reference | Web | [en.cppreference.com](https://en.cppreference.com/) |

> **Recommended macOS compile command:**
> ```sh
> clang++ -std=c++17 -Wall -Wextra -g file.cpp -o /tmp/program && /tmp/program
> ```
