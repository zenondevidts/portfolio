const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://endoflife.date/api/v1/products/debian")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        // alleen de eerste vier versies uit de lijst
        const versies = data.result.releases.slice(0, 4);

        // toestand leeg: het antwoord is er, maar de lijst is leeg
        if (versies.length === 0) {
            melding.textContent = "Er zijn geen versies van Debian gevonden. Kom later nog eens terug.";
            return;
        }

        melding.textContent = "";

        for (const versie of versies) {
            const kaartje = sjabloon.content.cloneNode(true);

            kaartje.querySelector('[data-veld="naam"]').textContent = versie.label;
            kaartje.querySelector('[data-veld="laatste"]').textContent = versie.latest.name;

            const ondersteuning = kaartje.querySelector('[data-veld="ondersteuning"]');
            if (versie.isEol) {
                ondersteuning.textContent = "Deze versie krijgt geen updates meer sinds " + versie.eolFrom + ".";
            } else {
                ondersteuning.textContent = "Deze versie krijgt nog updates tot " + versie.eolFrom + ".";
            }

            lijst.append(kaartje);
        }
    })
    .catch(fout => {
        // toestand fout: een zin voor de bezoeker, de technische fout in de console
        melding.textContent = "De versies van Debian konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });
