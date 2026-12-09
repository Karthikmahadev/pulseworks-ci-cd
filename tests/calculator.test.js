const add = require("../src/calculator");

test("should add two numbers", () => {

  expect(add(10, 20)).toBe(30);

});