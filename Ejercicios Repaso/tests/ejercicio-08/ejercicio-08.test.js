const { azar } = require('../../js/ejercicio-08.js');
describe('Ejercicio 08 azar', () => {
  test('dentro de rango', () => {
    for (let i=0;i<50;i++) {
      const v = azar(-5, 10);
      expect(v).toBeGreaterThanOrEqual(-5);
      expect(v).toBeLessThanOrEqual(10);
      expect(Number.isInteger(v)).toBe(true);
    }
  });
  test('rango único', () => { expect(azar(7,7)).toBe(7); });
});
