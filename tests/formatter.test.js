const { formatString } = require('../src/formatter');

test('formats string correctly', () => {
    expect(formatString('  hello  ')).toBe('HELLO');
});
