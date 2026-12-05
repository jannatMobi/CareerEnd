-- CareerBridge AI Database
-- Import this complete file in phpMyAdmin.

CREATE DATABASE IF NOT EXISTS careerend
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE careerend;

-- 1. Student information.
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Career Discovery results (connected to the backend).
CREATE TABLE IF NOT EXISTS career_discovery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  academic_field VARCHAR(100) NOT NULL,
  education_level VARCHAR(60) NOT NULL,
  academic_background VARCHAR(255) NOT NULL,
  interests_json LONGTEXT NOT NULL,
  skills_json LONGTEXT NOT NULL,
  answers_json LONGTEXT NOT NULL,
  scores_json LONGTEXT NOT NULL,
  top_career VARCHAR(150) NOT NULL,
  summary TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_discovery_student
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Career Recommendation results (connected to the backend).
CREATE TABLE IF NOT EXISTS career_recommendations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  discovery_id INT NULL,
  selected_field VARCHAR(100) NOT NULL,
  recommendations_json LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_recommendation_student
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  CONSTRAINT fk_recommendation_discovery
    FOREIGN KEY (discovery_id) REFERENCES career_discovery(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Support an older version of the recommendation table.
SET @old_column_exists = (
  SELECT COUNT(*)
  FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'career_recommendations'
    AND COLUMN_NAME = 'sample_careers'
);

SET @new_column_exists = (
  SELECT COUNT(*)
  FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'career_recommendations'
    AND COLUMN_NAME = 'recommendations_json'
);

SET @rename_sql = IF(
  @old_column_exists > 0 AND @new_column_exists = 0,
  'ALTER TABLE career_recommendations CHANGE COLUMN sample_careers recommendations_json LONGTEXT NULL',
  'SELECT 1'
);

PREPARE rename_statement FROM @rename_sql;
EXECUTE rename_statement;
DEALLOCATE PREPARE rename_statement;

-- 4. Skill Assessment table.
-- This table has sample data only. There is no backend/API connection.
CREATE TABLE IF NOT EXISTS skill_assessments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  selected_career VARCHAR(150) NOT NULL,
  sample_questions LONGTEXT,
  sample_results LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_assessment_student
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Skill Gap Analysis table.
-- This table has sample data only. There is no backend/API connection.
CREATE TABLE IF NOT EXISTS skill_gap_analyses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  selected_career VARCHAR(150) NOT NULL,
  current_skills LONGTEXT,
  required_skills LONGTEXT,
  missing_skills LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_skill_gap_student
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Add one demo student for the sample rows below.
INSERT INTO students (full_name, email)
VALUES ('CareerBridge Demo Student', 'demo@careerbridge.local')
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

SET @demo_student_id = (
  SELECT id FROM students WHERE email = 'demo@careerbridge.local' LIMIT 1
);

-- Sample Skill Assessment data (not used by any API).
INSERT INTO skill_assessments
  (student_id, selected_career, sample_questions, sample_results)
SELECT
  @demo_student_id,
  'Software Engineer',
  '[{"skill":"HTML","question":"What is HTML used for?"},{"skill":"JavaScript","question":"What is a variable?"}]',
  '[{"skill":"HTML","score":70},{"skill":"JavaScript","score":60}]'
WHERE NOT EXISTS (
  SELECT 1 FROM skill_assessments
  WHERE student_id = @demo_student_id AND selected_career = 'Software Engineer'
);

-- Sample Skill Gap Analysis data (not used by any API).
INSERT INTO skill_gap_analyses
  (student_id, selected_career, current_skills, required_skills, missing_skills)
SELECT
  @demo_student_id,
  'Software Engineer',
  '[{"skill":"HTML","level":70},{"skill":"JavaScript","level":60}]',
  '[{"skill":"HTML","level":90},{"skill":"JavaScript","level":85},{"skill":"SQL","level":75}]',
  '["JavaScript","SQL"]'
WHERE NOT EXISTS (
  SELECT 1 FROM skill_gap_analyses
  WHERE student_id = @demo_student_id AND selected_career = 'Software Engineer'
);
