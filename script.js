// Update Name
    const updateBtn = document.getElementById("updateBtn");

    updateBtn.addEventListener("click", () => {
        const input = document.getElementById("inputName").value;

        if (input === "") {
            alert("Please enter a name");
        } else {
            document.getElementById("name").textContent = input;
        }
    });

    // Random Hobby
    const hobbies = ["Reading", "Coding", "Travelling", "Music", "Dancing", "Writing"];

    document.getElementById("hobbyBtn").addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * hobbies.length);

    document.getElementById("hobby").innerHTML =
        `<span class="hobby-badge">✨ ${hobbies[randomIndex]}</span>`;
    });

    // Profile Views (Closure)
    function createCounter() {
        let count = 0;

        return function () {
            count++;
            document.getElementById("views").textContent = "Views: " + count;
        };
    }

    const counter = createCounter();

    document.getElementById("viewBtn").addEventListener("click", () => {
        counter();
    });