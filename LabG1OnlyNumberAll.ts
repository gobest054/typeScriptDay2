function doubleNumber<T extends number>(value: T): T {
  return value*2 as T
}

// ตัวอย่างทดสอบ
const a = doubleNumber(5);   // ✅ 10
// const b = doubleNumber("hi"); // ❌ error เพราะไม่ใช่ number

console.log(a)