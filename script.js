/*
  STUDENT TASK FILE
  Implement the functions below. The dashboard HTML and CSS are already provided.
  Do not change the sample data unless your instructor asks you to.
*/

const students = [
  { id: 1, name: "Amina Hassan", email: "amina@example.com", course: "Web Development", status: "Active", balance: 0 },
  { id: 2, name: "Brian Otieno", email: "brian@example.com", course: "Data Analytics", status: "Pending", balance: 12500 },
  { id: 3, name: "Carol Wanjiku", email: "carol@example.com", course: "Graphic Design", status: "Active", balance: 3500 },
  { id: 4, name: "David Mwangi", email: "david@example.com", course: "Cyber Security", status: "Inactive", balance: 8000 },
  { id: 5, name: "Esther Njeri", email: "esther@example.com", course: "Web Development", status: "Active", balance: 0 },
  { id: 6, name: "Felix Kiptoo", email: "felix@example.com", course: "Data Analytics", status: "Pending", balance: 6000 },
  { id: 7, name: "Grace Achieng", email: "grace@example.com", course: "Graphic Design", status: "Active", balance: 0 },
  { id: 8, name: "Hassan Ali", email: "hassan@example.com", course: "Cyber Security", status: "Pending", balance: 9500 }
];

const courses = ["Web Development", "Data Analytics", "Graphic Design", "Cyber Security"];

// TASK 1 — VARIABLES & DOM
// Select and store references to the table body, search input, status filter,
// statistics elements, dialog, form fields, and toast element.

// TASK 2 — FUNCTIONS & ARRAYS
// Create a function named displayStudents(studentList).
// Use a loop/forEach to create table rows and display each student's:
// name + email, course, status badge, fee balance, and action button.
// Hint: use innerHTML or createElement().


// TASK 3 — TEMPLATE LITERALS & FUNCTIONS
// Create a function formatCurrency(amount) that returns a value such as "KES 12,500".


// TASK 4 — CONTROL STRUCTURES
// Create a function updateDashboardStats().
// Use if/else or other control structures and array methods/loops to calculate:
// total students, active students, total pending fee balance, number of courses,
// new registrations (use a reasonable count from the sample array),
// fully cleared students, and students requiring follow-up (balance > 0).

// TASK 5 — ARRAY METHODS & SEARCH
// Add an input event listener to searchInput.
// Filter students by name OR course (case-insensitive), then call displayStudents().
// When the search is cleared, show all students.


// TASK 6 — CONTROL STRUCTURES & FILTERING
// Add a change event listener to statusFilter.
// Show all students or only students matching the selected status.
// Search and status filtering should work together.


// TASK 7 — DOM EVENTS
// When the "Add student" button is clicked, open studentDialog using showModal().
// When the close/cancel button is clicked, the dialog should close.


// TASK 8 — FORM VALIDATION
// On form submission, prevent the default action.
// Check that name, email and course are supplied and balance is not negative.
// Use if/else to display a useful error/success message.

// TASK 9 — ARRAYS: ADDING DATA
// If the form is valid, create a new student object with a unique id.
// Add it to the students array using push(), reset the form, close the dialog,
// then refresh the table and dashboard statistics.

// TASK 10 — EVENT DELEGATION
// Add ONE click listener to the table body.
// If a row's action button is clicked, find the relevant student and show
// their name and fee balance in a toast message.

// TASK 11 — INITIAL PAGE LOAD
// Call the required functions so the dashboard displays correct data immediately.

// BONUS CHALLENGES
// A. Add a button to sort students alphabetically by name.
// B. Add a filter to show only students with outstanding balances.
// C. Add a delete action using splice() or filter() and refresh the dashboard.
// D. Save the students array to localStorage and restore it when the page loads.

// Suggested helper:

// Write your solution below this line.

const studentTableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const resultCount = document.getElementById("resultCount");
const studentDialog = document.getElementById("studentDialog");
const addStudentBtn = document.getElementById("addStudentBtn");
const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const studentEmailInput = document.getElementById("studentEmail");
const studentCourseInput = document.getElementById("studentCourse");
const studentBalanceInput = document.getElementById("studentBalance");
const toast = document.getElementById("toast");

studentForm.noValidate = true;

const statElements = {
  total: document.getElementById("totalStudents"),
  active: document.getElementById("activeStudents"),
  fees: document.getElementById("pendingFees"),
  courses: document.getElementById("courseCount"),
  newThisMonth: document.getElementById("newThisMonth"),
  cleared: document.getElementById("feeCleared"),
  followUps: document.getElementById("followUps")
};

let toastTimer;

function formatCurrency(amount) {
  return `KES ${Number(amount).toLocaleString("en-KE")}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function displayStudents(studentList) {
  if (studentList.length === 0) {
    studentTableBody.innerHTML = '<tr><td colspan="5">No students match your search.</td></tr>';
    resultCount.textContent = "No students found";
    return;
  }

  studentTableBody.innerHTML = studentList.map(student => {
    const initials = student.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0))
      .join("")
      .toUpperCase();

    return `
      <tr data-student-id="${escapeHtml(student.id)}">
        <td>
          <div class="student-cell">
            <span class="mini-avatar">${escapeHtml(initials)}</span>
            <span>${escapeHtml(student.name)}<small>${escapeHtml(student.email)}</small></span>
          </div>
        </td>
        <td>${escapeHtml(student.course)}</td>
        <td><span class="badge ${escapeHtml(student.status)}">${escapeHtml(student.status)}</span></td>
        <td>${formatCurrency(student.balance)}</td>
        <td><button class="action-btn" type="button" data-action="view" aria-label="View fees for ${escapeHtml(student.name)}">•••</button></td>
      </tr>`;
  }).join("");

  resultCount.textContent = `Showing ${studentList.length} of ${students.length} students`;
}

function updateDashboardStats() {
  const activeStudents = students.filter(student => student.status === "Active").length;
  const outstandingBalance = students.reduce((total, student) => total + Number(student.balance), 0);
  const clearedStudents = students.filter(student => Number(student.balance) === 0).length;
  const studentsToFollowUp = students.filter(student => Number(student.balance) > 0).length;

  statElements.total.textContent = students.length;
  statElements.active.textContent = activeStudents;
  statElements.fees.textContent = formatCurrency(outstandingBalance);
  statElements.courses.textContent = courses.length;
  statElements.newThisMonth.textContent = Math.min(3, students.length);
  statElements.cleared.textContent = clearedStudents;
  statElements.followUps.textContent = studentsToFollowUp;
}

function refreshStudentList() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm)
      || student.course.toLowerCase().includes(searchTerm);
    const matchesStatus = selectedStatus === "all" || student.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  displayStudents(filteredStudents);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3000);
}

searchInput.addEventListener("input", refreshStudentList);
statusFilter.addEventListener("change", refreshStudentList);

addStudentBtn.addEventListener("click", () => studentDialog.showModal());

document.querySelectorAll(".close-btn, .secondary-btn").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    studentDialog.close();
  });
});

studentForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = studentNameInput.value.trim();
  const email = studentEmailInput.value.trim();
  const course = studentCourseInput.value;
  const balance = studentBalanceInput.value.trim() === ""
    ? 0
    : Number(studentBalanceInput.value);

  if (!name || !email || !course || !studentEmailInput.checkValidity() || !Number.isFinite(balance) || balance < 0) {
    showToast("Please enter a name, valid email, course, and non-negative balance.");
    return;
  }

  if (!courses.includes(course)) {
    showToast("Please select a course from the list.");
    return;
  }

  const nextId = Math.max(0, ...students.map(student => Number(student.id) || 0)) + 1;
  students.push({ id: nextId, name, email, course, status: "Active", balance });

  studentForm.reset();
  studentDialog.close();
  refreshStudentList();
  updateDashboardStats();
  showToast(`${name} has been added to StudentHub.`);
});

studentTableBody.addEventListener("click", event => {
  const actionButton = event.target.closest("button[data-action='view']");
  if (!actionButton) return;

  const row = actionButton.closest("tr[data-student-id]");
  const student = students.find(item => String(item.id) === row.dataset.studentId);
  if (student) {
    showToast(`${student.name} · Fee balance: ${formatCurrency(student.balance)}`);
  }
});

refreshStudentList();
updateDashboardStats();
