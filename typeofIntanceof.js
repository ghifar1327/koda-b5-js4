const data = [10, "ghifar", true, {}, []];

let x = 0;
let type = {
  number: 0,
  string: 0,
  boolean: 0,
  object: 0,
  array: 0,
};

while (x < data.length) {
  if (typeof data[x] === "number") {
    type.number++;
  } else if (typeof data[x] === "string") {
    type.string++;
  } else if (typeof data[x] === "boolean") {
    type.boolean++;
  } else {
    if (Array.isArray(data[x])) {
      type.array++;
    } else {
      type.object++;
    }
  }
  x++;
}
console.log(type);
