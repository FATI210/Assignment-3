export function calculateClassAverage(students, courseId) {
  const grades = students
    .map((s) => s.courses.find((c) => c.courseId === courseId))
    .filter(Boolean)
    .map((c) => c.grade);

  if (!grades.length) return 0;

  const sum = grades.reduce((acc, g) => acc + g, 0);
  return sum / grades.length;
}

export function findTopStudent(students) {
  if (!students.length) return null;

  return students.reduce((best, current) => {
    return current.getAverage() > best.getAverage() ? current : best;
  }, students[0]);
}

export function filterStudents(students, criteriaFn) {
  return students.filter(criteriaFn);
}
