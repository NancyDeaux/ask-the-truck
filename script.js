// My proxy-key on Render. The address is NOT a secret. The key lives on Render, not here.
const proxyUrl = "https://proxy-key-on5b.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck() {
    if (questionBox.ariaValueMax.trim() === "") {
        statusText.textContent = "Please enter a question.";
        return;
    }

    answer.textContent = "";
    statusText.textContent = "Thinking...(the first question can take up to a minute while the server wakes up)";

    try {
        const response = await fetch(proxyUrl, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({message: questionBox.value })
        });
        const data = await response.json();
        console.log(data);

        if (!response.ok) {
            statusText.textContent = `Something went wrong: ${data.error}`;
            return;
        }

        statusText.textContent = "";
        answer.textContent = data.reply;
    } catch (error) {
        statusText.textContent = "Can't reach the proxy. Check the Render address, and try again in a minute.";
    }

    }
    askButton.addEventListener("click", askTruck);
