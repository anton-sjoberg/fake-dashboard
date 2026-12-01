(() => {
  const STUDENT_NAME = 'Jordan Ahmad';

  const COURSES = [
    {
      id: 'mhe110',
      shortCode: 'MHE-110',
      fullCode: '2026MFA-MHE-110-4187',
      title: 'Health Education',
      term: 'MJC Fall 2026',
      bannerClass: 'banner-navy',
      instructor: {
        name: 'Paul Brogan',
        initials: 'PB',
        avatar: 'assets/teacher.jpg',
        avatarClass: 'avatar-indigo',
        role: 'Teacher'
      },
      ta: null,
      summary:
        'This fully online course through Canvas explores personal and community health topics including wellness, sleep, relationships, substance use, fitness, nutrition, disease prevention, aging, and violence.',
      announcements: [
        {
          id: 'a1',
          title: 'Last Module is Now Open/Final Drop',
          excerpt: 'To All: I just opened the final m...',
          postedOn: 'Nov 18, 2026, 10:39 AM',
          unread: true
        },
        {
          id: 'a2',
          title: 'The First Week',
          excerpt: 'To All: The biggest negative iss...',
          postedOn: 'Oct 26, 2026, 9:41 AM',
          unread: false
        },
        {
          id: 'a3',
          title: 'Dropping Reminder',
          excerpt: 'To All: This is a reminder that t...',
          postedOn: 'Oct 24, 2026, 10:03 AM',
          unread: false
        },
        {
          id: 'a4',
          title: 'First Assignment Module Opened',
          excerpt: 'To All: The first assignment module opened yesterday morning at 6:00. This class is fully online through Canvas and avai...',
          postedOn: 'Oct 20, 2026, 6:00 AM',
          unread: false
        }
      ],
      todos: [
        {
          id: 't1',
          kind: 'announcement',
          title: 'Last Module is Now Open/Final Drop',
          meta: 'Nov 18 at 10:39am'
        },
        {
          id: 't2',
          kind: 'discussion',
          title: 'Aging Video Discussion',
          meta: '25 points | Dec 3 at 11:59pm'
        },
        {
          id: 't3',
          kind: 'assignment',
          title: 'Chapter 16 Assignment',
          meta: '20 points | Dec 3 at 11:59pm'
        }
      ],
      assignments: [
        {
          id: 'as1',
          name: 'Chapter 1 Assignment',
          group: 'Assignments',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 4:51pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as2',
          name: 'Chapter 1 Quiz',
          group: 'Assignments',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 4:33pm',
          status: 'submitted',
          score: 18,
          possible: 20
        },
        {
          id: 'as3',
          name: 'Chapter 2 Assignment',
          group: 'Assignments',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 5:06pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as4',
          name: 'Chapter 2 Quiz',
          group: 'Assignments',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 5:48pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as5',
          name: 'Chapter 3 Assignment',
          group: 'Assignments',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 5:40pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as6',
          name: 'Chapter 3 Quiz',
          group: 'Assignments',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 6:08pm',
          status: 'submitted',
          score: 18,
          possible: 20
        },
        {
          id: 'as7',
          name: 'Wellness Assignment',
          group: 'Assignments',
          dueLabel: 'Oct 25 by 11:59pm',
          dueSort: '2026-10-25',
          submittedLabel: 'Oct 25 at 6:47pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as8',
          name: 'Chapter 4 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 1 by 11:59pm',
          dueSort: '2026-11-01',
          submittedLabel: 'Nov 1 at 6:17pm',
          status: 'submitted',
          score: 18,
          possible: 20
        },
        {
          id: 'as9',
          name: 'Chapter 5 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 1 by 11:59pm',
          dueSort: '2026-11-01',
          submittedLabel: 'Nov 1 at 6:26pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as10',
          name: 'Chapter 7 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 1 by 11:59pm',
          dueSort: '2026-11-01',
          submittedLabel: 'Nov 1 at 6:47pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as11',
          name: 'Marriage Discussion',
          group: 'Imported Assignments',
          dueLabel: 'Nov 1 by 11:59pm',
          dueSort: '2026-11-01',
          submittedLabel: 'Nov 1 at 9:02pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as12',
          name: 'Myths and Facts About Pregnancy Web Assignment',
          group: 'Imported Assignments',
          dueLabel: 'Nov 1 by 11:59pm',
          dueSort: '2026-11-01',
          submittedLabel: 'Nov 1 at 9:17pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as13',
          name: 'Sleep Evaluation Worksheet',
          group: 'Assignments',
          dueLabel: 'Nov 1 by 11:59pm',
          dueSort: '2026-11-01',
          submittedLabel: 'Nov 1 at 9:52pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as14',
          name: 'Chapter 8 Assignment',
          group: 'Assignments',
          dueLabel: 'Nov 8 by 11:59pm',
          dueSort: '2026-11-08',
          submittedLabel: 'Nov 8 at 9:31pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as15',
          name: 'Chapter 8 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 8 by 11:59pm',
          dueSort: '2026-11-08',
          submittedLabel: 'Nov 7 at 7:38pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as16',
          name: 'Chapter 9 Assignment',
          group: 'Assignments',
          dueLabel: 'Nov 8 by 11:59pm',
          dueSort: '2026-11-08',
          submittedLabel: 'Nov 8 at 9:44pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as17',
          name: 'Chapter 9 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 8 by 11:59pm',
          dueSort: '2026-11-08',
          submittedLabel: 'Nov 8 at 8:40pm',
          status: 'submitted',
          score: 16,
          possible: 20
        },
        {
          id: 'as18',
          name: 'Drugs in Your Neighborhood Web Assignment',
          group: 'Assignments',
          dueLabel: 'Nov 8 by 11:59pm',
          dueSort: '2026-11-08',
          submittedLabel: 'Nov 9 at 1:54pm',
          status: 'submitted',
          late: true,
          score: 18,
          possible: 20
        },
        {
          id: 'as19',
          name: 'Smoking & Vaping Discussion',
          group: 'Assignments',
          dueLabel: 'Nov 8 by 11:59pm',
          dueSort: '2026-11-08',
          submittedLabel: 'Nov 8 at 8:09pm',
          status: 'submitted',
          score: 30,
          possible: 30
        },
        {
          id: 'as20',
          name: '5 Components of Fitness/FITT Principle Assignment',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 9:28pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as21',
          name: 'Chapter 10 Assignment',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 9pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as22',
          name: 'Chapter 10 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 8:42pm',
          status: 'submitted',
          score: 18,
          possible: 20
        },
        {
          id: 'as23',
          name: 'Chapter 11 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 9:13pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as24',
          name: 'Chapter 12 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 9pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as25',
          name: 'Fitness Myths Discussion',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 9:44pm',
          status: 'submitted',
          score: 25,
          possible: 25
        },
        {
          id: 'as26',
          name: 'Sugar Video Assignment',
          group: 'Assignments',
          dueLabel: 'Nov 15 by 11:59pm',
          dueSort: '2026-11-15',
          submittedLabel: 'Nov 15 at 9:12pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as27',
          name: 'Cancer Discussion',
          group: 'Imported Assignments',
          dueLabel: 'Nov 22 by 11:59pm',
          dueSort: '2026-11-22',
          submittedLabel: 'Nov 22 at 8pm',
          status: 'submitted',
          score: 25,
          possible: 25
        },
        {
          id: 'as28',
          name: 'Chapter 13 Assignment',
          group: 'Imported Assignments',
          dueLabel: 'Nov 22 by 11:59pm',
          dueSort: '2026-11-22',
          submittedLabel: 'Nov 22 at 7:47pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as29',
          name: 'Chapter 13 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 22 by 11:59pm',
          dueSort: '2026-11-22',
          submittedLabel: 'Nov 22 at 7:47pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as30',
          name: 'Chapter 15 Quiz',
          group: 'Assignments',
          dueLabel: 'Nov 22 by 11:59pm',
          dueSort: '2026-11-22',
          submittedLabel: 'Nov 22 at 8pm',
          status: 'submitted',
          score: 18,
          possible: 20
        },
        {
          id: 'as31',
          name: 'The Story of Stuff Video Worksheet Assignment',
          group: 'Imported Assignments',
          dueLabel: 'Nov 22 by 11:59pm',
          dueSort: '2026-11-22',
          submittedLabel: 'Nov 22 at 8:32pm',
          status: 'submitted',
          score: 27,
          possible: 30
        },
        {
          id: 'as32',
          name: 'Aging Video Discussion',
          group: 'Discussions',
          dueLabel: 'Dec 3 by 11:59pm',
          dueSort: '2026-12-03',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 25
        },
        {
          id: 'as33',
          name: 'Chapter 16 Assignment',
          group: 'Imported Assignments',
          dueLabel: 'Dec 3 by 11:59pm',
          dueSort: '2026-12-03',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 20
        },
        {
          id: 'as34',
          name: 'Chapter 16 Quiz',
          group: 'Assignments',
          dueLabel: 'Dec 3 by 11:59pm',
          dueSort: '2026-12-03',
          submittedLabel: 'Nov 29 at 12:59pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as35',
          name: 'Chapter 17 Quiz',
          group: 'Assignments',
          dueLabel: 'Dec 3 by 11:59pm',
          dueSort: '2026-12-03',
          submittedLabel: 'Nov 29 at 12:52pm',
          status: 'submitted',
          score: 20,
          possible: 20
        },
        {
          id: 'as36',
          name: 'FINAL EXAM',
          group: 'Imported Assignments',
          dueLabel: 'Dec 3 by 11:59pm',
          dueSort: '2026-12-03',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 68
        },
        {
          id: 'as37',
          name: 'Violence Discussion',
          group: 'Assignments',
          dueLabel: 'Dec 3 by 11:59pm',
          dueSort: '2026-12-03',
          submittedLabel: '',
          status: 'due',
          score: null,
          possible: 25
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

  function renderAvatar(person) {
    if (person.avatar) {
      return `<div class="avatar-circle ${person.avatarClass}"><img src="${person.avatar}" alt="${person.name}" /></div>`;
    }
    return `<div class="avatar-circle ${person.avatarClass}">${person.initials}</div>`;
  }

  function renderDashboardAnnouncement() {
    const course = COURSES[0];
    const items = course.announcements;
    dashAnnouncementPreview.innerHTML = items
      .map(
        (ann) => `
          <div class="dash-ann-item">
            <div class="dash-ann-header">
              ${renderAvatar(course.instructor)}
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
              ${renderAvatar(person)}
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

    const breadcrumbSep =
      '<svg class="breadcrumb-sep" viewBox="0 0 5 9" aria-hidden="true"><path d="M0.7 0.7L4.2 4.5L0.7 8.3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    if (state.courseSection === 'grades') {
      courseBreadcrumbs.innerHTML = `
        <a href="#course-home" id="crumbCourseHome">${course.shortCode}</a>
        ${breadcrumbSep}
        <a href="#course-grades" id="crumbCourseGrades">Grades</a>
        ${breadcrumbSep}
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
      document.title = `Grades for ${STUDENT_NAME}: ${course.fullCode}`;
      renderCourseGrades(course);
    } else {
      courseBreadcrumbs.innerHTML = `<span>${course.shortCode}</span>`;
      courseTopbarRight.innerHTML = `
        <button type="button" class="Button btn btn-muted immersive-reader-btn" id="immersiveReaderBtn">
          <svg class="immersive-reader-icon" viewBox="0 0 40 37" aria-hidden="true">
            <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
              <g fill-rule="nonzero">
                <path d="M37.4,0.9 L37.4,9.6 L35.4,9.6 L35.4,2.9 L24.4,2.9 C22.9,3.3 20,4.5 20,6 L20,17.2 L18,17.2 L18,6 C18,5 15.6,3.6 13.8,2.9 L2,2.9 L2,29 L12.4,29 L12.4,31 L0,31 L0,0.9 L14.1,0.9 L14.3,1 C15,1.2 17.5,2.2 18.9,3.7 C20.5,1.9 23.5,1.1 23.9,1 L24.1,1 L37.4,1 L37.4,0.9 Z" fill="#000000"></path>
                <path d="M27.4,37 L25.8,37 L18.4,29.4 L14,29.4 L14,21 L18.4,20.9 L26.1,13 L27.4,13 L27.4,37 Z M16,27.4 L19.2,27.4 L25.3,33.7 L25.3,16.6 L19.2,22.9 L15.9,22.9 L15.9,27.4 L16,27.4 Z" fill="#0197F2"></path>
                <path d="M31.3,32.7 L29.6,31.7 C29.6,31.7 31.7,28.3 31.7,25.2 C31.7,21.9 29.6,18.5 29.6,18.4 L31.3,17.4 C31.4,17.6 33.7,21.3 33.7,25.2 C33.7,28.8 31.4,32.6 31.3,32.7 Z" fill="#0197F2"></path>
                <path d="M36.4,36.2 L34.8,35 C34.8,35 38,30.8 38,25.2 C38,19.6 34.8,15.4 34.8,15.4 L36.4,14.2 C36.5,14.4 40,19 40,25.3 C40,31.5 36.5,36 36.4,36.2 Z" fill="#0197F2"></path>
              </g>
            </g>
          </svg>
          <span>Immersive Reader</span>
        </button>
      `;
      document.getElementById('immersiveReaderBtn').addEventListener('click', () => {
        showToast('Immersive Reader preview (template demo)');
      });

      courseHomePanel.style.display = 'block';
      courseGradesPanel.style.display = 'none';
      document.title = course.fullCode;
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
              ${renderAvatar(course.instructor)}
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
      <aside id="right-side">
        <div class="sidebar-actions">
          <button type="button" class="btn button-sidebar-wide sidebar-btn" data-sidebar-demo="Course Stream">
            <svg class="inst-icon" aria-hidden="true"><use href="#icon-stats-solid"></use></svg>
            <span>View Course Stream</span>
          </button>
          <button type="button" class="btn button-sidebar-wide sidebar-btn" data-sidebar-demo="Course Calendar">
            <svg class="inst-icon" aria-hidden="true"><use href="#icon-calendar-day"></use></svg>
            <span>View Course Calendar</span>
          </button>
          <button type="button" class="btn button-sidebar-wide sidebar-btn" data-sidebar-demo="Course Notifications">
            <svg class="inst-icon" aria-hidden="true"><use href="#icon-unmuted"></use></svg>
            <span>View Course Notifications</span>
          </button>
        </div>

        <h2 class="todo-heading todo-list-header">To Do</h2>
        <div class="todo-list" id="todoListContainer">
          ${
            activeTodos.length === 0
              ? '<div class="todo-meta">Nothing left on your To Do list.</div>'
              : activeTodos
                  .map(
                    (item) => `
                      <div class="todo-item ToDoSidebarItem">
                        <div class="todo-main">
                          ${todoIcon(item.kind)}
                          <div class="todo-info ToDoSidebarItem__Info">
                            <a href="#todo-${item.id}" class="todo-title" data-todo-open="${item.kind}">${item.title}</a>
                            <div class="todo-meta"><span class="todo-course-code">${course.fullCode}</span><br/>${item.meta}</div>
                          </div>
                        </div>
                        <button type="button" class="todo-dismiss" data-dismiss-todo="${item.id}" aria-label="Dismiss">
                          <svg class="inst-icon" aria-hidden="true"><use href="#icon-x-solid"></use></svg>
                        </button>
                      </div>
                    `
                  )
                  .join('')
          }
        </div>
      </aside>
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
            <th class="title" scope="row">
              <a href="#assignment-${a.id}" class="assignment-name" data-assignment-demo="${a.name}">${a.name}</a>
              <span class="context assignment-group">${a.group}</span>
            </th>
            <td class="due">${a.dueLabel}</td>
            <td class="submitted">${a.submittedLabel || ''}</td>
            <td class="status">${
              a.status === 'missing'
                ? '<span class="status-pill status-missing">Missing</span>'
                : a.late
                  ? '<span class="status-pill status-late">late</span>'
                  : ''
            }</td>
            <td class="assignment_score score-cell">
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
      <tr class="student_assignment final_grade">
        <th scope="row" colspan="4">Total</th>
        <td class="assignment_score score-cell">${totalText} &nbsp; <span class="possible">(${summary.earned} / ${summary.possible})</span></td>
      </tr>
    `;

    courseRightSidebar.innerHTML = `
      <aside id="right-side">
        <div id="student-grades-right-content">
          <div class="student_assignment final_grade grade-total-display">Total: <span class="grade">${totalText}</span></div>
          <div class="grade-sidebar-stack">
            <button type="button" class="btn button-sidebar-wide btn-muted btn-whatif-full" id="resetWhatIfBtn">
              <svg class="inst-icon" aria-hidden="true"><use href="#${hasAnyWhatIf ? 'icon-reply-2' : 'icon-check-plus'}"></use></svg>
              <span>${hasAnyWhatIf ? 'Revert to Actual Scores' : 'Show Saved "What-If" Scores'}</span>
            </button>
            <div id="student-grades-show-all" class="show_all_details">
              <button type="button" class="Button btn btn-muted btn-details-compact" id="showAllDetailsBtn">Show All Details</button>
            </div>
          </div>
          <div id="assignments-not-weighted">
            <h2 class="grade-note-bold">Course assignments are not weighted.</h2>
            <div id="only_consider_graded_assignments_wrapper" class="ic-Form-control ic-Form-control--checkbox">
              <input type="checkbox" id="onlyGradedCheckbox" ${state.onlyGraded ? 'checked' : ''} />
              <label class="ic-Label checkbox-row" for="onlyGradedCheckbox">Calculate based only on graded assignments</label>
            </div>
          </div>
          <div id="whatif-score-description" class="whatif-help">
            You can view your grades based on What-If scores so that you know how grades will be affected by upcoming or resubmitted assignments. You can test scores for an assignment that already includes a score, or an assignment that has yet to be graded.
          </div>
        </div>
      </aside>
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
    document.title = 'Canvas LMS';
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
