// Career Discovery Backend
// This file handles only Career Discovery.

module.exports = function (app, db, DATA) {

    // Calculate a score for each career from the five answers.
    function calculateScores(fieldName, answers) {
        const field = DATA.fields[fieldName];
        const scores = [];

        for (let i = 0; i < field.careers.length; i++) {
            const career = field.careers[i];
            let points = 0;

            for (let j = 0; j < answers.length; j++) {
                if (answers[j] === career.id) {
                    points = points + 1;
                }
            }

            scores.push({
                careerId: career.id,
                careerName: career.name,
                points: points,
                matchScore: Math.round((points / field.questions.length) * 100),
                description: career.description,
                education: career.education,
                responsibilities: career.responsibilities,
                requiredSkills: career.requiredSkills,
                opportunities: career.opportunities
            });
        }

        // Put the highest score at the top.
        scores.sort(function (a, b) {
            return b.points - a.points;
        });

        return scores;
    }

    // Save the student's Career Discovery information.
    app.post('/api/career-discovery', async function (req, res) {
        const data = req.body || {};

        const studentName = data.studentName;
        const email = String(data.studentEmail || '').trim().toLowerCase();
        const academicField = data.academicField;
        const educationLevel = data.educationLevel;
        const academicBackground = data.academicBackground;
        const interests = data.interests;
        const skills = data.skills;
        const answers = data.answers;
        const field = DATA.fields[academicField];

        // Check the required information.
        if (!studentName || !email || !field || !educationLevel ||
            !academicBackground || !Array.isArray(interests) ||
            !Array.isArray(skills) || !Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                message: 'Please complete all required fields.'
            });
        }

        // Check the email format.
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email.'
            });
        }

        // The student must answer all five questions and select interests and skills.
        if (answers.length !== field.questions.length || interests.length === 0 || skills.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please answer all questions and select interests and skills.'
            });
        }

        // Check that the selected answers belong to this field.
        const validCareerIds = field.careers.map(function (career) {
            return career.id;
        });

        for (let i = 0; i < answers.length; i++) {
            if (!validCareerIds.includes(answers[i])) {
                return res.status(400).json({
                    success: false,
                    message: 'Please select valid answers.'
                });
            }
        }

        // Check the selected interests and skills.
        const validInterests = [];
        const validSkills = [];

        for (let i = 0; i < field.careers.length; i++) {
            validInterests.push(...field.careers[i].interests);
            validSkills.push(...field.careers[i].skills);
        }

        for (let i = 0; i < interests.length; i++) {
            if (!validInterests.includes(interests[i])) {
                return res.status(400).json({
                    success: false,
                    message: 'Please select valid interests.'
                });
            }
        }

        for (let i = 0; i < skills.length; i++) {
            if (!validSkills.includes(skills[i])) {
                return res.status(400).json({
                    success: false,
                    message: 'Please select valid skills.'
                });
            }
        }

        try {
            // Find the student by email.
            const [students] = await db.execute(
                'SELECT id FROM students WHERE email = ?',
                [email]
            );

            let studentId;

            if (students.length > 0) {
                studentId = students[0].id;

                await db.execute(
                    'UPDATE students SET full_name = ? WHERE id = ?',
                    [studentName.trim(), studentId]
                );
            } else {
                const [newStudent] = await db.execute(
                    'INSERT INTO students (full_name, email) VALUES (?, ?)',
                    [studentName.trim(), email]
                );

                studentId = newStudent.insertId;
            }

            // Calculate the result.
            const scores = calculateScores(academicField, answers);
            const topCareer = scores[0];
            const summary = 'Based on your five answers, your strongest career interest is ' + topCareer.careerName + '.';

            // Save the answers and result in MySQL.
            const [saved] = await db.execute(
                `INSERT INTO career_discovery
                (student_id, academic_field, education_level, academic_background,
                 interests_json, skills_json, answers_json, scores_json, top_career, summary)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    studentId,
                    academicField,
                    educationLevel,
                    academicBackground.trim(),
                    JSON.stringify(interests),
                    JSON.stringify(skills),
                    JSON.stringify(answers),
                    JSON.stringify(scores),
                    topCareer.careerName,
                    summary
                ]
            );

            res.status(201).json({
                success: true,
                message: 'Career Discovery saved successfully.',
                discoveryId: saved.insertId,
                result: {
                    academicField: academicField,
                    educationLevel: educationLevel,
                    academicBackground: academicBackground,
                    interests: interests,
                    skills: skills,
                    answers: answers,
                    topCareer: topCareer.careerName,
                    summary: summary,
                    scores: scores
                }
            });

        } catch (error) {
            console.log('Career Discovery error:', error.message);
            res.status(500).json({
                success: false,
                message: 'Could not save data. Please check MySQL.'
            });
        }
    });

    // Load the latest saved result for a student.
    app.get('/api/career-discovery/latest', async function (req, res) {
        const email = String(req.query.email || '').trim().toLowerCase();

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email.'
            });
        }

        try {
            const [rows] = await db.execute(
                `SELECT cd.*
                 FROM career_discovery cd
                 JOIN students s ON s.id = cd.student_id
                 WHERE s.email = ?
                 ORDER BY cd.id DESC
                 LIMIT 1`,
                [email]
            );

            if (rows.length === 0) {
                return res.json({ success: true, result: null });
            }

            const row = rows[0];

            res.json({
                success: true,
                result: {
                    academicField: row.academic_field,
                    educationLevel: row.education_level,
                    academicBackground: row.academic_background,
                    interests: JSON.parse(row.interests_json || '[]'),
                    skills: JSON.parse(row.skills_json || '[]'),
                    answers: JSON.parse(row.answers_json || '[]'),
                    topCareer: row.top_career,
                    summary: row.summary,
                    scores: JSON.parse(row.scores_json || '[]')
                }
            });

        } catch (error) {
            console.log('Career Discovery load error:', error.message);
            res.status(500).json({
                success: false,
                message: 'Could not load the saved result.'
            });
        }
    });
};
