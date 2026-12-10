const { celsiusAFahrenheit } = require('../../js/ejercicio-16.js');
describe('Ejercicio 16', () => {
  test('0C = 32F', () => { expect(celsiusAFahrenheit(0)).toBe(32); });
  test('100C = 212F', () => { expect(celsiusAFahrenheit(100)).toBe(212); });
});
