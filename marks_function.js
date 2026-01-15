/* This java script function that allows the user to enter the name, assignment one , assignment two Cat and final exam marks for 20 students and calculate the total score and grade for all the students.
The function is called using a click event of a command button.
*/

let students = [];
const MAX_STUDENTS = 20;


// Get references to HTML elements
const studentNameInput = document.getElementById('studentName');
const assignment1Input = document.getElementById('assignment1');
const assignment2Input = document.getElementById('assignment2');
const assignment3Input = document.getElementById('assignment3');
const cat1Input = document.getElementById('cat1');            
const cat2Input = document.getElementById('cat2');            
const finalExamInput = document.getElementById('finalExam');


const addStudentBtn = document.getElementById('addStudentBtn');
const calculateGradesBtn = document.getElementById('calculateGradesBtn');
const messageContainer = document.getElementById('messageContainer');
const studentsTableBody = document.getElementById('studentsTableBody');


/**
 * Displays an error or success message to the user.
 * @param {string} message - The message to display.
 * @param {string} type - 'error' or 'success'.
 */
function displayMessage(message, type) {
    clearMessages(); // Clear any previous messages
    const p = document.createElement('p');
    p.textContent = message;
    p.classList.add(type === 'error' ? 'error-message' : 'success-message');
    messageContainer.appendChild(p);
}


// Clears all messages from the message container.
function clearMessages() {
    messageContainer.innerHTML = '';
}


/**
 * Validates a single mark input against a specified maximum mark.
 * @param {string} markStr - The string value of the mark.
 * @param {string} fieldName - The name of the field (for error messages).
 * @param {number} maxMark - The maximum allowed mark for this field.
 * @returns {number|null} The parsed integer mark if valid, null otherwise.
 */
function validateMark(markStr, fieldName, maxMark) {
    if (markStr === null || markStr.trim() === '') {
        displayMessage(`${fieldName} cannot be empty.`, 'error');
        return null;
    }
    const mark = parseInt(markStr);
    if (isNaN(mark)) {
        displayMessage(`${fieldName} must be a number.`, 'error');
        return null;
    }
    if (mark < 0 || mark > maxMark) {
        displayMessage(`${fieldName} must be between 0 and ${maxMark}.`, 'error');
        return null;
    }
    return mark;
}


/**
 * Calculates the grade based on the total score (out of 100).
 * @param {number} totalScore - The student's total score.
 * @returns {string} The corresponding grade (A, B, C, D, F).
 */
function calculateGrade(totalScore) {
    if (totalScore >= 74) return 'A';
    if (totalScore >= 70) return 'A-';
    if (totalScore >= 67) return 'B+';
    if (totalScore >= 64) return 'B';
    if (totalScore >= 60) return 'B-';
    if (totalScore >= 57) return 'C+';
    if (totalScore >= 54) return 'C';
    if (totalScore >= 50) return 'C-';
    if (totalScore >= 47) return 'D+';
    if (totalScore >= 44) return 'D';
    if (totalScore >= 40) return 'D-';
    return 'F'; // All scores below 40
}


/**
 * Updates the student display table with current student data.
 */
function updateStudentsTable() {
    studentsTableBody.innerHTML = ''; // Clear existing rows


    if (students.length === 0) {
        const noStudentsRow = document.createElement('tr');
        // Updated colspan to 9 for new columns
        noStudentsRow.innerHTML = '<td colspan="9" class="py-4 px-4 text-center text-gray-500">No students added yet.</td>';
        studentsTableBody.appendChild(noStudentsRow);
        return;
    }


    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.id = `student-row-${index}`; // Unique ID for each row


        // Add Tailwind classes for row styling
        row.classList.add('hover:bg-gray-50', 'transition-colors', 'duration-150');


        row.innerHTML = `
            <td class="py-3 px-4 text-sm text-gray-800 font-medium rounded-bl-lg">${student.name}</td>
            <td class="py-3 px-4 text-sm text-gray-700">${student.assignment1 !== null ? student.assignment1 : '-'}</td>
            <td class="py-3 px-4 text-sm text-gray-700">${student.assignment2 !== null ? student.assignment2 : '-'}</td>
            <td class="py-3 px-4 text-sm text-gray-700">${student.assignment3 !== null ? student.assignment3 : '-'}</td>
            <td class="py-3 px-4 text-sm text-gray-700">${student.cat1 !== null ? student.cat1 : '-'}</td>
            <td class="py-3 px-4 text-sm text-gray-700">${student.cat2 !== null ? student.cat2 : '-'}</td>
            <td class="py-3 px-4 text-sm text-gray-700">${student.finalExam !== null ? student.finalExam : '-'}</td>
            <td class="py-3 px-4 text-sm text-gray-700 font-semibold total-score">${student.total !== null ? student.total : '-'}</td>
            <td class="py-3 px-4 text-sm text-gray-700 font-bold grade">${student.grade !== null ? student.grade : '-'}</td>
        `;
        studentsTableBody.appendChild(row);
    });
}


/**
 * Handles the "Add Student" button click event.
 * Validates input and adds a new student to the array.
 */
addStudentBtn.addEventListener('click', function() {
    clearMessages(); // Clear messages before new validation


    if (students.length >= MAX_STUDENTS) {
        displayMessage(`Maximum of ${MAX_STUDENTS} students reached. Cannot add more.`, 'error');
        return;
    }


    const name = studentNameInput.value.trim();
    const assignment1Str = assignment1Input.value;
    const assignment2Str = assignment2Input.value;
    const assignment3Str = assignment3Input.value;
    const cat1Str = cat1Input.value;            
    const cat2Str = cat2Input.value;            
    const finalExamStr = finalExamInput.value;


    // Input validation
    if (name === '') {
        displayMessage('Student Name cannot be empty.', 'error');
        return;
    }


    // Validate marks against their specific maximums
    const assignment1 = validateMark(assignment1Str, 'Assignment 1', 5);
    if (assignment1 === null) return;


    const assignment2 = validateMark(assignment2Str, 'Assignment 2', 10);
    if (assignment2 === null) return;


    const assignment3 = validateMark(assignment3Str, 'Assignment 3', 10);
    if (assignment3 === null) return;


    const cat1 = validateMark(cat1Str, 'CAT 1', 15);                    
    if (cat1 === null) return;


    const cat2 = validateMark(cat2Str, 'CAT 2', 10);                    
    if (cat2 === null) return;


    const finalExam = validateMark(finalExamStr, 'Final Exam', 50);
    if (finalExam === null) return;


    // Create student object (total and grade are null initially)
    const newStudent = {
        name: name,
        assignment1: assignment1,
        assignment2: assignment2,
        assignment3: assignment3,
        cat1: cat1,              
        cat2: cat2,              
        total: null,
        grade: null  
    };


    students.push(newStudent);
    displayMessage(`Student "${name}" added successfully! (${students.length}/${MAX_STUDENTS})`, 'success');


    // Clear form fields for next entry
    studentNameInput.value = '';
    assignment1Input.value = '';
    assignment2Input.value = '';
    assignment3Input.value = '';
    cat1Input.value = '';        
    cat2Input.value = '';        
    finalExamInput.value = '';


    updateStudentsTable(); // Update table with new student
});


/**
 * Handles the "Calculate All Grades" button click event.
 * Iterates through all added students, calculates their grades, and updates the table.
 */
calculateGradesBtn.addEventListener('click', function() {
    clearMessages();


    if (students.length === 0) {
        displayMessage('No students to calculate grades for. Please add students first.', 'error');
        return;
    }


    // Iterate through each student and calculate total score and grade
    students.forEach(student => {
        try {
            // Sum all coursework components and final exam
            const total = student.assignment1 + student.assignment2 + student.assignment3 +
                          student.cat1 + student.cat2 + student.finalExam;


            // Store total and calculate grade
            student.total = total;
            student.grade = calculateGrade(total);
        } catch (error) {
            displayMessage(`Error calculating grade for ${student.name}: ${error.message}. Please ensure all marks are valid.`, 'error');
            // Set total/grade to error state if calculation fails
            student.total = 'Error';
            student.grade = 'Error';
        }
    });


    updateStudentsTable(); // Re-render the table with calculated totals and grades
    displayMessage('Grades calculated successfully!', 'success');
});


// Initial table render when the page loads
updateStudentsTable();

