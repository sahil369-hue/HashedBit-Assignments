console.log("===== JS Assignment 3 =====");

/* Q1: Remove states starting with vowels using filter */
console.log("\nQ1) Remove states starting with vowels:");

let states = [
  "Andhra Pradesh",
  "Bihar",
  "Odisha",
  "Uttar Pradesh",
  "Karnataka",
  "Assam",
  "Maharashtra"
];

let filteredStates = states.filter(state =>
  !["A", "E", "I", "O", "U"].includes(state[0].toUpperCase())
);

console.log("Filtered States:", filteredStates);


/* Q2: Reverse sentence */
console.log("\nQ2) Reverse sentence:");

let str = "I love my India";
let reversedSentence = str.split(" ").reverse().join(" ");
console.log("Output:", reversedSentence);


/* Q3: INDIA -> INDONESIA using splice */
console.log("\nQ3) INDIA to INDONESIA:");

let string = "INDIA".split("");
string.splice(3, 0, "O", "N", "E", "S");
console.log("Output:", string.join(""));


/* Q4: Count vowels and consonants */
console.log("\nQ4) Count vowels and consonants:");

let text = "Sahil Sonar is building global leadership";

let vowels = 0;
let consonants = 0;

for (let ch of text.toLowerCase()) {
  if ("aeiou".includes(ch)) {
    vowels++;
  } else if (ch >= "a" && ch <= "z") {
    consonants++;
  }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);


/* Q5: Replace wrong word */
console.log("\nQ5) Replace wrong word:");

function correctfn(string, wrong, correct) {
  return string.replace(wrong, correct);
}

console.log(correctfn("He is a bad leader", "bad", "great"));


/* Q6: Filter numbers greater than 5 */
console.log("\nQ6) Numbers greater than 5:");

let inputArr = [1,2,3,9,10,7,5,4,3];
let result = inputArr.filter(num => num > 5);
console.log(result);


/* Q7: Calculate average using map & reduce */
console.log("\nQ7) Student averages:");

const students = [
  { name: "Ram", scores: [80, 70, 60] },
  { name: "Mohan", scores: [80, 70, 90] },
  { name: "Sai", scores: [60, 70, 80] },
  { name: "Hemang", scores: [90, 90, 80, 80] },
];

let averages = students.map(student => ({
  name: student.name,
  average:
    student.scores.reduce((sum, score) => sum + score, 0) /
    student.scores.length
}));

console.log(averages);


/* Q8: Repeated sum of digits */
console.log("\nQ8) Repeated sum of digits:");

function repeatedSum(num) {
  while (num > 9) {
    num = num
      .toString()
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
  }
  return num;
}

console.log("456 ->", repeatedSum(456));


/* Q9: Count number of words */
console.log("\nQ9) Word count:");

function wordCount(paragraph) {
  return paragraph.trim().split(/\s+/).length;
}

console.log(wordCount("Sahil is building global systems for leadership."));


/* Q10: Reverse string */
console.log("\nQ10) Reverse string:");

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log("Hello ->", reverseString("Hello"));


/* Q11: Find average from object structure */
console.log("\nQ11) Student average from object:");

const data = [
  {
    name: "student1",
    subjects: {
      subject1: 44,
      subject2: 56,
      subject3: 87,
      subject4: 97,
      subject5: 37
    }
  },
  {
    name: "student2",
    subjects: {
      subject1: 44,
      subject2: 56,
      subject3: 87,
      subject4: 97,
      subject5: 37
    }
  },
  {
    name: "student3",
    subjects: {
      subject1: 44,
      subject2: 56,
      subject3: 87,
      subject4: 97,
      subject5: 37
    }
  }
];

let studentAverages = data.map(student => {
  let marks = Object.values(student.subjects);
  let avg =
    marks.reduce((sum, mark) => sum + mark, 0) /
    marks.length;

  return {
    name: student.name,
    average: avg
  };
});

console.log(studentAverages);
