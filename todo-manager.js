const prompt = require('prompt-sync')();

let tasks = [];

function addTask() {
    const task = prompt('Enter task to add: ');
    tasks.push(task);
    console.log('Task added');
}

 function removeTask() {
    displayTasks();
    const index = prompt('Enter index to remove: ');
    if (index >= 0 && index < tasks.length) {
        tasks.splice(index, 1);
        console.log('Task removed');
    } else {
            console.log('Invalid index');
        }
}

function displayTasks() {
   console.log('List of tasks:');
    for (let i = 0; i < tasks.length; i++) {
        console.log(i + '. ' + tasks[i]);
    }
}

function clearTasks() {
    tasks = [];
    console.log('Tasks cleared');
}

while (true) {
    const command = prompt('Enter command (add, remove, view, clear, exit): ');
    if (command === 'add') {
        addTask();
    } else if (command === 'remove') {
        removeTask();


        
    } else if (command === 'view') {
        displayTasks();

    } else if (command === 'clear') {
        clearTasks();
    } 
    
    else if (command === 'exit') {
        break;
    } else {
        console.log('Invalid command');
    }
}
