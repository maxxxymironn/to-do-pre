let items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

const template = document.querySelector("#to-do__item-template");

function loadTasks() {
  const tasks = localStorage.getItem("tasks");

  if (tasks !== null) {
    try {
      const parsedTasks = JSON.parse(tasks);
      if (
        Array.isArray(parsedTasks) &&
        parsedTasks.every((task) => typeof (task) === "string")
      ) {
        return parsedTasks;
      }
    } catch (error) { }
  }

  return items;
}

function createItem(item) {
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", function () {
    clone.remove();
    items = getTasksFromDOM();
    saveTasks(items);
  });

  duplicateButton.addEventListener("click", function () {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    items = getTasksFromDOM();
    saveTasks(items);
  });

  let elementValue;

  editButton.addEventListener("click", function () {
    textElement.setAttribute("contenteditable", true)
    textElement.focus();
    elementValue = textElement.textContent;
  });

  textElement.addEventListener("keydown", function (evt) {
    if (evt.key === "Enter") {
      evt.preventDefault();
      textElement.blur();
    }
  });

  textElement.addEventListener("blur", function () {
    textElement.textContent = textElement.textContent.trim();
    if (textElement.textContent === "") {
      textElement.textContent = elementValue;
    }
    textElement.setAttribute("contenteditable", false);
    items = getTasksFromDOM();
    saveTasks(items);
  });

  return clone
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  let tasks = [];
  itemsNamesElements.forEach(function (item) {
    tasks.push(item.textContent);
  });
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

formElement.addEventListener("submit", function (evt) {
  evt.preventDefault();

  if (inputElement.value.trim() !== "") {
    const taskElement = createItem(inputElement.value);
    listElement.prepend(taskElement);
    items = getTasksFromDOM();
    saveTasks(items);

    inputElement.value = "";
  }
});

items = loadTasks();
items.forEach(function (item) {
  const taskElement = createItem(item);
  listElement.append(taskElement);
});
