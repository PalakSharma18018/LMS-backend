const express = require('express');
const router = express.Router();
const {
    certificates,
    course_sections,
    courses,
    enrollments,
    lessons,
    lesson_progress,
    user,
    quiz,
    quiz_questions,
    quiz_attempts,
    subscriptions,
    payments,
    reviews,
    institutes,
} = require('../controller/index');

// 1. user routes
router.post('/user/create', user.createUser);                   
router.put('/user/update/:id', user.updateUser);                
router.delete('/user/delete/:id', user.deleteUser);             

// 2. course routes
router.post('/course/create', courses.createCourse);            
router.put('/course/update/:id', courses.updateCourse);         
router.delete('/course/delete/:id', courses.deleteCourse);      

// 3. enrollment routes
router.post('/enrollments/create', enrollments.createEnrollments);            
router.put('/enrollments/update/:id', enrollments.updateEnrollments);
router.delete('/enrollments/delete/:id', enrollments.deleteEnrollments);

// 4. lesson routes
router.post('/lessons/create', lessons.createLesson);
router.put('/lessons/update/:id', lessons.updateLesson);
router.delete('/lessons/delete/:id', lessons.deleteLesson);

// 5. quiz routes
router.post('/quiz/create', quiz.createQuiz); 
router.put('/quiz/update/:id', quiz.updateQuiz);
router.delete('/quiz/delete/:id', quiz.deleteQuiz);

// 6. quiz_attempts routes
router.post('/quiz_attempts/create', quiz_attempts.createQuiz_Attempts);
router.put('/quiz_attempts/update/:id', quiz_attempts.updateQuiz_Attempts);
router.delete('/quiz_attempts/delete/:id', quiz_attempts.deleteQuiz_Attempts);

// 7. quiz_questions routes
router.post('/quiz_questions/create', quiz_questions.createQuiz_Questions);
router.put('/quiz_questions/update/:id', quiz_questions.updateQuiz_Questions);
router.delete('/quiz_questions/delete/:id', quiz_questions.deleteQuiz_Questions);

// 8. certificate routes
router.post('/certificates/create', certificates.createCertificates);
router.put('/certificates/update/:id', certificates.updateCertificates);
router.delete('/certificates/delete/:id', certificates.deleteCertificates);

// 9. course_sections routes
router.post('/course_sections/create', course_sections.createCourse_sections);
router.put('/course_sections/update/:id', course_sections.updateCourse_sections);
router.delete('/course_sections/delete/:id', course_sections.deleteCourse_sections);

// 10. subscriptions routes
router.post('/subscriptions/create', subscriptions.createSubscriptions);
router.put('/subscriptions/update/:id', subscriptions.updateSubscriptions);
router.delete('/subscriptions/delete/:id', subscriptions.deleteSubscriptions);

// 11. payments routes
router.post('/payments/create', payments.createPayment);
router.put('/payments/update/:id', payments.updatePayment);
router.delete('/payments/delete/:id', payments.deletePayment);

// 12. reviews routes
router.post('/reviews/create', reviews.createReview);
router.put('/reviews/update/:id', reviews.updateReviews);
router.delete('/reviews/delete/:id', reviews.deleteReviews);


// 13. institutes routes
router.post('/institute/create', institutes.createInstitute);
router.put('/institute/update/:id', institutes.updateInstitute);
router.delete('/institute/delete/:id', institutes.deleteInstitute);

// 14. lesson_progress routes
router.post('/lesson_progress/create', lesson_progress.createLesson_Progress);
router.put('/lesson_progress/update/:id', lesson_progress.updateLesson_Progress);
router.delete('/lesson_progress/delete/:id', lesson_progress.deleteLesson_Progress);

module.exports = router; 
