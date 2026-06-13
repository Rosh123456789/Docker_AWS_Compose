const API = "http://13.232.106.238:5000";

async function loadEmployees() {

    const res = await fetch(`${API}/employees`);

    const data = await res.json();

    const API = "http://13.232.106.238:5000"; 

    async function loadEmployees() {

        const res = await fetch(`${API}/employees`);

        const data = await res.json();

        let html = "";

        data.forEach(emp => {
            html += `<li>${emp.name} - ${emp.role}</li>`;
        });

        document.getElementById("employees").innerHTML = html;
    }

    async function addEmployee() {

        const name = document.getElementById("name").value;
        const role = document.getElementById("role").value;

        await fetch(`${API}/employees`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, role })
        });

        loadEmployees();
    }

    loadEmployees();
    let html = "";

    data.forEach(emp => {
        html += `<li>${emp.name} - ${emp.role}</li>`;
    });

    document.getElementById("employees").innerHTML = html;
}

async function addEmployee() {

    const name = document.getElementById("name").value;
    const role = document.getElementById("role").value;

    await fetch(`${API}/employees`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, role })
    });

    loadEmployees();
}

loadEmployees();