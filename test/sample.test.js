const { expect } = require('chai');
const { add } = require('../index');

describe('Addition Function', function () {
  it('should return 4 when adding 2 + 2', function () {
    expect(add(2, 2)).to.equal(4);
  });
});
