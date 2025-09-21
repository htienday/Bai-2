# My TypeScript Project

This project contains a collection of utility functions written in TypeScript. Below are the details of each function included in the project.

## Functions

### 1. `sum`

- **File:** `src/sum.ts`
- **Description:** This function takes a variable number of numeric parameters and returns their sum.
- **Usage:**
  ```typescript
  import { sum } from './sum';

  const total = sum(1, 2, 3, 4); // total will be 10
  ```

### 2. `countChar`

- **File:** `src/countChar.ts`
- **Description:** This function takes a string and a character as parameters and returns the number of occurrences of the specified character in the string.
- **Usage:**
  ```typescript
  import { countChar } from './countChar';

  const count = countChar('hello world', 'o'); // count will be 2
  ```

### 3. `isPrime`

- **File:** `src/isPrime.ts`
- **Description:** This function takes a number as a parameter and returns a boolean indicating whether the number is a prime number.
- **Usage:**
  ```typescript
  import { isPrime } from './isPrime';

  const result = isPrime(7); // result will be true
  ```

## Installation

To install the necessary dependencies, run:

```
npm install
```

## Build

To compile the TypeScript files to JavaScript, use the following command:

```
npm run build
```

This will generate the corresponding JavaScript files in the output directory specified in the `tsconfig.json` file.