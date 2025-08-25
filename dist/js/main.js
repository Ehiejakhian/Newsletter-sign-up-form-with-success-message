
let successMessage = document.querySelector('.success-message')

let input = document.querySelector('.email');

let formDiv = document.querySelector('.form-container');
let imageDiv = document.querySelector('.image');

const summitBtn = document.querySelector('.btn-submit');

let successEmail = document.querySelector('.success-email');

let errorMessage = document.querySelector('.error-message');

summitBtn.addEventListener('click', checkEmail);

function checkEmail(e) {
  e.preventDefault();
  if (!input.value) {
    console.log('No value')
    errorMessage.classList.add('error-state');
    input.classList.add('error-state');
    formDiv.style.display = 'flex';
    imageDiv.style.display = 'flex';

  } else if (!input.value.match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/)) {
    console.log('Invalid email')
    errorMessage.classList.add('error-state');
    input.classList.add('error-state');
    formDiv.style.display = 'flex';
    imageDiv.style.display = 'flex';

  } else {
    formDiv.style.display = 'none';
    imageDiv.style.display = 'none';
    successMessage.style.display = 'flex';
    errorMessage.classList.remove('error-state');
    input.classList.remove('error-state');
    successEmail.textContent = input.value;
  }
}

function dismissMessage() {
  successMessage.style.display = 'none';
  formDiv.style.display = 'flex';
  imageDiv.style.display = 'flex';
}
