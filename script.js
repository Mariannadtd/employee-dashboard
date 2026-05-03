const content = document.getElementById("content");
const pageTitle = document.getElementById("pageTitle");
const addBtn = document.getElementById("addBtn");
const seedBtnHeader = document.getElementById("seedBtnHeader");

const monthSelect = document.getElementById("monthSelect");
const yearSelect = document.getElementById("yearSelect");

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const POSITIONS = ["Junior", "Middle", "Senior", "Lead", "Architect", "BO"];

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let currentView = "projects";

function getPeriodKey() {
  return `${currentYear}-${currentMonth}`;
}

function fillPeriodSelectors() {
  monthSelect.innerHTML = MONTHS.map((month, index) => {
    return `<option value="${index}">${month}</option>`;
  }).join("");

  yearSelect.innerHTML = [2025, 2026, 2027]
    .map((year) => {
      return `<option value="${year}">${year}</option>`;
    })
    .join("");

  monthSelect.value = currentMonth;
  yearSelect.value = currentYear;
}

const DEFAULT_PROJECTS = [
  {
    id: crypto.randomUUID(),
    companyName: "TechCorp",
    projectName: "E-Commerce Platform",
    budget: 12500,
    capacity: 3,
    income: -3958.33,
  },
  {
    id: crypto.randomUUID(),
    companyName: "TechCorp",
    projectName: "Mobile Banking App",
    budget: 16650,
    capacity: 2,
    income: 2767.5,
  },
  {
    id: crypto.randomUUID(),
    companyName: "MediCare Solutions",
    projectName: "Healthcare Portal",
    budget: 15000,
    capacity: 3,
    income: -4325,
  },
  {
    id: crypto.randomUUID(),
    companyName: "DataViz Inc",
    projectName: "Analytics Dashboard",
    budget: 7900,
    capacity: 1,
    income: -1250,
  },
  {
    id: crypto.randomUUID(),
    companyName: "SalesPro",
    projectName: "CRM System",
    budget: 10000,
    capacity: 2,
    income: -775,
  },
];

const DEFAULT_EMPLOYEES = [
  {
    id: crypto.randomUUID(),
    name: "John",
    surname: "Smith",
    dob: "1994-04-12",
    position: "Middle",
    salary: 7500,
    projectName: "E-Commerce Platform",
    capacity: 1,
    fit: 0.95,
    vacation: "-",
    effective: 0.95,
    revenue: 3958.33,
    cost: 3750,
    profit: 208.33,
  },
  {
    id: crypto.randomUUID(),
    name: "Michael",
    surname: "Williams",
    dob: "1988-11-03",
    position: "Senior",
    salary: 14200,
    projectName: "E-Commerce Platform",
    capacity: 1,
    fit: 1,
    vacation: "-",
    effective: 1,
    revenue: 4166.67,
    cost: 7100,
    profit: -2933.33,
  },
  {
    id: crypto.randomUUID(),
    name: "Sarah",
    surname: "Johnson",
    dob: "1991-07-22",
    position: "Middle",
    salary: 10800,
    projectName: "E-Commerce Platform",
    capacity: 1,
    fit: 1,
    vacation: "-",
    effective: 1,
    revenue: 4166.67,
    cost: 5400,
    profit: -1233.33,
  },
  {
    id: crypto.randomUUID(),
    name: "David",
    surname: "Jones",
    dob: "1985-02-18",
    position: "Lead",
    salary: 15800,
    projectName: "Mobile Banking App",
    capacity: 1,
    fit: 1,
    vacation: "-",
    effective: 1,
    revenue: 5000,
    cost: 7900,
    profit: -2900,
  },
  {
    id: crypto.randomUUID(),
    name: "Emily",
    surname: "Brown",
    dob: "1996-09-09",
    position: "Junior",
    salary: 10300,
    projectName: "Mobile Banking App",
    capacity: 0.9,
    fit: 1,
    vacation: "-",
    effective: 0.9,
    revenue: 4500,
    cost: 5150,
    profit: -650,
  },
];

let monthlyData = JSON.parse(localStorage.getItem("monthlyData")) || {};

function normalizeEmployee(employee) {
  if (employee.surname) {
    return employee;
  }

  const [name, ...surnameParts] = employee.name.split(" ");

  return {
    ...employee,
    id: employee.id || crypto.randomUUID(),
    name,
    surname: surnameParts.join(" ") || "Unknown",
    dob: employee.dob || "1990-01-01",
    position: employee.position || "Middle",
    salary: employee.salary || employee.cost * 2 || 5000,
  };
}

function createDefaultMonthData() {
  return {
    projects: structuredClone(DEFAULT_PROJECTS),
    employees: structuredClone(DEFAULT_EMPLOYEES),
  };
}

function getCurrentData() {
  const periodKey = getPeriodKey();

  if (!monthlyData[periodKey]) {
    monthlyData[periodKey] = createDefaultMonthData();
    saveData();
  }

  monthlyData[periodKey].employees =
    monthlyData[periodKey].employees.map(normalizeEmployee);

  monthlyData[periodKey].projects = monthlyData[periodKey].projects.map(
    (project) => {
      return {
        ...project,
        id: project.id || crypto.randomUUID(),
      };
    },
  );

  saveData();

  return monthlyData[periodKey];
}

function saveData() {
  localStorage.setItem("monthlyData", JSON.stringify(monthlyData));
}

function getMonthName(monthIndex) {
  return MONTHS[Number(monthIndex)];
}

function clearVacationsFromEmployees(employeesToClear) {
  return employeesToClear.map((employee) => {
    return {
      ...employee,
      vacation: "-",
    };
  });
}

function formatCurrency(value) {
  return `$${Number(value).toFixed(2)}`;
}

function getIncomeClass(value) {
  return value >= 0 ? "positive" : "negative";
}

function getFullName(employee) {
  return `${employee.name} ${employee.surname}`;
}

function getAge(dateOfBirth) {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age -= 1;
  }

  return age;
}

function getEmployeePayment(employee) {
  if (!employee.projectName) {
    return employee.salary * 0.5;
  }

  return employee.salary * Math.max(0.5, Number(employee.capacity || 0));
}

function getEmployeeAssignmentsCount(employee) {
  return employee.projectName ? 1 : 0;
}

function getEmployeeCapacityText(employee) {
  const usedCapacity = employee.projectName ? Number(employee.capacity) : 0;

  return `${usedCapacity.toFixed(1)}/1.5`;
}

function getProjectTotalCapacity(project) {
  if (typeof project.capacity === "number") {
    return project.capacity;
  }

  if (typeof project.capacity === "string" && project.capacity.includes("/")) {
    return Number(project.capacity.split("/")[1]);
  }

  return Number(project.capacity);
}

function getProjectEmployeesCount(projectName) {
  const currentData = getCurrentData();
  const currentEmployees = currentData.employees;

  return currentEmployees.filter((employee) => {
    return employee.projectName === projectName;
  }).length;
}

function getProjectUsedCapacity(projectName) {
  const currentData = getCurrentData();
  const currentEmployees = currentData.employees;

  const projectEmployees = currentEmployees.filter((employee) => {
    return employee.projectName === projectName;
  });

  return projectEmployees.reduce((sum, employee) => {
    return sum + Number(employee.effective || 0);
  }, 0);
}

function createProjectRow(project) {
  const usedCapacity = getProjectUsedCapacity(project.projectName);
  const totalCapacity = getProjectTotalCapacity(project);
  const isOverCapacity = usedCapacity > totalCapacity;

  return `
    <tr>
      <td>${project.companyName}</td>
      <td>${project.projectName}</td>
      <td>${formatCurrency(project.budget)}</td>
      <td class="${isOverCapacity ? "negative" : ""}">
        ${usedCapacity.toFixed(1)}/${totalCapacity}
      </td>
      <td>
        <button class="btn btn-primary show-employees-btn" data-project="${project.projectName}">
          Show Employees (${getProjectEmployeesCount(project.projectName)})
        </button>
      </td>
      <td class="${getIncomeClass(project.income)}">
        ${formatCurrency(project.income)}
      </td>
      <td>
        <button class="btn btn-danger delete-project-btn" data-project="${project.projectName}">
          Delete
        </button>
      </td>
    </tr>
  `;
}

function createEmployeePopupRow(employee) {
  return `
    <tr>
      <td><a href="#">${getFullName(employee)}</a></td>
      <td>${Number(employee.capacity || 0).toFixed(2)}</td>
      <td>${Number(employee.fit || 0).toFixed(2)}</td>
      <td>${employee.vacation}</td>
      <td>${Number(employee.effective || 0).toFixed(3)}</td>
      <td>${formatCurrency(employee.revenue || 0)}</td>
      <td>${formatCurrency(employee.cost || 0)}</td>
      <td class="${getIncomeClass(employee.profit || 0)}">
        ${formatCurrency(employee.profit || 0)}
      </td>
      <td>
        <button
          class="btn btn-primary edit-assignment-btn"
          data-employee="${employee.id}"
          data-project="${employee.projectName}"
          data-capacity="${employee.capacity || 0}"
          data-fit="${employee.fit || 0}"
        >
          Edit
        </button>

        <button
          class="btn btn-danger unassign-btn"
          data-employee="${employee.id}"
          data-project="${employee.projectName}"
        >
          Unassign
        </button>
      </td>
    </tr>
  `;
}

function createEmployeeRow(employee) {
  const assignmentsCount = getEmployeeAssignmentsCount(employee);
  const capacityText = getEmployeeCapacityText(employee);
  const isAtMaxCapacity = Number(employee.capacity || 0) >= 1.5;

  return `
    <tr>
      <td>${employee.name}</td>
      <td>${employee.surname}</td>
      <td>${getAge(employee.dob)}</td>
      <td>
        <select class="inline-position" data-employee="${employee.id}">
          ${POSITIONS.map((position) => {
            return `
              <option value="${position}" ${
                position === employee.position ? "selected" : ""
              }>
                ${position}
              </option>
            `;
          }).join("")}
        </select>
      </td>
      <td>
        <input
          class="inline-salary"
          data-employee="${employee.id}"
          type="number"
          min="1"
          step="0.01"
          value="${Number(employee.salary).toFixed(2)}"
        />
      </td>
      <td>${formatCurrency(getEmployeePayment(employee))}</td>
      <td>
        <button class="btn btn-primary show-assignments-btn" data-employee="${employee.id}">
          Show Assignments (${assignmentsCount}) ${capacityText}
        </button>
      </td>
      <td class="${getIncomeClass(employee.profit || 0)}">
        ${formatCurrency(employee.profit || 0)}
      </td>
      <td>
        <button class="btn btn-primary availability-btn" data-employee="${employee.id}">
          Availability
        </button>
        <button
          class="btn btn-primary assign-btn"
          data-employee="${employee.id}"
          ${isAtMaxCapacity ? "disabled" : ""}
        >
          Assign
        </button>
        <button class="btn btn-danger delete-employee-btn" data-employee="${employee.id}">
          Delete
        </button>
      </td>
    </tr>
  `;
}

function renderProjects() {
  pageTitle.textContent = "Projects";
  addBtn.textContent = "+ Add Project";

  const currentData = getCurrentData();
  const projects = currentData.projects;

  content.innerHTML = `
    <table class="table">
      <thead>
        <tr>
          <th>Company Name ⇅ ⌕</th>
          <th>Project Name ⇅ ⌕</th>
          <th>Budget ⇅</th>
          <th>Employee Capacity ⇅</th>
          <th>Employees</th>
          <th>Estimated Income ⇅</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        ${projects.map(createProjectRow).join("")}
      </tbody>
    </table>

    <p class="total-income">
      <strong>Total Estimated Income:</strong>
      <span class="negative">$-16240.83</span>
      <span class="muted">(Bench payments: $8700.00)</span>
    </p>
  `;
}

function renderEmployees() {
  pageTitle.textContent = "Employees";
  addBtn.textContent = "+ Add Employee";

  const currentData = getCurrentData();
  const currentEmployees = currentData.employees;

  content.innerHTML = `
    <table class="table">
      <thead>
        <tr>
          <th>Name ⇅ ⌕</th>
          <th>Surname ⇅ ⌕</th>
          <th>Age ⇅</th>
          <th>Position ⇅ ⌕</th>
          <th>Salary ⇅</th>
          <th>Estimated Payment ⇅</th>
          <th>Project</th>
          <th>Projected Income ⇅</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        ${
          currentEmployees.length > 0
            ? currentEmployees.map(createEmployeeRow).join("")
            : `<tr>
                <td colspan="9" class="empty">
                  No employees yet
                </td>
              </tr>`
        }
      </tbody>
    </table>
  `;
}

function renderCurrentView() {
  if (currentView === "projects") {
    renderProjects();
    return;
  }

  renderEmployees();
}

function closeModal() {
  document.getElementById("modalRoot").innerHTML = "";
}

function openSeedModal() {
  const modalRoot = document.getElementById("modalRoot");
  const currentPeriodKey = getPeriodKey();

  const availablePeriodKeys = Object.keys(monthlyData).filter((periodKey) => {
    return periodKey !== currentPeriodKey;
  });

  modalRoot.innerHTML = `
    <div class="modal-backdrop seed-modal-backdrop">
      <div class="modal seed-modal">
        <div class="modal__header seed-modal__header">
          <h3>Seed Data from Month</h3>
          <button class="modal__close" id="modalClose">×</button>
        </div>

        <div class="modal__body seed-modal__body">
          ${
            availablePeriodKeys.length > 0
              ? `
                <p class="seed-modal__hint">
                  Select a month to copy its data to the current month
                  (<strong>${getMonthName(currentMonth)} ${currentYear}</strong>):
                </p>

                <table class="table seed-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Month</th>
                      <th>Projects</th>
                      <th>Employees</th>
                      <th>Total Est. Income</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    ${availablePeriodKeys
                      .map((periodKey) => {
                        const [year, month] = periodKey.split("-");
                        const monthData = monthlyData[periodKey];

                        const totalIncome = monthData.projects.reduce(
                          (sum, project) => {
                            return sum + Number(project.income || 0);
                          },
                          0,
                        );

                        return `
                          <tr>
                            <td>${year}</td>
                            <td>${getMonthName(month)}</td>
                            <td>${monthData.projects.length}</td>
                            <td>${monthData.employees.length}</td>
                            <td class="${getIncomeClass(totalIncome)}">
                              ${formatCurrency(totalIncome)}
                            </td>
                            <td>
                              <button
                                class="btn seed-btn seed-period-btn"
                                data-period="${periodKey}"
                              >
                                Seed
                              </button>
                            </td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              `
              : `
                <p class="empty">
                  No other months with data yet. Change month first, then come back.
                </p>
              `
          }
        </div>
      </div>
    </div>
  `;

  document.getElementById("modalClose").addEventListener("click", closeModal);

  document
    .querySelector(".seed-modal-backdrop")
    .addEventListener("click", (event) => {
      if (event.target.classList.contains("seed-modal-backdrop")) {
        closeModal();
      }
    });
}

function openEmployeesPopup(projectName) {
  const modalRoot = document.getElementById("modalRoot");

  const currentData = getCurrentData();
  const currentEmployees = currentData.employees;

  const projectEmployees = currentEmployees.filter((employee) => {
    return employee.projectName === projectName;
  });

  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal">
        <div class="modal__header">
          <h3>Employees on ${projectName}</h3>
          <button class="modal__close" id="modalClose">×</button>
        </div>

        <div class="modal__body">
          <table class="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Capacity</th>
                <th>Fit</th>
                <th>Vacation</th>
                <th>Effective</th>
                <th>Revenue</th>
                <th>Cost</th>
                <th>Profit</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              ${
                projectEmployees.length > 0
                  ? projectEmployees.map(createEmployeePopupRow).join("")
                  : `<tr>
                      <td colspan="9" class="empty">
                        No employees assigned to this project
                      </td>
                    </tr>`
              }
            </tbody>
          </table>

          <div class="modal__actions">
            <button class="btn" id="modalCloseBottom">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("modalClose").addEventListener("click", closeModal);

  document
    .getElementById("modalCloseBottom")
    .addEventListener("click", closeModal);

  document
    .querySelector(".modal-backdrop")
    .addEventListener("click", (event) => {
      if (event.target.classList.contains("modal-backdrop")) {
        closeModal();
      }
    });
}

function openAssignmentsPopup(employeeId) {
  const modalRoot = document.getElementById("modalRoot");
  const currentData = getCurrentData();

  const employee = currentData.employees.find((item) => {
    return item.id === employeeId;
  });

  if (!employee) {
    return;
  }

  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal">
        <div class="modal__header">
          <h3>Assignments of ${getFullName(employee)}</h3>
          <button class="modal__close" id="modalClose">×</button>
        </div>

        <div class="modal__body">
          <table class="table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Capacity</th>
                <th>Fit</th>
                <th>Vacation</th>
                <th>Effective</th>
                <th>Revenue</th>
                <th>Cost</th>
                <th>Profit</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              ${
                employee.projectName
                  ? `
                    <tr>
                      <td><a href="#">${employee.projectName}</a></td>
                      <td>${Number(employee.capacity || 0).toFixed(2)}</td>
                      <td>${Number(employee.fit || 0).toFixed(2)}</td>
                      <td>${employee.vacation}</td>
                      <td>${Number(employee.effective || 0).toFixed(3)}</td>
                      <td>${formatCurrency(employee.revenue || 0)}</td>
                      <td>${formatCurrency(employee.cost || 0)}</td>
                      <td class="${getIncomeClass(employee.profit || 0)}">
                        ${formatCurrency(employee.profit || 0)}
                      </td>
                      <td>
                        <button
                          class="btn btn-primary edit-assignment-btn"
                          data-employee="${employee.id}"
                          data-project="${employee.projectName}"
                          data-capacity="${employee.capacity || 0}"
                          data-fit="${employee.fit || 0}"
                        >
                          Edit
                        </button>

                        <button
                          class="btn btn-danger unassign-btn"
                          data-employee="${employee.id}"
                          data-project="${employee.projectName}"
                        >
                          Unassign
                        </button>
                      </td>
                    </tr>
                  `
                  : `<tr>
                      <td colspan="9" class="empty">
                        No assignments yet
                      </td>
                    </tr>`
              }
            </tbody>
          </table>

          <div class="modal__actions">
            <button class="btn" id="modalCloseBottom">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("modalClose").addEventListener("click", closeModal);

  document
    .getElementById("modalCloseBottom")
    .addEventListener("click", closeModal);

  document
    .querySelector(".modal-backdrop")
    .addEventListener("click", (event) => {
      if (event.target.classList.contains("modal-backdrop")) {
        closeModal();
      }
    });
}

function openUnassignConfirmation(employeeId, projectName) {
  const modalRoot = document.getElementById("modalRoot");
  const currentData = getCurrentData();

  const employee = currentData.employees.find((item) => {
    return item.id === employeeId;
  });

  if (!employee) {
    return;
  }

  modalRoot.innerHTML += `
    <div class="confirm-backdrop">
      <div class="confirm-modal">
        <h2>Unassign Confirmation</h2>

        <p>
          You want to unassign <strong>${getFullName(employee)}</strong>
          from <strong>${projectName}</strong>?
        </p>

        <div class="confirm-info">
          <p><strong>Assigned Capacity:</strong> <span>${Number(
            employee.capacity || 0,
          ).toFixed(1)}</span></p>
          <p><strong>Employee Salary Share:</strong> <span>${formatCurrency(
            getEmployeePayment(employee),
          )}</span></p>
          <p><strong>Budget Share:</strong> <span>${formatCurrency(
            employee.revenue || 0,
          )}</span></p>
          <p><strong>Employee Estimated Income:</strong> <span class="${getIncomeClass(
            employee.profit || 0,
          )}">${formatCurrency(employee.profit || 0)}</span></p>
          <p><strong>Current Project Capacity:</strong> <span>${Number(
            employee.capacity || 0,
          ).toFixed(1)}</span></p>
          <p><strong>Capacity After Unassignment:</strong> <span>0.0</span></p>
        </div>

        <div class="confirm-actions">
          <button class="btn" id="cancelUnassign">Cancel</button>
          <button class="btn btn-danger" id="confirmUnassign">Unassign</button>
        </div>
      </div>
    </div>
  `;

  document
    .getElementById("cancelUnassign")
    .addEventListener("click", closeConfirmModal);

  document.getElementById("confirmUnassign").addEventListener("click", () => {
    employee.projectName = "";
    employee.capacity = 0;
    employee.fit = 0;
    employee.effective = 0;
    employee.revenue = 0;
    employee.cost = 0;
    employee.profit = 0;

    saveData();
    closeConfirmModal();
    closeModal();
    renderCurrentView();
  });
}

function closeConfirmModal() {
  const confirmBackdrop = document.querySelector(".confirm-backdrop");

  if (confirmBackdrop) {
    confirmBackdrop.remove();
  }
}

function openEditAssignment(employeeId, project, capacity, fit) {
  const modalRoot = document.getElementById("modalRoot");
  const currentData = getCurrentData();

  const employee = currentData.employees.find((item) => {
    return item.id === employeeId;
  });

  if (!employee) {
    return;
  }

  modalRoot.innerHTML += `
    <div class="edit-modal">
      <h3>Edit Assignment</h3>

      <p><strong>${getFullName(employee)}</strong> on <strong>${project}</strong></p>

      <div class="edit-row">
        <label>
          Capacity (0.0 - 1.5):
          <span id="capValue">${Number(capacity).toFixed(2)}</span>
        </label>
        <input type="range" min="0" max="1.5" step="0.1" value="${capacity}" id="capRange">
      </div>

      <div class="edit-row">
        <label>
          Project Fit (0.0 - 1.0):
          <span id="fitValue">${Number(fit).toFixed(2)}</span>
        </label>
        <input type="range" min="0" max="1" step="0.05" value="${fit}" id="fitRange">
      </div>

      <div class="edit-actions">
        <button class="btn" id="cancelEdit">Cancel</button>
        <button class="btn btn-primary" id="saveEdit">Save</button>
      </div>
    </div>
  `;

  const capRange = document.getElementById("capRange");
  const fitRange = document.getElementById("fitRange");
  const capValue = document.getElementById("capValue");
  const fitValue = document.getElementById("fitValue");

  capRange.addEventListener("input", () => {
    capValue.textContent = Number(capRange.value).toFixed(2);
  });

  fitRange.addEventListener("input", () => {
    fitValue.textContent = Number(fitRange.value).toFixed(2);
  });

  document
    .getElementById("cancelEdit")
    .addEventListener("click", closeEditModal);

  document.getElementById("saveEdit").addEventListener("click", () => {
    employee.capacity = Number(capRange.value);
    employee.fit = Number(fitRange.value);
    employee.effective = employee.capacity * employee.fit;
    employee.cost = employee.salary * Math.max(0.5, employee.capacity);
    employee.profit = Number(employee.revenue || 0) - employee.cost;

    saveData();
    closeEditModal();
    closeModal();
    renderCurrentView();
  });
}

function closeEditModal() {
  const modal = document.querySelector(".edit-modal");

  if (modal) {
    modal.remove();
  }
}

function validateName(value) {
  return /^[a-zA-ZА-Яа-яЁё\s-]+$/.test(value.trim());
}

function validateAdult(dateOfBirth) {
  return getAge(dateOfBirth) >= 18;
}

function openAddProjectModal() {
  const modalRoot = document.getElementById("modalRoot");

  modalRoot.innerHTML = `
    <div class="panel-backdrop">
      <aside class="side-panel">
        <div class="modal__header">
          <h3>Add New Project</h3>
          <button class="modal__close" id="modalClose">×</button>
        </div>

        <form class="project-form" id="projectForm">
          <label>
            Project Name: *
            <input type="text" id="projectNameInput" />
            <span class="field-error" id="projectNameError"></span>
          </label>

          <label>
            Company Name: *
            <input type="text" id="companyNameInput" />
            <span class="field-error" id="companyNameError"></span>
          </label>

          <label>
            Budget: *
            <input type="number" id="budgetInput" min="1" step="0.01" />
            <span class="field-error" id="budgetError"></span>
          </label>

          <label>
            Employee Capacity: *
            <input type="number" id="capacityInput" min="1" step="1" />
            <span class="field-error" id="capacityError"></span>
          </label>

          <div class="form-actions">
            <button type="button" class="btn" id="cancelProject">Cancel</button>
            <button type="submit" class="btn btn-primary" id="submitProject" disabled>
              Add
            </button>
          </div>
        </form>
      </aside>
    </div>
  `;

  const projectNameInput = document.getElementById("projectNameInput");
  const companyNameInput = document.getElementById("companyNameInput");
  const budgetInput = document.getElementById("budgetInput");
  const capacityInput = document.getElementById("capacityInput");
  const submitProject = document.getElementById("submitProject");

  const projectNameError = document.getElementById("projectNameError");
  const companyNameError = document.getElementById("companyNameError");
  const budgetError = document.getElementById("budgetError");
  const capacityError = document.getElementById("capacityError");

  function validateProjectForm() {
    let isValid = true;

    if (projectNameInput.value.trim().length < 3) {
      projectNameError.textContent =
        "Project name must be at least 3 characters";
      isValid = false;
    } else {
      projectNameError.textContent = "";
    }

    if (companyNameInput.value.trim().length < 2) {
      companyNameError.textContent =
        "Company name must be at least 2 characters";
      isValid = false;
    } else {
      companyNameError.textContent = "";
    }

    if (Number(budgetInput.value) <= 0) {
      budgetError.textContent = "Budget must be positive";
      isValid = false;
    } else {
      budgetError.textContent = "";
    }

    if (Number(capacityInput.value) < 1) {
      capacityError.textContent = "Capacity must be at least 1";
      isValid = false;
    } else {
      capacityError.textContent = "";
    }

    submitProject.disabled = !isValid;

    return isValid;
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);

  document
    .getElementById("cancelProject")
    .addEventListener("click", closeModal);

  document
    .querySelector(".panel-backdrop")
    .addEventListener("click", (event) => {
      if (event.target.classList.contains("panel-backdrop")) {
        closeModal();
      }
    });

  [projectNameInput, companyNameInput, budgetInput, capacityInput].forEach(
    (input) => {
      input.addEventListener("input", validateProjectForm);
      input.addEventListener("blur", validateProjectForm);
    },
  );

  document.getElementById("projectForm").addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateProjectForm()) {
      return;
    }

    const companyName = companyNameInput.value.trim();
    const projectName = projectNameInput.value.trim();
    const budget = Number(budgetInput.value);
    const capacity = Number(capacityInput.value);

    const newProject = {
      id: crypto.randomUUID(),
      companyName,
      projectName,
      budget,
      capacity,
      income: 0,
    };

    const currentData = getCurrentData();

    currentData.projects.push(newProject);
    saveData();

    closeModal();
    renderCurrentView();
  });
}

function openAddEmployeeModal() {
  const modalRoot = document.getElementById("modalRoot");

  modalRoot.innerHTML = `
    <div class="panel-backdrop">
      <aside class="side-panel">
        <div class="modal__header">
          <h3>Add New Employee</h3>
          <button class="modal__close" id="modalClose">×</button>
        </div>

        <form class="project-form" id="employeeForm">
          <label>
            Name: *
            <input type="text" id="employeeNameInput" />
            <span class="field-error" id="employeeNameError"></span>
          </label>

          <label>
            Surname: *
            <input type="text" id="employeeSurnameInput" />
            <span class="field-error" id="employeeSurnameError"></span>
          </label>

          <label>
            Date of Birth: *
            <input type="date" id="employeeDobInput" />
            <span class="field-error" id="employeeDobError"></span>
          </label>

          <label>
            Position: *
            <select id="employeePositionInput">
              <option value="">Select position</option>
              ${POSITIONS.map((position) => {
                return `<option value="${position}">${position}</option>`;
              }).join("")}
            </select>
            <span class="field-error" id="employeePositionError"></span>
          </label>

          <label>
            Salary: *
            <input type="number" id="employeeSalaryInput" min="1" step="0.01" />
            <span class="field-error" id="employeeSalaryError"></span>
          </label>

          <div class="form-actions">
            <button type="button" class="btn" id="cancelEmployee">Cancel</button>
            <button type="submit" class="btn btn-primary" id="submitEmployee" disabled>
              Add
            </button>
          </div>
        </form>
      </aside>
    </div>
  `;

  const nameInput = document.getElementById("employeeNameInput");
  const surnameInput = document.getElementById("employeeSurnameInput");
  const dobInput = document.getElementById("employeeDobInput");
  const positionInput = document.getElementById("employeePositionInput");
  const salaryInput = document.getElementById("employeeSalaryInput");
  const submitEmployee = document.getElementById("submitEmployee");

  const nameError = document.getElementById("employeeNameError");
  const surnameError = document.getElementById("employeeSurnameError");
  const dobError = document.getElementById("employeeDobError");
  const positionError = document.getElementById("employeePositionError");
  const salaryError = document.getElementById("employeeSalaryError");

  function validateEmployeeForm() {
    let isValid = true;

    if (nameInput.value.trim().length < 3 || !validateName(nameInput.value)) {
      nameError.textContent = "Name must be at least 3 letters";
      isValid = false;
    } else {
      nameError.textContent = "";
    }

    if (
      surnameInput.value.trim().length < 3 ||
      !validateName(surnameInput.value)
    ) {
      surnameError.textContent = "Surname must be at least 3 letters";
      isValid = false;
    } else {
      surnameError.textContent = "";
    }

    if (!dobInput.value) {
      dobError.textContent = "Date of birth is required";
      isValid = false;
    } else if (!validateAdult(dobInput.value)) {
      dobError.textContent = "Employee must be 18+ years old";
      isValid = false;
    } else {
      dobError.textContent = "";
    }

    if (!positionInput.value) {
      positionError.textContent = "Position is required";
      isValid = false;
    } else {
      positionError.textContent = "";
    }

    if (Number(salaryInput.value) <= 0) {
      salaryError.textContent = "Salary must be positive";
      isValid = false;
    } else {
      salaryError.textContent = "";
    }

    submitEmployee.disabled = !isValid;

    return isValid;
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);

  document
    .getElementById("cancelEmployee")
    .addEventListener("click", closeModal);

  document
    .querySelector(".panel-backdrop")
    .addEventListener("click", (event) => {
      if (event.target.classList.contains("panel-backdrop")) {
        closeModal();
      }
    });

  [nameInput, surnameInput, dobInput, positionInput, salaryInput].forEach(
    (input) => {
      input.addEventListener("input", validateEmployeeForm);
      input.addEventListener("blur", validateEmployeeForm);
      input.addEventListener("change", validateEmployeeForm);
    },
  );

  document
    .getElementById("employeeForm")
    .addEventListener("submit", (event) => {
      event.preventDefault();

      if (!validateEmployeeForm()) {
        return;
      }

      const newEmployee = {
        id: crypto.randomUUID(),
        name: nameInput.value.trim(),
        surname: surnameInput.value.trim(),
        dob: dobInput.value,
        position: positionInput.value,
        salary: Number(salaryInput.value),
        projectName: "",
        capacity: 0,
        fit: 0,
        vacation: "-",
        effective: 0,
        revenue: 0,
        cost: 0,
        profit: 0,
      };

      const currentData = getCurrentData();

      currentData.employees.push(newEmployee);
      saveData();

      closeModal();
      renderCurrentView();
    });
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("show-employees-btn")) {
    openEmployeesPopup(event.target.dataset.project);
  }
});

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("show-assignments-btn")) {
    openAssignmentsPopup(event.target.dataset.employee);
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-project-btn")) {
    return;
  }

  const projectName = event.target.dataset.project;

  const isConfirmed = confirm(`Delete project "${projectName}"?`);

  if (!isConfirmed) {
    return;
  }

  const currentData = getCurrentData();
  const projects = currentData.projects;
  const employees = currentData.employees;

  const projectIndex = projects.findIndex((project) => {
    return project.projectName === projectName;
  });

  if (projectIndex === -1) {
    return;
  }

  projects.splice(projectIndex, 1);

  employees.forEach((employee) => {
    if (employee.projectName === projectName) {
      employee.projectName = "";
      employee.capacity = 0;
      employee.fit = 0;
      employee.effective = 0;
      employee.revenue = 0;
      employee.cost = 0;
      employee.profit = 0;
    }
  });

  saveData();
  renderCurrentView();
});

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-employee-btn")) {
    return;
  }

  const employeeId = event.target.dataset.employee;
  const currentData = getCurrentData();

  const employee = currentData.employees.find((item) => {
    return item.id === employeeId;
  });

  if (!employee) {
    return;
  }

  const isConfirmed = confirm(`Delete employee "${getFullName(employee)}"?`);

  if (!isConfirmed) {
    return;
  }

  currentData.employees = currentData.employees.filter((item) => {
    return item.id !== employeeId;
  });

  saveData();
  renderCurrentView();
});

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("unassign-btn")) {
    return;
  }

  const employeeId = event.target.dataset.employee;
  const projectName = event.target.dataset.project;

  openUnassignConfirmation(employeeId, projectName);
});

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("edit-assignment-btn")) {
    return;
  }

  const { employee, project, capacity, fit } = event.target.dataset;

  openEditAssignment(employee, project, capacity, fit);
});

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("seed-period-btn")) {
    return;
  }

  const sourcePeriodKey = event.target.dataset.period;
  const sourceData = monthlyData[sourcePeriodKey];
  const currentPeriodKey = getPeriodKey();

  const [sourceYear, sourceMonth] = sourcePeriodKey.split("-");
  const sourcePeriodName = `${getMonthName(sourceMonth)} ${sourceYear}`;
  const currentPeriodName = `${getMonthName(currentMonth)} ${currentYear}`;

  const isConfirmed = confirm(
    `Copy data from ${sourcePeriodName} to ${currentPeriodName}? Current month data will be replaced.`,
  );

  if (!isConfirmed) {
    return;
  }

  monthlyData[currentPeriodKey] = {
    projects: structuredClone(sourceData.projects),
    employees: clearVacationsFromEmployees(
      structuredClone(sourceData.employees),
    ),
  };

  saveData();
  closeModal();
  renderCurrentView();
});

document.addEventListener("change", (event) => {
  if (!event.target.classList.contains("inline-position")) {
    return;
  }

  const employeeId = event.target.dataset.employee;
  const currentData = getCurrentData();

  const employee = currentData.employees.find((item) => {
    return item.id === employeeId;
  });

  if (!employee) {
    return;
  }

  employee.position = event.target.value;

  saveData();
  renderCurrentView();
});

document.addEventListener("keydown", (event) => {
  if (!event.target.classList.contains("inline-salary")) {
    return;
  }

  if (event.key === "Escape") {
    renderCurrentView();
  }

  if (event.key === "Enter") {
    event.target.blur();
  }
});

document.addEventListener(
  "blur",
  (event) => {
    if (!event.target.classList.contains("inline-salary")) {
      return;
    }

    const employeeId = event.target.dataset.employee;
    const salary = Number(event.target.value);

    if (salary <= 0) {
      renderCurrentView();
      return;
    }

    const currentData = getCurrentData();

    const employee = currentData.employees.find((item) => {
      return item.id === employeeId;
    });

    if (!employee) {
      return;
    }

    employee.salary = salary;
    employee.cost =
      employee.salary * Math.max(0.5, Number(employee.capacity || 0));
    employee.profit = Number(employee.revenue || 0) - employee.cost;

    saveData();
    renderCurrentView();
  },
  true,
);

monthSelect.addEventListener("change", () => {
  currentMonth = Number(monthSelect.value);
  renderCurrentView();
});

yearSelect.addEventListener("change", () => {
  currentYear = Number(yearSelect.value);
  renderCurrentView();
});

document.querySelectorAll(".nav__btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav__btn").forEach((navButton) => {
      navButton.classList.remove("active");
    });

    button.classList.add("active");
    currentView = button.dataset.view;

    renderCurrentView();
  });
});

addBtn.addEventListener("click", () => {
  if (currentView === "projects") {
    openAddProjectModal();
    return;
  }

  openAddEmployeeModal();
});

seedBtnHeader.addEventListener("click", openSeedModal);

fillPeriodSelectors();
renderCurrentView();
