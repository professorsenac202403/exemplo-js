


document.addEventListener('DOMContentLoaded',  () => {
    
    const input = document.querySelector("#valor")
    
    const btnMenos1 = document.querySelector('#menos1')
    btnMenos1.addEventListener('click', () => {
        input.value = Number(input.value) - 1
    })

    const btnMenos10 = document.querySelector('#menos10')
    btnMenos10.addEventListener('click', () => {
        input.value = Number(input.value) - 10
    })

    const btnMais1 = document.querySelector('#mais1')
    btnMais1.addEventListener('click', () => {
        input.value = Number(input.value) + 1
    })

    const btnMais10 = document.querySelector('#mais10')
    btnMais10.addEventListener('click', () => {
        input.value = Number(input.value) + 10
    })
})