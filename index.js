const userPrompt = document.getElementById("userPrompt");
const chatHistory = JSON.parse(localStorage.getItem("chatHistory")) || [];
const result = document.getElementById("result");
let isSending = false;
let showMessage = true

if (!chatHistory || chatHistory.length === 0) {
  startChat();
} else {
  displayChatHistory();
}

async function startChat() {
  const message = "Давай сыграем в акинатора, ты задаешь вопросы, я отвечаю.";
  showMessage = false
  await sendPrompt(message);
}


async function sendPrompt(message) {
  if (isSending) {
    return;
  } else {
    isSending = true;
  }

  const content = message || userPrompt.value;
  userPrompt.value = "";

    addUserContent(content)

  const response = await fetch("http://localhost:3000/message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, chatHistory }),
  });

  const data = await response.json();
  const wayToBotResponse = data.text.message.content[0].text;

  addBotContent(wayToBotResponse);
  localStorage.setItem("chatHistory", JSON.stringify(chatHistory));

  isSending = false;
}

 function restartGame() {
  localStorage.removeItem("chatHistory");
  result.innerHTML = ""
  startChat() 
}

function addUserContent(content) {
  updateLocalStorage("user", content);
  if (showMessage) {
  createChatBlock(content);
  }
   showMessage = true

}

function addBotContent(content) {
  updateLocalStorage("assistant", content);
  createChatBlock(content);
}

function updateLocalStorage(role, content) {
  chatHistory.push({
    role,
    content,
  });
}

function displayChatHistory() {
  chatHistory.forEach((msg) => {
    createChatBlock(msg.content);
  });
}

function createChatBlock(msg) {
  const p = document.createElement("p");
  p.textContent = msg;
  result.appendChild(p);
}
