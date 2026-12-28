const translations = {
    en: {
        profession: "IT & Hotel Security Professional",
        welcome: "Welcome to My Website",
        name: "Hello, I'm Roro Daba",
        intro: "I am an IT graduate and Hotel Security Professional.",
        button: "About Me",
        aboutTitle: "About Me",
        aboutText: "I have experience in police service, hotel security and Information Technology."
    },

    om: {
        profession: "Ogeessa IT fi Nageenya Hoteela",
        welcome: "Gara Website Koo Baga Nagayaan Dhuftan",
        name: "Akkam, ani Roro Daba",
        intro: "Ani barataa IT eebbifamee fi ogeessa nageenya hoteelaati.",
        button: "Waa'ee Koo",
        aboutTitle: "Waa'ee Koo",
        aboutText: "Ani poolisii, nageenya hoteelaa fi Information Technology irratti muuxannoo qaba."
    },

    am: {
        profession: "የአይቲ እና የሆቴል ደህንነት ባለሙያ",
        welcome: "ወደ ድረ-ገጼ እንኳን በደህና መጡ",
        name: "ሰላም፣ እኔ ሮሮ ዳባ ነኝ",
        intro: "በአይቲ የተመረቅሁ እና የሆቴል ደህንነት ባለሙያ ነኝ።",
        button: "ስለ እኔ",
        aboutTitle: "ስለ እኔ",
        aboutText: "በፖሊስ አገልግሎት፣ በሆቴል ደህንነት እና በአይቲ ልምድ አለኝ።"
    }
};

function changeLanguage() {
    const lang = document.getElementById("language").value;
    const t = translations[lang];

    document.getElementById("profession").textContent = t.profession;
    document.getElementById("welcome").textContent = t.welcome;
    document.getElementById("name").textContent = t.name;
    document.getElementById("intro").textContent = t.intro;
    document.getElementById("button").textContent = t.button;
    document.getElementById("aboutTitle").textContent = t.aboutTitle;
    document.getElementById("aboutText").textContent = t.aboutText;

    document.documentElement.lang = lang;
}
