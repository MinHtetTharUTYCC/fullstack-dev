// Each validation function returns an error message, or null when valid.
function validateName(name) {
    if (typeof name !== 'string') {
        return 'Name must be a nonempty string.';
    }
    if (name.trim() === '') {
        return 'Name must be a nonempty string.';
    }
    return null;
}

function validateAge(age) {
    if (!Number.isInteger(age)) {
        return 'Age must be a nonnegative integer.';
    }
    if (age < 0) {
        return 'Age must be a nonnegative integer.';
    }
    return null;
}

function validateEmail(email) {
    if (typeof email !== 'string') {
        return 'Email must have a valid basic email format.';
    }
    // Basic format: text@text.text, without spaces or extra @ characters.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
        return 'Email must have a valid basic email format.';
    }
    return null;
}

function validateBody(body) {
    if (body === null || body === undefined) {
        return 'The request body must be a JSON object.';
    }
    if (typeof body !== 'object') {
        return 'The request body must be a JSON object.';
    }
    if (Array.isArray(body)) {
        return 'The request body must be a JSON object.';
    }

    for (const field of Object.keys(body)) {
        if (field !== 'name' && field !== 'age' && field !== 'email') {
            return 'Only name, age, and email are allowed.';
        }
    }
}

function validateCreatePerson(body) {
    const bodyError = validateBody(body);
    if (bodyError) {
        return bodyError;
    }
    if (body.name === undefined || body.age === undefined || body.email === undefined) {
        return 'Name, age, and email are required.';
    }

    const nameError = validateName(body.name);
    if (nameError) {
        return nameError;
    }
    const ageError = validateAge(body.age);
    if (ageError) {
        return ageError;
    }
    const emailError = validateEmail(body.email);
    if (emailError) {
        return emailError;
    }
    return null;
}

function validateUpdatePerson(body) {
    const bodyError = validateBody(body);
    if (bodyError) {
        return bodyError;
    }
    if (Object.keys(body).length === 0) {
        return 'Provide at least one field to update.';
    }

    // PATCH checks only the fields included in the JSON request.
    if (body.name !== undefined) {
        const nameError = validateName(body.name);
        if (nameError) {
            return nameError;
        }
    }
    if (body.age !== undefined) {
        const ageError = validateAge(body.age);
        if (ageError) {
            return ageError;
        }
    }
    if (body.email !== undefined) {
        const emailError = validateEmail(body.email);
        if (emailError) {
            return emailError;
        }
    }
    return null;
}

module.exports = {
    validateCreatePerson,
    validateUpdatePerson,
};
