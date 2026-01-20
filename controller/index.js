const certificates = require('./certificates');
const course_sections = require('./course_sections');
const courses = require('./course');
const enrollments = require('./enrollments');
const lessons = require('./lessons');
const lesson_progress = require('./lesson_progress');
const user = require('./user');        
const quiz = require('./quiz');
const quiz_questions = require('./quiz_questions');
const quiz_attempts = require('./quiz_attempts');
const subscriptions = require('./subscriptions');
const payments = require('./payments');
const reviews = require('./reviews');
const institutes = require('./institutes');  
const notifications = require('./notifications');   
module.exports={certificates,course_sections,courses,enrollments,lessons,lesson_progress,user,quiz,quiz_questions,quiz_attempts,subscriptions,payments,reviews,institutes,notifications}  

module.exports = {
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
  notifications
};
