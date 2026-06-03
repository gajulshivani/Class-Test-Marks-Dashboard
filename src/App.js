
import React, { useState } from "react";
import "./App.css";

function App(){

const [name,setName] = useState("");
const [marks,setMarks] = useState("");
const [students,setStudents] = useState([]);

const grade = (m)=>{
if(m>=90) return "A+";
if(m>=75) return "A";
if(m>=60) return "B";
if(m>=40) return "C";
return "Fail";
}

// ADD STUDENT
const addStudent = ()=>{

if(name!=="" && marks!==""){

setStudents([
...students,
{
name:name,
marks:Number(marks),
grade:grade(Number(marks))
}
]);

setName("");
setMarks("");

}

}

// DELETE STUDENT
const deleteStudent = (index)=>{
const updated = students.filter((_,i)=> i !== index);
setStudents(updated);
}

return(

<div className="app">

<h1 className="title">🎓Class Test Marks Dashboard</h1>

<div className="inputBox">

<input
placeholder="Student Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="number"
placeholder="Marks"
value={marks}
onChange={(e)=>setMarks(e.target.value)}
/>

<button onClick={addStudent}>Add</button>

</div>

<div className="cardArea">

{students.map((s,index)=>(

<div className="card" key={index}>

<h2>{s.name}</h2>

<p>Marks: {s.marks}</p>

<span className="grade">{s.grade}</span>

<div className="progressBar">
<div
className="progress"
style={{width:s.marks+"%"}}
></div>
</div>

<button
className="deleteBtn"
onClick={()=>deleteStudent(index)}
>
Delete
</button>

</div>

))}

</div>

</div>

)

}

export default App;