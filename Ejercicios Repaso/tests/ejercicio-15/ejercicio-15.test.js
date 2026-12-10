const m = require('../../js/ejercicio-15.js');
describe('Ejercicio 15 primos', () => {
  test('esPrimo', () => {
    expect(m.esPrimo(2)).toBe(true);
    expect(m.esPrimo(1)).toBe(false);
    expect(m.esPrimo(9)).toBe(false);
    expect(m.esPrimo(17)).toBe(true);
  });
  test('primosHasta', () => {
    expect(m.primosHasta(10)).toEqual([2,3,5,7]);
  });
});
