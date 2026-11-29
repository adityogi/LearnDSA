/*
 * 114 Polymorphism Course Items Demo
 * -----------------------------------
 * Goal: Store heterogeneous derived objects together via Base pointers in a vector.
 *
 * Key Concepts:
 * - std::vector<Lesson*> can hold both VideoLesson* and TextLesson* objects.
 * - Calling item->display() runs each derived class's specialized implementation.
 */

#include <iostream>
#include <string>
#include <vector>

class LessonItem {
protected:
    std::string title;
    double rating;

public:
    LessonItem(std::string t, double r) : title(std::move(t)), rating(r) {}
    virtual ~LessonItem() = default;
    virtual void display() const = 0;
};

class VideoLesson : public LessonItem {
    int minutes;

public:
    VideoLesson(std::string t, double r, int m)
        : LessonItem(std::move(t), r), minutes(m) {}

    void display() const override {
        std::cout << "[Video] " << title << " (" << rating << "/5, "
                  << minutes << " min)\n";
    }
};

class TextLesson : public LessonItem {
    int wordCount;

public:
    TextLesson(std::string t, double r, int wc)
        : LessonItem(std::move(t), r), wordCount(wc) {}

    void display() const override {
        std::cout << "[Article] " << title << " (" << rating << "/5, "
                  << wordCount << " words)\n";
    }
};

int main() {
    VideoLesson video("C++ Pointers", 4.8, 18);
    TextLesson article("STL Vectors", 4.6, 1200);

    std::vector<const LessonItem*> playlist = {&video, &article};
    for (const LessonItem* item : playlist) {
        item->display();
    }
    return 0;
}
