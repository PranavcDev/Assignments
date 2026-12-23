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

// 1. Get all courses
async function getAllCourses() {
    try {
        const sql = "SELECT * FROM courses"
        const [rows] = await db.execute(sql)
        return rows
    } catch (err) {
        throw err
    }
}

// 2. Get course by ID
async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    } catch (err) {
        throw err
    }
}

// 3. Create course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `
            INSERT INTO courses
            (course_name, description, start_date, end_date, total_planned_hours)
            VALUES (?, ?, ?, ?, ?)
        `
        const [result] = await db.execute(sql, [
            courseName, description, startDate, endDate, totalPlannedHours
        ])
        return result.insertId
    } catch (err) {
        throw err
    }
}

// 4. Update course details
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `
            UPDATE courses
            SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ?
            WHERE course_id = ?
        `
        const [result] = await db.execute(sql, [
            courseName, description, startDate, endDate, totalPlannedHours, courseId
        ])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [result] = await db.execute(sql, [status, courseId])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// 6. Delete course
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [result] = await db.execute(sql, [courseId])
        return result.affectedRows
    } catch (err) {
        throw err
    }
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows
    } catch (err) {
        throw err
    }
}

// Main execution
async function main() {
    try {
        console.log("1. getAllCourses() -->")
        console.log(await getAllCourses())

        console.log("2. getCourseById() -->")
        console.log(await getCourseById(1))

        console.log("3. createCourse() -->")
        const newCourseId = await createCourse(
            "DevOps & Docker Essentials",
            "Containerization, CI/CD pipelines, and Kubernetes fundamentals.",
            "2026-03-01",
            "2026-05-01",
            100.00
        )
        console.log("Inserted Course ID:", newCourseId)

        console.log("4. updateCourse() -->")
        console.log("Affected rows:", await updateCourse(
            newCourseId,
            "DevOps, Docker & Kubernetes",
            "Complete container orchestration and automated deployment workflows.",
            "2026-03-05",
            "2026-05-10",
            120.00
        ))

        console.log("5. updateCourseStatus() -->")
        console.log("Affected rows:", await updateCourseStatus(newCourseId, "Ongoing"))

        console.log("7. getCoursesByStatus() -->")
        console.log(await getCoursesByStatus("Ongoing"))

        console.log("6. deleteCourse() -->")
        console.log("Affected rows:", await deleteCourse(newCourseId))

    } catch (err) {
        console.error("Database Error:", err)
    } finally {
        await db.end()
    }
}

main()
