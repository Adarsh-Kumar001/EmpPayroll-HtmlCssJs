function goToAddEmployee() {
    window.location.href = 'addemp.html';
}


const tableBody = document.querySelector(".emp-table tbody");

function loadEmployees() {
  const employees = JSON.parse(localStorage.getItem("employees")) || [];
  tableBody.innerHTML = "";

  employees.forEach((emp, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>
        <img class="avatar" src="${emp.profile}">
        ${emp.name}
      </td>
      <td>${emp.gender}</td>
      <td>
        ${emp.departments.map(d => `<span class="dept">${d}</span>`).join("")}
      </td>
      <td>₹ ${emp.salary}</td>
      <td>${emp.startDate}</td>
      <td>
        <span onclick="deleteEmployee(${index})" style="cursor:pointer">🗑️</span>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function deleteEmployee(index) {
  let employees = JSON.parse(localStorage.getItem("employees"));
  employees.splice(index, 1);
  localStorage.setItem("employees", JSON.stringify(employees));
  loadEmployees();
}

document.querySelector(".add-btn").onclick = () => {
  window.location.href = "addemp.html";
};

window.onload = loadEmployees;