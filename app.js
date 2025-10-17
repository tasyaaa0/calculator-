let resultElement = document.querySelector("#out-result")

let input1 = document.querySelector("#input1")
let input2 = document.querySelector("#input2")

let sum = Number(input1.value) + Number(input2.value)
resultElement.innerHTML = sum
let submitBtn = document.querySelector("#submit")

let plus = document.querySelector("#plus")
let minus = document.querySelector("#minus")
let mnojennya = document.querySelector("#mnojennya")
let dilennya = document.querySelector("#dilennya")

let action = ""

plus.onclick = function () {

    action = "+"
}

minus.onclick = function () {
    action = "-"
}

mnojennya.onclick = function () {

    action = "*"
}

dilennya.onclick = function () {
    action = "/"
}


submitBtn.onclick = function () {
    if (action == "+") {
        let sum = Number(input1.value) + Number(input2.value)
        resultElement.innerHTML = sum
    } else if (action == "-") {
        let sum = Number(input1.value) - Number(input2.value)
        resultElement.innerHTML = sum        
    } else if (action == "*") {
        let sum = Number(input1.value) * Number(input2.value)
        resultElement.innerHTML = sum  
    }  
    else if (action == "/") {
        let sum = Number(input1.value) / Number(input2.value)
        resultElement.innerHTML = sum  
    }  
}