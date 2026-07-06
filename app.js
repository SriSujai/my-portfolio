// Default template portfolio data structure
const DEFAULT_PORTFOLIO_DATA = {
  personalInfo: {
    fullName: "Alex Rivera",
    email: "alex.rivera@example.com",
    phone: "+1 (555) 019-2834",
    linkedin: "linkedin.com/in/alexrivera",
    github: "github.com/alexrivera",
    headline: "Aspiring Cyber Security Specialist & Full-Stack Developer",
    summary: "Dedicated Computer Science student with a passion for building secure web solutions. Experienced in full-stack web applications and active in CTF competitions. Skilled in analyzing system vulnerabilities, crafting professional presentations, and writing clean, reliable code."
  },
  academicBackground: [
    {
      degree: "Bachelor of Science in Computer Science",
      specialization: "Cyber Security & Software Engineering",
      institution: "State University of Technology",
      timeline: "Expected Graduation: May 2027",
      coursework: ["Network Security", "Database Management Systems", "Operating Systems", "Object-Oriented Programming (C++)"]
    }
  ],
  skills: {
    languages: ["JavaScript (ES6+)", "Python", "C++", "HTML5 & CSS3", "SQL"],
    coreSubjects: ["Operating Systems", "Database Management Systems (DBMS)", "Computer Networks", "Object-Oriented Programming (OOPs)"],
    tools: ["Git & GitHub", "Linux / Bash", "Wireshark", "VS Code", "Figma"],
    softSkills: ["Technical Writing", "PPT Creation & Presenting", "Case Studies Analysis", "Problem Solving"]
  },
  experience: [
    {
      company: "Cyber Shield Labs",
      role: "Cyber Security Intern",
      duration: "June 2025 - August 2025 (3 Mos)",
      contributions: "Assisted in performing routine vulnerability assessments of web applications. Built automated scripts using Python to scan ports and analyze log entries. Contributed to weekly technical presentations for clients."
    }
  ],
  projects: [
    {
      title: "SecureAuth - Multifactor Auth System",
      description: "An open-source custom MFA library implementing TOTP (Time-based One-time Password) algorithms with a clean browser interface.",
      techStack: "Node.js, Express, JavaScript, Crypto API",
      contribution: "Designed the server-side authentication validation logic and database encryption schema.",
      outcome: "Successfully integrated with 3 test apps, reducing baseline authentication bypass vulnerabilities.",
      githubLink: "https://github.com/alexrivera/secure-auth"
    },
    {
      title: "LogSentinel - Log Analysis Tool",
      description: "A lightweight desktop utility to parse and visualize system event logs, highlighting anomalous IP addresses and unauthorized login attempts.",
      techStack: "Python, Tkinter, Pandas",
      contribution: "Authored log parsers for Apache access logs and Windows event logs.",
      outcome: "Processed 50,000+ line log files in under 2 seconds, displaying color-coded threat levels.",
      githubLink: "https://github.com/alexrivera/log-sentinel"
    }
  ],
  achievements: [
    {
      title: "1st Place Winner - TechCon Local Hackathon 2025",
      description: "Led a team of 4 to design a secure file-sharing app under 36 hours."
    },
    {
      title: "CompTIA Security+ Certified",
      description: "Professional certification validating foundational security skills and knowledge (Cert ID: SEC-998877)."
    },
    {
      title: "Google Cybersecurity Professional Certificate",
      description: "Completed comprehensive hands-on training covering network security, threat detection, and Python scripts."
    }
  ],
  careerGoals: {
    statement: "To secure a position as a Security Engineer where I can protect cloud infrastructure, mitigate application threats, and continue developing developer-friendly security tooling.",
    interests: ["Cyber Security & Cryptography", "Effective PPT Creation & Designing", "Case Studies on System Exploits"]
  }
};

// State Manager
let portfolioData = JSON.parse(localStorage.getItem('portfolio_data')) || DEFAULT_PORTFOLIO_DATA;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio(portfolioData);
  setupEditorListeners();
});

// Render function
function renderPortfolio(data) {
  // 1. Personal Info
  document.getElementById('site-logo').textContent = data.personalInfo.fullName;
  document.getElementById('hero-name').textContent = data.personalInfo.fullName;
  document.getElementById('hero-headline').textContent = data.personalInfo.headline;
  document.getElementById('hero-statement').textContent = data.personalInfo.summary;
  document.getElementById('about-summary').textContent = data.personalInfo.summary;
  document.getElementById('footer-name').textContent = data.personalInfo.fullName;
  document.getElementById('footer-year').textContent = new Date().getFullYear();

  // Contact list
  const contactList = document.getElementById('contact-list');
  contactList.innerHTML = `
    <li class="contact-item">
      <div class="contact-icon"><i class="fa-solid fa-envelope"></i></div>
      <span><a href="mailto:${data.personalInfo.email}">${data.personalInfo.email}</a></span>
    </li>
    <li class="contact-item">
      <div class="contact-icon"><i class="fa-solid fa-phone"></i></div>
      <span>${data.personalInfo.phone}</span>
    </li>
    <li class="contact-item">
      <div class="contact-icon"><i class="fa-brands fa-linkedin"></i></div>
      <span><a href="https://${data.personalInfo.linkedin}" target="_blank">${data.personalInfo.linkedin}</a></span>
    </li>
    <li class="contact-item">
      <div class="contact-icon"><i class="fa-brands fa-github"></i></div>
      <span><a href="https://${data.personalInfo.github}" target="_blank">${data.personalInfo.github}</a></span>
    </li>
  `;

  // 2. Academic Background
  const eduTimeline = document.getElementById('education-timeline');
  eduTimeline.innerHTML = data.academicBackground.map(edu => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-header">
        <h3 class="timeline-title">${edu.degree}</h3>
        <span class="timeline-date">${edu.timeline}</span>
      </div>
      <div class="timeline-subtitle">${edu.institution}</div>
      <div style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
        <strong>Specialization:</strong> ${edu.specialization}
      </div>
      <div class="coursework-tags">
        ${edu.coursework.map(c => `<span class="tag">${c}</span>`).join('')}
      </div>
    </div>
  `).join('');

  // 3. Technical Skills
  const skillsContainer = document.getElementById('skills-container');
  skillsContainer.innerHTML = `
    <div class="skills-category">
      <h3><i class="fa-solid fa-code text-cyan"></i> Languages</h3>
      <div class="skills-list">
        ${data.skills.languages.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>
    <div class="skills-category">
      <h3><i class="fa-solid fa-book"></i> Core Subjects</h3>
      <div class="skills-list">
        ${data.skills.coreSubjects.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>
    <div class="skills-category">
      <h3><i class="fa-solid fa-screwdriver-wrench"></i> Tools</h3>
      <div class="skills-list">
        ${data.skills.tools.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>
    <div class="skills-category">
      <h3><i class="fa-solid fa-users"></i> Soft Skills</h3>
      <div class="skills-list">
        ${data.skills.softSkills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>
  `;

  // 4. Experience
  const expTimeline = document.getElementById('experience-timeline');
  if (data.experience.length === 0) {
    expTimeline.innerHTML = `<p style="color: var(--text-muted);">No experiences listed. Enter Edit Mode to add some!</p>`;
  } else {
    expTimeline.innerHTML = data.experience.map(exp => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-header">
          <h3 class="timeline-title">${exp.role}</h3>
          <span class="timeline-date">${exp.duration}</span>
        </div>
        <div class="timeline-subtitle">${exp.company}</div>
        <p style="font-size: 0.95rem; color: var(--text-secondary); margin-top: 0.5rem;">
          ${exp.contributions}
        </p>
      </div>
    `).join('');
  }

  // 5. Projects
  const projContainer = document.getElementById('projects-container');
  if (data.projects.length === 0) {
    projContainer.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">No projects listed. Enter Edit Mode to add some!</p>`;
  } else {
    projContainer.innerHTML = data.projects.map(proj => `
      <div class="glass-card project-card">
        <div class="project-title">
          <h4>${proj.title}</h4>
          ${proj.githubLink ? `<a href="${proj.githubLink}" target="_blank" style="color: var(--accent-cyan);"><i class="fa-brands fa-github"></i></a>` : ''}
        </div>
        <p class="project-desc">${proj.description}</p>
        <div class="project-info">
          <div><strong>Tech Stack:</strong> ${proj.techStack}</div>
          <div><strong>Role:</strong> ${proj.contribution}</div>
          <div><strong>Result:</strong> ${proj.outcome}</div>
        </div>
      </div>
    `).join('');
  }

  // 6. Achievements
  const achContainer = document.getElementById('achievements-container');
  if (data.achievements.length === 0) {
    achContainer.innerHTML = `<p style="color: var(--text-muted);">No achievements listed. Enter Edit Mode to add some!</p>`;
  } else {
    achContainer.innerHTML = data.achievements.map(ach => `
      <li class="achievement-item">
        <div class="achievement-icon"><i class="fa-solid fa-trophy"></i></div>
        <div>
          <strong>${ach.title}</strong>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.25rem;">${ach.description}</p>
        </div>
      </li>
    `).join('');
  }

  // 7. Goals & Interests
  document.getElementById('goals-content').innerHTML = `
    <p style="color: var(--text-secondary); font-size: 1rem;">${data.careerGoals.statement}</p>
  `;
  document.getElementById('interests-container').innerHTML = data.careerGoals.interests.map(i => `
    <span class="tag" style="padding: 0.4rem 0.8rem; font-size: 0.9rem;"><i class="fa-solid fa-star text-cyan" style="margin-right: 0.4rem;"></i>${i}</span>
  `).join('');
}

// Setup Modal Event Listeners
function setupEditorListeners() {
  const modal = document.getElementById('editor-modal');
  const openBtn = document.getElementById('open-editor-btn');
  const closeBtn = document.getElementById('close-editor-btn');
  const saveBtn = document.getElementById('save-data-btn');
  const exportBtn = document.getElementById('export-data-btn');
  const importBtn = document.getElementById('import-data-btn');
  const importInput = document.getElementById('import-file-input');

  openBtn.addEventListener('click', () => {
    buildEditorForm();
    modal.classList.add('active');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  saveBtn.addEventListener('click', () => {
    saveEditorFormValues();
    localStorage.setItem('portfolio_data', JSON.stringify(portfolioData));
    renderPortfolio(portfolioData);
    modal.classList.remove('active');
    showToast('Changes saved & applied successfully!');
  });

  exportBtn.addEventListener('click', () => {
    saveEditorFormValues();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(portfolioData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "portfolio-data.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Exported config successfully!');
  });

  importBtn.addEventListener('click', () => {
    importInput.click();
  });

  importInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        // Simple structure validation
        if (importedData && importedData.personalInfo && importedData.skills) {
          portfolioData = importedData;
          localStorage.setItem('portfolio_data', JSON.stringify(portfolioData));
          renderPortfolio(portfolioData);
          buildEditorForm();
          showToast('Data imported successfully!');
        } else {
          alert('Invalid format. Please upload a valid portfolio config JSON file.');
        }
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    // Reset file input value to allow re-importing the same file
    importInput.value = '';
  });
}

// Generate the forms in the editor sidebar dynamically based on portfolioData
function buildEditorForm() {
  const container = document.getElementById('editor-form-container');
  let html = '';

  // --- 1. Personal Info Form ---
  html += `
    <div class="editor-section-card">
      <div class="editor-section-title">Personal Info</div>
      <div class="form-group">
        <label>Full Name</label>
        <input type="text" class="form-control" id="edit-fullname" value="${portfolioData.personalInfo.fullName}">
      </div>
      <div class="form-group">
        <label>Headline</label>
        <input type="text" class="form-control" id="edit-headline" value="${portfolioData.personalInfo.headline}">
      </div>
      <div class="form-group">
        <label>Summary Statement</label>
        <textarea class="form-control" id="edit-summary">${portfolioData.personalInfo.summary}</textarea>
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" class="form-control" id="edit-email" value="${portfolioData.personalInfo.email}">
      </div>
      <div class="form-group">
        <label>Phone</label>
        <input type="text" class="form-control" id="edit-phone" value="${portfolioData.personalInfo.phone}">
      </div>
      <div class="form-group">
        <label>LinkedIn Username (e.g. linkedin.com/in/...)</label>
        <input type="text" class="form-control" id="edit-linkedin" value="${portfolioData.personalInfo.linkedin}">
      </div>
      <div class="form-group">
        <label>GitHub Username (e.g. github.com/...)</label>
        <input type="text" class="form-control" id="edit-github" value="${portfolioData.personalInfo.github}">
      </div>
    </div>
  `;

  // --- 2. Academic Background List ---
  html += `
    <div class="editor-section-card">
      <div class="editor-section-title">Academic Background</div>
      <div id="editor-education-list">
        ${portfolioData.academicBackground.map((edu, index) => `
          <div class="editor-item-box" data-index="${index}">
            <div class="form-group">
              <label>Degree</label>
              <input type="text" class="form-control edit-edu-degree" value="${edu.degree}">
            </div>
            <div class="form-group">
              <label>Institution</label>
              <input type="text" class="form-control edit-edu-institution" value="${edu.institution}">
            </div>
            <div class="form-group">
              <label>Timeline / Date Info</label>
              <input type="text" class="form-control edit-edu-timeline" value="${edu.timeline}">
            </div>
            <div class="form-group">
              <label>Specialization</label>
              <input type="text" class="form-control edit-edu-specialization" value="${edu.specialization}">
            </div>
            <div class="form-group">
              <label>Relevant Coursework (comma separated)</label>
              <input type="text" class="form-control edit-edu-coursework" value="${edu.coursework.join(', ')}">
            </div>
            <button class="remove-btn delete-edu-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Education</button>
          </div>
        `).join('')}
      </div>
      <button class="add-btn" id="add-edu-btn" type="button"><i class="fa-solid fa-plus"></i> Add Education</button>
    </div>
  `;

  // --- 3. Technical Skills List ---
  html += `
    <div class="editor-section-card">
      <div class="editor-section-title">Technical Skills</div>
      <div class="form-group">
        <label>Languages (comma separated)</label>
        <input type="text" class="form-control" id="edit-skills-languages" value="${portfolioData.skills.languages.join(', ')}">
      </div>
      <div class="form-group">
        <label>Core Subjects (comma separated)</label>
        <input type="text" class="form-control" id="edit-skills-subjects" value="${portfolioData.skills.coreSubjects.join(', ')}">
      </div>
      <div class="form-group">
        <label>Tools & Technologies (comma separated)</label>
        <input type="text" class="form-control" id="edit-skills-tools" value="${portfolioData.skills.tools.join(', ')}">
      </div>
      <div class="form-group">
        <label>Soft Skills (comma separated)</label>
        <input type="text" class="form-control" id="edit-skills-soft" value="${portfolioData.skills.softSkills.join(', ')}">
      </div>
    </div>
  `;

  // --- 4. Work Experience List ---
  html += `
    <div class="editor-section-card">
      <div class="editor-section-title">Work & Internships</div>
      <div id="editor-experience-list">
        ${portfolioData.experience.map((exp, index) => `
          <div class="editor-item-box" data-index="${index}">
            <div class="form-group">
              <label>Company / Org</label>
              <input type="text" class="form-control edit-exp-company" value="${exp.company}">
            </div>
            <div class="form-group">
              <label>Role</label>
              <input type="text" class="form-control edit-exp-role" value="${exp.role}">
            </div>
            <div class="form-group">
              <label>Duration</label>
              <input type="text" class="form-control edit-exp-duration" value="${exp.duration}">
            </div>
            <div class="form-group">
              <label>Key Responsibilities & Contributions</label>
              <textarea class="form-control edit-exp-contributions">${exp.contributions}</textarea>
            </div>
            <button class="remove-btn delete-exp-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Role</button>
          </div>
        `).join('')}
      </div>
      <button class="add-btn" id="add-exp-btn" type="button"><i class="fa-solid fa-plus"></i> Add Internship/Work</button>
    </div>
  `;

  // --- 5. Projects List ---
  html += `
    <div class="editor-section-card">
      <div class="editor-section-title">Projects</div>
      <div id="editor-projects-list">
        ${portfolioData.projects.map((proj, index) => `
          <div class="editor-item-box" data-index="${index}">
            <div class="form-group">
              <label>Project Title</label>
              <input type="text" class="form-control edit-proj-title" value="${proj.title}">
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea class="form-control edit-proj-desc">${proj.description}</textarea>
            </div>
            <div class="form-group">
              <label>Technologies Used</label>
              <input type="text" class="form-control edit-proj-tech" value="${proj.techStack}">
            </div>
            <div class="form-group">
              <label>Role & Contribution</label>
              <input type="text" class="form-control edit-proj-contrib" value="${proj.contribution}">
            </div>
            <div class="form-group">
              <label>Outcomes / Results</label>
              <input type="text" class="form-control edit-proj-outcome" value="${proj.outcome}">
            </div>
            <div class="form-group">
              <label>GitHub / Website Link</label>
              <input type="text" class="form-control edit-proj-link" value="${proj.githubLink || ''}">
            </div>
            <button class="remove-btn delete-proj-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Project</button>
          </div>
        `).join('')}
      </div>
      <button class="add-btn" id="add-proj-btn" type="button"><i class="fa-solid fa-plus"></i> Add Project</button>
    </div>
  `;

  // --- 6. Achievements List ---
  html += `
    <div class="editor-section-card">
      <div class="editor-section-title">Achievements & Certifications</div>
      <div id="editor-achievements-list">
        ${portfolioData.achievements.map((ach, index) => `
          <div class="editor-item-box" data-index="${index}">
            <div class="form-group">
              <label>Achievement Title</label>
              <input type="text" class="form-control edit-ach-title" value="${ach.title}">
            </div>
            <div class="form-group">
              <label>Description / Details</label>
              <textarea class="form-control edit-ach-desc">${ach.description}</textarea>
            </div>
            <button class="remove-btn delete-ach-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Achievement</button>
          </div>
        `).join('')}
      </div>
      <button class="add-btn" id="add-ach-btn" type="button"><i class="fa-solid fa-plus"></i> Add Achievement</button>
    </div>
  `;

  // --- 7. Career Goals & Interests ---
  html += `
    <div class="editor-section-card">
      <div class="editor-section-title">Career Goals & Interests</div>
      <div class="form-group">
        <label>Career Goal Statement</label>
        <textarea class="form-control" id="edit-goals-statement">${portfolioData.careerGoals.statement}</textarea>
      </div>
      <div class="form-group">
        <label>Interests (comma separated)</label>
        <input type="text" class="form-control" id="edit-goals-interests" value="${portfolioData.careerGoals.interests.join(', ')}">
      </div>
    </div>
  `;

  container.innerHTML = html;

  // Add Dynamic List Management Events
  setupDynamicListEvents();
}

function setupDynamicListEvents() {
  // Education List Events
  document.getElementById('add-edu-btn').addEventListener('click', () => {
    const list = document.getElementById('editor-education-list');
    const newBox = document.createElement('div');
    newBox.className = 'editor-item-box';
    newBox.innerHTML = `
      <div class="form-group">
        <label>Degree</label>
        <input type="text" class="form-control edit-edu-degree" value="New Degree">
      </div>
      <div class="form-group">
        <label>Institution</label>
        <input type="text" class="form-control edit-edu-institution" value="New Institution">
      </div>
      <div class="form-group">
        <label>Timeline / Date Info</label>
        <input type="text" class="form-control edit-edu-timeline" value="May 2028">
      </div>
      <div class="form-group">
        <label>Specialization</label>
        <input type="text" class="form-control edit-edu-specialization" value="N/A">
      </div>
      <div class="form-group">
        <label>Relevant Coursework (comma separated)</label>
        <input type="text" class="form-control edit-edu-coursework" value="">
      </div>
      <button class="remove-btn delete-edu-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Education</button>
    `;
    list.appendChild(newBox);
    newBox.querySelector('.delete-edu-btn').addEventListener('click', () => newBox.remove());
  });

  document.querySelectorAll('.delete-edu-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.editor-item-box').remove();
    });
  });

  // Experience List Events
  document.getElementById('add-exp-btn').addEventListener('click', () => {
    const list = document.getElementById('editor-experience-list');
    const newBox = document.createElement('div');
    newBox.className = 'editor-item-box';
    newBox.innerHTML = `
      <div class="form-group">
        <label>Company / Org</label>
        <input type="text" class="form-control edit-exp-company" value="Company Name">
      </div>
      <div class="form-group">
        <label>Role</label>
        <input type="text" class="form-control edit-exp-role" value="Intern / Role Title">
      </div>
      <div class="form-group">
        <label>Duration</label>
        <input type="text" class="form-control edit-exp-duration" value="June 2026 - Present">
      </div>
      <div class="form-group">
        <label>Key Responsibilities & Contributions</label>
        <textarea class="form-control edit-exp-contributions">Describe responsibilities here...</textarea>
      </div>
      <button class="remove-btn delete-exp-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Role</button>
    `;
    list.appendChild(newBox);
    newBox.querySelector('.delete-exp-btn').addEventListener('click', () => newBox.remove());
  });

  document.querySelectorAll('.delete-exp-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.editor-item-box').remove();
    });
  });

  // Projects List Events
  document.getElementById('add-proj-btn').addEventListener('click', () => {
    const list = document.getElementById('editor-projects-list');
    const newBox = document.createElement('div');
    newBox.className = 'editor-item-box';
    newBox.innerHTML = `
      <div class="form-group">
        <label>Project Title</label>
        <input type="text" class="form-control edit-proj-title" value="Project Title">
      </div>
      <div class="form-group">
        <label>Description</label>
        <textarea class="form-control edit-proj-desc">Brief project summary...</textarea>
      </div>
      <div class="form-group">
        <label>Technologies Used</label>
        <input type="text" class="form-control edit-proj-tech" value="HTML, CSS, JS">
      </div>
      <div class="form-group">
        <label>Role & Contribution</label>
        <input type="text" class="form-control edit-proj-contrib" value="Fullstack developer">
      </div>
      <div class="form-group">
        <label>Outcomes / Results</label>
        <input type="text" class="form-control edit-proj-outcome" value="Deployed, got 100+ visits">
      </div>
      <div class="form-group">
        <label>GitHub / Website Link</label>
        <input type="text" class="form-control edit-proj-link" value="">
      </div>
      <button class="remove-btn delete-proj-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Project</button>
    `;
    list.appendChild(newBox);
    newBox.querySelector('.delete-proj-btn').addEventListener('click', () => newBox.remove());
  });

  document.querySelectorAll('.delete-proj-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.editor-item-box').remove();
    });
  });

  // Achievements List Events
  document.getElementById('add-ach-btn').addEventListener('click', () => {
    const list = document.getElementById('editor-achievements-list');
    const newBox = document.createElement('div');
    newBox.className = 'editor-item-box';
    newBox.innerHTML = `
      <div class="form-group">
        <label>Achievement Title</label>
        <input type="text" class="form-control edit-ach-title" value="New Achievement">
      </div>
      <div class="form-group">
        <label>Description / Details</label>
        <textarea class="form-control edit-ach-desc">Describe certification or competition success here...</textarea>
      </div>
      <button class="remove-btn delete-ach-btn" type="button"><i class="fa-solid fa-trash"></i> Remove Achievement</button>
    `;
    list.appendChild(newBox);
    newBox.querySelector('.delete-ach-btn').addEventListener('click', () => newBox.remove());
  });

  document.querySelectorAll('.delete-ach-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.editor-item-box').remove();
    });
  });
}

// Scrape editor modal fields to construct a new portfolioData object
function saveEditorFormValues() {
  // 1. Personal Info
  portfolioData.personalInfo.fullName = document.getElementById('edit-fullname').value.trim();
  portfolioData.personalInfo.headline = document.getElementById('edit-headline').value.trim();
  portfolioData.personalInfo.summary = document.getElementById('edit-summary').value.trim();
  portfolioData.personalInfo.email = document.getElementById('edit-email').value.trim();
  portfolioData.personalInfo.phone = document.getElementById('edit-phone').value.trim();
  portfolioData.personalInfo.linkedin = document.getElementById('edit-linkedin').value.trim();
  portfolioData.personalInfo.github = document.getElementById('edit-github').value.trim();

  // 2. Education
  const eduBoxes = document.querySelectorAll('#editor-education-list .editor-item-box');
  portfolioData.academicBackground = Array.from(eduBoxes).map(box => {
    return {
      degree: box.querySelector('.edit-edu-degree').value.trim(),
      institution: box.querySelector('.edit-edu-institution').value.trim(),
      timeline: box.querySelector('.edit-edu-timeline').value.trim(),
      specialization: box.querySelector('.edit-edu-specialization').value.trim(),
      coursework: box.querySelector('.edit-edu-coursework').value.split(',').map(s => s.trim()).filter(Boolean)
    };
  });

  // 3. Skills
  portfolioData.skills.languages = document.getElementById('edit-skills-languages').value.split(',').map(s => s.trim()).filter(Boolean);
  portfolioData.skills.coreSubjects = document.getElementById('edit-skills-subjects').value.split(',').map(s => s.trim()).filter(Boolean);
  portfolioData.skills.tools = document.getElementById('edit-skills-tools').value.split(',').map(s => s.trim()).filter(Boolean);
  portfolioData.skills.softSkills = document.getElementById('edit-skills-soft').value.split(',').map(s => s.trim()).filter(Boolean);

  // 4. Experience
  const expBoxes = document.querySelectorAll('#editor-experience-list .editor-item-box');
  portfolioData.experience = Array.from(expBoxes).map(box => {
    return {
      company: box.querySelector('.edit-exp-company').value.trim(),
      role: box.querySelector('.edit-exp-role').value.trim(),
      duration: box.querySelector('.edit-exp-duration').value.trim(),
      contributions: box.querySelector('.edit-exp-contributions').value.trim()
    };
  });

  // 5. Projects
  const projBoxes = document.querySelectorAll('#editor-projects-list .editor-item-box');
  portfolioData.projects = Array.from(projBoxes).map(box => {
    return {
      title: box.querySelector('.edit-proj-title').value.trim(),
      description: box.querySelector('.edit-proj-desc').value.trim(),
      techStack: box.querySelector('.edit-proj-tech').value.trim(),
      contribution: box.querySelector('.edit-proj-contrib').value.trim(),
      outcome: box.querySelector('.edit-proj-outcome').value.trim(),
      githubLink: box.querySelector('.edit-proj-link').value.trim()
    };
  });

  // 6. Achievements
  const achBoxes = document.querySelectorAll('#editor-achievements-list .editor-item-box');
  portfolioData.achievements = Array.from(achBoxes).map(box => {
    return {
      title: box.querySelector('.edit-ach-title').value.trim(),
      description: box.querySelector('.edit-ach-desc').value.trim()
    };
  });

  // 7. Goals
  portfolioData.careerGoals.statement = document.getElementById('edit-goals-statement').value.trim();
  portfolioData.careerGoals.interests = document.getElementById('edit-goals-interests').value.split(',').map(s => s.trim()).filter(Boolean);
}

// Show feedback toasts
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
