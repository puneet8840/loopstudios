const but=document.getElementById("hamburger")
const menu=document.getElementById("mobile-menu")

but.addEventListener('click',toggle)

function toggle(){

    but.classList.toggle('open');
    menu.classList.toggle('hidden')
    menu.classList.toggle('flex')



}

