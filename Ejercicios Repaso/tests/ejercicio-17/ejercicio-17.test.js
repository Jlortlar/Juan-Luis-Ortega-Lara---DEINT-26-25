const m = require('../../js/ejercicio-17.js');
describe('Ejercicio 17 ordenar', () => {
  test('ascendente', () => {
    expect(m.ordenarAscendente([5,3,9,1,100])).toEqual([1,3,5,9,100]);
  });
  test('descendente', () => {
    expect(m.ordenarDescendente([5,3,9])).toEqual([9,5,3]);
  });
});
