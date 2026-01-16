function saveEmployee() {
    try {
        const name = document.querySelector('input[type="text"]').value.trim();

    
        
        // Profile Image
        const profileRadios = document.getElementsByName("profile");
        let profile = "";
        profileRadios.forEach((r, i) => {
            if (r.checked) profile = `assets/logo${i + 1}.png`;
        });

        // Gender
        const gender = document.querySelector('input[name="gender"]:checked')?.nextSibling.textContent.trim();

        // Departments
        const departments = [];
        document.querySelectorAll('input[type="checkbox"]:checked')
            .forEach(cb => departments.push(cb.nextSibling.textContent.trim()));

        // Salary
        const salary = document.querySelector("select").value;

        // Date
        const selects = document.querySelectorAll(".inline select");
        const startDate = `${selects[0].value} ${selects[1].value} ${selects[2].value}`;

        // Notes
        const notes = document.querySelector("textarea").value;

        const employee = {
            name,
            profile,
            gender,
            departments,
            salary,
            startDate,
            notes
        };

        let employees = JSON.parse(localStorage.getItem("employees")) || [];
        employees.push(employee);
        localStorage.setItem("employees", JSON.stringify(employees));

        setTimeout(() => window.location.href = "index.html" , 500);
        

    } catch (err) {
        alert(err);
    }
}

// Button wiring
document.querySelector(".btn").onclick = () => window.location.href = "index.html";
document.querySelectorAll(".btn")[1].onclick = saveEmployee;
document.querySelectorAll(".btn")[2].onclick = () => location.reload();

function goBack() {
    window.location.href = 'index.html';
}