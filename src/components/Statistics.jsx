import StatisticLine from './StatisticLine.jsx'

function Statistics({ loved, okay, skip }) {
  const total = loved + okay + skip

  if (total === 0) {
    return <p>No data collected yet</p>
  }

  const lovedPercent = ((loved / total) * 100).toFixed(1) + '%'

  return (
    <section>
      <h2>Statistics</h2>
      <StatisticLine text="Loved It" value={loved} />
      <StatisticLine text="It Was Okay" value={okay} />
      <StatisticLine text="Skip It" value={skip} />
      <StatisticLine text="Total reviews" value={total} />
      <StatisticLine text="Loved It share" value={lovedPercent} />
    </section>
  )
}

export default Statistics