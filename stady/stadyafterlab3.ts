// class Dog {
//     bark() {
//         console.log("Woof!")
//     }
// }

// class Cat {
//     meow() {
//         console.log("Meow!")
//     }
// }

// function makeSound(animal: Dog | Cat) {
//     if (animal instanceof Dog) {
//         animal.bark();   // TS รู้ว่า animal เป็น Dog
//     } else {
//         animal.meow();   // TS รู้ว่า animal เป็น Cat
//     }
// }

// makeSound(new Dog())
// makeSound(new Cat())

//in keyword

type Dog = { bark: () => void };
type Cat = { meow: () => void };

function makeSound(pet: Dog | Cat) {
  if ("bark" in pet) {
    pet.bark(); // TS รู้แล้วว่า pet เป็น Dog
  } else {
    pet.meow(); // TS รู้แล้วว่า pet เป็น Cat
  }
}

makeSound({ bark: () => console.log("Woof!") });
makeSound({ meow: () => console.log("Meow!") });
