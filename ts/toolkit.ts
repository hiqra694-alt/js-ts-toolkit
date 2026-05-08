// 1. Deep clone an object using Generics
const deepClone = <T>(obj: T): T => {
    if (obj === null || typeof obj !== 'object') return obj;
    return JSON.parse(JSON.stringify(obj));
};

// 2. Debounce function with proper parameter types
const debounce = <T extends (...args: any[]) => void>(func: T, delay: number = 300): (...args: Parameters<T>) => void => {
    let timeoutId: ReturnType<typeof setTimeout>;
    
    return (...args: Parameters<T>) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func(...args);
        }, delay);
    };
};

// 3. Fetch wrapper with Generics and Promise return type
const fetchWrapper = async <T>(url: string, options?: RequestInit): Promise<T | null> => {
    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data: T = await response.json();
        return data ?? null;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Fetch failed:", error.message);
        }
        return null;
    }
};

// 4. Array groupBy function with Generics
const groupBy = <T, K extends keyof T>(array: T[], key: K): Record<string, T[]> => {
    return array.reduce((result, item) => {
        const groupKey = String(item[key]);
        result[groupKey] = result[groupKey] ?? [];
        result[groupKey].push(item);
        return result;
    }, {} as Record<string, T[]>);
};

// --- Example Usage ---
interface Student {
    name: string;
    department: string;
    details: {
        semester: number;
    }
}

const students: Student[] = [
    { name: "Iqra", department: "CS", details: { semester: 8 } },
    { name: "Ali", department: "CS", details: { semester: 8 } },
    { name: "Ayesha", department: "IT", details: { semester: 6 } }
];

const groupedByDept = groupBy(students, "department");
console.log("Grouped by Department:", groupedByDept);