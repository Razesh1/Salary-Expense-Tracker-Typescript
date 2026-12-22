import {
  useState,
  type ChangeEvent,
  type FormEvent
} from 'react';
import './SalaryForm.css'

type SalaryFormProps = {
  salary: number;
  saveSalary: (amount: number) => void;
};



function SalaryForm({ saveSalary, salary }: SalaryFormProps)  {

  const [salaryInput, setSalaryInput] = useState(
  salary > 0 ? String(salary) : ''
);


  const [error, setError] = useState('')

function handleSalaryChange(
  event: ChangeEvent<HTMLInputElement>
): void {
  setSalaryInput(event.target.value);
  setError('');
}
function handleSubmit(
  event: FormEvent<HTMLFormElement>
): void {
  event.preventDefault();
    if (salaryInput.trim() === '') {
      setError('Salary is required.')
      return
    }

    const amount = Number(salaryInput)

    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Please enter a valid salary greater than zero.')
      return
    }

    setError('')
    saveSalary(amount)
  }

  return (
    <div className="salary-card">

      <div className="salary-header">
        <h3>Monthly Salary</h3>
        <p>Enter your salary for the selected month.</p>
      </div>

      <form className="salary-form" onSubmit={handleSubmit}>

        <div className="salary-input-group">
          <label htmlFor="salary">Salary Amount</label>

          <input
            className="salary-input"
            type="number"
            id="salary"
            min="0"
            step="0.01"
            placeholder="Enter your salary"
            value={salaryInput}
            onChange={handleSalaryChange}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'salary-error' : undefined}
          />

          {error && (
            <p className="form-error" id="salary-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <button className="salary-button" type="submit">
          Save Salary
        </button>

      </form>
    </div>
  )
}

export default SalaryForm