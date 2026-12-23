USE mern_project_db;

-- 1. 5 Dummy Records for `users` (IDs 1–5)
INSERT INTO users (name, email, password, phone, designation, role, status) VALUES
('Aarav Sharma', 'aarav.sharma@example.com', 'hashed_pw_101', '9876543210', 'Program Director', 'admin', 'Active'),
('Priya Nair', 'priya.nair@example.com', 'hashed_pw_102', '9876543211', 'Academic Coordinator', 'admin', 'Active'),
('Rohan Kulkarni', 'rohan.kulkarni@example.com', 'hashed_pw_103', '9876543212', 'Senior Full Stack Trainer', 'staff', 'Active'),
('Sneha Deshmukh', 'sneha.deshmukh@example.com', 'hashed_pw_104', '9876543213', 'React & Frontend Instructor', 'staff', 'Active'),
('Vikram Joshi', 'vikram.joshi@example.com', 'hashed_pw_105', '9876543214', 'Backend & Database Trainer', 'staff', 'Active');

-- 2. 5 Dummy Records for `courses` (IDs 1–5)
INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours, status) VALUES
('MERN Stack Web Development', 'Complete full-stack web development using MongoDB, Express, React, and Node.js.', '2026-01-10', '2026-04-10', 180.00, 'Ongoing'),
('Full Stack Development with MySQL', 'Building scalable web applications using React, Node.js, and MySQL.', '2026-01-15', '2026-04-15', 160.00, 'Ongoing'),
('Frontend Mastery with React', 'Modern UI development with HTML5, CSS3, Bootstrap, JavaScript ES6+, and React.', '2025-10-01', '2025-12-20', 120.00, 'Completed'),
('Backend Engineering with Node.js', 'REST APIs, authentication, database integration, and deployment.', '2026-02-01', '2026-04-30', 140.00, 'Upcoming'),
('Python for Data Analytics', 'Data analysis and visualization using Python, Pandas, NumPy, and Matplotlib.', '2026-02-15', '2026-05-15', 150.00, 'Upcoming');

-- 3. 5 Dummy Records for `modules` (linked to course_id 1–5)
INSERT INTO modules (course_id, module_name, description, planned_hours, status) VALUES
(1, 'HTML5, CSS3 & Bootstrap', 'Responsive layouts, forms, grid systems, and styling fundamentals.', 30.00, 'Completed'),
(2, 'MySQL Schema & Queries', 'Creating tables, foreign keys, joins, and aggregate queries in MySQL.', 35.00, 'Completed'),
(3, 'React Hooks & State Management', 'Component lifecycle, useState, useEffect, and Context API.', 40.00, 'Completed'),
(4, 'Express.js & REST API Design', 'Routing, middleware, error handling, and JWT authentication.', 45.00, 'Upcoming'),
(5, 'Data Wrangling with Pandas', 'Cleaning, filtering, grouping, and merging tabular datasets.', 40.00, 'Upcoming');

