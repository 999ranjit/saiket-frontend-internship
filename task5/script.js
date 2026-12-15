let tasks=[];
const taskInput=document.getElementById("task-input");
const addBtn=document.getElementById("add-btn");
const taskList=document.getElementById("task-list");
const  errorEl=document.getElementById("error");
function renderTasks(){
    taskList.innerHTML="";
    for (let i=0;i<tasks.length;i++){
const li=document.createElement("li");
if (tasks[i].done === true){
    li.classList.add("done");
}
const span=document.createElement("span");
span.textContent = tasks[i].text;
span.addEventListener("click",function(){
    toggleTask(i);
});
const editBtn=document.createElement("button");
    editBtn.textContent="Edit";
    editBtn.classList.add("edit-btn");
    editBtn.addEventListener("click",function(){
        editTask(i);
    });
    const deleteBtn=document.createElement("button");
    deleteBtn.textContent="Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click",function(){
        deleteTask(i);
    });
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    }
}
function addTask(){
    const text=taskInput.value.trim();
if (text===""){
    errorEl.textContent="please enter a task!";
    return;
}
errorEl.textContent="";
tasks.push({text:text,done:false});
taskInput.value="";
renderTasks();

}
function toggleTask(index){
    tasks[index].done=!tasks[index].done;
    renderTasks();
}
function editTask(index){
    const newText=prompt("edit your task:",tasks[index].text);
       if (newText===null){
        return;
    }
    if (newText.trim()===""){
        alert("Task cannot be empty!");
        return;
    }
    tasks[index].text=newText.trim();
    renderTasks();
}
function deleteTask(index){
    tasks.splice(index,1);
    renderTasks();
}
addBtn.addEventListener("click",addTask);
taskInput.addEventListener("keydown",function(event){
    if (event.key==="Enter"){
        addTask();

    }
});
renderTasks();