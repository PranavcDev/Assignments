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

// 1. Get all modules
async function getAllModules() {
    try {
        const sql = "SELECT * FROM modules"
        const [rows] = await db.execute(sql)
        return rows
    } catch (err) {
        throw err
    }
}

// 2. Get module by ID
async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    } catch (err) {
        throw err
    }
}

// 3. Get modules by course ID
async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    } catch (err) {
        throw err
    }
}

// 4. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `
            INSERT INTO modules
            (course_id, module_name, description, planned_hours)
            VALUES (?, ?, ?, ?)
        `
        const [result] = await db.execute(sql, [
            courseId, moduleName, description, plannedHours
        ])
        return result.insertId
    } catch (err) {
        throw err
    }
}

// 5. Update module details
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `
            UPDATE modules
            SET module_name = ?, description = ?, planned_hours = ?
            WHERE module_id = ?
        `
        const [result] = await db.execute(sql, [
            moduleName, description, plannedHours, moduleId
        ])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [result] = await db.execute(sql, [status, moduleId])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// 7. Delete module
async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [result] = await db.execute(sql, [moduleId])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// Main execution
async function main() {
    try {
        console.log("1. getAllModules() -->")
        console.log(await getAllModules())

        console.log("2. getModuleById() -->")
        console.log(await getModuleById(1))

        console.log("3. getModulesByCourse() -->")
        console.log(await getModulesByCourse(1))

        console.log("4. createModule() -->")
        const newModuleId = await createModule(
            1, // Must be an existing course_id (e.g., 1 to 5)
            "JWT Authentication & Authorization",
            "Securing Node.js APIs with JSON Web Tokens and role-based access.",
            25.00
        )
        console.log("Inserted Module ID:", newModuleId)

        console.log("5. updateModule() -->")
        console.log("Affected rows:", await updateModule(
            newModuleId,
            "JWT & OAuth2 Security",
            "Implementing JWT tokens, refresh tokens, and protected Express routes.",
            30.00
        ))

        console.log("6. updateModuleStatus() -->")
        console.log("Affected rows:", await updateModuleStatus(newModuleId, "Completed"))

        console.log("7. deleteModule() -->")
        console.log("Affected rows:", await deleteModule(newModuleId))

    } catch (err) {
        console.error("Database Error:", err)
    } finally {
        await db.end()
    }
}

main()
