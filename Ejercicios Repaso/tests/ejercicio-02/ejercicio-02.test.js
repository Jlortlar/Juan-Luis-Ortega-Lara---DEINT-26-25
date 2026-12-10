const m = require('../../js/ejercicio-02.js');
describe('Ejercicio 02', () => {
  test('generarArray no lanza', () => {
    expect(() => m.generarArray()).not.toThrow();
  });
});
