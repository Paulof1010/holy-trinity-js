const numbers = [1, 2, 3, 4, 5];
const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
const employees = [
  {id: 1, name: 'Alice', age: 30, department: 'HR' },
  {id: 2, name: 'Bob', age: 24, department: 'Engineering' },
  {id: 3, name: 'Charlie', age: 29, department: 'Sales' },
  {id: 4, name: 'David', age: 35, department: 'Engineering' },
  {id: 5, name: 'Eve', age: 28, department: 'HR' }
];

function reduce(arr, callback, initialValue) {
    let i = 0;
    let accumulator = initialValue !== undefined ? initialValue : 0;

    for (i; i < arr.length; i++) {
        accumulator = callback(accumulator, arr[i]);
    }

    return accumulator;
}

function sum(acc, num) {
  return acc + num;
}

function product(acc, num) {
  return acc * num;
}

function numOfLettersInName(acc, name) {
  return acc + name.length;
}

function getEmployeeNames(acc, employee) {
  acc.push(employee.name);
  return acc;
}

console.log('Reduce Function Examples:');
console.log('-------------------------');
console.log('Sum of numbers:');
console.log(reduce(numbers, sum, 0));
console.log('Product of numbers:');
console.log(reduce(numbers, product, 1));
console.log('Total number of letters in names:');
console.log(reduce(names, numOfLettersInName, 0));
console.log('Employee names:');
console.log(reduce(employees, getEmployeeNames, []));