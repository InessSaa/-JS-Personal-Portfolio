// ^ Write your JavaScript code here

var scrollToTop=document.getElementById('scroll-to-top');
var navLinks = document.querySelectorAll(".nav-link");
var secondSection = document.querySelector(
    navLinks[2].getAttribute("href")
);
window.addEventListener("scroll", function () {
  for (var i = 0; i < navLinks.length; i++) {
    var linkHref = navLinks[i].getAttribute("href");

    var section = document.querySelector(linkHref);

    if (window.scrollY >= section.offsetTop - 150) {
      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
      }

      navLinks[i].classList.add("active");
    }
  }


  if (window.scrollY >= secondSection.offsetTop - 150) {
    scrollToTop.classList.remove("invisible");
} else {
    scrollToTop.classList.add("invisible");
}
});

  scrollToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

   var button = document.getElementById("theme-toggle-button");
   button.addEventListener('click',toggleButton);
  
function toggleButton() {
  var html = document.querySelector("html");

    html.classList.toggle("dark");

    button.setAttribute(
        "aria-pressed",
        html.classList.contains("dark")
    );

    
}

var setBtn= document.getElementById("settings-toggle");
var setSidebarBtn= document.getElementById("settings-sidebar");
setBtn.addEventListener('click',settingToggle);
 document.addEventListener('click', function(e){
     if ((!setSidebarBtn.contains(e.target)) && (!setBtn.contains(e.target))) {
         settingClose();
     } 
 }
    );
function settingToggle(){
    setSidebarBtn.style.transform= " translateX(-100%)";
    setBtn.style.transform= " translateX(-665%)";

}
function settingClose(){
    setSidebarBtn.style.transform= " translateX(100%)";
    setBtn.style.transform= " translateX(0%)";

}

// ------------------------
fontToggle();
function fontToggle(){
var fontOptions = document.querySelectorAll(".font-option");

fontOptions.forEach(function (button) {

    button.addEventListener("click", function () {

        var selectedFont = button.getAttribute("data-font");

        document.body.style.fontFamily = selectedFont;

        fontOptions.forEach(function (btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-checked", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-checked", "true");

    });

});

}

// -----------------------------------

var closeBtn = document.getElementById("close-settings");

closeBtn.addEventListener("click", settingClose);


//-----------------------------------
var colors = [
    {
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#a855f7"
    },
    {
        primary: "#0d9488",
        secondary: "#0f766e",
        accent: "#2dd4bf"
    },
    {
        primary: "#e11d48",
        secondary: "#be123c",
        accent: "#fb7185"
    },
    {
        primary: "#d97706",
        secondary: "#b45309",
        accent: "#fbbf24"
    },
    
    {
        primary: "#229AE6",
        secondary: "#075a8e",
        accent: "#4bb0f0"
    },
    
     {
        primary: "#F25D59",
        secondary: "#cd0c06",
        accent: "#f48c88"
    },
];

var themeColorsGrid = document.querySelector("#theme-colors-grid");

var cartona="";

for (let i = 0; i < colors.length; i++) {
    
   cartona += `
   
   <button id="btnColorId" class="btnColor" data-index="${i}" style="background-color: ${colors[i].primary} ;">

               </button>
   `;
    
}

themeColorsGrid.innerHTML=cartona;

var btnsColor = document.querySelectorAll(".btnColor");

for (let j = 0; j < btnsColor.length; j++) {

    btnsColor[j].addEventListener("click", function () {

        var index = this.dataset.index;
        changeTheme(index);
         localStorage.setItem("selectedTheme", index);

    });

}
// ----- color theme saved in local storage
var savedTheme = localStorage.getItem("selectedTheme");

if (savedTheme !== null) {

    changeTheme(Number(savedTheme));

}
// ----------------------------------
function changeTheme(index) {

    document.documentElement.style.setProperty(
        "--color-primary",
        colors[index].primary
    );

    document.documentElement.style.setProperty(
        "--color-secondary",
        colors[index].secondary
    );

    document.documentElement.style.setProperty(
        "--color-accent",
        colors[index].accent
    );

}

var resetSettings= document.getElementById('reset-settings');

resetSettings.addEventListener('click', ressetSettingsfn);

function ressetSettingsfn(){

     document.documentElement.style.setProperty(
        "--color-primary",
        colors[0].primary
    );

    document.documentElement.style.setProperty(
        "--color-secondary",
        colors[0].secondary
    );

    document.documentElement.style.setProperty(
        "--color-accent",
        colors[0].accent
    );
document.body.style.fontFamily = "'Alexandria', sans-serif";
localStorage.removeItem("selectedTheme");
}