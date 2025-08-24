//skeleton sceen UI showen for 3 seconds
setTimeout(() => {
    document.querySelectorAll('.skeleton').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.hidden').forEach(el => el.style.display = 'block');
}, 300);


//function that change the font-size of the logo dynamically as we scroll
function checkScroll() {
    const navbar = document.getElementById('navbar');
    const logo = document.getElementById('logo');
    let scrollPosition = window.scrollY;
    console.log(scrollPosition);


    //Add/remove 'scrolled' class based on scroll position:
    if (scrollPosition > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    //Calculate ne font size based on scroll position
    let newSize = 3 - (scrollPosition * 0.003); //Decrease by 0.03 rem for every 1x scrolled

    //Clamping the font size between 1.5rem and 3rem:
    newSize = Math.min(3, Math.max(1.5, newSize));
    // newSize = Math.max(1.5, newSize);
    // newSize = Math.min(3, newSize);

    logo.style.fontSize = newSize + 'rem';
}


//Event Listener for the window
window.addEventListener('scroll', checkScroll);
