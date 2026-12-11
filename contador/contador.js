
function mais(n){
    const input = document.getElementById("valor")
    let v = Number(input.value)
    let novo = v + n
    input.value = novo
}


function menos(n){
    const input = document.querySelector('#valor')
    let v = Number(input.value)
    let novo = v - 1
    input.value = novo
}