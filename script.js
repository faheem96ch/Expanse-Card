let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function show(){

let table = document.getElementById("table");

table.innerHTML="";

let total=0;

expenses.forEach(exp=>{

let row=`
<tr>
<td>${exp.owner}</td>
<td>${exp.student}</td>
<td>${exp.time}</td>
<td>${exp.category}</td>
<td>${exp.amount}</td>
</tr>
`;

table.innerHTML+=row;

total+=Number(exp.amount);

});

document.getElementById("total").innerText=total;

}

function addExpense(){

let owner=document.getElementById("owner").value;
let student=document.getElementById("student").value;
let category=document.getElementById("category").value;
let amount=document.getElementById("amount").value;

if(owner=="" || student=="" || category=="" || amount==""){

alert("Please fill all fields");

return;

}

let time=new Date().toLocaleString();

let expense={

owner:owner,
student:student,
time:time,
category:category,
amount:amount

};

expenses.push(expense);

localStorage.setItem("expenses",JSON.stringify(expenses));

show();

}

function downloadReceipt(){

const { jsPDF } = window.jspdf;

let doc=new jsPDF();
doc.text("( Students Expense Receipt)",20,20);

let y=40;

let total=0;

expenses.forEach((exp,i)=>{

doc.text(
`${i+1}. Name: ${exp.owner} | Boy: ${exp.student} | ${exp.time} | ${exp.category} | ${exp.amount} Rs`,
8,
y
);

y+=10;

total+=Number(exp.amount);

});

doc.text("Total Amount: "+total+" Rs",20,y+10);

doc.save("Expense_Receipt FM.pdf");

}

function clearExpenses(){

if(confirm("Delete all records?")){

expenses=[];

localStorage.removeItem("expenses");

show();

}

}

show();