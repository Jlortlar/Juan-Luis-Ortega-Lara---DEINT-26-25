const m = require('../../js/ejercicio-03.js');
describe('Ejercicio 03', () => {
  test('mostrarConLog/Table no lanzan', () => {
    expect(() => { m.mostrarConLog(); m.mostrarConTable(); }).not.toThrow();
  });
});
