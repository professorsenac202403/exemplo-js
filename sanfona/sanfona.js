

document.addEventListener('DOMContentLoaded', () => {

    const h1 = document.querySelector('.sanfona h1')
    const conteudo = document.querySelector('.conteudo-sanfona')

    const iconOpen = document.querySelector('#icon-open')
    const iconClose = document.querySelector('#icon-close')

    let aberto = false

    h1.addEventListener('click', () => {

        aberto = !aberto

        if(aberto){
            //conteudo.style.display = 'none'
            conteudo.classList.remove('hidden')
            iconOpen.style.display = 'inline-block'
            iconClose.style.display = 'none'
        }else{
            //conteudo.style.display = 'block'
            conteudo.classList.add('hidden')
            iconOpen.style.display = 'none'
            iconClose.style.display = 'inline-block'
        }

    })

});