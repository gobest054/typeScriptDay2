enum Direction{
    Up,
    Down,
    Left,
    Right
}
function moveEnum(direction:Direction){
    if(direction === Direction.Up){
        console.log("Moving Up")
    }
    else if(direction === Direction.Down){
        console.log("Moving Down")
        
    }
    else if(direction === Direction.Left){
        console.log("Moving Left")
        
    }
    else if(direction === Direction.Right){
        console.log("Moving Right")
        
    }
    
}
type DirectionLiteral = "Up" | "Down" | "Left" | "Right"
function moveLiteral (direction:DirectionLiteral){
    if(direction === "Up"){
        console.log("Moving Up")
    }
    else if(direction === "Down"){
        console.log("Moving Down")
        
    }
    else if(direction === "Left"){
        console.log("Moving Left")
        
    }
    else if(direction === "Right"){
        console.log("Moving Right")
        
    }
    
}
moveEnum(Direction.Up); 
moveLiteral("Left")