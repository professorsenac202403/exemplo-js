

let nomes = [
    "Rodrigo",
    "Vitor",
    "Marilia",
    "Julia",
    "João",
    "Diego"
]

nomes.push("Roberto") // adiciona no final do array
nomes.push("Vitória") // adiciona no final

let ultimo = nomes.pop() // retira o ultimo elemento
alert(ultimo)

// adicionar no inicio
nomes.unshift("Anelise") 
nomes.unshift("Adalberto") 

let nome  = nomes.shift()
alert(nome)


nomes.forEach( (n) => {
    console.log(n)
})
console.log("---------------")

let novoArray = nomes.filter( (n) => {
    return n.startsWith("M")
})

novoArray.forEach( (n) => {
    console.log(n)
})

console.log("---------------")
let listaHtml = nomes.map( (n) =>{
    return `<li>${n}</li>`
})


listaHtml.forEach( (n) => {
    console.log(n)
})


nomes.sort();
// nomes.sort( (a , b) => {
//     if(a > b){
//         return 1
//     }else if( a == b){
//         return 0
//     }else{
//         return -1
//     }
// }) // ordena os elementos com funçãi custo
console.log(nomes)
