result = [
  { name: "search", status: "failed" },
  { name: "pay", status: "passed" },
  { name: "log in", status: "failed" },
];

const filter = result.filter((test) => test.status === "passed");
const some = result.some((test) => test.status === "failed");
const every = result.every((test) => test.status === "failed");
const find = result.find((test) => test.status === "failed");

console.log(find);
