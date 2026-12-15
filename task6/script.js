const ctaBtn = document.getElementById("cta-btn");
const contactSection = document.getElementById("contact");
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const meassageInput = document.getElementById("message");
const formMsg = document.getElementById("form-msg");
ctaBtn.addEventListener("click",function(){
    contactSection.scrollIntoView({behavior:"smooth"});
});
form.addEventListener("submit",function(event){
    event.preventDefault();
const name = nameInput.value.trim();
const email=emailInput.value.trim();
const message = meassageInput.value.trim();

if(name ===""|| email ===""||message === ""){
    formMsg.textContent = "please fill in all fields!";
    formMsg.className = "error";
    return;
}
if (!email.includes("@")){
    formMsg.textContent = "please enter a valid email!";
    formMsg.className = "error";
return;
}
formMsg.textContent = "Thank you," + name + " ! we will contact you soon.";
formMsg.className = "success";
form.reset();
});
