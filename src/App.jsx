import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Charts from './charts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{width: "100vw", height: "100%", overflow: "hidden"}}>
      <div style={styles.boxTitle}>
          <h1>One Piece Bench</h1>
          <p>A benchmark for knowledge of the One Piece manga</p>
      </div>
      <div style={styles.container}>
          <div style={styles.box}> 
            <Charts />
          </div>

      </div>
    </div>
  )
}

export default App

const styles = {
  boxTitle: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    justifySelf: "center",
  },
  box: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "80%",

    padding: "40px",
    paddingTop: "80px",
    border: "1px solid rgb(71, 71, 71)",
    backgroundColor: "rgb(0, 0, 0)",
    height: "80%",
    borderRadius: "10px",
  },
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  }
}