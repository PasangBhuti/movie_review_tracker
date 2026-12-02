import { useState } from 'react'
import Button from './components/Button.jsx'
import Statistics from './components/Statistics.jsx'

function App() {
  const [loved, setLoved] = useState(0)
  const [okay, setOkay] = useState(0)
  const [skip, setSkip] = useState(0)

  const addLoved = () => setLoved(loved + 1)
  const addOkay = () => setOkay(okay + 1)
  const addSkip = () => setSkip(skip + 1)

  return (
    <main>
      <h1>🎬 Movie Review Tracker</h1>
      <p>What did you think of the movie?</p>
      <Button handleClick={addLoved} text="🍿 Loved It" />
      <Button handleClick={addOkay} text="😐 It Was Okay" />
      <Button handleClick={addSkip} text="👎 Skip It" />
      <Statistics loved={loved} okay={okay} skip={skip} />
      
    </main>
  )
}

export default App