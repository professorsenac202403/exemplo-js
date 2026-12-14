


document.addEventListener('DOMContentLoaded', () => {

    const selectOpcao = document.querySelector("#operacao")

    selectOpcao.addEventListener('change', (ev) =>{
        
        const inputV1 = document.querySelector("#valor1")
        const inputV2 = document.querySelector("#valor2")
        const divOutput = document.querySelector("#resultado")
        
        let v1 = Number(inputV1.value)
        let v2 = Number(inputV2.value)

        switch(selectOpcao.value){
            case 'soma':
                divOutput.innerText = v1 + v2
                break;
            case 'subtracao': 
                divOutput.innerText = v1 - v2
                break
            case 'multiplicacao':
                divOutput.innerText = v1 * v2
                break
            case 'divisao':
                divOutput.innerText = v1 / v2
                break
            default: 
                alert('opcção inválida')
        }        
    })


})