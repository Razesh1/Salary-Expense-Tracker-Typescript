import './Summary.css';


type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  month: string;
};

type SummaryProps = {
  salary: number;
  expenses: Expense[];
};


function Summary({ salary, expenses }: SummaryProps) {

    const totalExpenses = expenses.reduce(
        (total, expense) => {
            return total + expense.amount;
        },
        0
    );

    const remainingSalary = salary - totalExpenses;

    const categoryTotals = expenses.reduce<Record<string, number>>((totals, expense) => {

  const category = expense.category;
  const previousTotal = totals[category] ?? 0;

  return {
    ...totals,
    [category]: previousTotal + expense.amount
  };

}, {});

    const percentageSpent = salary > 0
        ? (totalExpenses / salary) * 100
        : 0;

    return (
        <div className="summary-container">

            <h2>Monthly Summary</h2>

            <div className="summary-card">

                <div className="summary-item">
                    <h3>Monthly Salary</h3>
                    <p>Rs. {salary.toLocaleString('en-NP')}</p>
                </div>

                <div className="summary-item">
                    <h3>Total Expenses</h3>
                    <p>Rs. {totalExpenses.toLocaleString('en-NP')}</p>
                </div>

                <div className="summary-item">
                    <h3>Remaining Salary</h3>
                    <p>Rs. {remainingSalary.toLocaleString('en-NP')}</p>
                </div>
            </div>

            <div className="category-breakdown">

                <h3>Category-wise Expenses</h3>

                <div className="category-list">

                    {Object.entries(categoryTotals).map(([category, amount]) => {

                        const categoryPercentage = totalExpenses > 0
                            ? (amount / totalExpenses) * 100
                            : 0;

                        return (
                            <div className="category-item" key={category}>

                                <div className="category-info">
                                    <span>{category}</span>
                                    <strong>Rs. {amount.toLocaleString('en-NP')}</strong>
                                </div>

                                <div className="category-progress">
                                    <div
                                        className="category-progress-fill"
                                        style={{ width: `${categoryPercentage}%` }}
                                    />
                                </div>

                            </div>
                        );
                    })}
                </div>

                
                <div className="salary-progress-section">

                    <div className="salary-progress-header">
                        <h3>Salary Usage</h3>
                        <strong>{percentageSpent.toFixed(1)}%</strong>
                    </div>

                    <div className="salary-progress">
                        <div
                            className="salary-progress-fill"
                            style={{
                                width: `${Math.min(percentageSpent, 100)}%`
                            }}
                        />
                    </div>

                    <p>
                        You've spent {percentageSpent.toFixed(1)}% of your monthly salary.
                    </p>

                </div>

            </div>
        </div>
    );
}

export default Summary;