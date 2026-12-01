(() => {
  const STUDENT_NAME = 'Jordan Ahmad';

  const COURSES = [
    {
      id: 'bio101',
      shortCode: 'BIO-101',
      fullCode: '2026FA-BIO-101-0142',
      title: 'Introduction to Biology',
      term: 'OCC Fall 2026',
      bannerClass: 'banner-navy',
      instructor: {
        name: 'Dr. Morgan Ellis',
        initials: 'ME',
        avatarClass: 'avatar-indigo',
        role: 'Teacher'
      },
      ta: {
        name: 'Samira Patel',
        initials: 'SP',
        avatarClass: 'avatar-teal',
        role: 'TA'
      },
      summary:
        'This introductory course explores cellular structure, genetics, ecology, and organismal biology through weekly readings, lab exercises, and quizzes.',
      announcements: [
        {
          id: 'a1',
          title: 'Final Review Module Now Open',
          excerpt: 'Hello class: The final review module and practice study guide are now available in the Modules tab...',
          postedOn: 'Nov 19, 2026, 9:15 AM',
          unread: true
        },
        {
          id: 'a2',
          title: 'Lab Report Formatting Reminder',
          excerpt: 'Please remember to include your hypothesis, methods table, and references in PDF format before...',
          postedOn: 'Nov 4, 2026, 11:40 AM',
          unread: false
        },
        {
          id: 'a3',
          title: 'Welcome to Fall Term',
          excerpt: 'Welcome everyone! Module 1 opened earlier this week. This section is delivered online with weekly...',
          postedOn: 'Oct 18, 2026, 8:00 AM',
          unread: false
        }
      ],
      todos: [
        {
          id: 't1',
          kind: 'announcement',
          title: 'Final Review Module Now Open',
          meta: 'Nov 19 at 9:15am'
        },
        {
          id: 't2',
          kind: 'discussion',
          title: 'Ecosystem Case Study Discussion',
          meta: '25 points | Dec 4 at 11:59pm'
        },
        {
          id: 't3',
          kind: 'assignment',
          title: 'Unit 8 Lab Summary',
          meta: '30 points | Dec 6 at 11:59pm'
        }
      ],
      assignments: [
        {
          id: 'as1',
          name: 'Unit 1 Reading Check',
          group: 'Assignments',
          dueLabel: 'Oct 24 by 11:59pm',
          dueSort: '2026-10-24',
          submittedLabel: 'Oct 24 at 6:12pm',
          status: 'submitted',
          score: 19,
          possible: 20
        },
        {
          id: 'as2',
          name: 'Unit 1 Quiz',
          group: 'Quizzes',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 4:40pm',
          status: 'submitted',
          score: 18,
          possible: 20
        },
        {
          id: 'as3',
          name: 'Cell Structure Lab Worksheet',
          group: 'Labs',
          dueLabel: 'Nov 1 by 11:59pm',
          dueSort: '2026-11-01',
          submittedLabel: 'Nov 1 at 8:05pm',
          status: 'submitted',
          score: 28,
          possible: 30
        },
        {
          id: 'as4',
          name: 'Unit 3 Quiz',
          group: 'Quizzes',
          dueLabel: 'Nov 8 by 11:59pm',
          dueSort: '2026-11-08',
          submittedLabel: 'Nov 8 at 3:19pm',
          status: 'submitted',
          score: 17,
          possible: 20
        },
        {
          id: 'as5',
          name: 'Genetics Problem Set',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 9:42pm',
          status: 'submitted',
          score: 24,
          possible: 25
        },
        {
          id: 'as6',
          name: 'Ecosystem Case Study Discussion',
          group: 'Discussions',
          dueLabel: 'Dec 4 by 11:59pm',
          dueSort: '2026-12-04',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 25
        },
        {
          id: 'as7',
          name: 'Unit 8 Lab Summary',
          group: 'Labs',
          dueLabel: 'Dec 6 by 11:59pm',
          dueSort: '2026-12-06',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 30
        }
      ]
    },
    {
      id: 'eng105',
      shortCode: 'ENG-105',
      fullCode: '2026FA-ENG-105-0218',
      title: 'Academic Writing & Rhetoric',
      term: 'OCC Fall 2026',
      bannerClass: 'banner-teal',
      instructor: {
        name: 'Prof. Hannah Cho',
        initials: 'HC',
        avatarClass: 'avatar-teal',
        role: 'Teacher'
      },
      ta: null,
      summary:
        'Focused on analytical essays, source synthesis, peer workshops, and clear argumentative structure for college-level writing.',
      announcements: [
        {
          id: 'b1',
          title: 'Peer Review Pairs Posted',
          excerpt: 'Your peer review partner assignments for Draft 2 are now live. Please submit feedback by Friday...',
          postedOn: 'Nov 21, 2026, 2:05 PM',
          unread: true
        },
        {
          id: 'b2',
          title: 'Citation Workshop Recording',
          excerpt: 'A recording of Tuesday’s citation and bibliography Q&A has been added to Media Library...',
          postedOn: 'Nov 10, 2026, 1:30 PM',
          unread: false
        }
      ],
      todos: [
        {
          id: 't4',
          kind: 'assignment',
          title: 'Research Essay Outline',
          meta: '20 points | Dec 5 at 11:59pm'
        },
        {
          id: 't5',
          kind: 'discussion',
          title: 'Peer Workshop Reflection',
          meta: '15 points | Dec 8 at 11:59pm'
        }
      ],
      assignments: [
        {
          id: 'es1',
          name: 'Rhetorical Analysis Essay',
          group: 'Essays',
          dueLabel: 'Oct 28 by 11:59pm',
          dueSort: '2026-10-28',
          submittedLabel: 'Oct 28 at 7:22pm',
          status: 'submitted',
          score: 46,
          possible: 50
        },
        {
          id: 'es2',
          name: 'Annotated Bibliography',
          group: 'Assignments',
          dueLabel: 'Nov 12 by 11:59pm',
          dueSort: '2026-11-12',
          submittedLabel: 'Nov 12 at 5:10pm',
          status: 'submitted',
          score: 29,
          possible: 30
        },
        {
          id: 'es3',
          name: 'Research Essay Outline',
          group: 'Assignments',
          dueLabel: 'Dec 5 by 11:59pm',
          dueSort: '2026-12-05',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 20
        },
        {
          id: 'es4',
          name: 'Peer Workshop Reflection',
          group: 'Discussions',
          dueLabel: 'Dec 8 by 11:59pm',
          dueSort: '2026-12-08',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 15
        }
      ]
    }
  ];

  const state = {
    view: 'dashboard', // 'dashboard' | 'course'
    dashTab: 'overview', // 'overview' | 'courses'
    courseId: COURSES[0].id,
    courseSection: 'home', // 'home' | 'grades'
    showSummaryCounts: true,
    workCourseFilter: 'all',
    workStatusFilter: 'not_submitted',
    peopleCourseFilter: 'all',
    peopleRoleFilter: 'all',
    arrangeBy: 'due',
    onlyGraded: true,
    whatIfScores: {},
    dismissedTodos: new Set()
  };

  // DOM Elements
  const navButtons = document.querySelectorAll('.ic-app-header__menu-list-link');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const coursesDrawer = document.getElementById('coursesDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerCourseList = document.getElementById('drawerCourseList');
  const drawerAllCoursesLink = document.getElementById('drawerAllCoursesLink');

  const dashboardView = document.getElementById('dashboardView');
  const courseView = document.getElementById('courseView');

  const dashTabButtons = document.querySelectorAll('[data-dash-tab]');
  const dashTabOverview = document.getElementById('dashTabOverview');
  const dashTabCourses = document.getElementById('dashTabCourses');

  const summaryToggleBtn = document.getElementById('summaryToggleBtn');
  const summaryToggleSwitch = document.getElementById('summaryToggleSwitch');
  const summaryTiles = document.getElementById('summaryTiles');
  const countDue = document.getElementById('countDue');
  const countMissing = document.getElementById('countMissing');
  const countSubmitted = document.getElementById('countSubmitted');

  const workCourseFilter = document.getElementById('workCourseFilter');
  const workStatusFilter = document.getElementById('workStatusFilter');
  const workList = document.getElementById('workList');

  const dashAnnouncementPreview = document.getElementById('dashAnnouncementPreview');
  const peopleCourseFilter = document.getElementById('peopleCourseFilter');
  const peopleRoleFilter = document.getElementById('peopleRoleFilter');
  const peopleList = document.getElementById('peopleList');

  const toggleSubnavBtn = document.getElementById('toggleSubnavBtn');
  const courseSubnav = document.getElementById('left-side');
  const courseTermLabel = document.getElementById('courseTermLabel');
  const courseBreadcrumbs = document.getElementById('courseBreadcrumbs');
  const courseTopbarRight = document.getElementById('courseTopbarRight');
  const subnavLinks = document.querySelectorAll('[data-course-section]');

  const courseHomePanel = document.getElementById('courseHomePanel');
  const courseGradesPanel = document.getElementById('courseGradesPanel');
  const courseAnnouncementsList = document.getElementById('courseAnnouncementsList');
  const courseOverviewBlock = document.getElementById('courseOverviewBlock');
  const courseRightSidebar = document.getElementById('right-side-wrapper');

  const arrangeBySelect = document.getElementById('arrangeBySelect');
  const applyArrangeBtn = document.getElementById('applyArrangeBtn');
  const gradesTableBody = document.getElementById('gradesTableBody');
  const gradesTableFoot = document.getElementById('gradesTableFoot');
  const printGradesBtn = document.getElementById('printGradesBtn');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function getActiveCourse() {
    return COURSES.find((c) => c.id === state.courseId) || COURSES[0];
  }

  function openDrawer() {
    coursesDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    setGlobalNavActive('courses');
  }

  function closeDrawer() {
    coursesDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    setGlobalNavActive(state.view === 'course' ? 'courses' : 'dashboard');
  }

  function setGlobalNavActive(name) {
    navButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === name);
    });
  }

  function populateStaticSelectors() {
    COURSES.forEach((course) => {
      const opt1 = document.createElement('option');
      opt1.value = course.id;
      opt1.textContent = course.fullCode;
      workCourseFilter.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = course.id;
      opt2.textContent = course.fullCode;
      peopleCourseFilter.appendChild(opt2);
    });

    drawerCourseList.innerHTML = COURSES.map(
      (course) => `
        <li class="drawer-course-item">
          <a href="#course-${course.id}" data-open-course="${course.id}">${course.fullCode}</a>
          <div class="drawer-course-code">${course.title}</div>
          <div class="drawer-course-term">Term: ${course.term}</div>
        </li>
      `
    ).join('');

    drawerCourseList.querySelectorAll('[data-open-course]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openCourse(link.dataset.openCourse, 'home');
      });
    });

    dashTabCourses.innerHTML = COURSES.map(
      (course) => `
        <article class="course-tile-card" data-card-course="${course.id}">
          <div class="course-tile-banner ${course.bannerClass}">${course.shortCode}</div>
          <div class="course-tile-body">
            <div class="course-tile-title">${course.fullCode}</div>
            <div class="course-tile-sub">${course.title} &middot; ${course.term}</div>
          </div>
        </article>
      `
    ).join('');

    dashTabCourses.querySelectorAll('[data-card-course]').forEach((card) => {
      card.addEventListener('click', () => {
        openCourse(card.dataset.cardCourse, 'home');
      });
    });
  }

  function renderDashboardWork() {
    const relevantCourses =
      state.workCourseFilter === 'all'
        ? COURSES
        : COURSES.filter((c) => c.id === state.workCourseFilter);

    const allItems = relevantCourses.flatMap((course) =>
      course.assignments.map((a) => ({ ...a, course }))
    );

    const dueCount = allItems.filter((a) => a.status === 'due').length;
    const missingCount = allItems.filter((a) => a.status === 'missing').length;
    const submittedCount = allItems.filter((a) => a.status === 'submitted').length;

    countDue.textContent = String(dueCount);
    countMissing.textContent = String(missingCount);
    countSubmitted.textContent = String(submittedCount);

    summaryTiles.classList.toggle('hidden', !state.showSummaryCounts);
    summaryToggleSwitch.classList.toggle('checked', state.showSummaryCounts);
    summaryToggleBtn.setAttribute('aria-checked', String(state.showSummaryCounts));

    const filtered = allItems.filter((item) => {
      if (state.workStatusFilter === 'not_submitted') {
        return item.status === 'due' || item.status === 'missing';
      }
      if (state.workStatusFilter === 'submitted') {
        return item.status === 'submitted';
      }
      return true;
    });

    if (filtered.length === 0) {
      workList.innerHTML =
        '<div class="work-row"><span class="work-meta">No items match the current filters.</span></div>';
      return;
    }

    workList.innerHTML = filtered
      .map((item) => {
        const isSubmitted = item.status === 'submitted';
        const shortDue = item.dueLabel.split(' by ')[0];
        return `
          <div class="work-row">
            <div class="work-row-left">
              <span class="work-date-pill">${shortDue}</span>
              <div>
                <a href="#grades-${item.course.id}" class="work-title" data-jump-grades="${item.course.id}">${item.name}</a>
                <div class="work-meta">${item.course.fullCode} &middot; Due ${item.dueLabel} &middot; ${item.possible} pts</div>
              </div>
            </div>
            <span class="work-status-chip ${isSubmitted ? 'chip-submitted' : 'chip-due'}">
              ${isSubmitted ? `Submitted (${item.score}/${item.possible})` : 'Due'}
            </span>
          </div>
        `;
      })
      .join('');

    workList.querySelectorAll('[data-jump-grades]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openCourse(link.dataset.jumpGrades, 'grades');
      });
    });
  }

  function renderDashboardAnnouncement() {
    const course = COURSES[0];
    const items = course.announcements.slice(0, 2);
    dashAnnouncementPreview.innerHTML = items
      .map(
        (ann) => `
          <div class="dash-ann-item">
            <div class="dash-ann-header">
              <div class="avatar-circle ${course.instructor.avatarClass}">${course.instructor.initials}</div>
              <div>
                <div class="dash-ann-title">${ann.title}</div>
                <div class="dash-ann-byline">Sent by ${course.instructor.name} | ${ann.postedOn.split(',')[0]}, 2026</div>
                <div class="dash-ann-course">${course.fullCode}</div>
              </div>
            </div>
            <p class="dash-ann-body">${ann.excerpt}</p>
            <a href="#read-announcement" class="dash-ann-readmore" data-read-ann="${course.id}">Read more</a>
          </div>
        `
      )
      .join('');

    dashAnnouncementPreview.querySelectorAll('[data-read-ann]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openCourse(link.dataset.readAnn, 'home');
      });
    });
  }

  function renderDashboardPeople() {
    const entries = [];
    COURSES.forEach((course) => {
      entries.push({ ...course.instructor, courseId: course.id, courseCode: course.fullCode });
      if (course.ta) {
        entries.push({ ...course.ta, courseId: course.id, courseCode: course.fullCode });
      }
    });

    const filtered = entries.filter((person) => {
      if (state.peopleCourseFilter !== 'all' && person.courseId !== state.peopleCourseFilter) {
        return false;
      }
      if (state.peopleRoleFilter !== 'all' && person.role !== state.peopleRoleFilter) {
        return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      peopleList.innerHTML = '<p class="work-meta">No people match the selected filters.</p>';
      return;
    }

    peopleList.innerHTML = filtered
      .map(
        (person) => `
          <div class="person-row">
            <div class="person-info">
              <div class="avatar-circle ${person.avatarClass}">${person.initials}</div>
              <div>
                <div class="person-name">${person.name}</div>
                <div class="person-course">${person.courseCode}</div>
                <div class="person-role">${person.role === 'TA' ? 'Teaching Assistant' : person.role}</div>
              </div>
            </div>
            <button type="button" class="msg-btn" data-msg-person="${person.name}" title="Message ${person.name}" aria-label="Message ${person.name}">
              <svg class="inst-icon" aria-hidden="true"><use href="#icon-email"></use></svg>
            </button>
          </div>
        `
      )
      .join('');

    peopleList.querySelectorAll('[data-msg-person]').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`Compose message to ${btn.dataset.msgPerson} (template demo)`);
      });
    });
  }

  function renderCourseShell() {
    const course = getActiveCourse();
    courseTermLabel.textContent = course.term;

    subnavLinks.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.courseSection === state.courseSection);
    });

    if (state.courseSection === 'grades') {
      courseBreadcrumbs.innerHTML = `
        <a href="#course-home" id="crumbCourseHome">${course.shortCode}</a>
        <span class="sep">&rsaquo;</span>
        <a href="#course-grades" id="crumbCourseGrades">Grades</a>
        <span class="sep">&rsaquo;</span>
        <span>${STUDENT_NAME}</span>
      `;
      courseTopbarRight.innerHTML = '';

      document.getElementById('crumbCourseHome').addEventListener('click', (e) => {
        e.preventDefault();
        openCourse(course.id, 'home');
      });
      document.getElementById('crumbCourseGrades').addEventListener('click', (e) => {
        e.preventDefault();
        openCourse(course.id, 'grades');
      });

      courseHomePanel.style.display = 'none';
      courseGradesPanel.style.display = 'block';
      renderCourseGrades(course);
    } else {
      courseBreadcrumbs.innerHTML = `<span>${course.shortCode}</span>`;
      courseTopbarRight.innerHTML = `
        <button type="button" class="btn btn-muted" id="immersiveReaderBtn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6.5c3-1 6-1 9 1 3-2 6-2 9-1v11c-3-1-6-1-9 1-3-2-6-2-9-1v-11z" />
            <path d="M12 7.5v11" />
          </svg>
          <span>Immersive Reader</span>
        </button>
      `;
      document.getElementById('immersiveReaderBtn').addEventListener('click', () => {
        showToast('Immersive Reader preview (template demo)');
      });

      courseHomePanel.style.display = 'block';
      courseGradesPanel.style.display = 'none';
      renderCourseHome(course);
    }
  }

  function renderCourseHome(course) {
    courseAnnouncementsList.innerHTML = course.announcements
      .map(
        (ann) => `
          <div class="announcement-item">
            <div class="announcement-left">
              <span class="unread-indicator ${ann.unread ? '' : 'read'}" aria-hidden="true"></span>
              <div class="avatar-circle ${course.instructor.avatarClass}">${course.instructor.initials}</div>
              <div class="announcement-text">
                <div class="announcement-title">${ann.title}</div>
                <div class="announcement-excerpt">${ann.excerpt}</div>
              </div>
            </div>
            <div class="announcement-date">
              <strong>Posted on:</strong>
              <span>${ann.postedOn}</span>
            </div>
          </div>
        `
      )
      .join('');

    courseOverviewBlock.innerHTML = `
      <h2>${course.fullCode}</h2>
      <p>${course.summary}</p>
    `;

    const activeTodos = course.todos.filter((t) => !state.dismissedTodos.has(t.id));
    const todoIcon = (kind) => {
      if (kind === 'announcement') {
        return '<svg class="inst-icon" aria-hidden="true"><use href="#icon-announcement"></use></svg>';
      }
      if (kind === 'discussion') {
        return '<svg class="inst-icon" aria-hidden="true"><use href="#icon-discussion"></use></svg>';
      }
      return '<svg class="inst-icon" aria-hidden="true"><use href="#icon-assignment"></use></svg>';
    };

    courseRightSidebar.innerHTML = `
      <div class="sidebar-actions">
        <button type="button" class="btn sidebar-btn" data-sidebar-demo="Course Stream">
          <svg class="inst-icon" aria-hidden="true"><use href="#icon-analytics"></use></svg>
          <span>View Course Stream</span>
        </button>
        <button type="button" class="btn sidebar-btn" data-sidebar-demo="Course Calendar">
          <svg class="inst-icon" aria-hidden="true"><use href="#icon-calendar-month"></use></svg>
          <span>View Course Calendar</span>
        </button>
        <button type="button" class="btn sidebar-btn" data-sidebar-demo="Course Notifications">
          <svg class="inst-icon" aria-hidden="true"><use href="#icon-alerts"></use></svg>
          <span>View Course Notifications</span>
        </button>
      </div>

      <h3 class="todo-heading">To Do</h3>
      <div class="todo-list" id="todoListContainer">
        ${
          activeTodos.length === 0
            ? '<div class="todo-meta">Nothing left on your To Do list.</div>'
            : activeTodos
                .map(
                  (item) => `
                    <div class="todo-item">
                      <div class="todo-main">
                        ${todoIcon(item.kind)}
                        <div>
                          <a href="#todo-${item.id}" class="todo-title" data-todo-open="${item.kind}">${item.title}</a>
                          <div class="todo-meta">${course.fullCode}<br/>${item.meta}</div>
                        </div>
                      </div>
                      <button type="button" class="todo-dismiss" data-dismiss-todo="${item.id}" aria-label="Dismiss">&times;</button>
                    </div>
                  `
                )
                .join('')
        }
      </div>
    `;

    courseRightSidebar.querySelectorAll('[data-sidebar-demo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`${btn.dataset.sidebarDemo} (template demo)`);
      });
    });

    courseRightSidebar.querySelectorAll('[data-dismiss-todo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.dismissedTodos.add(btn.dataset.dismissTodo);
        renderCourseHome(course);
      });
    });

    courseRightSidebar.querySelectorAll('[data-todo-open]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (link.dataset.todoOpen !== 'announcement') {
          openCourse(course.id, 'grades');
        } else {
          showToast('Viewing announcement in Recent Announcements');
        }
      });
    });
  }

  function calculateGradeSummary(course) {
    let earned = 0;
    let possible = 0;

    course.assignments.forEach((a) => {
      const hasWhatIf = Object.prototype.hasOwnProperty.call(state.whatIfScores, a.id);
      const effectiveScore = hasWhatIf ? state.whatIfScores[a.id] : a.score;

      if (effectiveScore !== null && effectiveScore !== undefined) {
        earned += effectiveScore;
        possible += a.possible;
      } else if (!state.onlyGraded) {
        possible += a.possible;
      }
    });

    if (possible === 0) {
      return { percent: 'N/A', earned, possible };
    }
    return {
      percent: `${((earned / possible) * 100).toFixed(2)}%`,
      earned,
      possible
    };
  }

  function renderCourseGrades(course) {
    arrangeBySelect.value = state.arrangeBy;

    const sorted = [...course.assignments].sort((a, b) => {
      if (state.arrangeBy === 'title') return a.name.localeCompare(b.name);
      if (state.arrangeBy === 'group') return a.group.localeCompare(b.group);
      return a.dueSort.localeCompare(b.dueSort);
    });

    gradesTableBody.innerHTML = sorted
      .map((a) => {
        const hasWhatIf = Object.prototype.hasOwnProperty.call(state.whatIfScores, a.id);
        const shownScore = hasWhatIf ? state.whatIfScores[a.id] : a.score;
        const scoreText =
          shownScore === null || shownScore === undefined ? `— / ${a.possible}` : `${shownScore} / ${a.possible}`;

        return `
          <tr>
            <td>
              <a href="#assignment-${a.id}" class="assignment-name" data-assignment-demo="${a.name}">${a.name}</a>
              <span class="assignment-group">${a.group}</span>
            </td>
            <td>${a.dueLabel}</td>
            <td>${a.submittedLabel || ''}</td>
            <td>${a.status === 'missing' ? '<span class="status-pill status-missing">Missing</span>' : ''}</td>
            <td class="score-cell">
              <button type="button" class="score-edit-btn ${hasWhatIf ? 'score-whatif' : ''}" data-whatif-id="${a.id}" title="Click to test a What-If score">
                ${scoreText}
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    gradesTableBody.querySelectorAll('[data-assignment-demo]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`${link.dataset.assignmentDemo} details (template demo)`);
      });
    });

    gradesTableBody.querySelectorAll('[data-whatif-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const assignment = course.assignments.find((x) => x.id === btn.dataset.whatifId);
        if (!assignment) return;
        const current = Object.prototype.hasOwnProperty.call(state.whatIfScores, assignment.id)
          ? state.whatIfScores[assignment.id]
          : assignment.score ?? '';
        const input = window.prompt(
          `Enter a "What-If" score for "${assignment.name}" (out of ${assignment.possible}). Leave blank to reset:`,
          String(current)
        );
        if (input === null) return;
        const trimmed = input.trim();
        if (trimmed === '') {
          delete state.whatIfScores[assignment.id];
        } else {
          const parsed = Number(trimmed);
          if (!Number.isNaN(parsed) && parsed >= 0) {
            state.whatIfScores[assignment.id] = parsed;
          } else {
            showToast('Please enter a valid number.');
            return;
          }
        }
        renderCourseGrades(course);
      });
    });

    const summary = calculateGradeSummary(course);
    const totalText = summary.percent;
    const hasAnyWhatIf = course.assignments.some((a) =>
      Object.prototype.hasOwnProperty.call(state.whatIfScores, a.id)
    );

    gradesTableFoot.innerHTML = `
      <tr>
        <td colspan="4">Total</td>
        <td class="score-cell">${totalText} &nbsp; (${summary.earned} / ${summary.possible})</td>
      </tr>
    `;

    courseRightSidebar.innerHTML = `
      <div class="grade-total-display">Total: ${totalText}</div>
      <div class="grade-sidebar-stack">
        <button type="button" class="btn btn-muted btn-whatif-full" id="resetWhatIfBtn">
          <svg viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;flex-shrink:0;">
            <rect x="3" y="4" width="16" height="16" rx="2" />
            <path d="M7.5 12l3 3 6-6.5" />
          </svg>
          <span>${hasAnyWhatIf ? 'Revert to Actual Scores' : 'Show Saved "What-If" Scores'}</span>
        </button>
        <button type="button" class="btn btn-muted btn-details-compact" id="showAllDetailsBtn">Show All Details</button>
      </div>
      <p class="grade-note-bold">Course assignments are not weighted.</p>
      <label class="checkbox-row">
        <input type="checkbox" id="onlyGradedCheckbox" ${state.onlyGraded ? 'checked' : ''} />
        <span>Calculate based only on graded assignments</span>
      </label>
      <hr class="grade-sidebar-divider" />
      <p class="whatif-help">
        You can view your grades based on What-If scores so that you know how grades will be affected by upcoming or resubmitted assignments. You can test scores for an assignment that already includes a score, or an assignment that has yet to be graded.
      </p>
    `;

    document.getElementById('onlyGradedCheckbox').addEventListener('change', (e) => {
      state.onlyGraded = e.target.checked;
      renderCourseGrades(course);
    });

    document.getElementById('resetWhatIfBtn').addEventListener('click', () => {
      if (hasAnyWhatIf) {
        course.assignments.forEach((a) => delete state.whatIfScores[a.id]);
        showToast('Reverted to actual scores');
        renderCourseGrades(course);
      } else {
        showToast('Click any score in the Score column to try a What-If score');
      }
    });

    document.getElementById('showAllDetailsBtn').addEventListener('click', () => {
      showToast('Showing sample grade summary (template demo)');
    });
  }

  function showDashboard(tab = 'overview') {
    state.view = 'dashboard';
    state.dashTab = tab;
    closeDrawer();
    setGlobalNavActive('dashboard');
    dashboardView.classList.add('active');
    courseView.classList.remove('active');

    dashTabButtons.forEach((btn) => {
      const active = btn.dataset.dashTab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    dashTabOverview.style.display = tab === 'overview' ? 'flex' : 'none';
    dashTabCourses.style.display = tab === 'courses' ? 'grid' : 'none';

    renderDashboardWork();
    renderDashboardAnnouncement();
    renderDashboardPeople();
  }

  function openCourse(courseId, section = 'home') {
    state.view = 'course';
    state.courseId = courseId;
    state.courseSection = section;
    closeDrawer();
    setGlobalNavActive('courses');
    dashboardView.classList.remove('active');
    courseView.classList.add('active');
    renderCourseShell();
  }

  // Event Wiring
  brandHomeBtn.addEventListener('click', () => showDashboard('overview'));

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nav = btn.dataset.nav;
      if (nav === 'dashboard') {
        showDashboard('overview');
      } else if (nav === 'courses') {
        if (coursesDrawer.classList.contains('open')) {
          closeDrawer();
        } else {
          openDrawer();
        }
      } else {
        closeDrawer();
        showToast(`${nav.charAt(0).toUpperCase() + nav.slice(1)} panel (template demo)`);
      }
    });
  });

  closeDrawerBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  drawerAllCoursesLink.addEventListener('click', (e) => {
    e.preventDefault();
    showDashboard('courses');
  });

  dashTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      showDashboard(btn.dataset.dashTab);
    });
  });

  function toggleSummaryCounts() {
    state.showSummaryCounts = !state.showSummaryCounts;
    renderDashboardWork();
  }

  summaryToggleBtn.addEventListener('click', toggleSummaryCounts);
  summaryToggleBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleSummaryCounts();
    }
  });

  workCourseFilter.addEventListener('change', (e) => {
    state.workCourseFilter = e.target.value;
    renderDashboardWork();
  });

  workStatusFilter.addEventListener('change', (e) => {
    state.workStatusFilter = e.target.value;
    renderDashboardWork();
  });

  peopleCourseFilter.addEventListener('change', (e) => {
    state.peopleCourseFilter = e.target.value;
    renderDashboardPeople();
  });

  peopleRoleFilter.addEventListener('change', (e) => {
    state.peopleRoleFilter = e.target.value;
    renderDashboardPeople();
  });

  toggleSubnavBtn.addEventListener('click', () => {
    courseSubnav.classList.toggle('collapsed');
  });

  subnavLinks.forEach((btn) => {
    btn.addEventListener('click', () => {
      const section = btn.dataset.courseSection;
      if (section === 'home' || section === 'grades') {
        state.courseSection = section;
        renderCourseShell();
      } else {
        showToast(`${btn.textContent} section (template demo)`);
      }
    });
  });

  applyArrangeBtn.addEventListener('click', () => {
    state.arrangeBy = arrangeBySelect.value;
    renderCourseGrades(getActiveCourse());
  });

  printGradesBtn.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('oldViewBtn').addEventListener('click', () => {
    showDashboard(state.dashTab === 'overview' ? 'courses' : 'overview');
  });

  document.getElementById('customizeBtn').addEventListener('click', () => {
    showToast('Dashboard customization options (template demo)');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // Init
  populateStaticSelectors();
  showDashboard('overview');
})();
