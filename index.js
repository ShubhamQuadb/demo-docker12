const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;
let todos = [];
let id = 1;

// Home page with todo list
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Todo List</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial; background: #f5f5f5; padding: 20px; }
        .container { max-width: 500px; margin: 0 auto; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #333; margin-bottom: 20px; }
        form { display: flex; gap: 10px; margin-bottom: 20px; }
        input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
        button { padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; }
        button:hover { background: #45a049; }
        ul { list-style: none; }
        li { padding: 10px; margin: 5px 0; background: #f9f9f9; border-radius: 5px; display: flex; justify-content: space-between; align-items: center; }
        .delete { background: #f44336; padding: 5px 10px; font-size: 12px; }
        .delete:hover { background: #da190b; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>📝 Todo List</h1>
        <form method="POST" action="/add">
          <input type="text" name="task" placeholder="Add new task..." required>
          <button type="submit">Add</button>
        </form>
        <ul>
          ${todos.map(todo => `
            <li>
              <span>${todo.task}</span>
              <form method="POST" action="/delete/${todo.id}" style="display: inline;">
                <button type="submit" class="delete">Delete</button>
              </form>
            </li>
          `).join('')}
        </ul>
      </div>
    </body>
    </html>
  `);
});

// Add todo
app.post("/add", (req, res) => {
  todos.push({ id: id++, task: req.body.task });
  res.redirect("/");
});

// Delete todo
app.post("/delete/:id", (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.redirect("/");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
