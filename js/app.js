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