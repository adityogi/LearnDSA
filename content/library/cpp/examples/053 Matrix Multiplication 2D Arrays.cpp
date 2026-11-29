/*
 * 053 Matrix Multiplication 2D Arrays
 * ------------------------------------
 * Goal: Multiply an (m x n) matrix by a (p x q) matrix using 2D std::vectors.
 *
 * Key Concepts:
 * - Matrix multiplication A(m x n) * B(p x q) is valid ONLY when n == p.
 * - Result C has dimensions m x q, where C[i][j] = sum over k of A[i][k] * B[k][j].
 */

#include <iostream>
#include <vector>

using Matrix = std::vector<std::vector<int>>;

int main() {
    int m = 0, n = 0, p = 0, q = 0;
    std::cout << "Enter rows and cols of Matrix A: ";
    if (!(std::cin >> m >> n) || m <= 0 || n <= 0) return 1;

    Matrix A(m, std::vector<int>(n));
    std::cout << "Enter " << m * n << " elements for A:\n";
    for (auto& row : A)
        for (int& val : row) std::cin >> val;

    std::cout << "Enter rows and cols of Matrix B: ";
    if (!(std::cin >> p >> q) || p <= 0 || q <= 0) return 1;

    if (n != p) {
        std::cerr << "Incompatible dimensions: cols(A) must equal rows(B).\n";
        return 1;
    }

    Matrix B(p, std::vector<int>(q));
    std::cout << "Enter " << p * q << " elements for B:\n";
    for (auto& row : B)
        for (int& val : row) std::cin >> val;

    Matrix C(m, std::vector<int>(q, 0));
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < q; j++) {
            for (int k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    std::cout << "Product Matrix (" << m << "x" << q << "):\n";
    for (const auto& row : C) {
        for (int val : row) std::cout << val << ' ';
        std::cout << '\n';
    }
    return 0;
}
