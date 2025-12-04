const numbers = [1, 2, 3, 4, 5];
const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
const employees = [
  {id: 1, name: 'Alice', age: 30, department: 'HR' },
  {id: 2, name: 'Bob', age: 24, department: 'Engineering' },
  {id: 3, name: 'Charlie', age: 29, department: 'Sales' },
  {id: 4, name: 'David', age: 35, department: 'Engineering' },
  {id: 5, name: 'Eve', age: 28, department: 'HR' }
];

function filter(arr, callback) {
  const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i])) {
            result.push(arr[i]);
        }
    }
  return result;
}

function isEven(num) {
  return num % 2 === 0;
}

function isOdd(num) {
  return num % 2 !== 0;
}

function startsWithA(name) {
  return name.charAt(0).toLowerCase() === 'a';
}

function endsWithE(name) {
  return name.charAt(name.length - 1).toLowerCase() === 'e';
}

function isHR(employee) {
  return employee.department === 'HR';
}

console.log('Filter Function Examples:');
console.log('-------------------------');
console.log('Numbers:');
console.log(filter(numbers, isEven));
console.log(filter(numbers, isOdd));
console.log('Names:');
console.log(filter(names, startsWithA));
console.log(filter(names, endsWithE));
console.log('Employees in HR Department:');
console.log(filter(employees, isHR));