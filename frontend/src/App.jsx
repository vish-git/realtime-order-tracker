import {useEffect,useState}
from "react";

function App(){

 const [orders,setOrders]=
  useState([]);

 useEffect(()=>{

 const socket=
  new WebSocket(
   "ws://localhost:8080"
  );

 socket.onmessage=(event)=>{

  const data=
   JSON.parse(event.data);

  setOrders(prev=>[

    data,
    ...prev

  ]);

 };

 return ()=>socket.close();

 },[]);

 return(

 <div>

 <h2>
 Real Time Orders
 </h2>

 <table>

 <thead>

 <tr>

 <th>ID</th>

 <th>Status</th>

 <th>Time</th>

 </tr>

 </thead>

 <tbody>

 {

 orders.map((o,index)=>(

 <tr key={index}>

 <td>{o.orderId}</td>

 <td>{o.status}</td>

 <td>{o.time}</td>

 </tr>

 ))

 }

 </tbody>

 </table>

 </div>

 );

}

export default App;