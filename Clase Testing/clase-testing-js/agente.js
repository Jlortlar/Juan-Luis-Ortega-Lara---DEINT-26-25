// 🕵️ Aquí nacerá el AGENTE RESPUESTA RÁPIDA
// Código de misión: La20SLo10N · Código de agente: RespLAyLO
// Respuesta válida: 'SOS-enviada' · Respuesta inválida: 'SOS-bloqueada'
let clave='La20SLo10N'
function enviarSOS(codigo, nombreClave) {
  if(codigo==undefined){
    if(nombreClave==undefined) return "Hola Mundo";
    else return nombreClave;
  } 
  else if(codigo == clave) return "SOS-enviada";
  else if(codigo!=clave) return "SOS-bloqueada";
  return ;
}
module.exports = { enviarSOS };
