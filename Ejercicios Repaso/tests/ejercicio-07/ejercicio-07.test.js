const { contarVocales } = require('../../js/ejercicio-07.js');
describe('Ejercicio 07 contarVocales', () => {
  test('cuenta vocales', () => {
    expect(contarVocales('Desarrollo')).toBe(4);
    expect(contarVocales('hola')).toBe(2);
  });
  test('edge empty', () => { expect(contarVocales('')).toBe(0); });
  test('mayúsculas', () => { expect(contarVocales('AEIOU')).toBe(5); });
});
