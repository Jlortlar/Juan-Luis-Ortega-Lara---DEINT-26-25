// 📧 Validador de Emails — TDD nivel medio
function validarEmail(email) { 
    return  /[a-z]@[a-z].[a-z]/.test(email);
}
module.exports = { validarEmail };
