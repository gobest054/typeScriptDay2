// TODO:
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function unwrapOr<T>(r: Result<T>, fallback: T): T {
 
//   if(r.ok === true){
//     return r.value
//   }
//   else{
//     return fallback
//   }

return r.ok? r.value: fallback
}

console.log(unwrapOr({ ok: true, value: 10 }, 0))
console.log(unwrapOr({ ok: false, error: "x" }, 0))

// unwrapOr({ ok: true, value: 10 }, 0);      // 10
// unwrapOr({ ok: false, error: "x" }, 0);    // 0
