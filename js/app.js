function removeDuplicates(data, keyFields){

    const seen = new Set();

    return data.filter(item => {

        const key = keyFields
            .map(field => item[field])
            .join("|");

        if(!key.trim()) return false;

        if(seen.has(key)) return false;

        seen.add(key);

        return true;
    });
}

const cleanedStatus =
    removeDuplicates(statusCodes, ["major","minor"]);

const cleanedMenu =
    removeDuplicates(menuNavigation, ["display"]);

function renderStatus(data){

    const tbody =
        document.querySelector("#statusTable tbody");

    const cards =
        document.getElementById("statusCards");

    tbody.innerHTML = "";
    cards.innerHTML = "";

    data.forEach(item => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.major}</td>
            <td>${item.minor}</td>
            <td>${item.description}</td>
        `;

        tbody.appendChild(row);

        cards.innerHTML += `
            <div class="card">
                <div class="card-row">
                    <span class="label">Major:</span>
                    ${item.major}
                </div>

                <div class="card-row">
                    <span class="label">Minor:</span>
                    ${item.minor}
                </div>

                <div class="card-row">
                    <span class="label">Description:</span>
                    ${item.description}
                </div>
            </div>
        `;
    });
}

function renderMenu(data){

    const tbody =
        document.querySelector("#menuTable tbody");

    const cards =
        document.getElementById("menuCards");

    tbody.innerHTML = "";
    cards.innerHTML = "";

    data.forEach(item => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.display}</td>
            <td>${item.description}</td>
        `;

        tbody.appendChild(row);

        cards.innerHTML += `
            <div class="card">
                <div class="card-row">
                    <span class="label">Display:</span>
                    ${item.display}
                </div>

                <div class="card-row">
                    <span class="label">Description:</span>
                    ${item.description}
                </div>
            </div>
        `;
    });
}

function filterTables(term){

    term = term.toLowerCase();

    const filteredStatus =
        cleanedStatus.filter(item =>
            JSON.stringify(item)
                .toLowerCase()
                .includes(term)
        );

    const filteredMenu =
        cleanedMenu.filter(item =>
            JSON.stringify(item)
                .toLowerCase()
                .includes(term)
        );

    renderStatus(filteredStatus);
    renderMenu(filteredMenu);
}

document
.getElementById("searchInput")
.addEventListener("input", e => {

    filterTables(e.target.value);
});

renderStatus(cleanedStatus);
renderMenu(cleanedMenu);