function sum(numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

function average(numbers) {
    if (numbers.length === 0) {
        return 0;
    }

    return sum(numbers) / numbers.length;
}

function unique(array) {
    return [...new Set(array)];
}

function chunk(array, size) {
    const result = [];

    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }

    return result;
}

function intersection(firstArray, secondArray) {
    return [...new Set(firstArray.filter(value => secondArray.includes(value)))];
}

export {
    sum,
    average,
    unique,
    chunk,
    intersection
};