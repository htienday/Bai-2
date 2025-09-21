import { sum } from "./sum";
import { countChar } from "./countChar";
import { isPrime } from "./isPrime";

console.log("Tổng:", sum(10, 20, 30)); 
console.log("Số lần xuất hiện ký tự 'o' trong 'hello world':", countChar("hello world", "o")); // 2
console.log("17 có phải số nguyên tố không?", isPrime(17)); // true
