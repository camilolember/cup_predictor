// Datos semilla de ejemplo (puedes cambiarlos por los grupos reales oficiales)
const worldCupData = {
    "Grupo A": ["México", "Sudáfrica", "Corea del Sur", "República Checa"],
    "Grupo B": ["Canadá", "Bosnia y Herzegovina", "Qatar", "Suiza"],
    "Grupo C": ["Brasil", "Marruecos", "Haití", "Escocia"],
    "Grupo D": ["Estados Unidos", "Paraguay", "Australia", "Turquía"],
    "Grupo E": ["Alemania", "Curazao", "Costa de Marfil", "Ecuador"],
    "Grupo F": ["Países Bajos", "Japón", "Suecia", "Túnez"],
    "Grupo G": ["Bélgica", "Egipto", "Irán", "Nueva Zelanda"],
    "Grupo H": ["España", "Cabo Verde", "Arabia Saudita", "Uruguay"],
    "Grupo I": ["Francia", "Senegal", "Irak", "Noruega"],
    "Grupo J": ["Argentina", "Argelia", "Austria", "Jordania"],
    "Grupo K": ["Portugal", "RD Congo", "Uzbekistán", "Colombia"],
    "Grupo L": ["Inglaterra", "Croacia", "Ghana", "Panamá"]

  
    // Añade de la D a la L para completar los 12 grupos
};

function initApp() {
    const grid = document.getElementById('groups-grid');
    for (const [groupName, teams] of Object.entries(worldCupData)) {
        let groupHTML = `<div class="group-card"><h3>${groupName}</h3>`;
        teams.forEach((team, index) => {
            groupHTML += `
                <div class="team-row">
                    <span>${team}</span>
                    <input type="number" min="0" placeholder="Pts" id="pts-${groupName}-${index}" value="${[9,6,3,0][index]}">
                </div>`;
        });
        groupHTML += `</div>`;
        grid.innerHTML += groupHTML;
    }
}

function processGroups() {
    let qualifiedTeams = [];

    // Lógica simplificada: toma los 2 primeros de cada grupo basados en tus inputs
    for (const [groupName, teams] of Object.entries(worldCupData)) {
        let sortedGroup = teams.map((team, index) => {
            return {
                name: team,
                pts: parseInt(document.getElementById(`pts-${groupName}-${index}`).value) || 0
            };
        }).sort((a, b) => b.pts - a.pts);

        // Clasifican 1º y 2º directos
        qualifiedTeams.push(sortedGroup[0].name);
        qualifiedTeams.push(sortedGroup[1].name);
    }

    // Para simplificar la demo, el sistema te muestra la lista de los cruzados en el bracket
    displayBracket(qualifiedTeams);
}

function displayBracket(teams) {
    const bracketSection = document.getElementById('bracket-section');
    const container = document.getElementById('bracket-container');
    container.innerHTML = "";
    bracketSection.classList.remove('hidden');

    // Empareja los clasificados en llaves de eliminación directa
    for (let i = 0; i < teams.length; i += 2) {
        if(teams[i+1]) {
            container.innerHTML += `
                <div class="group-card" style="width: 300px;">
                    <button style="margin:2px; width:100%;" onclick="alert('Avanza ${teams[i]}')">${teams[i]}</button>
                    <p style="margin:2px;">vs</p>
                    <button style="margin:2px; width:100%;" onclick="alert('Avanza ${teams[i+1]}')">${teams[i+1]}</button>
                </div>`;
        }
    }
    window.scrollTo({ top: bracketSection.offsetTop, behavior: 'smooth' });
}

// Iniciar al cargar
window.onload = initApp;
