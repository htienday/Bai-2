"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sum = sum;
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
