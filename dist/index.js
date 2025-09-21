"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sum_1 = require("./sum");
const countChar_1 = require("./countChar");
const isPrime_1 = require("./isPrime");
console.log("Tổng:", (0, sum_1.sum)(10, 20, 30)); // 15
console.log("Số lần xuất hiện ký tự 'o' trong 'hello world':", (0, countChar_1.countChar)("hello world", "o")); // 2
console.log("17 có phải số nguyên tố không?", (0, isPrime_1.isPrime)(17)); // true
