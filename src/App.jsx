import React, { useState } from 'react';

export default function App() {
  const [gradeResult, setGradeResult] = useState(null);
  const [totalResult, setTotalResult] = useState(null);
  const [passedResult, setPassedResult] = useState(null);

  function calculateGrade() {
    const grade = 56;
    const bonus = 10;
    const finalGrade = grade - bonus;
    setGradeResult(finalGrade);
  }

  function calculateTotal() {
    const price = 20;
    const delivery = '5';
    const total = price + delivery;
    setTotalResult(total);
  }

  function countPassingStudents() {
    const grades = [45, 60, 85, 40];
    const passing = grades.filter((grade) => grade > 60);
    setPassedResult(passing.length);
  }

  return (
    <main>
      <h1>Debugging practices</h1>
      <p>Each example has one bug. Use the debugger to find it.</p>
      <section>
        <h2>1. Final grade</h2>
        <p>Add a bonus of 10 to a grade of 56. Expected result: 66.</p>
        <button onClick={calculateGrade}>Calculate grade</button>
        {gradeResult !== null && <p>Result: {gradeResult}</p>}
      </section>
      <section>
        <h2>2. Order total</h2>
        <p>Add a delivery fee of 5 to a price of 20. Expected result: 25.</p>
        <button onClick={calculateTotal}>Calculate total</button>
        {totalResult !== null && <p>Result: {totalResult}</p>}
      </section>
      <section>
        <h2>3. Passing students</h2>
        <p>A grade of 60 or more passes. Grades: 45, 60, 85, 40. Expected count: 2.</p>
        <button onClick={countPassingStudents}>Count passing students</button>
        {passedResult !== null && <p>Result: {passedResult}</p>}
      </section>
    </main>
  );
}
