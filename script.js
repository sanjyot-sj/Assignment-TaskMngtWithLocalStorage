/* task is an array of object*/
/* task= array[{object1},{object2}]*/

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/*Get All the Elements*/
tasktitleinputElemt = document.getElementById("tasktitleinput");
taskdisciptioninputElemt = document.getElementById("taskdisciptioninput");
rendertaskElemt = document.getElementById("rendertask");

/* code for save the Tasks on local Storage*/
/* After each Add update delete we have to save it*/

function SaveTask_ToLocal() {
  localStorage.setItem("taskkey", JSON.stringify(tasks));
}

function GetTask_Fromlocal() {
  let TaskSaved_onlocal = localStorage.getItem("taskkey");

  return JSON.parse(TaskSaved_onlocal) || [];
}

/*on every click, 
    1.getting input elements values
    2.creating new object
    3.getting exixting task from local and saving it in new var
    4.pussing it to new array
    5.saving it to local
    6.render it
    7.then making input fileds empty*/

function AddNewTask() {
  console.log("In Addnew task button");
  let TitleInput = tasktitleinputElemt.value;
  let DiscriptionInput = taskdisciptioninputElemt.value;

  const NewTask = {
    id: Date.now(),
    title: TitleInput,
    discription: DiscriptionInput,
    status: "PENDING",
  };

  tasks = GetTask_Fromlocal();

  tasks.push(NewTask);

  SaveTask_ToLocal();

  rendertasks();

  TitleInput = "";
  DiscriptionInput = "";
}

/* on render task,
    1. at rendertask element adding DOM,InnerHTML code using map()
    2. iterating though tasks array using map
    3. on each row(tr) adding data in columns
    4. as sr.no,title,discription,status, button for edit and delete*/
function rendertasks() {
  rendertaskElemt.innerHTML = tasks
    .map(
      (tsk, i) =>
        ` <tr>
        <td> ${i + 1}</td>
        <td>${tsk.title}</td>
        <td>${tsk.discription}</td>
        <td class="${tsk.status == "PENDING" ? "text-danger" : "text-success"}">
                ${tsk.status}
            </td>
        <td>
        <button class="btn btn-secondary" onclick="Edit(${tsk.id})"> Edit </button>
        <button  class="btn btn-secondary" onclick="Delete(${tsk.id})"> Delete </button>
        </tr>
    `,
    )
    .join("");
}
/*Edit function shuffles the task status
    1. in rendertask innnerHTML we are creating this button
    2. on this button click we are sending tsk id to identify on which task this button is cleacked
    3. using this task id finding the index or that array object
    4. and changing status using this index
    5. save changes to local
    6. after every change show on Browser*/

function Edit(ID) {
  tasks = GetTask_Fromlocal(); /*always update tasks array*/
  index = tasks.findIndex((tsk) => tsk.id == ID);
  if (index == -1) {
    alert("Task Not Found");
  } else {
    if (tasks[index].status == "PENDING") {
      tasks[index].status = "COMPLETED";
    } else {
      tasks[index].status = "PENDING";
    }
  }

  SaveTask_ToLocal();
  rendertasks();
}

function Delete(ID) {
  tasks = GetTask_Fromlocal();
  index = tasks.findIndex((tsk) => tsk.id == ID);
  if (index == -1) 
    {
    alert("Task Not Found");
    } 
    else 
      {
      tasks.splice(index,1)
      }
  SaveTask_ToLocal();
  rendertasks();
}

/* Page Load */
window.addEventListener("load", () => {
  tasks = GetTask_Fromlocal();

  rendertasks();
});
