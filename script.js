function start() {
  document.getElementById("start").style.display = "none";
  document.getElementById("main").style.display = "block";

  let textDiv = document.getElementById("text");

  // First line typing
  typeText(
    "Kabhi kabhi na… koi ek insaan bina reason itna important ho jata hai ki samajh nahi aata kyun 🙂",
    textDiv,
    50,
    () => {

      setTimeout(() => {

        // Part 1 (normal typing)
        typeText(
          "<br><br>Aur ",
          textDiv,
          50,
          () => {

            // Part 2 (Lipi Madam highlight - direct)
            textDiv.innerHTML += "<span class='highlight'>Lipi Madam</span>";

            // Part 3 (remaining typing)
            typeText(
              "… pata nahi kab, par aap mere liye waise hi ban gayi 🙂",
              textDiv,
              50,
              () => {
                document.getElementById("final").style.opacity = 1;
              },
              false
            );

          },
          false
        );

      }, 1200);

    }
  );
}



function typeText(text, element, speed, callback, clear = true) {
  let i = 0;

  if (clear) element.innerHTML = "";

  function typing() {
    if (i < text.length) {

      // 🔥 agar tag start ho (<), to pura tag ek saath add karo
      if (text[i] === "<") {
        let tag = "";
        while (i < text.length && text[i] !== ">") {
          tag += text[i];
          i++;
        }
        tag += ">";
        element.innerHTML += tag;
        i++;
      } else {
        element.innerHTML += text.charAt(i);
        i++;
      }

      setTimeout(typing, speed);

    } else if (callback) callback();
  }

  typing();
}

function showReveal() {
  //   document.body.classList.add("dim");

  // 🔘 button flash effect
  let btn = document.querySelector(".revealBtn");
  if (btn) {
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 400);
  }

  // 📳 vibration (mobile pe)
  if (navigator.vibrate) {
    navigator.vibrate(100);
  }

  // 👇 baaki tera existing code niche chalega
  let reveal = document.getElementById("reveal");
  let name = document.getElementById("nameReveal");

  reveal.style.display = "block";
  reveal.innerHTML = "";

  typeText("...wo ladki hamesha se aap hi thi ❤️", reveal, 70, () => {

    // 💖 line 1
    typeText(
      "<br><br><span class='finalLine'>I REALLY LIKE YOU LIPI MADAM 🩵🧿</span>",
      reveal,
      70,
      () => {

        // ✨ line 2 (alag + delay)
        setTimeout(() => {
          reveal.innerHTML += "<br><br><span class='futureLine'>Aur sach bolun… shayad isi liye aap wo reason ban gayi hai jiski wajah se main apne future ko itna seriously lene laga hoon 💖</span>",
            reveal,


            name.style.display = "block";
          name.innerHTML = "";

          typeText("— Ayush ❤️", name, 80, () => {
            document.getElementById("buttons").style.display = "block";
          });


        }, 500);

      },
      false
    );

  });

}
  // 😏 No button dodge
  function moveNo() {
    const btn = document.querySelector(".no");
    btn.style.position = "fixed";
    btn.style.left = Math.random() * 80 + "vw";
    btn.style.top = Math.random() * 80 + "vh";
  }

  // 💖 Yes click
  function yesClicked() {
    document.body.innerHTML = "<h1 style='color:pink'>YESSSSS THANKKK YOUUUU !!!! ☺️</h1>";
  }



window.onload = function () {

  // ❤️ hearts
  setInterval(() => {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-10px";
    heart.style.fontSize = "20px";
    heart.style.animation = "fall 5s linear";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }, 400);
  setInterval(() => {
    const p=this.document.createElement("div");
    p.className="particle";
    p.style.left= Math.random() * 100 +"vw";
    this.document.body.appendChild(p)
    this.setTimeout(() => p.remove(),10000);
  },200);

};

