
const mysql = require("mysql2/promise")
const dotenv = require("dotenv")

dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

// 1. Get all users
async function getAllUsers() {
    try {
        const sql = "SELECT * FROM users"
        const [rows] = await db.execute(sql)
        return rows
    } catch (err) {
        throw err
    }
}

// 2. Get user by ID
async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    } catch (err) {
        throw err
    }
}

// 3. Get user by Email
async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    } catch (err) {
        throw err
    }
}

// 4. Create user
async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)"

        const [result] = await db.execute(sql, [
            name, email, password, phone, designation, role
        ])

        return result.insertId
    } catch (err) {
        throw err
    }
}

// 5. Update user details
async function updateUser(userId, name, phone, designation) {
    try {
        const sql = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?"
        const [result] = await db.execute(sql, [name, phone, designation, userId])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    try {
        const sql = "UPDATE users SET status = ? WHERE user_id = ?"
        const [result] = await db.execute(sql, [status, userId])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// 7. Delete user
async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE user_id = ?"
        const [result] = await db.execute(sql, [userId])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}


// Main execution
async function main() {
    try {
        console.log("1. getAllUsers() -->")
        console.log(await getAllUsers())

        console.log("2. getUserById() -->")
        console.log(await getUserById(1))

        console.log("3. getUserByEmail() -->")
        console.log(await getUserByEmail("sneha.deshmukh@example.com"))

        console.log("4. createUser() -->")
        const newUserId = await createUser(
            "Kavita Deshpande",
            "kavita.deshpande@example.com",
            "hashed_pw_107",
            "9823456789",
            "Cloud Computing Trainer",
            "staff"
        )
        console.log("Inserted User ID:", newUserId)

        console.log("5. updateUser() -->")
        console.log("Affected rows:", await updateUser(newUserId, "Kavita Deshpande", "9823000111", "Lead Cloud Architect"))

        console.log("6. updateUserStatus() -->")
        console.log("Affected rows:", await updateUserStatus(newUserId, "Inactive"))

        console.log("7. deleteUser() -->")
        console.log("Affected rows:", await deleteUser(newUserId))


    } catch (err) {
        console.error("Database Error:", err)
    } finally {
        await db.end()
    }
}

main()
