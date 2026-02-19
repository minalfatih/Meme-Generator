import React from "react"

export default function People() {
  const [starWarData, setStarWarData] = React.useState(null)
  const [count, setCount] = React.useState(1)
  // console.log('render first');
  // 1. get the data
  // 2. save the data in state
  // fetch('https://swapi.dev/api/people/1')
  //   .then(res => res.json())
  //   .then(data => setStarWarData(data))

  // side effects from outside the system
  // useEffect(setup, dependencies ?)
  // dependencies is an array of values that if they change, the effect will run again
  // if the dependencies array is empty, the effect will run only once
  // if the dependencies array is not provided, the effect will run on every render
  // if the dependencies array is provided, the effect will run only if the values in the array change

  React.useEffect(function () {
    // console.log('side effect render');
    fetch(`https://swapi.dev/api/people/${count}`)
      .then(res => res.json())
      .then(data => setStarWarData(data))
  }, [count])

  return (
    <div>
      <h2>The Count is: {count}</h2>
      <button
        onClick={() =>
          setCount(prevCount => prevCount + 1)}
        style={{ color: 'white' }}>
        Get next charachter
      </button>
      <pre>{JSON.stringify(starWarData, null, 2)}</pre>
    </div>
  )
}