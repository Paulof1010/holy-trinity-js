// HOLY --- TRINITY

// Create a new array with the employees that have and odd id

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

function isOddId(employee) {
  return employee.id % 2 !== 0;
}

const oddIdEmployees = filter(employees, isOddId);
console.log('First exercise - Create a new array with the employees that have and odd id');
console.log('Employees with odd IDs:');
console.log(oddIdEmployees);
console.log('----------------------------------------------');

// The new id of the employees should be its new index

function map(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i));
  }
  return result;
}

function assignNewId(employee, index) {
  return {...employee, id: index};
}

const reindexedEmployees = map(oddIdEmployees, assignNewId);
console.log('Second exercise - The new id of the employees should be its new index');
console.log('Re-indexed Employees:');
console.log(reindexedEmployees);
console.log('----------------------------------------------');

// Transform the array into an object where the keys are the employee ids and the values are the employee names

function reduce(arr, callback, initialValue) {
  let accumulator = initialValue !== undefined ? initialValue : 0;
  for (let i = initialValue !== undefined ? 0 : 1; i < arr.length; i++) {
    accumulator = callback(accumulator, arr[i]);
  }
  return accumulator;
}

function toIdNameObject(acc, employee) {
  acc[employee.id] = employee;
  return acc;
}

const idNameObject = reduce(reindexedEmployees, toIdNameObject, {});
console.log('Third exercise - Transform the array into an object where the keys are the employee ids and the values are the employee names');
console.log('ID to Name Object:');
console.log(idNameObject);
console.log('----------------------------------------------');