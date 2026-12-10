// 📧 Validador de Emails — TDD nivel medio
function validarEmail(email) { 
    if(email==null || email=='') 
        throw("El email no puede estar vacío");
    else if(!(typeof(email) === 'string'))
        throw("El email debe ser un string");
    else
        return  /^[a-z0-9.+-]*[@][a-z]+\.[a-z.]+$/.test(email.trim());
}
module.exports = { validarEmail };
