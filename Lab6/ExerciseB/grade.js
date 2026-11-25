// Error 1 (grade.html, Line 8): Missing <link rel="stylesheet" href="style.css"> in <head>.
// Error 2 (grade.html, Line 9): onsubmit="checkMark()" did not use "return checkMark()", causing page reload/result disappearance.
// Error 3 (grade.html, Line 18): onclick="showtable()" had wrong function casing (lowercase 't' instead of camelCase showTable()).
// Error 4 (grade.html, Line 20): <script src="grades.js"></script> pointed to non-existent "grades.js" instead of "grade.js".
// Error 5 (grade.js, Line 2 & 3): Missing "=" assignment operator after let name and let mark; also line 3 had ")" instead of "]".
// Error 6 (grade.js, Line 4): if (name = "") used single "=" assignment instead of "===" comparison.
// Error 7 (grade.js, Line 5): Missing closing "}" for the if (name === "") block.
// Error 8 (grade.js, Line 8): isNan(mark) had wrong casing (should be isNaN(mark)).
// Error 9 (grade.js, Line 14): if (mark < 0 && mark > 100) used && instead of || (a number cannot be both < 0 and > 100).
// Error 10 (grade.js, Line 16): mark  parseInt(mark) was missing "=" assignment operator.
// Error 11 (grade.js, Line 23 & 24 & 26): Missing ")" in else if (mark >= 50, missing ";" after "c", and missing "=" in grade "F".
// Error 12 (grade.js, Line 28 & 30): getElementByID had wrong casing (getElementById), missing "=" on innerHTML, and style.colour was misspelled (style.color).
// Error 13 (grade.js, Line 38): Loop started at i = 1 instead of i = 0, skipping grade "A".
// Error 14 (grade.js, Line 43): innerHtml had wrong casing (innerHTML) and was placed outside showTable().

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let markInput = document.forms["gradeForm"]["mark"].value.trim();

  // Validate empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extension: Validate empty mark field
  if (markInput === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Validate non-numeric mark
  if (isNaN(markInput)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  let mark = Number(markInput);

  // Validate mark range (0-100)
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine letter grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Extension: Set result colour based on grade (A/B -> green, C -> orange, F -> red)
  let colour;
  if (grade === "A" || grade === "B") {
    colour = "green";
  } else if (grade === "C") {
    colour = "orange";
  } else {
    colour = "red";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;
  resultEl.style.color = colour;

  // Extension: Display date and time when checked
  const checkedEl = document.getElementById("checkedTime");
  checkedEl.innerHTML = "Checked on: " + new Date().toString();
  checkedEl.style.color = colour;

  return false; // Prevent form submission reload so result stays visible
}

// Extension: Generates a random whole number from 0 to 100 into the mark field
function generateRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Builds and displays the grade range table starting from index 0
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark range</th></tr></thead><tbody>";

  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</tbody></table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}