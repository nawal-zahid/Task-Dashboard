fetch("https://jsonplaceholder.typicode.com/todos")
    .then(response => response.json())
    .then(data => {

        console.log(data);

        // Total Tasks
        let totalTasks = document.getElementById("totalTasks");
        totalTasks.textContent = data.length;


        // Completed Tasks
        let completedTasks = document.getElementById("completedTasks");

        let completed = data.filter(task => task.completed === true);

        completedTasks.textContent = completed.length;


        // In Progress Tasks
        let progressTasks = document.getElementById("progressTasks");

        let progress = data.filter(task => task.completed === false);

        progressTasks.textContent = progress.length;


        // Recent Tasks
        let taskTable = document.getElementById("taskTable");

        data.slice(0, 5).forEach(task => {

            let row = document.createElement("tr");

            row.innerHTML = `
                <td>${task.title}</td>
                <td>${task.completed ? "Completed" : "In Progress"}</td>
                <td>${task.id}</td>
            `;

            taskTable.appendChild(row);
        });

    });