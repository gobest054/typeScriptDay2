function wrapInArray<T>(value: T): T[]{
    return [value]
}

const a = wrapInArray("hello"); // a: string[]
const b = wrapInArray(42);      // b: number[]

console.log(a)
console.log(b)
