document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quiz-form');
  const resultDiv = document.getElementById('result');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      let score = 0;
      let totalQuestions = form.querySelectorAll('.question').length;
      let answered = 0;

      for (let value of formData.values()) {
        score += Number(value);
        answered++;
      }

      if (answered < totalQuestions) {
        resultDiv.textContent = 'Пожалуйста, ответьте на все вопросы.';
        resultDiv.style.color = '#d9534f';
        return;
      }

      // Вывод результата
      resultDiv.textContent = `Ваш результат: ${score} из ${totalQuestions}.`;

      // Если все ответы верны, сохраняем прогресс
      if (score === totalQuestions) {
        const topicId = form.getAttribute('data-topic');
        localStorage.setItem(topicId, 'passed');
        resultDiv.textContent += ' Отлично! Тема пройдена.';
        resultDiv.style.color = '#28a745';
      } else {
        resultDiv.textContent += ' Попробуйте еще раз, чтобы закрепить тему.';
        resultDiv.style.color = '#e67e22';
      }
    });
  }
});
