function unique(arr) {
    return Array.from(new Set(arr));
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
    "Krishna", "Krishna", "Hare", "Hare", ":-0"];
console.log(unique(values)); 


function aclean(arr) {
    let map = new Map();
    for (let word of arr) {
        let sorted = word.toLowerCase().split("").sort().join("");
        map.set(sorted, word);
    }
    return Array.from(map.values());
}

let words = ["nap", "pan", "ear", "are", "era", "cheaters", "hectares", "teachers"];
console.log(aclean(words));


function countOccurrences(arr) {
    let map = new Map();
    for (let num of arr) {
        map.set(num, (map.get(num) || 0) + 1);
    }
    return map;
}

const numbers = [1, 2, 3, 4, 2, 1, 3, 5, 6, 5];
console.log(countOccurrences(numbers));


function areAllUnique(arr) {
    return new Set(arr).size === arr.length;
}

const uniqueArray = [1, 2, 3, 4, 5];
console.log(areAllUnique(uniqueArray)); 

const arrayWithDuplicates = [1, 2, 3, 2, 4, 5];
console.log(areAllUnique(arrayWithDuplicates)); 
