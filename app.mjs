import {
  capitalise,
  truncate,
  camelCase,
  reverse,
  isPalindrome
} from './string-toolbox.mjs';

import {
  sum,
  average,
  unique,
  chunk,
  intersection
} from './array-toolbox.mjs';

console.log(capitalise("hello world"));
console.log(truncate("Software Construction", 8));
console.log(camelCase("software construction"));
console.log(reverse("hello"));
console.log(isPalindrome("madam"));

console.log(sum([1, 2, 3, 4]));
console.log(average([1, 2, 3, 4]));
console.log(unique([1, 1, 2, 2, 3]));
console.log(chunk([1, 2, 3, 4, 5, 6], 2));
console.log(intersection([1, 2, 3], [2, 3, 4]));