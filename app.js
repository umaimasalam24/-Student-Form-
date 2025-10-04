let students =[];
let stdForm = document.getElementById('addStd').addEventListener('click' , (e)=>{
e.preventDefault();
let name = document.getElementById('name').value;
let age = document.getElementById('age').value;
let id = document.getElementById('id').value;
let date = document.getElementById('date').value;
let batch  = document.getElementById('batch').value;
if(name && age && id && date && batch){
    const student = {
    name,
    age,
    id,
    date,
    batch
    }
    students.push(student);
    document.getElementById('stdForm').reset();
alert('Form Submitted Successfully ✔');
}
else{
    alert('Please Fill out all Fields ❌')
}
document.getElementById('showData').addEventListener('click' , () =>{
    const JsonData = JSON.stringify(students, null , 2);
    document.getElementById('output').innerHTML = `<pre>${JsonData}</pre>`;
})

}) 
