function printld (id:string | number){
    if(typeof id === "string"){
        return `ID string: ${id}`
    }
    return `ID number: ${id}`
}

console.log(printld(101))
console.log(printld("abc"))