const m = require('../../js/ejercicio-10.js');
describe('Ejercicio 10 maximo', () => {
  test('encontrarMaximo', () => { expect(m.encontrarMaximo([4,19,7,100,2])).toBe(100); });
  test('con bucle', () => { expect(m.encontrarMaximoConBucle([1,2,3])).toBe(3); });
  test('negativos', () => { expect(m.encontrarMaximo([-5,-1,-10])).toBe(-1); });
});
