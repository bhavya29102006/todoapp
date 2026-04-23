let date = new Date()
document.getElementById("date").innerText = date.toDateString();
let tasks = [];
const input = document.querySelector("#taskinput");
const savedtasks = localStorage.getItem("tasks");
if (savedtasks) {
    tasks = JSON.parse(savedtasks);
}
const button = document.querySelector(".add");
const list = document.querySelector("#tasklist");

let currentFilter = "all";
const all = document.querySelector("#all");
const pending = document.querySelector("#pending");
const completed = document.querySelector("#completed");

all.addEventListener("click", function () {
    currentFilter = "all";
    renderTasks();
});
pending.addEventListener("click", function () {
    currentFilter = "pending";
    renderTasks();
});
completed.addEventListener("click", function () {
    currentFilter = "completed";
    renderTasks();
});
function renderTasks() {
    list.innerHTML = "";
    let filteredtasks = tasks.filter(task => {
        if (currentFilter === "pending") {
            return !task.completed;
        }
        if (currentFilter === "completed") {
            return task.completed;
        }
        return true;
    });


    filteredtasks.forEach((task, index) => {

        const li = document.createElement("li");
        //li.addEventListener("dblclick", () => {
        //    let newText = prompt("edit your task", task.text);
        //   if (newText) {
        //        task.text = newText;
        //        localStorage.setItem("tasks", JSON.stringify(tasks));
        //        renderTasks();
        //   }
        //});
        li.addEventListener("dblclick", () => {

    let input = document.createElement("input");
    input.type = "text";
    input.value = task.text;
    input.classList.add("edit-input");

    li.innerHTML = ""; 
    li.appendChild(input);

    input.focus();

    
    function saveEdit(){
        if(input.value.trim() !== ""){
            task.text = input.value.trim();
            localStorage.setItem("tasks", JSON.stringify(tasks));
            render();
        }else{
            render(); 
        }
    }

    
    input.addEventListener("keypress", (e)=>{
        if(e.key === "Enter"){
            saveEdit();
        }
    });

    
    input.addEventListener("blur", saveEdit);
});
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        li.appendChild(checkbox);
        li.append(" " + task.text);
        checkbox.checked = task.completed
        if (task.completed) {
            li.style.textDecoration = "line-through";
        }
        checkbox.addEventListener("change", function () {
            task.completed = !task.completed;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });
        const delbutt = document.createElement("button");
        delbutt.innerText = "X";
        delbutt.addEventListener("click", function () {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });

        li.appendChild(delbutt);


        list.appendChild(li);

    });


}




renderTasks();


button.addEventListener("click", function (e) {
    const text = input.value;
    if (text === "") return;

    const newtask = {
        id: Date.now(),
        text: text,
        completed: false
    };
    tasks.push(newtask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    console.log(tasks);

    input.value = "";
})





const state = document.querySelectorAll(".ad");
state.forEach(button => {
    button.addEventListener("click", function () {

        state.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");
    })
});
