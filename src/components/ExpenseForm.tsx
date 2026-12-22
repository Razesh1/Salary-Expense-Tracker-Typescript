import {
  useState,
  type ChangeEvent,
  type FormEvent
} from 'react';
import "./ExpenseForm.css";


type ExpenseInput = {
  title: string;
  amount: number;
  category: string;
};

type ExpenseFormProps = {
  saveExpenses: (expenseData: ExpenseInput) => void;
};


function ExpenseForm({saveExpenses}:ExpenseFormProps) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(""); 
  const [error, setError] = useState('');


  function handleSubmit(event: FormEvent<HTMLFormElement>): void{
    event.preventDefault();

    if (title.trim() === '') {
  setError('Expense title is required.');
  return;
}

    if (amount.trim() === '') {
    setError('Expense amount is required.');
    return;
  }

  const expenseAmount = Number(amount);

  if (!Number.isFinite(expenseAmount) || expenseAmount <= 0) {
    setError('Please enter a valid amount greater than zero.');
    return;
  }

  if (category === '') {
    setError('Please select an expense category.');
    return;
  }

  setError('');

  const expense: ExpenseInput  = {
    title: title.trim(),
    amount: expenseAmount,
    category: category
    };
    
    saveExpenses(expense)
    


    setTitle('');
    setAmount('');
    setCategory('');
    setError('');

  }


  return (
    <div className="expense-form-card">

      <div className="expense-form-header">
        <h2>Add New Expense</h2>
        <p>Record your monthly spending.</p>
      </div>

      <form className="expense-form"  onSubmit={handleSubmit}>

        {/* Expense Title */}
        <div className="expense-input-group">
          <label htmlFor="expense-title">Expense Title</label>

          <input
            type="text"
            id="expense-title"
            value={title}
           onChange={(event: ChangeEvent<HTMLInputElement>) => {
  setTitle(event.target.value);
  setError('');
}}
            placeholder="e.g. Grocery shopping"
          />
        </div>

        {/* Expense Amount */}
        <div className="expense-input-group">
          <label htmlFor="expense-amount">Amount</label>

          <input
            type="number"
            id="expense-amount"
            min="0"
            step="0.01"
            value={amount}
           onChange={(event: ChangeEvent<HTMLInputElement>) => {
  setAmount(event.target.value);
  setError('');
}}
            placeholder="Enter amount"
          />
        </div>


        {/* Expense Category */}
        <div className="expense-input-group">
          <label htmlFor="expense-category">Category</label>

          <select
            id="expense-category"
            value={category}
            onChange={(event : ChangeEvent<HTMLSelectElement>) => {setCategory(event.target.value);

                setError('');
            }}
          >
            <option value="">Select category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Utilities">Utilities</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Health">Health</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {error && (
  <p className="form-error" role="alert">
    {error}
  </p>
)}

        <button type="submit">Add Expense</button>

      </form>

    </div>
  );
}

export default ExpenseForm;