
// HTML elementų suradimas


if (document.getElementById("kontaktuForma")) {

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

}


// ========================================
// 12 LAB. KOMPETENCIJŲ PAŽANGOS MODULIS
// ========================================

if (document.getElementById("kompetencijos")) {

    // Įgūdžių masyvas, sudarytas iš objektų

    let igudziai = [
        {pavadinimas: "Python", busena: "Atlikta", xp: 60},
        {pavadinimas: "MATLAB", busena: "Atlikta", xp: 40},
        {pavadinimas: "SQL", busena: "Mokomasi", xp: 50},
        {pavadinimas: "PyTorch", busena: "Mokomasi", xp: 70},
        {pavadinimas: "Scikit-learn", busena: "Mokomasi", xp: 45},
        {pavadinimas: "TensorFlow / Keras", busena: "Planuojama", xp: 60},
        {pavadinimas: "DI agentų kūrimas", busena: "Planuojama", xp: 75}
    ];

    let demoRezimas = false;

let pradinesBusenos = [];

for (let i = 0; i < igudziai.length; i++) {
    pradinesBusenos[i] = igudziai[i].busena;
}
    // ========================================
    // 1 FUNKCIJA: ĮGŪDŽIŲ KORTELIŲ ATVAIZDAVIMAS
    // ========================================

    function rodytiIgudzius() {

        // Išvalomi visi trys stulpeliai

        document.getElementById("planuojama").innerHTML = "";
        document.getElementById("mokomasi").innerHTML = "";
        document.getElementById("atlikta").innerHTML = "";


        // Pereinama per visus masyvo įgūdžius

        for (let i = 0; i < igudziai.length; i++) {

            let igudis = igudziai[i];

            // Dinamiškai sukuriama kortelė

            let kortele = document.createElement("div");

            kortele.className = "igudzio-kortele";

            kortele.innerHTML = `
                <h4>${igudis.pavadinimas}</h4>
                <p>${igudis.xp} XP</p>

                <select aria-label="Įgūdžio būsena">
                    <option value="Planuojama">Planuojama</option>
                    <option value="Mokomasi">Mokomasi</option>
                    <option value="Atlikta">Atlikta</option>
                </select>
            `;


            // Nustatoma dabartinė įgūdžio būsena

            let pasirinkimas = kortele.querySelector("select");

            pasirinkimas.value = igudis.busena;
            pasirinkimas.hidden = !demoRezimas;

            // Stebimas būsenos pakeitimas

            pasirinkimas.addEventListener("change", function () {

                igudziai[i].busena = pasirinkimas.value;

    issaugotiDuomenis();

    rodytiIgudzius();
    atnaujintiProgresa();

            });


            // Kortelė įdedama į tinkamą kategoriją

            if (igudis.busena === "Planuojama") {

                document.getElementById("planuojama").appendChild(kortele);

            } else if (igudis.busena === "Mokomasi") {

                document.getElementById("mokomasi").appendChild(kortele);

            } else {

                document.getElementById("atlikta").appendChild(kortele);

            }

        }

        function uzkrautiDuomenis() {

    let duomenys = localStorage.getItem("kompetencijos");

    if (duomenys !== null) {

        igudziai = JSON.parse(duomenys);

        demoRezimas = true;

        document.getElementById("demo-mygtukas").textContent =
            "Baigti demonstraciją";

        document.getElementById("modulio-rezimas").textContent =
            "Demonstracinis režimas – vietiniai duomenys";

    }

    function keistiRezima() {

    demoRezimas = !demoRezimas;

    if (demoRezimas === true) {

        document.getElementById("demo-mygtukas").textContent =
            "Baigti demonstraciją";

        document.getElementById("modulio-rezimas").textContent =
            "Demonstracinis režimas – vietiniai duomenys";

        issaugotiDuomenis();

    } else {

        for (let i = 0; i < igudziai.length; i++) {
            igudziai[i].busena = pradinesBusenos[i];
        }

        localStorage.removeItem("kompetencijos");

        document.getElementById("demo-mygtukas").textContent =
            "Išbandyti modulį";

        document.getElementById("modulio-rezimas").textContent =
            "Kompetencijų peržiūra";
    }

    rodytiIgudzius();
    atnaujintiProgresa();

}
}

    }


    // ========================================
    // 2 FUNKCIJA: XP IR PROGRESO SKAIČIAVIMAS
    // ========================================

    function atnaujintiProgresa() {

        let bendrasXP = 0;
        let atlikta = 0;


        // Skaičiuojami tik atlikti įgūdžiai

        for (let i = 0; i < igudziai.length; i++) {

            if (igudziai[i].busena === "Atlikta") {

                bendrasXP = bendrasXP + igudziai[i].xp;

                atlikta++;

            }

        }


        // Lygio, rango ir progreso nustatymas

        let lygis;
        let rangas;
        let progresas;
        let kitasLygis;


        if (bendrasXP < 50) {

            lygis = 1;
            rangas = "Pradedantysis";
            progresas = bendrasXP / 50 * 100;
            kitasLygis = 50;

        } else if (bendrasXP < 150) {

            lygis = 2;
            rangas = "Praktikantas";
            progresas = (bendrasXP - 50) / 100 * 100;
            kitasLygis = 150;

        } else if (bendrasXP < 300) {

            lygis = 3;
            rangas = "Specialistas";
            progresas = (bendrasXP - 150) / 150 * 100;
            kitasLygis = 300;

        } else {

            lygis = 4;
            rangas = "Profesionalas";
            progresas = 100;

        }


        // XP, lygio ir rango atvaizdavimas

        document.getElementById("xp").textContent = bendrasXP;

        document.getElementById("lygis").textContent = lygis;

        document.getElementById("rangas").textContent = rangas;


        // Progreso juostos atnaujinimas

        document.getElementById("xp-uzpildymas").style.width =
            progresas + "%";

        document.getElementById("xp-progresas").setAttribute(
            "aria-valuenow", Math.round(progresas)
        );


        // Progreso tekstas

        if (lygis === 4) {

            document.getElementById("progreso-tekstas").textContent =
                "Pasiektas maksimalus lygis – 100%";

        } else {

            document.getElementById("progreso-tekstas").textContent =
                "Iki kito lygio: " + (kitasLygis - bendrasXP) +
                " XP | Progresas: " + Math.round(progresas) + "%";

        }


        // Įgūdžių statistikos atnaujinimas

        let procentai = atlikta / igudziai.length * 100;

        document.getElementById("visi-igudziai").textContent =
            igudziai.length;

        document.getElementById("atlikti-igudziai").textContent =
            atlikta;

        document.getElementById("atlikta-procentais").textContent =
            Math.round(procentai) + "%";


        // Atnaujinama vartotojo ikonėlė

        atnaujintiAvatara(lygis);

    }


    // ========================================
    // 3 FUNKCIJA: PERSONAŽO ATNAUJINIMAS
    // ========================================

    function atnaujintiAvatara(lygis) {

        let avataras = document.getElementById("avataras");

        if (lygis === 1) {

            avataras.src = "assets/img/level1.svg";

        } else if (lygis === 2) {

            avataras.src = "assets/img/level2.svg";

        } else if (lygis === 3) {

            avataras.src = "assets/img/level3.svg";

        } else {

            avataras.src = "assets/img/level4.svg";

        }

        avataras.alt = "Vartotojo personažas – " + lygis + " lygis";

    }


    // ========================================
    // PRADINIS FUNKCIJŲ PALEIDIMAS
    // ========================================

    rodytiIgudzius();
    atnaujintiProgresa();

}
