let arr = [
    "I want to meet Bhavani at 3pm",
    "I have to complete my dinner at 8pm",
    "I should go shopping by 11am",
    "I may leave Hyderabad at 6pm"
];

function display() {
    let output = "";

    for (let i in arr) {
        output += `
            <div class="task-card">
                <div class="task-text">${arr[i]}</div>
                <div class="actions">
                    <button class="edit-btn" onclick="editTask(${i})">Edit</button>
                    <button class="delete-btn" onclick="deleteTask(${i})">Delete</button>
                </div>
            </div>
        `;
    }

    document.getElementById("ref").innerHTML = output;
}

display();

function addTask(e) {
    e.preventDefault();
    let input = document.forms.myForm.task;
    let task = input.value.trim();
    if (!task) return;

    arr.push(task);
    display();
    input.value = "";
}

function deleteTask(i) {
    if (confirm("Delete this task?")) {
        arr.splice(i, 1);
        display();
    }
}

function editTask(i) {
    let updated = prompt("Edit task", arr[i]);
    if (updated && updated.trim()) {
        arr[i] = updated;
        display();
    }
}
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = "toast success show";

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
function showDeleteAlert() {
    const alertBox = document.getElementById("alert");
    alertBox.classList.add("show");

    setTimeout(() => {
        alertBox.classList.remove("show");
    }, 2500);
}




