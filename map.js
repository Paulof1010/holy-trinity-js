const numbers = [1, 2, 3, 4, 5];
const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
const employees = [
  {id: 1, name: 'Alice', age: 30, department: 'HR' },
  {id: 2, name: 'Bob', age: 24, department: 'Engineering' },
  {id: 3, name: 'Charlie', age: 29, department: 'Sales' },
  {id: 4, name: 'David', age: 35, department: 'Engineering' },
  {id: 5, name: 'Eve', age: 28, department: 'HR' }
];

function map(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }
  return result;
}

function double(num) {
  return num * 2;
}

function square(num) {
  return num * num;
}

function getName(employee) {
  return employee.name;
}

console.log('Map Function Examples:');
console.log('-------------------------');
console.log('Numbers doubled:');
console.log(map(numbers, double));
console.log('Numbers squared:');
console.log(map(numbers, square));
console.log('Employee names:');
console.log(map(employees, getName));