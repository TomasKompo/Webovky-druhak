// Prototyp přihlašovací aplikace
/* 
1) Inicializace pracovního adresáře
mam    -> Používejte import místo require
mam    -> Nainstaluje potřebné balíčky
mam    -> Používejte express
2) Uchovávejte privátní proměnné uvnitř .env
mam    -> Nezapomeňte importovat do souboru
3) Připravte potřebné funkce do samostatného souboru
mam    -> Např. přihlášení nebo registrace
4) Přidejte Logování
mam    -> Když se uživatel pokusí přihlásit
mam    -> Když se pokusí zaregistrovat
5) Definujte 4 endpointy
mam    -> 2x Get login/register
mam    -> 2x Post login/register
6) Nezapomeňte využít middleware pro čtení formulářů
7) Definujte vlastními slovy, jak funguje komunikace 
mezi klientem a serverem ve vaší aplikaci

!!! Udržujte kód čistý a okomentovaný tzv. KISS

*/


import express from "express"
import sqlite from "sqlite3"
import {loadEnvFile} from "node:process"
import path from "path"
import { fileURLToPath } from "url"

import { registerUser} from "./register.js"
import { loginUser } from "./login.js"

loadEnvFile()

// Otevře databázi users.db.
// Pokud soubor neexistuje, SQLite ho vytvoří.
const db = new sqlite.Database("users.db")

// Vytvoří tabulku users, pokud ještě neexistuje.
// Heslo se do databáze ukládá až po zahashování.
db.run("CREATE TABLE IF NOT EXISTS users (username TEXT, password TEXT)", (err) => {
    if (err) {
        console.log("Error creating table:", err)
    }
})

const PORT = process.env.PORT

// __dirname je absolutní cesta ke složce tohoto souboru.
// Díky tomu server správně najde HTML soubory.
const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()

// Middleware převede data z HTML formuláře do req.body.
app.use(express.urlencoded({extended: true}))

// Umožní prohlížeči načítat soubory ze složky projektu.
app.use(express.static(path.join(__dirname, '.')))

app.listen(PORT, ()=> {
    console.log("Server running on PORT:", PORT)
    console.log("Je to spuštěný šéfe!")
})

// Po otevření hlavní adresy přesměruje uživatele na přihlášení.
app.get("/", (req, res) => {
    res.redirect("/login")
})

// GET /register zobrazí registrační formulář.
app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "register.html"))
})

// POST /register zpracuje data odeslaná registračním formulářem.
app.post("/register", async (req, res) => {
    // Z req.body získá hodnoty z inputů name="username" a name="password".
    const { username, password } = req.body

    // Informace se zobrazí v terminálu, kde běží Node.js server.
    console.log("Uživatel se zaregistroval.")

    // Funkce zahashuje heslo a uloží uživatele do databáze.
    await registerUser(db, username, password)

    // Po registraci se uživatel vrátí na přihlašovací stránku.
    res.redirect("/login")
})

// GET /login zobrazí přihlašovací formulář.
app.get("/login", async (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"))
})

// POST /login zpracuje data odeslaná přihlašovacím formulářem.
app.post("/login", async (req, res) => {
    const { username, password } = req.body

    // Funkce vyhledá uživatele a porovná zadané heslo s hashem v databázi.
    const success = await loginUser(db, username, password)

    // Pokud uživatel neexistuje nebo heslo nesouhlasí, přihlášení selže.
    if (!success) {
        console.log("Uživatel zadal nesprávné údaje.")
        return res.status(401).send("Nesprávné údaje.")
    }

    // Server odešle odpověď až po úspěšném ověření údajů.
    res.send("Přihlášení bylo úspěšné.")
    console.log("Uživatel se úspěšně přihlásil.")
})