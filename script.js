// Step 1: Elements select karo
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

// Step 2: Add button par click hone par kaam karo
addBtn.addEventListener("click", function () {
  const taskText = input.value.trim();

  if (taskText !== "") {
    // Step 3: New <li> task banao
    const li = document.createElement("li");
    li.textContent = taskText;

    // Step 4: Complete toggle karne ke liye click event
    li.addEventListener("click", function () {
      li.classList.toggle("completed");
    });

    // Step 5: Delete button banao
    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener("click", function (e) {
      e.stopPropagation(); // li par click effect na ho
      taskList.removeChild(li);
    });

    li.appendChild(delBtn); // Button li ke andar dalo
    taskList.appendChild(li); // li ko task list me dalo

    input.value = ""; // input box clear karo
  }
});
