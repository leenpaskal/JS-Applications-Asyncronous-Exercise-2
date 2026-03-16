async function lockedProfile() {
    const BASE_URL = `http://localhost:3030/jsonstore/advanced/profiles`

    let main = document.getElementById("main")
    let template = main.querySelector(".profile");
    template.remove();
    
    const res = await fetch(BASE_URL);
    const data = await res.json();

    let users = Object.values(data);

    users.forEach((u, i) => {
        
        const card = template.cloneNode(true);
        console.log(card);
        console.log(u);
        
        const lockRadio = card.querySelector('input[type="radio"][value="lock"]');
        const unlockRadio = card.querySelector('input[type="radio"][value="unlock"]');
        lockRadio.name = `user${i + 1}Locked`;
        unlockRadio.name = `user${i + 1}Locked`;

        const cardName = card.querySelector('input[type="text"]');
        cardName.name = `user${i + 1}Username`
        cardName.value = u.username;

        const cardEmail = card.querySelector('input[type="email"]');
        cardEmail.name = `user${i + 1}Email`
        cardEmail.value = u.email;

        const cardAge = card.querySelector('input[type="number"]');
        cardAge.name = `user${i + 1}Age`
        cardAge.value = u.age;

        const hiddenDiv = card.querySelector('div.user1Username');
        hiddenDiv.style.display = 'none';

        const btn = card.querySelector('button');
        btn.textContent = 'Show more';

        btn.addEventListener('click', () => {
      
            if (!unlockRadio.checked) {
                return; 
            }

            const isHidden = hiddenDiv.style.display === 'none';

            if (isHidden) {
                hiddenDiv.style.display = 'block';
                btn.textContent = 'Hide it';
            } else {
                hiddenDiv.style.display = 'none';
                btn.textContent = 'Show more';
            }
        });

        main.appendChild(card);
    })
}