const messages = document.getElementById("messages");

function sendMessage(){

const input = document.getElementById("userInput");

const userText = input.value.toLowerCase();

let reply = "Sorry, I don't understand.";

if(userText.includes("appointment")){
reply = "You can book appointments through our support team.";
}
else if(userText.includes("volunteer")){
reply = "Fill the volunteer registration form to join.";
}
else if(userText.includes("help")){
reply = "Please fill the patient support form.";
}
else if(userText.includes("contact")){
reply = "Email us at support@healthcare.com";
}

messages.innerHTML +=
<p><strong>You:</strong> ${input.value}</p>;

messages.innerHTML +=
<p><strong>Bot:</strong> ${reply}</p>;

input.value="";
}

document
.getElementById("patientForm")
.addEventListener("submit",function(e){

e.preventDefault();
alert("Patient request submitted successfully!");
});

document
.getElementById("volunteerForm")
.addEventListener("submit",function(e){

e.preventDefault();
alert("Volunteer registered successfully!");
});