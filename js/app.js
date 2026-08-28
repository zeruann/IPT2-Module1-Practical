// ADD STUDENT FUNCTION
document.getElementById('addStudentButton').addEventListener('click', addStudent);

function addStudent() {
    // Get values from the form
    const idNumber = document.getElementById('idNumber').value.trim();
    const firstName = document.getElementById('firstName').value.trim();
    const middleName = document.getElementById('middleName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();

    // Basic validation
    if (!idNumber || !firstName || !lastName) {
        alert('Please fill in at least ID Number, Firstname, and Lastname.');
        return;
    }

    // Build the new table row
    const table = document.getElementById('table-content');
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${idNumber}</td>
        <td>${firstName}</td>
        <td>${middleName}</td>
        <td>${lastName}</td>
    `;

    table.appendChild(row);

    // Clear the form after adding
    document.getElementById('studentForm').reset();
}



// SUBJECT FUNCTION 


let subjects = [];

document.addEventListener('DOMContentLoaded', () => {
    const addSubjectBtn = document.getElementById('addSubject');
    addSubjectBtn.addEventListener('click', addSubject);
});

function addSubject() {
    const codeInput = document.getElementById('subjectCode');
    const nameInput = document.getElementById('subjectName');
    const unitsInput = document.getElementById('units');

    const subjectCode = codeInput.value.trim();
    const subjectName = nameInput.value.trim();
    const units = unitsInput.value.trim();

    // Basic validation
    if (!subjectCode || !subjectName || !units) {
        alert('Please fill in Subject Code, Subject Name, and Units.');
        return;
    }

    const newSubject = {
        id: Date.now(), // unique id for delete/edit later
        code: subjectCode,
        name: subjectName,
        units: units
    };

    subjects.push(newSubject);
    renderSubjectTable();
    clearForm(codeInput, nameInput, unitsInput);
}

function renderSubjectTable() {
    const tableBody = document.getElementById('table-content');
    tableBody.innerHTML = ''; // re-render from current data

    subjects.forEach(subject => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', subject.id);
        row.innerHTML = `
            <td>${escapeHtml(subject.code)}</td>
            <td>${escapeHtml(subject.name)}</td>
            <td>${escapeHtml(subject.units)}</td>
        `;
        tableBody.appendChild(row);
    });
}

function clearForm(...inputs) {
    inputs.forEach(input => (input.value = ''));
    inputs[0].focus();
}

// Simple safeguard against HTML injection in table cells
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}