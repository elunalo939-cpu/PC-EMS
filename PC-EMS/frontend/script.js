const API = "http://192.168.1.100:5000/api";

function login() {
    fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        })
    })
    .then(res => res.json())
    .then(data => {
        localStorage.setItem("token", data.token);
        window.location.href = "dashboard.html";
    });
}

function submitEmployee() {
    const formData = new FormData();
    formData.append("personal_number", document.getElementById("personal_number").value);
    formData.append("full_name", document.getElementById("full_name").value);
    formData.append("national_id", document.getElementById("national_id").value);
    formData.append("department", document.getElementById("department").value);
    formData.append("certificate", document.getElementById("certificate").files[0]);

    fetch(`${API}/employees/submit`, {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => alert("Submitted Successfully"));
}

function loadEmployees() {
    fetch(`${API}/employees`, {
        headers: {
            "Authorization": localStorage.getItem("token")
        }
    })
    .then(res => res.json())
    .then(data => {
        const table = document.querySelector("#employeeTable tbody");
        table.innerHTML = "";
        data.forEach(emp => {
            table.innerHTML += `
                <tr>
                    <td>${emp.personal_number}</td>
                    <td>${emp.full_name}</td>
                    <td>${emp.national_id}</td>
                    <td>${emp.department}</td>
                </tr>
            `;
        });
    });
}

if (window.location.pathname.includes("dashboard.html")) {
    loadEmployees();
}