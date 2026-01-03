import { useState } from 'react'
import './App.css'
import { useSelector,useDispatch } from 'react-redux'
import { fetching } from './store/slice'

 
function App() {
  const [count, setCount] = useState(0)

  const {data,loading} = useSelector((state) => state.slices)

  console.log(data);
  const dispatch = useDispatch();


  const handleBtn = ()=>{
    dispatch(fetching("Srinivas-F6"));
  }
  return (
    <>
      <button onClick={handleBtn}>Get Info</button>
      {
        loading && <p>{data.name}{data.login}</p>
      }
       
    </>
  )
}

export default App
