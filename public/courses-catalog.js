document.addEventListener('DOMContentLoaded', async () => {
  const catalogContainer = document.getElementById('coursesCatalogContainer');
  const searchInput = document.getElementById('searchInput');
  const filterPills = document.querySelectorAll('.filter-btn');

  let allCourses = [];
  let userStats = { totalXp: 160, streakDays: 1 };
  let currentFilter = 'all';
  let searchQuery = '';

  try {
    const res = await fetch('/api/courses');
    if (res.ok) {
      const data = await res.json();
      allCourses = data.courses || [];
      userStats = data.userStats || userStats;
      updateHeaderAndMetrics(data);
      renderCatalog();
    }
  } catch (err) {
    console.error('Failed to load courses:', err);
  }

  function updateHeaderAndMetrics(data) {
    const userXpEl = document.getElementById('userXp');
    const streakEl = document.getElementById('streakCount');
    if (userXpEl) userXpEl.textContent = `${userStats.totalXp} XP`;
    if (streakEl) streakEl.textContent = `${userStats.streakDays} Day Streak`;

    const completedCount = allCourses.filter(c => c.status === 'completed').length;
    const inProgressCount = allCourses.filter(c => c.status === 'in_progress').length;
    const totalCount = allCourses.length;
    const earnedXp = allCourses
      .filter(c => c.status === 'completed')
      .reduce((sum, c) => sum + (c.xpReward || 80), 0);

    const statCompleted = document.getElementById('statCompleted');
    const statInProgress = document.getElementById('statInProgress');
    const statXpEarned = document.getElementById('statXpEarned');
    const statTotal = document.getElementById('statTotal');

    if (statCompleted) statCompleted.textContent = completedCount;
    if (statInProgress) statInProgress.textContent = inProgressCount;
    if (statXpEarned) statXpEarned.textContent = `+${earnedXp}`;
    if (statTotal) statTotal.textContent = totalCount;
  }

  function renderCatalog() {
    if (!catalogContainer) return;
    catalogContainer.innerHTML = '';

    // Filter courses
    const filtered = allCourses.filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            c.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = currentFilter === 'all' || c.status === currentFilter;
      return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
      catalogContainer.innerHTML = `
        <div class="text-center py-12 text-slate-400">
          <p class="text-base font-medium">No courses match your filter or search.</p>
          <button id="resetFiltersBtn" class="mt-3 px-4 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg">Reset filters</button>
        </div>
      `;
      document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
        currentFilter = 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        filterPills.forEach(p => {
          p.classList.toggle('bg-slate-900', p.dataset.filter === 'all');
          p.classList.toggle('text-white', p.dataset.filter === 'all');
          p.classList.toggle('bg-slate-100', p.dataset.filter !== 'all');
          p.classList.toggle('text-slate-600', p.dataset.filter !== 'all');
        });
        renderCatalog();
      });
      return;
    }

    // Group by category
    const categories = Array.from(new Set(filtered.map(c => c.category)));

    categories.forEach(cat => {
      const catCourses = filtered.filter(c => c.category === cat);
      const section = document.createElement('div');
      section.className = 'space-y-4';

      section.innerHTML = `
        <div class="text-xs font-bold uppercase tracking-wider text-slate-500">
          ${cat}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${catCourses.map(course => renderCourseCard(course)).join('')}
        </div>
      `;

      catalogContainer.appendChild(section);
    });
  }

  function renderCourseCard(course) {
    const statusText = course.status === 'completed' ? 'Completed' :
                       course.status === 'in_progress' ? 'In Progress' : 'Not Started';
    const statusClass = course.status === 'completed' ? 'text-emerald-600 font-semibold' :
                        course.status === 'in_progress' ? 'text-amber-600 font-semibold' : 'text-slate-400';

    const progressBar = course.status === 'completed' ? `
      <div class="w-full h-1.5 rounded-full bg-amber-500 mt-4"></div>
    ` : course.status === 'in_progress' ? `
      <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mt-4">
        <div class="w-1/2 h-full bg-amber-500 rounded-full"></div>
      </div>
    ` : '';

    return `
      <a href="/courses/${course.slug}" class="block group border border-slate-200 hover:border-slate-400 rounded-xl p-5 bg-white shadow-xs hover:shadow-md transition-all">
        <div class="flex items-start justify-between gap-2 mb-2">
          <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">SCENARIO + QUIZ</span>
          <span class="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">+${course.xpReward || 80} XP</span>
        </div>
        <h3 class="text-base font-semibold text-slate-900 group-hover:text-brand-600 transition-colors leading-snug">
          ${course.title}
        </h3>
        <p class="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
          ${course.description}
        </p>
        <div class="flex items-center justify-between mt-4 text-xs">
          <span class="text-slate-400">${course.estimatedMinutes || 8} min · ${course.difficultyLevel || 'Beginner'}</span>
          <span class="${statusClass}">${statusText}</span>
        </div>
        ${progressBar}
      </a>
    `;
  }

  // Handle Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderCatalog();
    });
  }

  // Handle Filter Pills
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => {
        p.classList.remove('bg-slate-900', 'text-white');
        p.classList.add('bg-slate-100', 'text-slate-600');
      });
      pill.classList.remove('bg-slate-100', 'text-slate-600');
      pill.classList.add('bg-slate-900', 'text-white');
      currentFilter = pill.dataset.filter;
      renderCatalog();
    });
  });
});
