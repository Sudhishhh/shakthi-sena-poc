document.addEventListener('DOMContentLoaded', async () => {
  // Extract slug from URL (e.g. /courses/electricity-bill-apk or /courses/courier-otp-fraud)
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const slug = pathParts[1] || 'electricity-bill-apk';

  const stageScenario = document.getElementById('stageScenario');
  const stageQuiz = document.getElementById('stageQuiz');
  const stageComplete = document.getElementById('stageComplete');

  const btnStartQuiz = document.getElementById('btnStartQuiz');
  const btnNextQuestion = document.getElementById('btnNextQuestion');

  let courseData = null;
  let currentQuestionIndex = 0;
  let userScore = 0;
  let selectedOptionForCurrent = null;

  try {
    const res = await fetch(`/api/courses/${slug}`);
    if (res.ok) {
      courseData = await res.json();
      initScenario();
    } else {
      window.location.href = '/courses';
    }
  } catch (err) {
    console.error('Failed to load course details:', err);
  }

  function initScenario() {
    if (!courseData) return;
    document.title = `${courseData.title} — Shakthi Sena`;
    document.getElementById('scenarioTitle').textContent = courseData.title;
    document.getElementById('scenarioText').textContent = courseData.scenarioNarrative;
    document.getElementById('scenarioDuration').textContent = `Est. ${courseData.estimatedMinutes || 5} mins`;
    document.getElementById('headerCategoryBadge').textContent = courseData.category;
  }

  // Switch from Scenario Briefing to Quiz
  if (btnStartQuiz) {
    btnStartQuiz.addEventListener('click', () => {
      stageScenario.classList.add('hidden');
      stageQuiz.classList.remove('hidden');
      renderQuestion(0);
    });
  }

  function renderQuestion(index) {
    currentQuestionIndex = index;
    selectedOptionForCurrent = null;
    const questions = courseData.questions || [];
    const q = questions[index];

    if (!q) {
      finishQuiz();
      return;
    }

    // Update Counter & Dots
    document.getElementById('quizQuestionCounter').textContent = `Question ${index + 1} of ${questions.length}`;
    const dotsContainer = document.getElementById('quizStepDots');
    if (dotsContainer) {
      dotsContainer.innerHTML = questions
        .map((_, i) => `<span class="w-2 h-2 rounded-full ${i <= index ? 'bg-slate-900' : 'bg-slate-300'}"></span>`)
        .join('');
    }

    // Question Text
    document.getElementById('quizQuestionText').textContent = q.questionText;

    // Reset Explanation & Next Button
    const explanationBox = document.getElementById('quizExplanationBox');
    explanationBox.classList.add('hidden');
    btnNextQuestion.disabled = true;
    btnNextQuestion.textContent = index === questions.length - 1 ? 'See Results →' : 'Next Question →';

    // Render Options
    const optionsContainer = document.getElementById('quizOptionsContainer');
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, optIndex) => {
      const letter = letters[optIndex] || '•';
      const optBtn = document.createElement('button');
      optBtn.type = 'button';
      optBtn.className = 'w-full text-left p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50/50 flex items-center space-x-3 transition-all';
      optBtn.innerHTML = `
        <span class="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-xs font-semibold text-slate-600 bg-white shrink-0">${letter}</span>
        <span class="text-sm sm:text-base text-slate-800 leading-snug">${opt.optionText}</span>
      `;

      optBtn.addEventListener('click', () => {
        if (selectedOptionForCurrent !== null) return; // Prevent changing answer
        selectedOptionForCurrent = opt;
        evaluateOption(opt, optBtn, q.options);
      });

      optionsContainer.appendChild(optBtn);
    });
  }

  function evaluateOption(selectedOpt, selectedBtn, allOptions) {
    const isCorrect = selectedOpt.isCorrect;
    if (isCorrect) {
      userScore++;
    }

    // Highlight selected button
    if (isCorrect) {
      selectedBtn.className = 'w-full text-left p-4 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-emerald-950 flex items-center space-x-3 transition-all';
      const circle = selectedBtn.querySelector('span:first-child');
      if (circle) circle.className = 'w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0';
    } else {
      selectedBtn.className = 'w-full text-left p-4 rounded-xl border-2 border-rose-500 bg-rose-50 text-rose-950 flex items-center space-x-3 transition-all';
      const circle = selectedBtn.querySelector('span:first-child');
      if (circle) circle.className = 'w-7 h-7 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs font-bold shrink-0';
    }

    // Reveal Explanation Box matching Wireframe 09
    const explanationBox = document.getElementById('quizExplanationBox');
    const explanationText = document.getElementById('quizExplanationText');
    explanationText.innerHTML = `
      <div class="font-semibold ${isCorrect ? 'text-emerald-800' : 'text-rose-800'} mb-1">
        ${isCorrect ? '✓ Correct' : '✕ Not quite'}
      </div>
      <div>${selectedOpt.explanation}</div>
    `;
    explanationBox.className = `p-4 rounded-xl border text-sm leading-relaxed ${
      isCorrect ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900' : 'border-rose-200 bg-rose-50/60 text-rose-900'
    }`;
    explanationBox.classList.remove('hidden');

    btnNextQuestion.disabled = false;
  }

  if (btnNextQuestion) {
    btnNextQuestion.addEventListener('click', () => {
      renderQuestion(currentQuestionIndex + 1);
    });
  }

  async function finishQuiz() {
    stageQuiz.classList.add('hidden');
    stageComplete.classList.remove('hidden');

    const totalQuestions = courseData.questions.length;
    document.getElementById('completeCourseTitle').textContent = courseData.title;
    document.getElementById('completeScoreText').textContent = `You scored ${userScore} / ${totalQuestions} on the quiz.`;
    document.getElementById('completeXpAmount').textContent = `+${courseData.xpReward || 90} XP earned`;

    // Only show Perfect Score badge if 100% correct
    const perfectBadge = document.getElementById('perfectBadge');
    if (perfectBadge) {
      if (userScore === totalQuestions) {
        perfectBadge.classList.remove('hidden');
      } else {
        perfectBadge.classList.add('hidden');
      }
    }

    // Submit completion to backend
    try {
      await fetch(`/api/courses/${slug}/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: userScore, total: totalQuestions }),
      });
    } catch (err) {
      console.warn('Completion record logged locally:', err);
    }

    // Next recommended course
    if (courseData.recommendedCourse) {
      const rec = courseData.recommendedCourse;
      document.getElementById('moreCategoryHeader').textContent = `MORE IN ${courseData.category.toUpperCase()}`;
      document.getElementById('recCourseTitle').textContent = rec.title;
      document.getElementById('recCourseDesc').textContent = rec.description;
      document.getElementById('recCourseXp').textContent = `+${rec.xpReward || 90} XP`;
      document.getElementById('recCourseLink').href = `/courses/${rec.slug}`;
    }
  }
});
