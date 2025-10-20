
function getStudent(currentId) {

    let Student = { id: currentId };

    formInputs.forEach((formInput) => {
        let inputName = formInput.name,
            inputValue = formInput.value;

        Student[inputName] = inputValue;
    });

    return Student;
}

function showStudent(student) {
    tbody.innerHTML += `
        <tr data-student-id="${student.id}">
            <th scope="row">${student.id}</th>
            <td>${student.firstName}</td>
            <td>${student.lastName}</td>
            <td>${student.email}</td>
            <td>${student.age}</td>
            <td>${student.phone}</td>
            <td>
                <button class="btn btn-info text-light" onclick="setStudent(${student.id})">Edit</button>
                <button class="btn btn-danger text-light" onclick="deleteStudent(${student.id}, this)">Delete</button>
            </td>
        </tr>
    `;
}


function showAllStudents(currentStudent) {
    tbody.innerHTML = "";
    currentStudent.forEach((student) => {
        showStudent(student);
    })
}

function checkInput(input) {
    let inputName = input.name,
        inputValue = input.value.trim(),
        inputAlert = input.parentElement.nextElementSibling;

    let regexMap = {
        firstName: /^[a-zA-Z]{2,16}$/,
        lastName: /^[a-zA-Z]{2,16}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        age: /^[0-9]{1,3}$/,
        phone: /^[0-9]{10,15}$/
    };

    if (regexMap[inputName]) {
        if (inputValue === "") {
            inputAlert.textContent = "This Field Is Required";
            input.setAttribute("data-valid", false);
            inputAlert.classList.remove("d-none");
        } else if (!regexMap[inputName].test(inputValue)) {
            inputAlert.textContent = "Invalid " + inputName;
            input.setAttribute("data-valid", false);
            inputAlert.classList.remove("d-none");
        } else {
            input.setAttribute("data-valid", true);
            inputAlert.classList.add("d-none");
        }
    }
}

function updateLocalStorage() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("id", JSON.stringify(id));
}

function deleteStudent(studentId, that) {

    if (!confirm("Are you sure?")) {
        return 0;
    }

    students = students.filter((student) => { return student.id != studentId });

    updateLocalStorage();

    that.parentElement.parentElement.remove();
}

function setStudent(studentId) {

    resetForm();

    let student = students.filter((currentStudent) => { return currentStudent.id === studentId })[0];

    formInputs.forEach((formInput) => {
        formInput.value = student[formInput.name];
        formInput.dataset.valid = "true";
    })

    formEle.dataset.type = "edit";
    formButton.classList.replace("btn-success", "btn-info");
    formButton.textContent = "Edit";

    formEle.setAttribute("data-student-id", student.id)
}

function resetForm() {
    formEle.reset();
    formInputs.forEach(function (formInput) {
        formInput.dataset.valid = "false";
        formInput.parentElement.nextElementSibling.classList.add("d-none");
    });
}

function addStudent() {

    formEle.querySelector("input:focus")?.blur();

    for (let formInput of formInputs) {
        if (formInput.dataset.valid === "false") {
            return 0;
        }
    }

    let newStudent = getStudent(++id);

    students.push(newStudent);

    updateLocalStorage();

    showStudent(newStudent);

    resetForm();
}

function editStudent() {

    formEle.querySelector("input:focus")?.blur();

    for (let formInput of formInputs) {
        if (formInput.dataset.valid === "false") {
            return 0;
        }
    }

    let idOfEditStudent = +formEle.getAttribute("data-student-id");

    let updatedStudent = getStudent(idOfEditStudent);

    let indexOfEditStudent = students.findIndex((student) => { return student.id == idOfEditStudent; });

    students[indexOfEditStudent] = updatedStudent;

    updateLocalStorage();

    document.querySelector(`tr[data-student-id="${idOfEditStudent}"]`).innerHTML = `
        <th scope="row">${updatedStudent.id}</th>
            <td>${updatedStudent.firstName}</td>
            <td>${updatedStudent.lastName}</td>
            <td>${updatedStudent.email}</td>
            <td>${updatedStudent.age}</td>
            <td>${updatedStudent.phone}</td>
            <td>
                <button class="btn btn-info text-light" onclick="setStudent(${updatedStudent.id})">Edit</button>
                <button class="btn btn-danger text-light" onclick="deleteStudent(${updatedStudent.id}, this)">Delete</button>
            </td>
    `;

    resetForm();

}



