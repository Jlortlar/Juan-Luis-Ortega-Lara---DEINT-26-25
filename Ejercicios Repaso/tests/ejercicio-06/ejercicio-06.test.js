const { esPar } = require('../../js/ejercicio-06.js');
describe('Ejercicio 06 esPar', () => {
  test('par/impar', () => {
    expect(esPar(2)).toBe(true);
    expect(esPar(3)).toBe(false);
  });
});
