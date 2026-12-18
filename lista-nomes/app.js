
let nomes = []

document.addEventListener('DOMContentLoaded' , () =>{

    const form = document.querySelector("#form-nome");
    form.addEventListener('submit' , (ev) =>{
        ev.preventDefault();

        const inputNome = document.querySelector('#nome')
        let nome = inputNome.value.trim();
        
        nomes.push(nome)

        renderNomes(nomes)
        inputNome.value = ''
    })

})

function renderNomes(nomes){
    const listaDiv = document.querySelector("#lista-nomes");
    listaDiv.innerHTML = ''

    nomes.forEach( (nome) => {
        const divNome = document.createElement('div');
        divNome.innerText = nome
        divNome.classList.add('nome')
        

        const btnDeletar = document.createElement('button')        
        btnDeletar.innerText = '-'
        btnDeletar.addEventListener('click', () => {
            
            if(!confirm("deseja deletar")) return;

            nomes = nomes.filter( ( n ) => {
                return n != nome
            });
            renderNomes(nomes)

        })
        divNome.appendChild(btnDeletar)

        listaDiv.appendChild(divNome)
    })
    
}

