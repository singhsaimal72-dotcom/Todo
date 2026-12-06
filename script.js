
const input = document.querySelector(".input");
const btn = document.querySelector(".addtask");
const list = document.querySelector(".list");
const date = document.querySelector(".date");

date.textContent = new Date().toLocaleDateString("en-IN");

// Load tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks

function savetask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task

function addtask() {
    const text = input.value.trim();

    if (text === "") {
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);

    savetask();
    rendertask();

    input.value = "";
}

// Render tasks

function rendertask() {
    list.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");
        const span = document.createElement("span");
        const checkbox = document.createElement("input");
        const editbtn = document.createElement("button");
        const deletebtn = document.createElement("button");

        deletebtn.style.backgroundColor="red";

        // Checkbox

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        li.classList.toggle("completed", task.completed);

        checkbox.addEventListener("change", () => {

            task.completed = checkbox.checked;

            savetask();
            rendertask();

        });

        // Task text

        span.innerText = task.text;

        // Edit button

        editbtn.innerText = "Edit";

        editbtn.addEventListener("click", () => {
            edittask(task.id);
        });

        // Delete button

        deletebtn.innerText = "Delete";

        deletebtn.addEventListener("click", () => {
            deletetask(task.id);
        });

        // Append elements

        li.append(checkbox, span, editbtn, deletebtn);

        list.appendChild(li);

    });
}

// Delete task

function deletetask(id) {

    tasks = tasks.filter(task => task.id !== id);
    
    savetask();
    rendertask();

}

// Edit task

function edittask(id) {

    const task = tasks.find(task => task.id === id);

    const newtext = prompt("Edit task", task.text);

    if (newtext === null || newtext.trim() === "") {
        return;
    }

    task.text = newtext.trim();

    savetask();
    rendertask();

}

// Button click

btn.addEventListener("click", () => {
    addtask();
});

// Enter key

input.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        btn.click();
    }

});

// Initial render

rendertask();

