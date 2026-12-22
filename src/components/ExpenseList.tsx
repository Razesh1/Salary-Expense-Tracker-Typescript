import { useState, type ChangeEvent } from 'react';
import "./ExpenseList.css"


type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  month: string;
};

type ExpenseInput = {
  title: string;
  amount: number;
  category: string;
};

type ExpenseListProps = {
  expenses: Expense[];
  onDeleteExpense: (id: number) => void;
  onUpdateExpense: (id: number, updatedData: ExpenseInput) => void;
};


function ExpenseList({ expenses, onDeleteExpense, onUpdateExpense}  : ExpenseListProps) {


  const [editingExpenseId, setEditingExpenseId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editCategory, setEditCategory] = useState('');

  const [editError, setEditError] = useState('');

  function handleEditClick(expense: Expense): void {
    setEditingExpenseId(expense.id);

    setEditTitle(expense.title);
    setEditAmount(String(expense.amount));
    setEditCategory(expense.category);

  }


 function handleCancelEdit(): void {
  setEditingExpenseId(null);
}

function handleSaveEdit(expenseId: number): void {
if (editTitle.trim() === '') {
  setEditError('Expense title is required.');
  return;
}


if (editAmount.trim() === '') {
  setEditError('Expense amount is required.');
  return;
}

const amount = Number(editAmount);

if (!Number.isFinite(amount) || amount <= 0) {
  setEditError('Please enter a valid amount greater than zero.');
  return;
}

 if (editCategory === '') {
  setEditError('Please select a category.');
  return;
}

const updatedData = {
  title: editTitle.trim(),
  amount: amount,
  category: editCategory
};

onUpdateExpense(expenseId, updatedData);

setEditingExpenseId(null);
setEditError('');

}


  return (
    <div className="expense-list-card">

      <div className="expense-list-header">
        <h2>Expenses</h2>
        <p>Your expenses for the selected month.</p>
      </div>

      {expenses.length === 0 ? (
        <p className="empty-expenses">
          No expenses added for this month yet.
        </p>
      ) : (
        <div className="expense-items">
          {expenses.map((expense) => (
            <div className="expense-item" key={expense.id}>

              {editingExpenseId === expense.id ? (

                // Editing interface

                <div className="expense-edit-form">

                  <input
                    type="text"
                    value={editTitle}
                    onChange={(event :ChangeEvent<HTMLInputElement>) => {setEditTitle(event.target.value);
                         setEditError('');

                    }}
                  />

                  <input
                    type="number"
                    value={editAmount}
                    onChange={(event :ChangeEvent<HTMLInputElement>) => {setEditAmount(event.target.value);
                      setEditError('');
                    }}
                  />

                  <select
                    value={editCategory}
                    onChange={(event :ChangeEvent<HTMLSelectElement>) => {setEditCategory(event.target.value);
                         setEditError('');}
                    }
                  >
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Health">Health</option>
                    <option value="Other">Other</option>
                  </select>

                  

                  <button
                    type="button"
                    onClick={() => handleSaveEdit(expense.id)}
                  >
                    Save Changes
                  </button>

                                    {editError && (
                    <p className="form-error" role="alert">
                      {editError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </button>





                </div>

              ) : (

                // Normal expense interface

                <div className="expense-item-info">
                  <h3>{expense.title}</h3>
                  <p>{expense.category}</p>
                  <p>Rs. {expense.amount.toLocaleString('en-NP')}</p>

                  <button
                    type="button"
                    onClick={() => handleEditClick(expense)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteExpense(expense.id)}
                  >
                    Delete
                  </button>
                </div>

              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default ExpenseList;