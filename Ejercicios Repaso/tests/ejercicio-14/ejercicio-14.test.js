const m = require('../../js/ejercicio-14.js');
describe('Ejercicio 14 palindromo', () => {
  test('true palindromes', () => {
    expect(m.esPalindromo('oso')).toBe(true);
    expect(m.esPalindromo('reconocer')).toBe(true);
    expect(m.esPalindromo('Anilina')).toBe(true);
  });
  test('false', () => { expect(m.esPalindromo('javascript')).toBe(false); });
  test('invertir', () => { expect(m.invertir('hola')).toBe('aloh'); });
});
