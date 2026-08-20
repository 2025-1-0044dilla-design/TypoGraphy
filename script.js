const editButton = document.getElementById("editButton");

editButton.addEventListener("click", function () {

    const name = document.getElementById("studentName").textContent;
    const program = document.getElementById("program").textContent.trim();
    const studentNumber = document.getElementById("studentNumber").textContent;
    const status = document.getElementById("academicStatus").textContent;
    const semester = document.getElementById("semester").textContent;

    const profile = document.querySelector(".profile");

    profile.innerHTML = `
        <h1 class="page-title">EDIT STUDENT PROFILE</h1>

        <div class="edit-form">

            <label class="label">Student Name</label>
            <input type="text" id="editName" value="${name}">

            <label class="label">Program</label>
            <input type="text" id="editProgram" value="${program}">

            <label class="label">Student Number</label>
            <input type="text" id="editNumber" value="${studentNumber}">

            <label class="label">Academic Status</label>
            <select id="editStatus">
                <option value="Regular">Regular</option>
                <option value="Irregular">Irregular</option>
            </select>

            <label class="label">Current Semester</label>
            <select id="editSemester">
                <option value="First Semester">First Semester</option>
                <option value="Second Semester">Second Semester</option>
            </select>

            <div class="edit-actions">

                <button class="button save-button" id="saveButton">
                    Save Changes
                </button>

                <button class="button" id="cancelButton">
                    Cancel
                </button>

            </div>

        </div>
    `;

    document.getElementById("editStatus").value = status;
    document.getElementById("editSemester").value = semester;

    document.getElementById("saveButton").addEventListener("click", saveChanges);

    document.getElementById("cancelButton").addEventListener("click", function () {
        location.reload();
    });
});


function saveChanges() {

    const newName = document.getElementById("editName").value;
    const newProgram = document.getElementById("editProgram").value;
    const newNumber = document.getElementById("editNumber").value;
    const newStatus = document.getElementById("editStatus").value;
    const newSemester = document.getElementById("editSemester").value;

    const profile = document.querySelector(".profile");

    profile.innerHTML = `
        <h1 class="page-title">STUDENT PROFILE</h1>

        <div class="student-header">

            <h2 id="studentName">${newName}</h2>

            <p class="program" id="program">
                ${newProgram}
            </p>

        </div>

        <section class="details">

            <div class="detail">
                <span class="label">Student Number</span>
                <span class="value" id="studentNumber">
                    ${newNumber}
                </span>
            </div>

            <div class="detail">
                <span class="label">Academic Status</span>
                <span class="value" id="academicStatus">
                    ${newStatus}
                </span>
            </div>

            <div class="detail">
                <span class="label">Current Semester</span>
                <span class="value" id="semester">
                    ${newSemester}
                </span>
            </div>

        </section>

        <div class="actions">

            <button class="button" id="editButton">
                Edit Profile
            </button>

            <button class="button">
                View Grades
            </button>

        </div>

        <p class="updated">
            Last updated August 20, 2026
        </p>
    `;

    document.getElementById("editButton")
        .addEventListener("click", function () {
            location.reload();
        });
}