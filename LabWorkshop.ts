// type OrderStatus

//Labworhshop Generic

function pluck<T, K extends keyof T>(items : T[], key:K):T[K][]{
    return items.map((item)=>item[key])

}

// console.log("Order IDs", pluck(orders))