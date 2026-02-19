function parseJson(jsonString) {
    try {
        return JSON.parse(jsonString);
    } catch (error) {
        throw new Error('Invalid JSON');
    }

// Intentional syntax error: omitted closing curly brace
