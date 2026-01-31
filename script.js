function moveNo() {
  const noBtn = document.querySelector(".no");

  const x = Math.random() * 250 - 125;
  const y = Math.random() * 120 - 60;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function yesClick() {
  const card = document.getElementById("card");

  card.innerHTML = `
    <img src="after.gif" alt="love animation" class="love-gif">
    <h2>I knew it 😍</h2>
  `;
}
