function calculate(marks) {
  const total = marks.reduce((sum, m) => sum + m, 0);
  return { total, percentage: total / marks.length };
}

function getGrade(p) {
  if (p >= 90) return "A+";
  else if (p >= 80) return "A";
  else if (p >= 70) return "B";
  else if (p >= 60) return "C";
  else if (p >= 40) return "D";
  else return "F (Fail)";
}

document.getElementById("calculate").addEventListener("click", () => {
  const result = document.getElementById("result");
  const name = document.getElementById("name").value.trim();
  const values = [...document.querySelectorAll(".mark")].map(i => i.value);
  const marks = values.map(Number);
  const invalid = values.some((v, i) => v === "" || marks[i] < 0 || marks[i] > 100);

  if (!name || invalid) {
    result.className = "error";
    result.textContent = "Enter the student name and all marks between 0 and 100.";
    return;
  }
  const { total, percentage } = calculate(marks);
  result.className = "";
  result.textContent = `Name: ${name}
Total: ${total} / ${marks.length * 100}
Percentage: ${percentage.toFixed(2)}%
Grade: ${getGrade(percentage)}`;
});
