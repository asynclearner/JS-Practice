const alltabs = document.querySelectorAll(".tabs");
const heading = document.querySelector(".h2");

const contents = [
  "Content 1",
  "Content 2",
  "Content 3",
  "Content 4"
];


alltabs.forEach((tab, index) => {
    tab.addEventListener("click", () =>{
        alltabs.forEach((t) => {
            t.classList.remove("active");
        });

        tab.classList.add("active");

        heading.textContent = contents[index];
    });
});