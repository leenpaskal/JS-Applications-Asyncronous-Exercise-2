async function solution() {

    const mainSection = document.getElementById("main");
    const template = mainSection.querySelector(".accordion");
    template.remove();
    const BASE_URI = `http://localhost:3030/jsonstore/advanced/articles/list/`
    const data = await fetch(BASE_URI);
    const res = await data.json();

    res.forEach(el => {

        const card = template.cloneNode(true);
        const buttonRef = card.querySelector(".button");
        buttonRef.addEventListener("click", onClick);
        const hiddenDiv = card.querySelector(".extra");

        const heading = card.querySelector(".head span");
        heading.textContent = el.title;

        buttonRef.id = el._id;

        async function onClick(event){
            const NEW_URI = 'http://localhost:3030/jsonstore/advanced/articles/details/'
            const button = event.target;
            const id = button.id;
            const parent = button.parentElement.parentElement;
            const parag = parent.querySelector("p");

            const data = await fetch(NEW_URI + id)
            const res = await data.json();

            if(buttonRef.textContent === "More"){
                buttonRef.textContent = "Less"
                hiddenDiv.style.display = "block"
                parag.textContent = res.content
            } else if (buttonRef.textContent === "Less"){
                buttonRef.textContent = "More"
                hiddenDiv.style.display = "none"
            }
        }
        mainSection.appendChild(card);
    });
}

solution()