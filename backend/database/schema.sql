-- Academia LMS Database Schema

CREATE DATABASE IF NOT EXISTS academia_lms;
USE academia_lms;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'instructor', 'admin', 'parent') DEFAULT 'student',
    points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    instructor_id INT,
    price DECIMAL(10,2) DEFAULT 0.00,
    category VARCHAR(100),
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (instructor_id) REFERENCES users(id)
);

-- Enrollments table
CREATE TABLE enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    course_id INT,
    progress INT DEFAULT 0,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (course_id) REFERENCES courses(id),
    UNIQUE KEY unique_enrollment (user_id, course_id)
);

-- Achievements table
CREATE TABLE achievements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon VARCHAR(100),
    points_required INT NOT NULL
);

-- User Achievements table
CREATE TABLE user_achievements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    achievement_id INT,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (achievement_id) REFERENCES achievements(id),
    UNIQUE KEY unique_user_achievement (user_id, achievement_id)
);

-- Student-Parent Relationships table
CREATE TABLE student_parents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT,
    parent_id INT,
    relationship ENUM('parent', 'guardian', 'other') DEFAULT 'parent',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (parent_id) REFERENCES users(id),
    UNIQUE KEY unique_student_parent (student_id, parent_id)
);

-- Insert sample achievements
INSERT INTO achievements (name, description, icon, points_required) VALUES
('First Steps', 'Complete your first course', '🎓', 50),
('Dedicated Learner', 'Earn 100 points', '📚', 100),
('Course Master', 'Complete 5 courses', '🏆', 250),
('Point Collector', 'Earn 500 points', '⭐', 500);

-- Insert sample courses
INSERT INTO courses (title, description, instructor_id, price, category, image_url) VALUES
('Complete Web Development Bootcamp 2024', 'Learn full-stack web development from scratch', 1, 89.99, 'Development', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'),
('Digital Marketing Masterclass', 'Master digital marketing strategies', 1, 64.99, 'Marketing', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'),
('UI/UX Design Fundamentals', 'Learn the basics of user interface and experience design', 1, 74.99, 'Design', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'),
('Data Science and Machine Learning', 'Introduction to data science and ML algorithms', 1, 99.99, 'Data Science', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80');

-- Insert sample instructor
INSERT INTO users (name, email, password, role) VALUES
('Instructor One', 'instructor@academia.com', '$2a$10$hashedpassword', 'instructor');
