/* 
BUĎTE VE SPRÁVNÉ SLOŽCE!!!
npm init -y
npm i express ejs
změnit v package.json "type" -> "module"

EJS
-> Embedded JavaScript
-> Templating engine (šablonovací systém)
-> Využívání JavaScriptu uvnitř HTML 
-> Používá znaky:
    - <% %>     -> Pro definici zápisu JS
    - <%= %>    -> Pro výpis hodnot z objektů a dat
    - <%- %>    -> Pro vložení hrubého HTML
-> EJS soubor má víceméňe stejnou strukturu jako HTML
    -> Akorát má příponu .ejs
*/

import express from "express"

const app = express()

const PORT = 3000

const uzivatel = {
    jmeno: "Tomáš",
    prijmeni: "Kompert",
    majetek: ["Auto", "Televize", "Kalhoty", "Boty", "Kolo", "Mobilní telefon", "Notebook", "Hodinky",
        "Kabelka", "Peněženka", "Sluchátka", "Kamera", "Reproduktor", "Herní konzole", "Kniha", "Stůl",
        "Židle", "Lampa", "Rádio", "Mikrovlnná trouba", "Lednička", "Pračka", "Sušička", "Vysavač", 
        "Žehlička", "Mixér", "Kávovar", "Toustovač", "Fén", "Klimatizace", "Gril", "Bazén", "Houpací síť", 
        "Zahradní nábytek", "Slunečník", "Deštník", "Kolo na cvičení", "Běžecký pás", "Posilovací lavice", 
        "Činky", "Kettlebells", "Stepper", "Eliptický trenažér", "Veslovací trenažér", "Skákací trampolína",
        "Hrazda", "Boxovací pytel", "Raketový set", "Golfový set", "Tenisová raketa", "Badmintonová raketa", 
        "Pingpongový stůl", "Šachy", "Puzzle", "Stolní fotbal", "Stolní hokej", "Stolní tenis", 
        "Stolní basketbal", "Stolní volejbal", "Stolní curling", "Stolní šipky", "Stolní bowling", "Stolní golf", "Stolní baseball", "Stolní hokejbal",
        "Stolní házená", "Stolní florbal", "Stolní kriket", "Stolní rugby", "Stolní americký fotbal", 
        "Stolní australský fotbal", "Stolní kanadský fotbal", "Stolní novozélandský fotbal", ]
}

// Spouštíme pomocí příkazu -> nodemon index.js
app.listen(PORT, () => {
    console.log("Server běží...")
})

app.get("/", (req, res) => {
    res.render("index.ejs", {uzivatel: uzivatel})
})