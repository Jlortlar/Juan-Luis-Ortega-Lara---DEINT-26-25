const m = require('../../js/ejercicio-09.js');
describe('Ejercicio 09 invertir', () => {
  test('invertirCadena', () => { expect(m.invertirCadena('hola')).toBe('aloh'); });
  test('invertirCadenaCorta', () => { expect(m.invertirCadenaCorta('JavaScript')).toBe('tpircSavaJ'); });
  test('vacío', () => { expect(m.invertirCadena('')).toBe(''); });
});
