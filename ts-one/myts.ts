let nameOne: string = 'John Doe';
let age: number = 30;
let isStudent: boolean = false;

let count = 0; // TypeScript infers the type as number

let middleName: string | null = null;
let score: number | undefined = undefined;

middleName = 'William'; // Now middleName can hold a string value
middleName = null; // It can also hold a null value
score = 85; // Now score can hold a number value
score = undefined; // It can also hold an undefined value

const names: string[] = ['Alice', 'Bob', 'Charlie']; // TypeScript infers the type as string[]
const scores: number[] = [85, 90, 78]; // TypeScript infers the type as number[]

const namesOne: Array<string> = ['David', 'Eva', 'Frank']; // Using generic array type
const scoresOne: Array<number> = [88, 92, 81]; // Using generic array type
