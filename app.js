const fs = require("fs").promises;
const readline = require("readline");
// assign tasks.json file
const TASKS_FILE = "tasks.json";

// Read Tasks from tasks.json
async function getAllTasks() {
    try {
        const data = await fs.readFile(TASKS_FILE, "utf-8");
    return JSON.parse(data);
    } catch (err) {
        console.error("Error reading tasks:", err.message);
    return [];
    }
}

// List Tasks
async function listTasks() {
    const tasks = await getAllTasks();
    if (tasks.length === 0) {
        console.log("No tasks found.");
    return [];
    }
        console.log("\nTask List:");
        tasks.forEach((task, index) => {
        console.log(`${index + 1}. Title: ${task.title}`);
        console.log(`   Status: ${task.status === "completed" ? "Completed" : "Not Completed"}\n`);
    });
  return tasks; // task return for marking complete
}

// Add New Task
async function addTask(title, description) {
    const tasks = await getAllTasks();
    tasks.push({ title, description, status: "not completed" }); //default not complete
    try {
        await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2));
        console.log(`Task "${title}" added successfully!`);
    } catch (err) {
        console.error("Error adding task:", err.message);
    }
}

// Mark Task as Completed
async function completeTaskByTitle(title) {
    const tasks = await getAllTasks();
    const task = tasks.find(t => t.title.toLowerCase() === title.toLowerCase());
    // task not found
    if (!task) {
        console.log(`Task "${title}" not found.`);
    return;
    }
    // task completed
    if (task.status === "completed") {
        console.log(`\nTask "${task.title}" is already completed.`);
    return;
    }
    // change in tasks.json
    task.status = "completed";
    // task already completed
    try {
        await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2));
        console.log(`\nTask "${task.title}" marked as completed.`);
    } catch (err) {
        console.error("Error updating task:", err.message);
    }
}

// Interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
    //Menu
function showMenu() {
    console.log(`
===================
   Task Manager 
===================
Please choose from the following:
1. List all tasks
2. Add a new task
3. Mark task as completed
4. Exit
`);
}

//Prompt user choice and run choice
async function handleUserInput() {
    showMenu();
    rl.question("Enter your choice: ", async (choice) => {
        switch (choice.trim()) {
        // list tasks choice
        case "1":
            await listTasks();
            break;
        //add new task choice
        case "2":
            rl.question("Enter task title: ", (title) => {
            rl.question("Enter task description: ", async (description) => {
                await addTask(title, description);
                handleUserInput();
            });
        });
        return; // prevent menu from showing twice
        // mark task as complete choice
        case "3":
            await listTasks(); // show tasks
            rl.question("Enter the title of the task to mark as completed: ", async (title) => {
                await completeTaskByTitle(title);
                handleUserInput();
        });
        return;
        //exit choice
        case "4":
            console.log("Goodbye!");
            rl.close(); // close interface
        return;
        // catch invalid
        default:
            console.log("Invalid choice, please try again.");
    }

    handleUserInput();
    });
}

handleUserInput();