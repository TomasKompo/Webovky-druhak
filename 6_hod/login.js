// bcrypt umí porovnat běžné heslo s uloženým hashem.
import bcrypt from "bcrypt";

// Funkce ověří přihlašovací údaje uživatele.
export async function loginUser(db, username, password) {
    // Promise umožní použít await, i když databáze pracuje přes callback.
    return new Promise((resolve, reject) => {
        // Vyhledá heslo uživatele podle uživatelského jména.
        db.get(
            "SELECT * FROM users WHERE username = ?",
            [username],
            async (err, user) => {
                // Při chybě databáze Promise odmítne.
                if (err) {
                    reject(err)
                    return
                }

                // Pokud uživatel neexistuje, přihlášení není úspěšné.
                if (!user) {
                    resolve(false)
                    return
                }

                // Porovná heslo z formuláře s hashem uloženým v databázi.
                const correct = await bcrypt.compare(password, user.password)

                // Výsledek se vrátí zpět do route v index.js.
                resolve(correct)
            }
        )
    }) 
}