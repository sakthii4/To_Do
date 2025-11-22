let allTodo = [];

// --------------------------------------
// DIGITAL LIVE CLOCK
// --------------------------------------
function startClock() {
    const clock = document.querySelector(".clock");

    setInterval(() => {
        const now = new Date();
        clock.textContent = now.getDate()+"-"+now.getMonth()+"-" + now.getFullYear()+" "+ now.toLocaleTimeString();
    }, 1000);
}



// --------------------------------------
// MAIN APP FUNCTION
// --------------------------------------
function app() {

    const input = document.querySelector("#td");
    const addBtn = document.querySelector("#addBtn");
    const updateBtn = document.querySelector("#updateBtn");
    const ul = document.querySelector("ul");

    updateBtn.style.display = "none";

    let itemBeingEdited = null;


    // Add New Todo
    addBtn.addEventListener("click", () => {

        if (!input.value.trim()) {
            alert("Field is empty!");
            return;
        }

        const newTodo = createToDo(input.value);

        createUI(newTodo);
        input.value = "";
    });


    // Edit / Delete using event delegation
    ul.addEventListener("click", (event) => {

        const li = event.target.closest("li");
        if (!li) return;

        const taskText = li.dataset.text;


        // DELETE
        if (event.target.classList.contains("C")) {
            allTodo = allTodo.filter(t => t.todo !== taskText);
            sendTo(allTodo);
            li.remove();
        }


        // EDIT
        if (event.target.classList.contains("E")) {
            itemBeingEdited = li;
            input.value = taskText;

            addBtn.style.display = "none";
            updateBtn.style.display = "inline";
        }
    });


    // Update Task
    updateBtn.addEventListener("click", () => {

        if (!itemBeingEdited) return;

        const oldText = itemBeingEdited.dataset.text;
        const newText = input.value.trim();

        allTodo.forEach(t => {
            if (t.todo === oldText) t.todo = newText;
        });

        sendTo(allTodo);

        itemBeingEdited.dataset.text = newText;
        itemBeingEdited.querySelector(".text").textContent = newText;

        alert("Updated!");

        input.value = "";
        itemBeingEdited = null;
        updateBtn.style.display = "none";
        addBtn.style.display = "inline";
    });
}



// --------------------------------------
// CREATE TODO OBJECT WITH TIMESTAMP
// --------------------------------------
function createToDo(text) {
    const now = new Date();

    const obj = {
        id: allTodo.length + 1,
        todo: text,
        time: now.toLocaleString()
    };

    allTodo.push(obj);
    sendTo(allTodo);

    return obj;
}



// --------------------------------------
// CREATE UI ITEM
// --------------------------------------
function createUI(todoObj) {

    const ul = document.querySelector("ul");

    const li = document.createElement("li");
    li.dataset.text = todoObj.todo;

    li.innerHTML = `
        <div class="left">
            <span class="text">${todoObj.todo}</span>
            <small class="timestamp">${todoObj.time}</small>
        </div>

        <div class="right">
            <span class="E">edit</span>
            <span class="C">close</span>
        </div>
    `;

    ul.appendChild(li);
}



// --------------------------------------
// LOCAL STORAGE
// --------------------------------------
function sendTo(obj) {
    localStorage.setItem("todo", JSON.stringify(obj));
}

function getFrom(name) {
    return JSON.parse(localStorage.getItem(name));
}



// --------------------------------------
// INITIAL LOAD
// --------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    startClock();

    const saved = getFrom("todo");

    if (saved) {
        allTodo = saved;
        allTodo.forEach(item => createUI(item));
    }

    app();
});
