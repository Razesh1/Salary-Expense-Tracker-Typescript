import './MonthSelector.css'

function MonthSelector({
  currentMonth,
  nextMonth,
  previousMonth
}) {

  const monthLabel = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })



  return (
    <div className="month-selector">

      <div className="month-info">
        <h2>{monthLabel}</h2>
        <p>Manage your finances for this month</p>
      </div>

      <div className="month-actions">

        <button onClick={previousMonth}>
          Previous
        </button>

        <button onClick={nextMonth}>
          Next
        </button>

      </div>

    </div>
  )
}

export default MonthSelector