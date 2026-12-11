const fs = require("fs");
const filePath = "./tasks.json";

const command = process.argv[2];
const argument = process.argv[3];

const loadTasks = () => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const dataJSON = dataBuffer.toString();
    return JSON.parse(dataJSON);
  } catch (error) {
    return [];
  }
};

const saveTasks = (tasks) => {
  const dataJSON = JSON.stringify(tasks);
  fs.writeFileSync(filePath, dataJSON);
};

const addTask = (task) => {
  const tasks = loadTasks();
  tasks.push({ task });
  saveTasks(tasks);
  console.log("Task added ", task);
};

const listTasks = () => {
  const tasks = loadTasks();
  if (tasks.length > 0) {
    console.log("Your task are:");
    tasks.forEach((item, index) => {
      console.log(`${index + 1}. ${item.task}`);
    });
  } else {
    console.log("No tasks found");
  }
};

const removeTask = (inputIndex) => {
    const index = parseInt(inputIndex) - 1;
    const tasks = loadTasks();
    if (isNaN(index)) {
        console.log("Please enter a valid task number");
    } else if(index < 0 || index >= tasks.length) {
        console.log("Tasks not found");
    } else {
        const removed = tasks.splice(index, 1)
        saveTasks(tasks);
        console.log(`Removed task: ${removed[0].task}`);
    }
};

if (command === "add") {
  addTask(argument);
} else if (command === "list") {
  listTasks();
} else if (command === "remove") {
  removeTask(parseInt(argument));
} else {
  console.log("Command not found!");
}
