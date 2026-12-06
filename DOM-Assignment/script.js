//The text boxes
let firstNameInput = document.getElementById("firstNameInput");
let lastNameInput = document.getElementById("lastNameInput");
let languageInput = document.getElementById("languageInput");

//The output sections
let firstNameOutput = document.getElementById("firstNameOutput");
let lastNameOutput = document.getElementById("lastNameOutput");
let languageOutput = document.getElementById("languageOutput");

//The submit button
let submitButton = document.getElementById("submitButton");

//The function that will be called when the submit button is clicked
function displayStudentInfo() {
    let firstName = firstNameInput.value;
    let lastName = lastNameInput.value;
    let language = languageInput.value;

// Display the values in the output sections
    firstNameOutput.textContent = firstName;
    lastNameOutput.textContent = lastName;
    languageOutput.textContent = language;
}   

// Connext the function to the submit button
submitButton.addEventListener("click", displayStudentInfo);