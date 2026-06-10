-- ============================================================
--  College Club Portal - Full Database Schema
--  Run this in MySQL Workbench or phpMyAdmin
-- ============================================================

CREATE DATABASE college_club;
USE college_club;

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    username       VARCHAR(80)  NOT NULL UNIQUE,
    email          VARCHAR(120) NOT NULL UNIQUE,
    mobile         VARCHAR(15)  NOT NULL,
    password       VARCHAR(255) NOT NULL,
    role           ENUM('student','admin') DEFAULT 'student',
    is_verified    TINYINT(1) DEFAULT 0,
    otp            VARCHAR(10)  DEFAULT NULL,
    otp_expires_at DATETIME     DEFAULT NULL,
    created_at     TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- CLUBS TABLE
CREATE TABLE IF NOT EXISTS clubs (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    description TEXT,
    icon        VARCHAR(50)  DEFAULT 'fa-users',
    color       VARCHAR(20)  DEFAULT '#38bdf8',
    created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- MEMBERS TABLE
CREATE TABLE IF NOT EXISTS members (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    club_id   INT NOT NULL,
    user_id   INT DEFAULT NULL,
    name      VARCHAR(100) NOT NULL,
    email     VARCHAR(120),
    role      VARCHAR(50)  DEFAULT 'Member',
    joined_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
);

-- EVENTS TABLE
CREATE TABLE IF NOT EXISTS events (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    club_id     INT NOT NULL,
    title       VARCHAR(150) NOT NULL,
    description TEXT,
    event_date  DATE,
    location    VARCHAR(150),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
);

-- ANNOUNCEMENTS TABLE
CREATE TABLE IF NOT EXISTS announcements (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    club_id    INT NOT NULL,
    title      VARCHAR(150) NOT NULL,
    content    TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
);

-- ── SEED DATA ────────────────────────────────────────────────

INSERT INTO clubs (name, description, icon, color) VALUES
('Tech Club',    'Coding, hackathons and tech workshops.',       'fa-code',        '#38bdf8'),
('Drama Club',   'Theatre, acting and stage performances.',      'fa-film',        '#a78bfa'),
('Sports Club',  'Inter-college sports events and training.',    'fa-trophy',      '#34d399'),
('Science Club', 'Experiments, science fairs and STEM events.',  'fa-flask',       '#fb923c'),
('Music Club',   'Instruments, concerts and music jams.',        'fa-music',       '#f472b6'),
('Art Club',     'Painting, sketching and creative projects.',   'fa-paint-brush', '#fbbf24');

INSERT INTO members (club_id, name, email, role) VALUES
(1,'Sanya Sharma','sanya@college.edu','President'),
(1,'Ravi Kumar','ravi@college.edu','Member'),
(1,'Priya Singh','priya@college.edu','Member'),
(2,'Arjun Mehta','arjun@college.edu','President'),
(2,'Neha Gupta','neha@college.edu','Member'),
(3,'Rahul Verma','rahul@college.edu','President'),
(3,'Anjali Das','anjali@college.edu','Member'),
(4,'Karan Patel','karan@college.edu','President'),
(5,'Meera Iyer','meera@college.edu','President'),
(6,'Dev Sharma','dev@college.edu','President');

INSERT INTO events (club_id, title, description, event_date, location) VALUES
(1,'Hackathon 2026','24-hour coding challenge','2026-04-25','CS Lab'),
(2,'Spring Play','Annual drama performance','2026-05-02','Auditorium'),
(3,'Inter-College Match','Football tournament','2026-04-28','Sports Ground'),
(4,'Science Fair','Annual project exhibition','2026-05-10','Science Block'),
(5,'Spring Concert','Live music night','2026-05-05','Open Stage');

INSERT INTO announcements (club_id, title, content) VALUES
(1,'Workshop Series','New web development workshop every Friday at 4 PM.'),
(2,'Auditions Open','Drama club auditions for Spring Play this Saturday.'),
(3,'Practice Schedule','Football practice daily at 6 AM on the main ground.');

-- Default admin user (password: admin123)
INSERT IGNORE INTO users (username, email, mobile, password, role, is_verified) VALUES
('admin','admin@college.edu','9999999999',
 '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi','admin', 1);
 

 
USE college_club;

-- USERS
SELECT * FROM users;

-- CLUBS
SELECT * FROM clubs;

-- MEMBERS
SELECT * FROM members;

-- EVENTS
SELECT * FROM events;

-- ANNOUNCEMENTS
SELECT * FROM announcements;
;
SHOW DATABASES;
USE college_club;
SELECT * FROM users;
delete from  users where id="2";