//Toggle mobile menu
const menuToggle=document>getElementByld("menu-toggle");
const navLinks=document.getElementByld("nav-links");

menuToggle.addEventListener("click",()=>{
    navLinks.classList.toggle("show");
});

//Simple contact form validation
const contactForm=document.getElementByld("contact-form");
const formStatus=document.getElementByld("form-status");
contactForm.addEventListener("submit",(e)=>{
    e.preventDefault();

    const name=document.getElementByld("name").value.trim();
    const email=document.getElementByld("email").value.trim();
    const message=document.getElementByld("message").value.trim();

    if(name && email && message){
        formStatus.textContact="Message sent successfully!";
        formStatus.style.color="green";
        contactForm.reset();
        }else{
            formStatus.textContent="Please fill in all fields.";
        }
    });