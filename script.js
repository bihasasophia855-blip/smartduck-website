let role = "";

function setRole(selectedRole){
role = selectedRole;
document.getElementById("loginMessage").innerText = "Logging in as " + role;
}

document.getElementById("loginForm")?.addEventListener("submit", function(e){
e.preventDefault();
if(role === ""){
alert("Select role first!");
return;
}
window.location.href = "dashboard.html";
});

function showNotification(){
let notif = document.getElementById("notification");
notif.classList.add("show");
setTimeout(()=>{ notif.classList.remove("show"); },3000);
}

window.onload = function(){
if(document.getElementById("tempChart")){
new Chart(document.getElementById("tempChart"),{
type:"line",
data:{
labels:["Day1","Day2","Day3","Day4"],
datasets:[{
label:"Temperature °C",
data:[37,38,37.5,37.8]
}]
}
});
}
};