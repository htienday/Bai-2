"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countChar = countChar;
function countChar(str, char) {
    if (char.length !== 1) {
        throw new Error("The character parameter must be a single character.");
    }
    let count = 0;
    for (const c of str) {
        if (c === char) {
            count++;
        }
    }
    return count;
}
