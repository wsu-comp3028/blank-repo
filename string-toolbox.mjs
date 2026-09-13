export function capitalise(str) {
    return str.replace(/\b\w/g, char => char.toUpperCase());
}

export function truncate(str, length) {
    if (str.length <= length) return str;
    return str.substring(0, length) + "...";
}

export function camelCase(str) {
    return str
        .toLowerCase()
        .split(" ")
        .map((word, index) =>
            index === 0
                ? word
                : word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join("");
}

export function reverse(str) {
    return str.split("").reverse().join("");
}

export function isPalindrome(str) {
    const cleaned = str.toLowerCase();
    return cleaned === cleaned.split("").reverse().join("");
}