function solve() {
    const BASE_URL = "http://localhost:3030/jsonstore/bus/schedule/"
    const departBtnRef = document.getElementById("depart")
    const arriveBtnRef = document.getElementById("arrive")
    const ariaLableRef = document.querySelector("#info span")

    const stopsObj = {
        name: "",
        next: "depot",
    }


    async function depart() {
        try{
        const data = await fetch(BASE_URL + stopsObj.next);

        const result = await data.json();
        
        ariaLableRef.textContent = `Next stop ${result.name}`;
        stopsObj.name = result.name;
        stopsObj.next = result.next;

        console.log(stopsObj);
        
        arriveBtnRef.disabled = false;
        departBtnRef.disabled = true;
        } catch {
            ariaLableRef.textContent = `Error`;
            departBtnRef.disabled = true;
            arriveBtnRef.disabled = true;
        }
    }

    function arrive() {
        ariaLableRef.textContent = `Arriving at ${stopsObj.name}`;
       
        departBtnRef.disabled = false;
        arriveBtnRef.disabled = true;

    }

    return {
        depart,
        arrive
    };
}

let result = solve();