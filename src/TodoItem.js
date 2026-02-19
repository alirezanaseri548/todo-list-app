import React from 'react';
import './TodoItem.css';

const TodoItem = (props) => {
  return (
    <div className="todo-item">
      {/* 
        تگ p به input تغییر کرد تا قابل ویرایش باشد.
        مقدار آن به پراپ text متصل است.
        رویداد onChange آن به پراپ changed متصل است.
      */}
      <input 
        type="text" 
        value={props.text}
        onChange={props.changed}
      />
      <button className="delete-btn" onClick={props.clicked}>حذف</button>
    </div>
  );
};

export default TodoItem;
