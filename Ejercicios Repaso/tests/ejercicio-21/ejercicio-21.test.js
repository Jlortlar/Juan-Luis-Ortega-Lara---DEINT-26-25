const m = require('../../js/ejercicio-21.js');
describe('Ejercicio 21 filtrarMayores', () => {
  test('filter', () => { expect(m.filtrarMayores([3,8,1,20],5)).toEqual([8,20]); });
  test('bucle', () => { expect(m.filtrarMayoresConBucle([3,8,1,20],5)).toEqual([8,20]); });
  test('ninguno', () => { expect(m.filtrarMayores([1,2],5)).toEqual([]); });
});
