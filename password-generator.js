const generatePassword = require('generate-password');

function createPassword() {
  const password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true
  });
  console.log('Mot de passe généré :', password);
}

createPassword();