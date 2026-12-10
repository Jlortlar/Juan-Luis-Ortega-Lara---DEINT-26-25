const m = require('../../js/ejercicio-12.js');
describe('Ejercicio 12 filtrarPares', () => {
  test('filter', () => { expect(m.filtrarPares([1,2,3,4,5,6])).toEqual([2,4,6]); });
  test('bucle', () => { expect(m.filtrarParesConBucle([1,2,3])).toEqual([2]); });
  test('vacío', () => { expect(m.filtrarPares([])).toEqual([]); });
  test('no muta original', () => {
    const a=[1,2,3]; m.filtrarPares(a); expect(a).toEqual([1,2,3]);
  });
});
