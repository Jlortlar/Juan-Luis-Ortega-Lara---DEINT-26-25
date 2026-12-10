const m = require('../../js/ejercicio-11.js');
describe('Ejercicio 11', () => {
  test('contarApariciones', () => {
    // monkey: set global numeros? Not accessible; call generarNumeros then contarApariciones uses module numeros
    m.generarNumeros();
    const c = m.contarApariciones();
    let sum = 0;
    for (let k in c) sum += c[k];
    expect(sum).toBe(100);
  });
  test('contarHanAparecido', () => {
    const c = {};
    c[1]=2; c[2]=0;
    expect(m.contarHanAparecido(c)).toBe(1);
  });
});
