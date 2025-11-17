// Data Structure
var db = []
var student = {};

// Create Function
function AddStudent() {
    
    var FullName = document.getElementById("FullName").value;
    var EmailAddress = document.getElementById("EmailAddress").value;
    var Score = document.getElementById("Score").value;

    if (!FullName || !EmailAddress || !Score) {
        alert('Please fill all fields!');
        return;
    
    }
    // condition (0-100)
    if (Score < 0 || Score > 100) {
        alert('Score must be between 0 and 100')
        return;
        
    }
     let student = {
        ID : db.length + 1,
        FullName,
        EmailAddress,
        Score,
    };

    db.push(student)  // or db[db.length]

   
    document.getElementById("FullName").value = ""
    document.getElementById("EmailAddress").value = ""
    document.getElementById("Score").value = ""
    showData()
    
}
// Read Function
function showData() {

document.getElementById("Dataform").innerHTML = ""
for (var i = 0; i < db.length; i++ ) {
    document.getElementById("Dataform").innerHTML += `

    <tr>
        <td>${db[i].ID}</td>
        <td>${db[i].FullName}</td>
        <td>${db[i].EmailAddress}</td>
        <td>${db[i].Score}</td>
        <td>
        <button class = "update-btn" onclick='Update(${i})'>update</button>
        <td><button class = "delete-btn" onclick='deleteStudent(${i})'>delete</button>
        </td>
        </tr>`

}
}

//Delete Function

function deleteStudent(i) {
    db.splice(i,1);
    showData();
    
}

// Update Function
function Update(i){
    
    document.getElementById('FullName').value = db[i].FullName;
    document.getElementById('EmailAddress').value = db[i].EmailAddress;
    document.getElementById('Score').value = db[i].Score;
    document.getElementById('Addbtn').innerHTML = 'UPDATE';
    document.getElementById('Addbtn').onclick = function () {
        handelUpdate(i);
    }
}


function handelUpdate(i){
   
    db[i].FullName = document.getElementById('FullName').value;
    db[i].EmailAddress = document.getElementById('EmailAddress').value;
    db[i].Score = document.getElementById('Score').value;

// condition (0-100)
if (Score < 0 || Score > 100) {
    alert('Score must be between 0 and 100')
    return;
    
    document.getElementById('FullName').value = '';
    document.getElementById('EmailAddress').value = '';
    document.getElementById('Score').value = '';

    document.getElementById('Addbtn').innerHTML = 'ADD NEW STUDENT';

    document.getElementById('Addbtn').onclick = function () {
        AddStudent();
    }
    showData();
}
}


