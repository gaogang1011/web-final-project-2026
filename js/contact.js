const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const typeSelect = document.querySelector('#type');
const messageInput = document.querySelector('#message');

const nameField = document.querySelector('.field-name');
const emailField = document.querySelector('.field-email');
const typeField = document.querySelector('.field-type');
const messageField = document.querySelector('.field-message');

const emailMsg = document.querySelector('.field-email .msg');
const sendBtn = document.querySelector('.send-btn');
const doneName = document.querySelector('.done-name');

sendBtn.addEventListener('click', function () {
  let pass = true;

  if (nameInput.value === '') {
    nameField.classList.add('error');
    pass = false;
  } else {
    nameField.classList.remove('error');
  }

  if (emailInput.value === '') {
    emailMsg.textContent = '이메일을 입력해 주세요.';
    emailField.classList.add('error');
    pass = false;
  } else if (emailInput.value.includes('@') === false) {
    emailMsg.textContent = '이메일 형식이 맞지 않습니다. 예) camp@example.com';
    emailField.classList.add('error');
    pass = false;
  } else if (emailInput.value.includes('.') === false) {
    emailMsg.textContent = '이메일 형식이 맞지 않습니다. 예) camp@example.com';
    emailField.classList.add('error');
    pass = false;
  } else {
    emailField.classList.remove('error');
  }

  if (typeSelect.value === '') {
    typeField.classList.add('error');
    pass = false;
  } else {
    typeField.classList.remove('error');
  }

  if (messageInput.value === '') {
    messageField.classList.add('error');
    pass = false;
  } else {
    messageField.classList.remove('error');
  }

  if (pass === true) {
    doneName.textContent = nameInput.value;
    modal.classList.add('open');
    nameInput.value = '';
    emailInput.value = '';
    typeSelect.value = '';
    messageInput.value = '';
  }
});
