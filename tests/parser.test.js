const { parseJson } = require('../src/parser');

test('parses valid JSON', () => {
    const json = '{"key": "value"}';
    expect(parseJson(json)).toEqual({ key: 'value' });
});
