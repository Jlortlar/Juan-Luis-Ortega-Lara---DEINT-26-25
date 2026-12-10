const m = require('../../js/ejercicio-19.js');
describe('Ejercicio 19 promedio', () => {
  test('calcularPromedio', () => { expect(m.calcularPromedio([7,8.5,9,6.5,10])).toBe(8.2); });
  test('vacío', () => { expect(m.calcularPromedio([])).toBe(0); });
  test('bucle', () => { expect(m.calcularPromedioConBucle([2,4])).toBe(3); });
});
