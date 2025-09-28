import { useState, useEffect } from 'react'
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { addInfo, cancelBooking, getDetails, getDetailsByNumber } from './store/bookingSlice';

function App() {

  const dispatch = useDispatch();
  const details = useSelector(state => state.book.bookings);
  const loading = useSelector(state => state.book.loading);
  // const[load, setLoad] = useState(false);

  const [form, setForm] = useState({
    name:"",
    number:"",
    email:"",
    source:"",
    destination:"",
    count:0
  })

  const handleChange = (e)=>{
    console.log(e.target.name)
     setForm({...form, [e.target.name]:e.target.value})
  }

  const handleSubmit = (e)=>{
    e.preventDefault();
     console.log(form);
     dispatch(addInfo(form));
  }

  const getInfo = async ()=>{
    await dispatch(getDetails());
    console.log("1")
  }
  

  // const cancelTicket = ()=>{
  //    setLoad(true);
  // }

  const cancelTicket = async()=>{
    await dispatch(cancelBooking(form));
    console.log("cancel")
  }

  const getInformation = ()=>{
    dispatch(getDetailsByNumber("9505691379"));
  }


  

  return (
    <>
      <h2>All Bookings</h2>
      <form onSubmit={handleSubmit}>
        <label>Enter the Name: </label>
        <input type='text' name='name' placeholder='Enter the name' value={form.name} onChange={handleChange} required/><br/>
        <label>Enter the Number: </label>
        <input type='text' name='number' placeholder='Enter the Number' value={form.number} onChange={handleChange} required/><br/>
        <label>Enter the Email: </label>
        <input type='text' name='email' placeholder='Enter the Email' value={form.email} onChange={handleChange} required/><br/>
        <label>Enter the source: </label>
        <input type='text' name='source' placeholder='Enter the source' value={form.source} onChange={handleChange} required/><br/>
        <label>Enter the Destination: </label>
        <input type='text' name='destination' placeholder='Enter the Destination' value={form.destination} onChange={handleChange} required/><br/>
        <label>Enter the count: </label>
        <input type='number' name='count' placeholder='Enter the count' value={form.count} onChange={handleChange} required/><br/>
        <button>submit</button><br/>
      </form>

      <button onClick={getInfo}>Get Details</button>
      {loading && 
          <ul>
          {
            details.map((ele, idx)=>{
              return <li key={idx}>{ele.name} | {ele.number} | {ele.email} | {ele.destination} | {ele.source} | {ele.count}</li>
            })
          }
        </ul>
      }
      <button onClick={cancelTicket}>Cancel Ticket</button>
       {/* {
        load && <>
         <input type='text' name='number' placeholder='Enter the Number' required/>
        <input type='text' name='source' placeholder='Enter the Source' required/>
        <input type='text' name='destination' placeholder='Enter the destination' required/>
        <button onClick={cancel}>Get Details</button>
        </>
       } */}

       <button onClick={getInformation}>update</button>
      
    </>
  )
}

export default App
