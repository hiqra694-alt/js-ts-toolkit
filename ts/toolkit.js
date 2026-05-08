"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Deep clone an object using Generics
const deepClone = (obj) => {
    if (obj === null || typeof obj !== 'object')
        return obj;
    return JSON.parse(JSON.stringify(obj));
};
// 2. Debounce function with proper parameter types
const debounce = (func, delay = 300) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func(...args);
        }, delay);
    };
};
// 3. Fetch wrapper with Generics and Promise return type
const fetchWrapper = async (url, options) => {
    try {
        const response = await fetch(url, options);
        if (!response.ok)
            throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        return data ?? null;
    }
    catch (error) {
        if (error instanceof Error) {
            console.error("Fetch failed:", error.message);
        }
        return null;
    }
};
// 4. Array groupBy function with Generics
const groupBy = (array, key) => {
    return array.reduce((result, item) => {
        const groupKey = String(item[key]);
        result[groupKey] = result[groupKey] ?? [];
        result[groupKey].push(item);
        return result;
    }, {});
};
const students = [
    { name: "Iqra", department: "CS", details: { semester: 8 } },
    { name: "Ali", department: "CS", details: { semester: 8 } },
    { name: "Ayesha", department: "IT", details: { semester: 6 } }
];
const groupedByDept = groupBy(students, "department");
console.log("Grouped by Department:", groupedByDept);
//# sourceMappingURL=toolkit.js.map