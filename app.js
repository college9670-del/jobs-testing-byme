// Interactive Logic & Dataset for SarthakSeSikho Platform

// Mock Data Store
const jobsData = [
  {
    id: 1,
    title: "Software Development Engineer (SDE-1)",
    company: "Google",
    location: "Bengaluru, India (Hybrid)",
    salary: "₹24 - 32 LPA",
    type: "Full-Time",
    experience: "0 - 2 Yrs",
    tags: ["DSA", "C++", "System Design", "Python"],
    posted: "2 days ago",
    description: "Looking for strong problem solvers proficient in Data Structures, Algorithms, and Distributed Systems. Role involves designing scalable microservices.",
    rounds: ["Online Assessment (2 DSA Questions)", "Technical Round 1 (Data Structures)", "Technical Round 2 (Algorithms & Code Optimization)", "Googliness & HR Round"]
  },
  {
    id: 2,
    title: "Frontend Developer (React / Next.js)",
    company: "Razorpay",
    location: "Remote / Bengaluru",
    salary: "₹18 - 25 LPA",
    type: "Full-Time",
    experience: "1 - 3 Yrs",
    tags: ["JavaScript", "React", "CSS", "Web Performance"],
    posted: "1 day ago",
    description: "Join the core checkout product team to build high-performance web interfaces handling millions of daily transactions.",
    rounds: ["Machine Coding Round (2 Hours)", "Tech Deep Dive (JS Fundamentals & React)", "Managerial / HR Round"]
  },
  {
    id: 3,
    title: "Backend Engineer (Java / Go)",
    company: "Atlassian",
    location: "Bengaluru, India",
    salary: "₹28 - 36 LPA",
    type: "Full-Time",
    experience: "2 - 4 Yrs",
    tags: ["Java", "SpringBoot", "Microservices", "Kafka"],
    posted: "3 days ago",
    description: "Build robust backend architectures powering global collaboration platforms like Jira and Confluence.",
    rounds: ["Online Coding Test", "System Design Round", "Data Structures & Coding", "Values Fit / HR"]
  },
  {
    id: 4,
    title: "SDE Intern (Summer 2026)",
    company: "Amazon",
    location: "Hyderabad / Gurgaon",
    salary: "₹80,000 / month",
    type: "Internship",
    experience: "Freshers (2026 Batch)",
    tags: ["DSA", "Java/C++", "OOD", "Problem Solving"],
    posted: "5 hours ago",
    description: "6-month internship & full-time SDE role with high PPO conversion rate. Must have strong fundamentals in Computer Science and Web Development.",
    requirements: [
      "500+ LeetCode problems solved",
      "8.0+ CGPA (B.Tech / M.Tech / MCA)",
      "80%+ in 10th & 12th Board Exams",
      "Strong proficiency in Web Dev (Frontend / Backend) & DSA"
    ],
    rounds: ["Amazon Debugging + DSA OA", "Technical Interview 1", "Technical Interview 2 + Leadership Principles"]
  },
  {
    id: 5,
    title: "Data Analyst & Software Engineer",
    company: "Flipkart",
    location: "Bengaluru, India",
    salary: "₹14 - 18 LPA",
    type: "Full-Time",
    experience: "0 - 2 Yrs",
    tags: ["SQL", "Python", "Aptitude", "Web Dev", "DSA"],
    posted: "Just now",
    description: "Analyze supply chain metrics, generate customer insights, and build scalable internal e-commerce web applications.",
    requirements: [
      "500+ LeetCode problems solved",
      "8.0+ CGPA in Graduation",
      "80%+ in 10th & 12th Board Exams",
      "Web Dev & Database / SQL proficiency"
    ],
    rounds: ["Aptitude & SQL Test", "Technical Case Study & Live Coding", "HR Interview"]
  }
];

const dsaProblemsData = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    category: "Arrays & Hashing",
    statement: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
    example: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].",
    codeCpp: `vector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> mp;\n    for (int i = 0; i < nums.size(); i++) {\n        int comp = target - nums[i];\n        if (mp.count(comp)) return {mp[comp], i};\n        mp[nums[i]] = i;\n    }\n    return {};\n}`,
    codePy: `def twoSum(nums: List[int], target: int) -> List[int]:\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []`,
    codeJs: `function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (map.has(diff)) return [map.get(diff), i];\n        map.set(nums[i], i);\n    }\n    return [];\n}`
  },
  {
    id: 2,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "Sliding Window",
    statement: "Given a string `s`, find the length of the longest substring without repeating characters.",
    example: "Input: s = \"abcabcbb\"\nOutput: 3\nExplanation: The answer is \"abc\", with the length of 3.",
    codeCpp: `int lengthOfLongestSubstring(string s) {\n    vector<int> dict(256, -1);\n    int maxLen = 0, start = -1;\n    for (int i = 0; i < s.length(); i++) {\n        if (dict[s[i]] > start) start = dict[s[i]];\n        dict[s[i]] = i;\n        maxLen = max(maxLen, i - start);\n    }\n    return maxLen;\n}`,
    codePy: `def lengthOfLongestSubstring(s: str) -> int:\n    char_map = {}\n    left = max_len = 0\n    for right, char in enumerate(s):\n        if char in char_map and char_map[char] >= left:\n            left = char_map[char] + 1\n        char_map[char] = right\n        max_len = max(max_len, right - left + 1)\n    return max_len`,
    codeJs: `function lengthOfLongestSubstring(s) {\n    let map = new Map(), left = 0, max = 0;\n    for (let right = 0; right < s.length; right++) {\n        if (map.has(s[right]) && map.get(s[right]) >= left) {\n            left = map.get(s[right]) + 1;\n        }\n        map.set(s[right], right);\n        max = Math.max(max, right - left + 1);\n    }\n    return max;\n}`
  },
  {
    id: 3,
    title: "Trapping Rain Water",
    difficulty: "Hard",
    category: "Two Pointers",
    statement: "Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    example: "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\nOutput: 6",
    codeCpp: `int trap(vector<int>& height) {\n    int l = 0, r = height.size() - 1;\n    int leftMax = 0, rightMax = 0, res = 0;\n    while (l < r) {\n        if (height[l] < height[r]) {\n            if (height[l] >= leftMax) leftMax = height[l];\n            else res += leftMax - height[l];\n            l++;\n        } else {\n            if (height[r] >= rightMax) rightMax = height[r];\n            else res += rightMax - height[r];\n            r--;\n        }\n    }\n    return res;\n}`,
    codePy: `def trap(height: List[int]) -> int:\n    l, r = 0, len(height) - 1\n    leftMax = rightMax = res = 0\n    while l < r:\n        if height[l] < height[r]:\n            if height[l] >= leftMax: leftMax = height[l]\n            else: res += leftMax - height[l]\n            l += 1\n        else:\n            if height[r] >= rightMax: rightMax = height[r]\n            else: res += rightMax - height[r]\n            r -= 1\n    return res`,
    codeJs: `function trap(height) {\n    let l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, res = 0;\n    while (l < r) {\n        if (height[l] < height[r]) {\n            height[l] >= leftMax ? (leftMax = height[l]) : (res += leftMax - height[l]);\n            l++;\n        } else {\n            height[r] >= rightMax ? (rightMax = height[r]) : (res += rightMax - height[r]);\n            r--;\n        }\n    }\n    return res;\n}`
  }
];

const aptitudeQuestions = [
  {
    id: 1,
    category: "Quantitative",
    question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "180 metres", "150 metres", "324 metres"],
    correct: 2,
    explanation: "Speed = 60 * (5/18) m/sec = 50/3 m/sec. Length of train = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    id: 2,
    category: "Logical Reasoning",
    question: "Find the missing number in the sequence: 4, 9, 19, 39, 79, ?",
    options: ["119", "159", "139", "149"],
    correct: 1,
    explanation: "Pattern: (x * 2) + 1. So 79 * 2 + 1 = 159."
  },
  {
    id: 3,
    category: "HR Interview Prep",
    question: "HR Question: 'Tell me about a time you faced a tight deadline and how you handled it.'",
    isHR: true,
    starGuide: "Use STAR Method:\n- Situation: Briefly describe project context.\n- Task: Explain key deadline constraints.\n- Action: Highlight prioritization, delegation, and clear communication.\n- Result: Quantify successful outcome and lessons learned."
  }
];

const companyProcesses = [
  {
    company: "Google",
    roles: "SDE-1, SDE-2",
    rounds: [
      "Round 1: Online Coding Assessment (2 DSA problems, 90 mins)",
      "Round 2: Technical Interview 1 (Trees & Graphs focus)",
      "Round 3: Technical Interview 2 (Dynamic Programming & Optimization)",
      "Round 4: System Design / Problem Solving (For SDE-2)",
      "Round 5: Googliness & Cultural Fit (HR)"
    ],
    tips: "Focus heavily on time/space complexity analysis and think out loud during coding."
  },
  {
    company: "Amazon",
    roles: "SDE-1, SDE Intern",
    roles: "SDE-1, SDE Intern",
    rounds: [
      "Round 1: Online Test (Code Debugging + 2 DSA + Work Style Survey)",
      "Round 2: Technical Round (Array / String manipulation + Amazon Leadership Principles)",
      "Round 3: Technical Round (Binary Trees / System Design + Leadership Principles)",
      "Round 4: Bar Raiser Round (Deep Behavioral + High standard technical checks)"
    ],
    tips: "Prepare stories mapped to Amazon's 16 Leadership Principles (Customer Obsession, Ownership, Bias for Action)."
  },
  {
    company: "TCS / Infosys (Service-Based Giants)",
    roles: "System Engineer / Ninja / Digital",
    rounds: [
      "Round 1: Cognitive Aptitude + Logical + Verbal Ability",
      "Round 2: Coding Assessment (Basic to Medium DSA)",
      "Round 3: Combined Technical + HR Interview"
    ],
    tips: "Clear basic quantitative aptitude and master fundamentals of DBMS, OOPs, SQL, and C++/Java."
  }
];

// App Initialization & State Management
document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupNavigation();
  renderJobs(jobsData);
  renderDsaList(dsaProblemsData);
  renderQuizzes(aptitudeQuestions);
  renderCompanies(companyProcesses);
  setupFilters();
});

// Dark / Light Theme Switching
function setupThemeToggle() {
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("sarthak_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const nextTheme = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("sarthak_theme", nextTheme);
    updateThemeIcon(nextTheme);
  });
}

function updateThemeIcon(theme) {
  const themeBtn = document.getElementById("themeToggle");
  themeBtn.innerHTML = theme === "dark" ? "☀️" : "🌙";
}

// Tab Navigation
function setupNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
  const viewSections = document.querySelectorAll(".view-section");

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetView = btn.getAttribute("data-view");

      navBtns.forEach(b => b.classList.remove("active"));
      viewSections.forEach(s => s.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(`${targetView}View`).classList.add("active");
    });
  });
}

// Render Job Portal Listings
function renderJobs(jobs) {
  const grid = document.getElementById("jobsGrid");
  grid.innerHTML = "";

  if (jobs.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">No matching jobs found. Try adjusting your filters!</div>`;
    return;
  }

  jobs.forEach(job => {
    const card = document.createElement("div");
    card.className = "job-card";
    card.innerHTML = `
      <div>
        <div class="job-top">
          <div class="company-logo-ph">${job.company.charAt(0)}</div>
          <div>
            <div class="job-role">${job.title}</div>
            <div class="company-name">${job.company} • ${job.location}</div>
          </div>
        </div>
        <div class="job-tags">
          <span class="tag tag-accent">${job.experience}</span>
          <span class="tag">${job.type}</span>
          ${job.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">${job.description}</p>
      </div>
      <div class="job-footer">
        <span class="salary-tag">${job.salary}</span>
        <button class="btn-primary" onclick="openJobModal(${job.id})">View & Apply</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Render DSA Problems List & Interactive Viewer
let selectedDsaLanguage = 'codeCpp';

function renderDsaList(problems) {
  const listContainer = document.getElementById("dsaList");
  listContainer.innerHTML = "";

  problems.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = `problem-item ${idx === 0 ? 'active' : ''}`;
    item.onclick = () => selectDsaProblem(p, item);
    
    let diffClass = p.difficulty === "Easy" ? "diff-easy" : (p.difficulty === "Medium" ? "diff-medium" : "diff-hard");
    
    item.innerHTML = `
      <div>
        <div class="problem-title-text">${p.id}. ${p.title}</div>
        <div style="font-size: 0.75rem; color: var(--text-secondary);">${p.category}</div>
      </div>
      <span class="diff-badge ${diffClass}">${p.difficulty}</span>
    `;
    listContainer.appendChild(item);
  });

  // Select first by default
  if (problems.length > 0) {
    displayDsaProblem(problems[0]);
  }
}

function selectDsaProblem(problem, element) {
  document.querySelectorAll(".problem-item").forEach(el => el.classList.remove("active"));
  element.classList.add("active");
  displayDsaProblem(problem);
}

function displayDsaProblem(p) {
  document.getElementById("dsaTitle").innerText = `${p.id}. ${p.title}`;
  document.getElementById("dsaCategory").innerText = `${p.category} • ${p.difficulty}`;
  document.getElementById("dsaStatement").innerText = p.statement;
  document.getElementById("dsaExample").innerText = p.example;
  
  window.currentDsaProblem = p;
  updateCodeDisplay();
}

function updateCodeDisplay() {
  if (!window.currentDsaProblem) return;
  const p = window.currentDsaProblem;
  const codeBox = document.getElementById("dsaCodeDisplay");
  
  if (selectedDsaLanguage === 'codeCpp') codeBox.innerText = p.codeCpp;
  else if (selectedDsaLanguage === 'codePy') codeBox.innerText = p.codePy;
  else codeBox.innerText = p.codeJs;
}

function setDsaLang(lang) {
  selectedDsaLanguage = lang;
  document.querySelectorAll(".lang-tab").forEach(btn => btn.classList.remove("btn-primary"));
  document.querySelectorAll(".lang-tab").forEach(btn => btn.classList.add("btn-secondary"));
  event.target.classList.remove("btn-secondary");
  event.target.classList.add("btn-primary");
  updateCodeDisplay();
}

// Render Quizzes & Practice
function renderQuizzes(questions) {
  const container = document.getElementById("prepGrid");
  container.innerHTML = "";

  questions.forEach(q => {
    const card = document.createElement("div");
    card.className = "quiz-card";

    if (q.isHR) {
      card.innerHTML = `
        <span class="tag tag-accent" style="margin-bottom: 0.5rem; display: inline-block;">HR Interview Guide</span>
        <h4 style="font-size: 1rem; margin-bottom: 1rem;">${q.question}</h4>
        <div class="explanation-box" style="white-space: pre-line;">
          <strong>💡 Recommended Response Strategy:</strong>\n${q.starGuide}
        </div>
      `;
    } else {
      card.innerHTML = `
        <span class="tag tag-success" style="margin-bottom: 0.5rem; display: inline-block;">${q.category} Aptitude</span>
        <h4 style="font-size: 1rem; margin-bottom: 0.75rem;">${q.question}</h4>
        <div>
          ${q.options.map((opt, idx) => `
            <button class="option-btn" onclick="checkAnswer(this, ${q.id}, ${idx}, ${q.correct})">${opt}</button>
          `).join('')}
        </div>
        <div id="exp-${q.id}" class="explanation-box" style="display: none;">
          <strong>Explanation:</strong> ${q.explanation}
        </div>
      `;
    }

    container.appendChild(card);
  });
}

function checkAnswer(btn, qId, selectedIdx, correctIdx) {
  const parent = btn.parentElement;
  const buttons = parent.querySelectorAll(".option-btn");
  buttons.forEach(b => b.disabled = true);

  if (selectedIdx === correctIdx) {
    btn.classList.add("selected-correct");
  } else {
    btn.classList.add("selected-wrong");
    buttons[correctIdx].classList.add("selected-correct");
  }

  document.getElementById(`exp-${qId}`).style.display = "block";
}

// Render Companies Hiring Process Breakdown
function renderCompanies(companies) {
  const container = document.getElementById("companiesGrid");
  container.innerHTML = "";

  companies.forEach(c => {
    const card = document.createElement("div");
    card.className = "company-card";
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
        <h3 style="font-size: 1.25rem;">${c.company}</h3>
        <span class="tag tag-accent">${c.roles}</span>
      </div>
      <div style="margin-bottom: 1rem;">
        <h5 style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.75rem; text-transform: uppercase;">Selection Timeline</h5>
        ${c.rounds.map(r => `
          <div class="timeline-step">
            <div style="font-size: 0.85rem; font-weight: 600;">${r}</div>
          </div>
        `).join('')}
      </div>
      <div style="background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-sm); font-size: 0.8rem;">
        <strong>🚀 Pro Tip:</strong> ${c.tips}
      </div>
    `;
    container.appendChild(card);
  });
}

// Search and Filtering Logic
function setupFilters() {
  const searchInput = document.getElementById("jobSearchInput");
  const typeFilter = document.getElementById("jobTypeFilter");

  function filter() {
    const query = searchInput.value.toLowerCase();
    const selectedType = typeFilter.value;

    const filtered = jobsData.filter(job => {
      const matchesQuery = job.title.toLowerCase().includes(query) ||
                           job.company.toLowerCase().includes(query) ||
                           job.tags.some(t => t.toLowerCase().includes(query));
      const matchesType = selectedType === "All" || job.type === selectedType;
      return matchesQuery && matchesType;
    });

    renderJobs(filtered);
  }

  searchInput.addEventListener("input", filter);
  typeFilter.addEventListener("change", filter);
}

// Job Application Modal
function openJobModal(jobId) {
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;

  const modal = document.getElementById("jobModal");
  const content = document.getElementById("modalDetails");

  content.innerHTML = `
    <h2 style="font-size: 1.5rem; margin-bottom: 0.25rem;">${job.title}</h2>
    <div style="color: var(--text-secondary); margin-bottom: 1rem;">${job.company} • ${job.location}</div>
    
    <div style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem;">
      <span class="tag tag-success">${job.salary}</span>
      <span class="tag tag-accent">${job.type}</span>
      <span class="tag">${job.experience}</span>
    </div>

    <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">Job Description</h4>
    <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.25rem;">${job.description}</p>

    ${job.requirements ? `
      <h4 style="font-size: 1rem; margin-bottom: 0.5rem; color: var(--accent-warning);">⚡ Eligibility & Mandatory Requirements</h4>
      <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: var(--text-primary); margin-bottom: 1.25rem; font-weight: 600;">
        ${job.requirements.map(req => `<li style="margin-bottom: 0.3rem;">✅ ${req}</li>`).join('')}
      </ul>
    ` : ''}

    <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">Interview Rounds & Selection Process</h4>
    <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
      ${job.rounds.map(r => `<li style="margin-bottom: 0.4rem;">${r}</li>`).join('')}
    </ul>

    <div style="display: flex; gap: 1rem; justify-content: flex-end;">
      <button class="btn-secondary" onclick="closeJobModal()">Close</button>
      <button class="btn-primary" onclick="submitApplication('${job.title}', '${job.company}')">Submit Application</button>
    </div>
  `;

  modal.classList.add("active");
}

function closeJobModal() {
  document.getElementById("jobModal").classList.remove("active");
}

function submitApplication(title, company) {
  alert(`🎉 Application for ${title} at ${company} submitted successfully on SarthakSeSikho!`);
  closeJobModal();
}
