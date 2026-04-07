class Todo {
  constructor() {
    this.todos = [];
    this.id = 1;
    this.input = document.getElementById("taskInput");
    this.addBtn = document.getElementById("addBtn");
    this.list = document.getElementById("list");

    this.init();
  }

  init() {
    this.addBtn.addEventListener("click", () => this.create());
    this.render();
  }

  create() {
    if (!this.input.value) return;

    this.todos.push({
      id: this.id++,
      title: this.input.value,
      completed: false
    });

    this.input.value = "";
    this.render();
  }


  read() {
    return this.todos;
  }

 
  update(id) {
    const task = this.todos.find(t => t.id === id);
    if (!task) return;

    task.completed = !task.completed;
    this.render();
  }


  edit(id) {
    const li = document.querySelector(`li[data-id='${id}']`);
    const task = this.todos.find(t => t.id === id);
    if (!task || !li) return;

    li.innerHTML = `
      <input class="editInput" value="${task.title}" />
      <button class="save">Save</button>
    `;

    const input = li.querySelector(".editInput");
    const saveBtn = li.querySelector(".save");

    saveBtn.addEventListener("click", () => {
      task.title = input.value;
      this.render();
    });
  }

  delete(id) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.render();
  }

  
  render() {
    this.list.innerHTML = "";

    this.read().forEach(todo => {
      const li = document.createElement("li");
      li.setAttribute("data-id", todo.id);

      li.innerHTML = `
        <span class="${todo.completed ? "done" : ""}">
          ${todo.title}
        </span>
        <div>
          <button class="update">Approve</button>
          <button class="edit">Edit</button>
          <button class="delete">Delete</button>
        </div>
      `;

      li.querySelector("span").addEventListener("click", () => this.toggle(todo.id));
      li.querySelector(".update").addEventListener("click", () => this.update(todo.id));
      li.querySelector(".edit").addEventListener("click", () => this.edit(todo.id));
      li.querySelector(".delete").addEventListener("click", () => this.delete(todo.id));

      this.list.appendChild(li);
    });
  }
}


new Todo(); 