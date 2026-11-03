// bcrypt slouží k bezpečnému hashování hesel.
import bcrypt from "bcrypt";

// Funkce zaregistruje uživatele do databáze.
export async function registerUser(db, username, password) {
    // Z hesla vytvoří jednosměrný hash.
    // Číslo 12 určuje počet kol hashování.
    const passwordHash = await bcrypt.hash(password, 12);

    // Přidá uživatele do tabulky.
    // Otazníky a pole s hodnotami chrání před SQL injection.
    db.run(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, passwordHash]
    )
}
