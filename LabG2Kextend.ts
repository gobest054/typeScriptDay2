function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { id: 1, name: "Alice", active: true };

// ตัวอย่างทดสอบที่คาดหวัง
const id    = getProperty(user, "id");     // type: number
const name  = getProperty(user, "name");   // type: string
const flag  = getProperty(user, "active"); // type: boolean
// getProperty(user, "email");             // ❌ ควร error

console.log(id)
console.log(name)
console.log(flag)