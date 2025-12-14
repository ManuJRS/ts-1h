// // Ejericio uno

// const sum = (a: number, b: number):number => {
//     return a + b
// }

// const resultado = sum(2.5,-2.5)

// console.log(resultado)

// Ejericio 2 

type UserRoll = "Admin" | "Agent"

interface props {
    id: number,
    name: string,
    roll: UserRoll
}

const userAgent: props = {
    id: 1,
    name: "Manuel",
    roll: "Agent"
}

const userAdmin: props = {
    id: 2,
    name: "Pedro",
    roll: "Admin"
}

console.log(userAgent)
console.log(userAdmin)

const canEdit = (user: props ) => {
  if(user.roll !== "Admin"){
      console.log("Solo los admins pueden editar")
      return false
    } 
    else{
        console.log("Puedes editar")
        return true
    } 
}
console.log(canEdit(userAgent))
