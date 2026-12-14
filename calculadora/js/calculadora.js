


document.addEventListener('DOMContentLoaded', () => {

    const selectOpcao = document.querySelector("#operacao")

    selectOpcao.addEventListener('change', (ev) =>{
        
        const inputV1 = document.querySelector("#valor1")
        const inputV2 = document.querySelector("#valor2")
        const divOutput = document.querySelector("#resultado")
        
        let v1 = Number(inputV1.value)
        let v2 = Number(inputV2.value)

        if(selectOpcao.value == 'soma'){
            divOutput.innerText = v1 + v2
        }
        if(selectOpcao.value == 'subtracao'){
            divOutput.innerText = v1 - v2
        }
        if(selectOpcao.value == 'multiplicacao'){
            divOutput.innerText = v1 * v2
        }
        if(selectOpcao.value == 'divisao'){
            divOutput.innerText = v1 / v2
        }
        
    })


})