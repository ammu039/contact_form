// Form Validation

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === "") {

        alert("Please fill all fields");

        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)) {

        alert("Please enter a valid email");

        return;
    }

    alert("Message Sent Successfully!");
});


// Dynamic To-Do List

function addTask() {

    let taskInput = document.getElementById("taskInput");

    let taskValue = taskInput.value;

    if(taskValue === "") {

        alert("Please enter a task");

        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${taskValue}
        <button class="delete-btn" onclick="removeTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

function removeTask(button) {

    button.parentElement.remove();
}