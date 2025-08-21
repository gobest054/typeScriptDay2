type Rectangle = { width: number; height: number }
type Circle = { radius: number }

function calcArea(number:Rectangle|Circle){
    if("radius" in number){
        return (Math.PI*number.radius*number.radius)
    }
    else if("width" in number && "height" in number){
        return (number.height*number.width)
    }
}
 
console.log(calcArea({ width: 10, height: 5 })); // 👉 50
console.log(calcArea({ radius: 7 }));            // 👉 153.938...
