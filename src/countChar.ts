export function countChar(str: string, char: string): number {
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