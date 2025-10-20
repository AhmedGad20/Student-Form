let formEle = document.querySelector("form"),
    formInputs = formEle.querySelectorAll("input"),
    id = 0,
    students = [],
    tbody = document.querySelector("tbody"),
    validInput = [],
    formButton = formEle.querySelector("button"),
    searchInput = document.getElementById("#Filtration Input");

(function () {

    if (localStorage.getItem("students") == null) {
        localStorage.setItem("students", JSON.stringify(students));
    } else {
        students = JSON.parse(localStorage.getItem("students"));
    }

    if (localStorage.getItem("id") == null) {
        localStorage.setItem("id", id);
    } else {
        id = +localStorage.getItem("id");
    }

    showAllStudents(students);

})

formEle.addEventListener("submit", function (e) {
    e.preventDefault();

    if (formEle.dataset.type == "add") {
        addStudent();
    } else if (formEle.dataset.type == "edit") {
        editStudent();
    }

});

for (let formInput of formInputs) {
    formInput.addEventListener("blur", function () {
        checkInput(formInput);
    })
}

searchInput.addEventListener("keydown", function () {
    let valueOfSearch = searchInput.value.toLowerCase();

    let filteredStudents = students.filter(function (student){
        return student.id.toString().includes(valueOfSearch) ||
               student.firstName.toLowerCase().includes(valueOfSearch) ||
               student.lastName.toLowerCase().includes(valueOfSearch) ||
               student.email.toLowerCase().includes(valueOfSearch) ||
               student.age.toLowerCase().includes(valueOfSearch) ||
               student.phone.toLowerCase().includes(valueOfSearch);
    });

    showAllStudents(filteredStudents);
    
});

