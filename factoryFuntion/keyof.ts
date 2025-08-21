// interface Person {
//   name: string;
//   age: number;
//   address?: string
// }

// type PersonKeys = keyof Person

// function hasKey(obj: Person, key: keyof Person) {
//   return key in obj;
// }

// const a =  hasKey({ name: "Alice", age: 20 }, "name");    // ✅
// const b =  hasKey({ name: "Alice", age: 20 }, "address"); // ❌ แต่โค้ดไม่ฟ้อง!

// console.log(a,b)


interface Car {
  brand: string;
  year: number;
  color:string
}

type CarKeys = keyof Car; 
// 👉 "brand" | "year"

let key: CarKeys;
key = "brand"; // ✅
key = "year";  // ✅
key = "color"; // ❌ Error

