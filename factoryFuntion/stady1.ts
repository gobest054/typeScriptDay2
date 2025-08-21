function createUser(name: string, age: number) {
  return {
    name,
    age,
    sayHello() {
      return `Hi, I'm ${name}, ${age} years old`;
    }
  };
}

const u1 = createUser("Alice", 20);
const u2 = createUser("Bob", 25);

console.log(u1); // { name: 'Alice', age: 20, sayHello: [Function: sayHello] }
console.log(u1.sayHello()); // 👉 "Hi, I'm Alice, 20 years old"
console.log(u2.sayHello()); // 👉 "Hi, I'm Bob, 25 years old"
