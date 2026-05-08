"use strict";

// 1. Deep clone an object (Using Spread operator for shallow copy, JSON for deep)
const deepClone = (obj) => {
    if (obj === null || typeof obj !== 'object') return obj;
    return JSON.parse(JSON.stringify(obj));
};

// 2. Debounce function (Uses Closures and Rest/Spread operators)
const debounce = (func, delay = 300) => {
    let timeoutId;
    return (...args) => { 
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func(...args); 
        }, delay);
    };
};

// 3. Fetch wrapper with error handling (Uses Async/Await, Optional Chaining, Nullish Coalescing)
const fetchWrapper = async (url, options = {}) => {
    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data = await response.json();
        // Optional chaining (?.) and nullish coalescing (??)
        return data?.results ?? data ?? null; 
    } catch (error) {
        console.error("Fetch failed:", error?.message ?? "Unknown error");
        return null;
    }
};

// 4. Array groupBy function (Uses Destructuring)
const groupBy = (array, key) => {
    return array.reduce((result, item) => {
        const groupKey = item[key];
        // Nullish coalescing to initialize the array if it doesn't exist
        result[groupKey] = result[groupKey] ?? [];
        result[groupKey].push(item);
        return result;
    }, {});
};

// --- Example Usage ---
const students = [
    { name: "Iqra", department: "CS", details: { semester: 8 } },
    { name: "Ali", department: "CS", details: { semester: 8 } },
    { name: "Ayesha", department: "IT", details: { semester: 6 } }
];

const clonedStudents = deepClone(students);
console.log("Deep Clone:", clonedStudents);

const groupedByDept = groupBy(students, "department");
console.log("Grouped by Department:", groupedByDept);