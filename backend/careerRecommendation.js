// Career Recommendation Backend
// This file handles only Career Recommendation.

module.exports = function (app, db, DATA) {

    // Compare the student's answers, interests and skills with careers.
    function calculateRecommendations(fieldName, interests, skills, answers) {
        const field = DATA.fields[fieldName];
        const recommendations = [];
        const totalItems = answers.length + interests.length + skills.length;

        // Check careers from the student's selected field only.
        for (let i = 0; i < field.careers.length; i++) {
            const career = field.careers[i];
            let answerMatches = 0;
            const matchedInterests = [];
            const matchedSkills = [];

            // Count matching answers.
            for (let j = 0; j < answers.length; j++) {
                if (answers[j] === career.id) {
                    answerMatches = answerMatches + 1;
                }
            }

            // Find matching interests.
            for (let j = 0; j < interests.length; j++) {
                if (career.interests.includes(interests[j])) {
                    matchedInterests.push(interests[j]);
                }
            }

            // Find matching skills.
            for (let j = 0; j < skills.length; j++) {
                if (career.skills.includes(skills[j])) {
                    matchedSkills.push(skills[j]);
                }
            }

            // Every matching answer, interest or skill gives one point.
            const points = answerMatches + matchedInterests.length + matchedSkills.length;
            let matchScore = 0;

            if (totalItems > 0) {
                matchScore = Math.round((points / totalItems) * 100);
            }

            recommendations.push({
                careerId: career.id,
                careerName: career.name,
                icon: career.icon,
                description: career.description,
                points: points,
                totalPoints: totalItems,
                matchScore: matchScore,
                answerMatches: answerMatches,
                matchedInterests: matchedInterests,
                matchedSkills: matchedSkills,
                requiredSkills: career.requiredSkills,
                education: career.education,
                responsibilities: career.responsibilities,
                opportunities: career.opportunities
            });
        }

        // Show the highest matching career first.
        recommendations.sort(function (a, b) {
            return b.points - a.points;
        });

        return recommendations;
    }

    // Create and save Career Recommendations.
    app.post('/api/career-recommendation', async function (req, res) {
        const email = String((req.body || {}).studentEmail || '').trim().toLowerCase();

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid student email.'
            });
        }

        try {
            // Get the student's latest Career Discovery result.
            const [rows] = await db.execute(
                `SELECT s.id AS student_id, cd.id AS discovery_id,
                        cd.academic_field, cd.interests_json,
                        cd.skills_json, cd.answers_json
                 FROM students s
                 JOIN career_discovery cd ON cd.student_id = s.id
                 WHERE s.email = ?
                 ORDER BY cd.id DESC
                 LIMIT 1`,
                [email]
            );

            if (rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Please complete Career Discovery first.'
                });
            }

            const student = rows[0];
            const interests = JSON.parse(student.interests_json || '[]');
            const skills = JSON.parse(student.skills_json || '[]');
            const answers = JSON.parse(student.answers_json || '[]');
            const field = DATA.fields[student.academic_field];

            if (!field) {
                return res.status(400).json({
                    success: false,
                    message: 'The selected academic field is not valid.'
                });
            }

            // Calculate matching scores.
            const recommendations = calculateRecommendations(
                student.academic_field,
                interests,
                skills,
                answers
            );

            const topCareer = recommendations[0];
            const summary = 'Your information matches most with ' + topCareer.careerName + '.';

            // Save the recommendations in MySQL.
            const [saved] = await db.execute(
                `INSERT INTO career_recommendations
                 (student_id, discovery_id, selected_field, recommendations_json)
                 VALUES (?, ?, ?, ?)`,
                [
                    student.student_id,
                    student.discovery_id,
                    student.academic_field,
                    JSON.stringify(recommendations)
                ]
            );

            res.status(201).json({
                success: true,
                message: 'Career Recommendations saved successfully.',
                recommendationId: saved.insertId,
                result: {
                    academicField: student.academic_field,
                    discoveryId: student.discovery_id,
                    summary: summary,
                    recommendations: recommendations
                }
            });

        } catch (error) {
            console.log('Career Recommendation error:', error.message);
            res.status(500).json({
                success: false,
                message: 'Could not create recommendations. Please check MySQL.'
            });
        }
    });
};
