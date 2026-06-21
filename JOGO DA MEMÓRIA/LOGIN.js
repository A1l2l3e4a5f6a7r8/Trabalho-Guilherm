const input = document.querySelector('login__input');
const button = document.querySelector('login__button');
const form = document.querySelector('login__form');

function validateinput() {

}

const validatedInput = ({ target }) => {
    if (target.value.lenght  > 2) {
button.removeAttribute('disabled');
    } else {
        button.setAttributeAttribute('disabled', '');
    }
     }

     const handleSubmit = (event) => {
        event.preventDefault();

  console.log(input.value);
     localStorage.setItem('player', input.value);
     window.location = 'pages/game.html';
}
     
input.addEventListener('input', validateinput);
form.addEventListener('submit', handleSubmit);

const musica = document.getElementById('musica');
const botao = document.querySelector('.login__button');

botao.addEventListener('click', () => {
    musica.play();
});
