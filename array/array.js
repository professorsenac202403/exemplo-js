
let nomes = []


for(let i = 0 ; i < 5 ; i++){
    nomes[i] = prompt("Informe nome: ")
}

for(let nome of nomes){ // laço para cada elemento
    console.log("Nome: "+ nome)
}