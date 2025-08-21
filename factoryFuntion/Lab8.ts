interface User{
    id: number;
    username: string;
    active:boolean
}

const users: User[]=[
    {id: 1, username :"Alice" , active:true},
    {id: 2, username :"Bob" , active:false},

];

function getValues<T>(items:T[], key:keyof T):T[keyof T][]{
    return items.map((item)=>item[key])
}

const ids = getValues(users, "id") //[ 1, 2 ]
const name = getValues(users,"username") //[ 'Alice', 'Bob' ]
const flags = getValues(users, "active") //[ true, false ]

console.log(ids)
console.log(name)
console.log(flags)