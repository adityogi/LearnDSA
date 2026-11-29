# Terminal quiz game code-reading example

Read this after vectors, classes, and file input/output. `quiz_game.cpp` uses functions and shared state; `quiz_game2obj.cpp` moves quiz behavior into a class. Both read question text files from this folder, such as `C++.txt` and `GK.txt`.

Trace one question from the file to the displayed options and score. Try writing a smaller three-question quiz in your practice folder before studying the full game. The source includes Windows-style `system("cls")` screen clearing, and the bundled `.exe` files are not for macOS. If you compile the source, run it with this folder as the working directory so it can find its text files.
