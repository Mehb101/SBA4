

const taskNameInput = document.getElementById('input');
const statusInput = document.getElementById('status');
const categoryInput = document.getElementById('category');
const deadlineInput = document.getElementById('deadline')
const add = document.getElementById('addBtn');
const listUl = document.getElementById('list')

let task = [];

add.addEventListener('click', addTask);

function addTask(){
    const taskName = taskNameInput.value;
    const category = categoryInput.value;
    const deadline = deadlineInput.value;
    const status = statusInput.value;

    if (!taskName || !category || !deadline || !status) {
        alert('Please fill in all fields.');
        return;
    }

    const newTask = { taskName, category, deadline, status };
    task.push(newTask);
    console.log(task);
    displayTask(newTask);
    savetask();

    
}



const search = document.getElementById('searchBtn');
//const searchName = document.getElementById('searchInput');
const filCat = document.getElementById('filterCategory');
const filStat = document.getElementById('filterStatus');

search.addEventListener('click', filter);

function filter(){
    const cat = filCat.value;
    const stat = filStat.value;

    listUl.innerHTML = '';

    for (let i=0;i<task.length;i++){
        const t = task[i];

        const catMatch = (cat === "") || (t.category === cat);
        const statMatch = (stat === "") || (t.status === stat);

        if (catMatch && statMatch){
            displayTask(t);
            // const newLi = document.createElement('li');
            // newLi.textContent = `${t.taskName} - ${t.category} - ${t.deadline} - ${t.status}`
            // listUl.appendChild(newLi)
        }
    }
}

function displayTask(newTask){
    const newLi = document.createElement('li');
    newLi.textContent = `${newTask.taskName} - ${newTask.category} - ${newTask.deadline} - ${newTask.status}`;
    listUl.appendChild(newLi);

    const statusSelect = document.createElement('select');

    const option1 = document.createElement('option');
    option1.value = 'In-progress';
    option1.textContent = 'In-progress';
    statusSelect.appendChild(option1);

    const option2 = document.createElement('option');
    option2.value = 'Completed';
    option2.textContent = 'Completed';
    statusSelect.appendChild(option2);

    const option3 = document.createElement('option');
    option3.value = 'Overdue';
    option3.textContent = 'Overdue';
    statusSelect.appendChild(option3);

    
    statusSelect.value = newTask.status
    newLi.appendChild(statusSelect);

    taskNameInput.value = "";
    categoryInput.value = "Categories";
    deadlineInput.value = "";
    statusInput.value = "Status";

    statusSelect.addEventListener('change', function() {
        newTask.status = statusSelect.value;
        newLi.textContent = `${newTask.taskName} - ${newTask.category} - ${newTask.deadline} - ${newTask.status}`;
        //newLi.appendChild(statusSelect)
        console.log(task);
        savetask();
    });

    const today = new Date();
    const deadlineDate = new Date(newTask.deadline);
    if (today > deadlineDate && newTask.status !== 'Completed') {
        newTask.status = 'Overdue';
        statusSelect.value = 'Overdue';
        newLi.textContent = `${newTask.taskName} - ${newTask.category} - ${newTask.deadline} - ${newTask.status}`;
        newLi.appendChild(statusSelect);
}


}


function savetask(){
    localStorage.setItem('task', JSON.stringify(task));
}



window.onload = function(){
    const saved = localStorage.getItem('task');
    if(saved){
        task = JSON.parse(saved);
        for( let i = 0; i<task.length; i++){
            displayTask(task[i]);
        }
    }
}