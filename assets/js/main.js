let btn=   document.querySelector('.header__buttons-test')
let spn = document.querySelector('.header__buttons-counter')

btn.addEventListener('click',function() {
    spn.textContent += 'Egor';
})