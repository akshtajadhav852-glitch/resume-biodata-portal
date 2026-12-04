$(function () {
  // Responsive navigation
  $(".menu-toggle").on("click", function () {
    $(".topbar").toggleClass("menu-open");
  });

  // Student directory search
  $("#studentSearch").on("input", function () {
    const term = $(this).val().trim().toLowerCase();
    let visible = 0;
    $(".student-card").each(function () {
      const match = $(this).data("name").includes(term);
      $(this).toggle(match);
      if (match) visible++;
    });
    $("#noResults").prop("hidden", visible !== 0);
  });

  const students = {
    aishwarya: {
      name: "Aishwarya", initial: "A", color: "avatar-coral",
      role: "Student", email: "Add email address", phone: "Add phone number", city: "Add city",
      objective: "A motivated student eager to learn, strengthen technical knowledge and contribute positively to a professional team.",
      education: [["Degree / Course", "College name", "Year / Present"], ["Pre-University", "College name", "Year"], ["SSLC", "School name", "Year"]],
      skills: ["HTML", "CSS", "JavaScript", "C", "Communication"],
      projects: [["Project title", "Add a short description of your project here."]],
      strengths: ["Quick learner", "Teamwork", "Positive attitude"],
      dob: "DD / MM / YYYY", gender: "Add details", nationality: "Indian", languages: "Add languages", address: "Add address", hobbies: "Add hobbies"
    },
    akshata: {
      name: "Akshata", initial: "A", color: "avatar-blue",
      role: "Computer Science Student", email: "Add email address", phone: "Add phone number", city: "Vijayapura, Karnataka",
      objective: "To learn new technologies, improve technical skills and begin a career in a growth-oriented organization where I can contribute and continue learning.",
      education: [["B.E. – Computer Science and Engineering", "Add college name", "Currently studying"], ["Pre-University", "Add college name", "Add year"], ["SSLC", "Add school name", "Add year"]],
      skills: ["HTML", "CSS", "JavaScript", "C", "Python"],
      projects: [["Campus Connect", "A college events website where students can view events and register, while administrators manage event information."]],
      strengths: ["Quick learner", "Willingness to learn", "Teamwork"],
      dob: "DD / MM / YYYY", gender: "Add details", nationality: "Indian", languages: "Kannada, English, Hindi", address: "Vijayapura, Karnataka", hobbies: "Learning new things, reading books, playing games"
    },
    chetana: {
      name: "Chetana", initial: "C", color: "avatar-green",
      role: "Student", email: "Add email address", phone: "Add phone number", city: "Add city",
      objective: "A motivated student eager to learn, strengthen technical knowledge and contribute positively to a professional team.",
      education: [["Degree / Course", "College name", "Year / Present"], ["Pre-University", "College name", "Year"], ["SSLC", "School name", "Year"]],
      skills: ["HTML", "CSS", "JavaScript", "C", "Communication"],
      projects: [["Project title", "Add a short description of your project here."]],
      strengths: ["Quick learner", "Teamwork", "Positive attitude"],
      dob: "DD / MM / YYYY", gender: "Add details", nationality: "Indian", languages: "Add languages", address: "Add address", hobbies: "Add hobbies"
    },
    parvati: {
      name: "Parvati", initial: "P", color: "avatar-violet",
      role: "Student", email: "Add email address", phone: "Add phone number", city: "Add city",
      objective: "A motivated student eager to learn, strengthen technical knowledge and contribute positively to a professional team.",
      education: [["Degree / Course", "College name", "Year / Present"], ["Pre-University", "College name", "Year"], ["SSLC", "School name", "Year"]],
      skills: ["HTML", "CSS", "JavaScript", "C", "Communication"],
      projects: [["Project title", "Add a short description of your project here."]],
      strengths: ["Quick learner", "Teamwork", "Positive attitude"],
      dob: "DD / MM / YYYY", gender: "Add details", nationality: "Indian", languages: "Add languages", address: "Add address", hobbies: "Add hobbies"
    }
  };

  function getParams() {
    const params = new URLSearchParams(window.location.search);
    return { person: (params.get("person") || "").toLowerCase(), type: (params.get("type") || "resume").toLowerCase() };
  }

  // Student selection page
  if ($("#personName").length) {
    const { person } = getParams();
    const data = students[person];
    if (!data) {
      $("#personName").text("Student not found");
      $(".choice-heading p").text("Please return to the directory and choose a student.");
      $(".choice-grid").hide();
    } else {
      document.title = data.name + " | Choose Profile";
      $("#personName").text(data.name);
      $("#personAvatar").text(data.initial).removeClass("avatar-blue avatar-coral avatar-green avatar-violet").addClass(data.color);
      $("#resumeLink").attr("href", "profile.html?person=" + person + "&type=resume");
      $("#biodataLink").attr("href", "profile.html?person=" + person + "&type=biodata");
    }
  }

  // Resume / bio-data document page
  if ($("#documentContent").length) {
    const { person, type } = getParams();
    const data = students[person];
    if (!data || !["resume", "biodata"].includes(type)) {
      $("#documentTitle").text("Profile not found");
      $("#documentSubtitle").text("Please return to the student directory.");
      $("#documentContent").html('<p>We could not find that profile. <a href="index.html#students">Return to students</a>.</p>');
      return;
    }
    const isResume = type === "resume";
    const otherType = isResume ? "biodata" : "resume";
    const otherLabel = isResume ? "Switch to Bio-data" : "Switch to Resume";
    document.title = data.name + " | " + (isResume ? "Resume" : "Bio-data");
    $("#documentTitle").text(isResume ? "Resume" : "Bio-data");
    $("#documentSubtitle").text(data.name + " · " + data.role);
    $("#docEyebrow").text(data.name.toUpperCase() + " / " + (isResume ? "PROFESSIONAL PROFILE" : "PERSONAL PROFILE"));
    $("#backLink,#backToChoice").attr("href", "student.html?person=" + person);
    $("#switchStudent").attr("href", "index.html#students");
    $("#switchDocument").text(otherLabel).on("click", function () {
      window.location.href = "profile.html?person=" + person + "&type=" + otherType;
    });

    let html = '<div class="doc-header"><div><h2>' + data.name + '</h2><p>' + data.role + '</p></div><div class="doc-contact"><p>' + data.email + '</p><p>' + data.phone + '</p><p>' + data.city + '</p></div></div>';
    if (isResume) {
      html += '<section class="doc-section"><h3>Career Objective</h3><p>' + data.objective + '</p></section>';
      html += '<section class="doc-section"><h3>Educational Qualifications</h3>';
      data.education.forEach(row => { html += '<div class="doc-entry"><div><strong>' + row[0] + '</strong><small>' + row[1] + '</small></div><span class="doc-date">' + row[2] + '</span></div>'; });
      html += '</section><section class="doc-section"><h3>Technical Skills</h3><div class="skill-pills">';
      data.skills.forEach(skill => html += '<span>' + skill + '</span>');
      html += '</div></section><section class="doc-section"><h3>Projects</h3>';
      data.projects.forEach(project => html += '<p><strong>' + project[0] + '</strong><br>' + project[1] + '</p>');
      html += '</section><section class="doc-section"><h3>Strengths</h3><ul>';
      data.strengths.forEach(item => html += '<li>' + item + '</li>');
      html += '</ul></section><section class="doc-section"><h3>Declaration</h3><p>I hereby declare that the information provided above is true to the best of my knowledge.</p><div class="doc-sign"><span>Place: ' + data.city + '<br>Date: __________</span><strong>' + data.name + '</strong></div></section>';
    } else {
      const fields = [["Date of Birth", data.dob], ["Gender", data.gender], ["Nationality", data.nationality], ["Languages Known", data.languages], ["Address", data.address], ["Email", data.email], ["Contact Number", data.phone]];
      html += '<section class="doc-section"><h3>Personal Information</h3><div class="bio-grid">';
      fields.forEach(field => html += '<div class="bio-item"><span>' + field[0] + '</span><strong>' + field[1] + '</strong></div>');
      html += '</div></section><section class="doc-section"><h3>Educational Qualifications</h3><table class="doc-table"><thead><tr><th>Qualification</th><th>Institution</th><th>Year</th></tr></thead><tbody>';
      data.education.forEach(row => html += '<tr><td>' + row[0] + '</td><td>' + row[1] + '</td><td>' + row[2] + '</td></tr>');
      html += '</tbody></table></section><section class="doc-section"><h3>Hobbies & Interests</h3><p>' + data.hobbies + '</p></section><section class="doc-section"><h3>Declaration</h3><p>I declare that the information given above is correct and complete to the best of my knowledge.</p><div class="doc-sign"><span>Place: ' + data.city + '<br>Date: __________</span><strong>' + data.name + '</strong></div></section>';
    }
    $("#documentContent").html(html);
  }
});
