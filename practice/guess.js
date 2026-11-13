let secret = Math.floor(Math.random() * 100) + 1;
let user_choice = ""
console.log("Guessing game time :3")
console.log("\n")

function isNumeric(str) {
    if (str) {
        return !isNaN(str)
    }
    return false
}

console.log(isNumeric("19"))
console.log(isNumeric("a"))
console.log(isNumeric(null))



while (user_choice !== toString(secret)) {
    let user_choice = prompt("guess a number\n>")
    if (isNumeric(user_choice)) {
        let user_int = Number(user_choice)
        console.log(user_int)
        console.log(user_choice)
        if ( user_int <= 100 && user_int >= 1) {
            if (user_int === secret) {
                console.log("YAYy you got it !!")
                break
            }
            else if (user_int > secret) {
                console.log("Too high.")
            }
            else  {
                console.log("Too low.")
            }
        }
        else {
        console.log("The number must be between one and 100")
        user_choice = ""
    }
    }
    else {
        if (user_choice === null){
            console.log("Game over")
            break
        }
        else {
            console.log("Please enter a number")
            user_choice = ""
        }
    }
}