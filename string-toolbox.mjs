export function capitalise(string) {
    return string
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export function truncate(string, length) {
    if (string.length <= length) {
        return string;
    }

    return string.slice(0, length) + "...";
}

export function camelCase(string) {
    const words = string.toLowerCase().split(" ");

    return words
        .map((word, index) => {
            if (index === 0) {
                return word;
            }

            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join("");
}

export function reverse(string) {
    return string.split("").reverse().join("");
}

export function isPalindrome(string) {
    const cleaned = string.toLowerCase();

    return cleaned === cleaned.split("").reverse().join("");
}