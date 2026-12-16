async function loadEmployees() {
    try {
        const response = await fetch("/employees");
        const employees = await response.json();

        const list = document.getElementById("employeeList");
        list.innerHTML = "";

        employees.forEach(emp => {
            const row = document.createElement("tr");

            [emp.name, emp.email, emp.department, emp.salary].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const edit = document.createElement("button");
            edit.textContent = "Edit";
            edit.className = "edit-btn";
            edit.onclick = () => editEmployee(emp);

            const del = document.createElement("button");
            del.textContent = "Delete";
            del.className = "delete-btn";
            del.onclick = () => deleteEmployee(emp._id);

            actions.append(edit, del);
            row.appendChild(actions);
            list.appendChild(row);
        });
    } catch (error) {
        console.error("Unable to load employees", error);
    }
}

document.getElementById("employeeForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("employeeId").value;

    const employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        salary: Number(document.getElementById("salary").value)
    };

    const url = id ? `/employees/${id}` : "/employees";
    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Operation failed");
            return;
        }

        alert(id ? "Employee Updated!" : "Employee Added!");

        this.reset();
        document.getElementById("employeeId").value = "";
        document.getElementById("submitBtn").textContent = "Add Employee";

        loadEmployees();
    } catch (error) {
        alert("Server connection failed");
    }
});

function editEmployee(emp) {
    document.getElementById("employeeId").value = emp._id;
    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("department").value = emp.department;
    document.getElementById("salary").value = emp.salary;

    document.getElementById("submitBtn").textContent = "Update Employee";
}

async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    try {
        const response = await fetch(`/employees/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            alert("Delete failed");
            return;
        }

        alert("Employee Deleted!");
        loadEmployees();
    } catch (error) {
        alert("Server connection failed");
    }
}

loadEmployees();