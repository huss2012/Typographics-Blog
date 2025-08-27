//skeleton sceen UI showen for 3 seconds
setTimeout(() => {
    document.querySelectorAll('.skeleton').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.hidden').forEach(el => el.style.display = 'block');
}, 400);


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


const themeSwitcher = document.getElementById("theme-switcher");


//Dark Mode Style
function darkMode() {
    themeSwitcher.children[0].classList.replace('fa-sun', 'fa-moon');
}

//Light Mode Style
function lightMode() {
    themeSwitcher.children[0].classList.replace('fa-moon', 'fa-sun');
}

//Swith Theme
function switchTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (!currentTheme || currentTheme === "light") {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        darkMode();
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        lightMode();
    }
}

//Event Listner
themeSwitcher.addEventListener('click', switchTheme);



// Check Local Storage For Theme
const currentThemeFromLocalStorage = localStorage.getItem("theme");

if (currentThemeFromLocalStorage) {
    document.documentElement.setAttribute('data-theme', currentThemeFromLocalStorage);
    // if (currentThemeFromLocalStorage === 'dark') {
    //     darkMode();
    // } else {
    //     lightMode();
    // }
}
