const m = require('../../js/ejercicio-20.js');
describe('Ejercicio 20', () => {
  test('convertirCadena contiene mayus/minus', () => {
    const r = m.convertirCadena('Hola');
    expect(r).toContain('HOLA');
    expect(r).toContain('hola');
  });
  test('alternarCadena', () => { expect(m.alternarCadena('aB')).toBe('Ab'); });
});
