
import Header from './components/Header'

import { useState} from 'react'
import MonthSelector from './components/MonthSelector';
import SalaryForm from './components/SalaryForm.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import Summary from './components/Summary';
import useLocalStorage from './hooks/useLocalStorage';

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


function App() {

  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthKey = `${currentMonth.getFullYear()}-${String(
    currentMonth.getMonth() + 1
  ).padStart(2, '0')}`;

 
  const [salariesByMonth, setSalariesByMonth] =
    useLocalStorage<Record<string, number>>(
      'salariesByMonth',
      {}
    );

  const [expenses, setExpenses] =
    useLocalStorage<Expense[]>(
      'expenses',
      []
    );

  


  const currentSalary = salariesByMonth[monthKey] ?? 0;



  const monthlyExpenses = expenses.filter(
    (expense) => expense.month === monthKey
  );




 function saveExpenses(expenseData: ExpenseInput): void {
  const newExpense: Expense = {
    ...expenseData,
    id: Date.now(),
    month: monthKey
  };

  setExpenses((previousExpenses) => [
    ...previousExpenses,
    newExpense
  ]);
}



  function handleSaveSalary(amount: number): void {
  setSalariesByMonth((previousSalaries) => ({
    ...previousSalaries,
    [monthKey]: amount
  }));
}


 function onNextMonth(): void {
  setCurrentMonth((previousMonth) => {
    return new Date(
      previousMonth.getFullYear(),
      previousMonth.getMonth() + 1,
      1
    );
  });
}

function onPreviousMonth(): void {
  setCurrentMonth((previousMonth) => {
    return new Date(
      previousMonth.getFullYear(),
      previousMonth.getMonth() - 1,
      1
    );
  });
}


  function handleDeleteExpense(id: number): void {
  setExpenses((previousExpenses) => {
    return previousExpenses.filter(
      (expense) => expense.id !== id
    );
  });
}
  function handleUpdateExpense(
  id: number,
  updatedData: ExpenseInput
): void {
  setExpenses((previousExpenses) => {
    return previousExpenses.map((expense) => {
      if (expense.id === id) {
        return {
          ...expense,
          ...updatedData
        };
      }

      return expense;
    });
  });
}


  return (
    <div className="app">
      <Header />
      <MonthSelector currentMonth={currentMonth} nextMonth={onNextMonth} previousMonth={onPreviousMonth} />
      <SalaryForm
        key={`salary-${monthKey}`}
        salary={currentSalary}
        saveSalary={handleSaveSalary}
      />

      <ExpenseForm
        key={`expense-form-${monthKey}`}
        saveExpenses={saveExpenses}
      />

      <ExpenseList
        key={`expense-list-${monthKey}`}
        expenses={monthlyExpenses}
        onDeleteExpense={handleDeleteExpense}
        onUpdateExpense={handleUpdateExpense}
      />
      <Summary salary={currentSalary} expenses={monthlyExpenses} />
    </div>
  )
}

export default App
