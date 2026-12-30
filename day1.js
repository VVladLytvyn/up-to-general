const results = [
  { name: "login", status: "passed" },
  { name: "search", status: "failed" },
  { name: "checkout", status: "failed" },
];

// 1. Упавшие тесты
const failedTest = results.filter((result) => result.status === "failed");

// 2. Названия упавших
const failedNames = failedTest.map((test) => test.name);

// 3. Названия прошедших
const passedNames = results
  .filter((test) => test.status === "passed")
  .map((test) => test.name);

console.log(failedNames); // ['search', 'checkout']
console.log(passedNames); // ['login']

// 4. map и filter с одним условием
const codes = [200, 404, 500, 201];

console.log(codes.map((code) => code >= 400)); // [false, true, true, false]
console.log(codes.filter((code) => code >= 400)); // [404, 500]
