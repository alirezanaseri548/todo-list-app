import React, { Component } from 'react';
import './App.css';
import TodoItem from './TodoItem';

class App extends Component {
  state = {
    todos: [
      { id: 1, text: 'یادگیری ریاکت', done: false },
      { id: 2, text: 'انجام تمرین To-Do List', done: false },
      { id: 3, text: 'خرید از فروشگاه', done: true }
    ],
    currentTodo: '' 
  };

  handleInputChange = (event) => {
    this.setState({ currentTodo: event.target.value });
  };

  handleAddNewTodo = () => {
    if (this.state.currentTodo.trim() === '') {
      alert('لطفا متنی برای کار جدید وارد کنید.');
      return;
    }
    const todos = [...this.state.todos];
    const newTodo = {
      id: Date.now(),
      text: this.state.currentTodo,
      done: false
    };
    todos.push(newTodo);
    this.setState({
      todos: todos,
      currentTodo: ''
    });
  };

  handleDeleteTodo = (idToDelete) => {
    const updatedTodos = this.state.todos.filter(todo => todo.id !== idToDelete);
    this.setState({ todos: updatedTodos });
  };

  // --- متد جدید برای ویرایش ---
  // این متد دو پارامتر میگیره:
  // 1. event: برای دسترسی به مقدار جدید نوشته شده در اینپوت (event.target.value)
  // 2. idToEdit: برای اینکه بدونیم کدوم کار باید ویرایش بشه
  handleEditTodo = (event, idToEdit) => {
    // . پیدا کردن ایندکس آیتمی که میخواهیم ویرایش کنیم
    const todoIndex = this.state.todos.findIndex(p => p.id === idToEdit);

    // . ساخت یک کپی عمیق از آبجکت آیتم مورد نظر
    // اصل Immutability: هرگز استیت اصلی را مستقیم دستکاری نکن!
    const todo = { ...this.state.todos[todoIndex] };
    
    // . آپدیت کردن متن در آبجکت کپی شده
    todo.text = event.target.value;
    
    // . ساخت یک کپی از کل آرایه کارها
    const todos = [...this.state.todos];
    
    // . جایگزین کردن آبجکت قدیمی با آبجکت جدید در آرایه کپی شده
    todos[todoIndex] = todo;
    
    // . آپدیت کردن استیت با آرایه جدید
    this.setState({ todos: todos });
  };


  render() {
    let todoList = (
      <div>
        {this.state.todos.map(todo => {
          return <TodoItem 
            key={todo.id} 
            text={todo.text} 
            clicked={() => this.handleDeleteTodo(todo.id)}
            // متد ویرایش را به عنوان پراپ به کامپوننت فرزند پاس میدهیم
            changed={(event) => this.handleEditTodo(event, todo.id)}
          />;
        })}
      </div>
    );

    return (
      <div className="App">
        <h1>لیست کارهای من</h1>
        
        <div className="add-todo-form">
          <input 
            type="text" 
            placeholder="کار جدیدی اضافه کنید..."
            value={this.state.currentTodo}
            onChange={this.handleInputChange}
          />
          <button onClick={this.handleAddNewTodo}>اضافه کن</button>
        </div>

        {todoList}
      </div>
    );
  }
}

export default App;
