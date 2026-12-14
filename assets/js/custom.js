
// HTML elementų suradimas

let forma = document.getElementById("kontaktuForma");
let mygtukas = document.getElementById("siusti");


// 6. Mygtuko aktyvumo tikrinimas

function tikrintiForma() {
    let laukai = forma.querySelectorAll("input");
    let uzpildyta = true;

    for (let i = 0; i < laukai.length; i++) {
        if (laukai[i].value.trim() === "") {
            uzpildyta = false;
        }
    }

    mygtukas.disabled = !uzpildyta || !forma.checkValidity();
}

forma.addEventListener("input", tikrintiForma);
tikrintiForma();


// 4. Formos duomenų apdorojimas

forma.addEventListener("submit", function(event) {

    // Sustabdomas puslapio perkrovimas
    event.preventDefault();

    tikrintiForma();

    if (mygtukas.disabled) {
        return;
    }

    // Sukuriamas JavaScript objektas

    let duomenys = {
        vardas: document.getElementById("vardas").value,
        pavarde: document.getElementById("pavarde").value,
        email: document.getElementById("email").value,
        telefonas: document.getElementById("telefonas").value,
        adresas: document.getElementById("adresas").value,
        klausimas1: Number(document.getElementById("klausimas1").value),
        klausimas2: Number(document.getElementById("klausimas2").value),
        klausimas3: Number(document.getElementById("klausimas3").value)
    };

    // Objekto išvedimas naršyklės konsolėje

    console.log(duomenys);


    // Duomenų atvaizdavimas svetainėje

    document.getElementById("rezultatai").textContent =
        "Vardas: " + duomenys.vardas + "\n" +
        "Pavardė: " + duomenys.pavarde + "\n" +
        "El. paštas: " + duomenys.email + "\n" +
        "Tel. numeris: " + duomenys.telefonas + "\n" +
        "Adresas: " + duomenys.adresas + "\n" +
        "1 klausimas: " + duomenys.klausimas1 + "\n" +
        "2 klausimas: " + duomenys.klausimas2 + "\n" +
        "3 klausimas: " + duomenys.klausimas3;


    // 5. Vertinimų vidurkio apskaičiavimas

    let vidurkis = (
        duomenys.klausimas1 +
        duomenys.klausimas2 +
        duomenys.klausimas3
    ) / 3;


    // Vidurkio atvaizdavimas svetainėje

    document.getElementById("vidurkis").textContent =
        duomenys.vardas + " " +
        duomenys.pavarde + ": " +
        vidurkis.toFixed(2);

});
