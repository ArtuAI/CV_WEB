// =====================================================
// 11 LAB. KONTAKTŲ FORMA
// =====================================================

// Kontaktų formos kodas vykdomas tik puslapyje, kuriame ji yra.
if (document.getElementById("kontaktuForma")) {
    let forma = document.getElementById("kontaktuForma");
    let mygtukas = document.getElementById("siusti");

    function tikrintiForma() {
        let laukai = forma.querySelectorAll("input[required]:not([type='radio'])");
        let uzpildyta = true;

        for (let i = 0; i < laukai.length; i++) {
            if (laukai[i].value.trim() === "") {
                uzpildyta = false;
            }
        }

        mygtukas.disabled = !uzpildyta || !forma.checkValidity();
    }

    // Tinka skaitiniams laukams ir radio mygtukams.
    function gautiVertinima(id) {
        let laukas = document.getElementById(id);
        if (laukas && laukas.type !== "radio") {
            return Number(laukas.value);
        }
        let pasirinktas = forma.querySelector('input[name="' + id + '"]:checked');
        return pasirinktas ? Number(pasirinktas.value) : 0;
    }

    forma.addEventListener("input", tikrintiForma);
    forma.addEventListener("change", tikrintiForma);
    tikrintiForma();

    forma.addEventListener("submit", function (event) {
        event.preventDefault();
        tikrintiForma();

        if (mygtukas.disabled) {
            return;
        }

        let duomenys = {
            vardas: document.getElementById("vardas").value.trim(),
            pavarde: document.getElementById("pavarde").value.trim(),
            email: document.getElementById("email").value.trim(),
            telefonas: document.getElementById("telefonas").value.trim(),
            adresas: document.getElementById("adresas").value.trim(),
            klausimas1: gautiVertinima("klausimas1"),
            klausimas2: gautiVertinima("klausimas2"),
            klausimas3: gautiVertinima("klausimas3")
        };

        console.log(duomenys);

        document.getElementById("rezultatai").textContent =
            "Vardas: " + duomenys.vardas + "\n" +
            "Pavardė: " + duomenys.pavarde + "\n" +
            "El. paštas: " + duomenys.email + "\n" +
            "Tel. numeris: " + duomenys.telefonas + "\n" +
            "Adresas: " + duomenys.adresas + "\n" +
            "1 klausimas: " + duomenys.klausimas1 + "\n" +
            "2 klausimas: " + duomenys.klausimas2 + "\n" +
            "3 klausimas: " + duomenys.klausimas3;

        let vidurkis = (duomenys.klausimas1 + duomenys.klausimas2 +
            duomenys.klausimas3) / 3;

        document.getElementById("vidurkis").textContent =
            duomenys.vardas + " " + duomenys.pavarde + ": " + vidurkis.toFixed(2);
    });
}

// =====================================================
// 12 LAB. KOMPETENCIJŲ PAŽANGOS MODULIS
// =====================================================

if (document.getElementById("kompetencijos")) {
    // Pradinės, viešai rodomos kompetencijos (iš viso 400 XP).
    let igudziai = [
        {pavadinimas: "Python", busena: "Atlikta", xp: 60},
        {pavadinimas: "MATLAB", busena: "Atlikta", xp: 40},
        {pavadinimas: "SQL", busena: "Mokomasi", xp: 50},
        {pavadinimas: "PyTorch", busena: "Mokomasi", xp: 70},
        {pavadinimas: "Scikit-learn", busena: "Mokomasi", xp: 45},
        {pavadinimas: "TensorFlow / Keras", busena: "Planuojama", xp: 60},
        {pavadinimas: "DI agentų kūrimas", busena: "Planuojama", xp: 75}
    ];

    let busenos = ["Planuojama", "Mokomasi", "Atlikta"];
    let pradinesBusenos = [];
    let demoRezimas = false;
    let saugyklosRaktas = "CV_WEB_kompetencijos_v1";
    let demoMygtukas = document.getElementById("demo-mygtukas");

    for (let i = 0; i < igudziai.length; i++) {
        pradinesBusenos[i] = igudziai[i].busena;
    }

    // 1. Dinaminis kortelių generavimas ir būsenų keitimas.
    function rodytiIgudzius() {
        document.getElementById("planuojama").textContent = "";
        document.getElementById("mokomasi").textContent = "";
        document.getElementById("atlikta").textContent = "";

        for (let i = 0; i < igudziai.length; i++) {
            let igudis = igudziai[i];
            let kortele = document.createElement("div");
            kortele.className = "igudzio-kortele";

            let pavadinimas = document.createElement("h4");
            pavadinimas.textContent = igudis.pavadinimas;
            kortele.appendChild(pavadinimas);

            let xpTekstas = document.createElement("p");
            xpTekstas.textContent = igudis.xp + " XP";
            kortele.appendChild(xpTekstas);

            // Pasirinkimai matomi tik demonstraciniame režime.
            let pasirinkimas = document.createElement("select");
            pasirinkimas.setAttribute("aria-label", igudis.pavadinimas + " – būsena");

            for (let j = 0; j < busenos.length; j++) {
                let parinktis = document.createElement("option");
                parinktis.value = busenos[j];
                parinktis.textContent = busenos[j];
                pasirinkimas.appendChild(parinktis);
            }

            pasirinkimas.value = igudis.busena;
            pasirinkimas.hidden = !demoRezimas;
            pasirinkimas.disabled = !demoRezimas;
            kortele.appendChild(pasirinkimas);

            pasirinkimas.addEventListener("change", function () {
                if (!demoRezimas) {
                    return;
                }
                igudziai[i].busena = pasirinkimas.value;
                issaugotiDuomenis();
                rodytiIgudzius();
                atnaujintiProgresa();
            });

            if (igudis.busena === "Planuojama") {
                document.getElementById("planuojama").appendChild(kortele);
            } else if (igudis.busena === "Mokomasi") {
                document.getElementById("mokomasi").appendChild(kortele);
            } else {
                document.getElementById("atlikta").appendChild(kortele);
            }
        }
    }

    // 2. XP, lygių, rangų, progreso ir statistikos perskaičiavimas.
    function atnaujintiProgresa() {
        let bendrasXP = 0;
        let atlikta = 0;

        // Kiekvieną kartą skaičiuojama iš naujo, todėl XP gali ir mažėti.
        for (let i = 0; i < igudziai.length; i++) {
            if (igudziai[i].busena === "Atlikta") {
                bendrasXP += igudziai[i].xp;
                atlikta++;
            }
        }

        let lygis, rangas, progresas, kitasLygis;

        if (bendrasXP < 50) {
            lygis = 1;
            rangas = "Pradedantysis";
            progresas = bendrasXP / 50 * 100;
            kitasLygis = 50;
        } else if (bendrasXP < 150) {
            lygis = 2;
            rangas = "Praktikantas";
            progresas = (bendrasXP - 50) / (150 - 50) * 100;
            kitasLygis = 150;
        } else if (bendrasXP < 300) {
            lygis = 3;
            rangas = "Specialistas";
            progresas = (bendrasXP - 150) / (300 - 150) * 100;
            kitasLygis = 300;
        } else {
            lygis = 4;
            rangas = "Profesionalas";
            progresas = 100;
        }

        document.getElementById("xp").textContent = bendrasXP;
        document.getElementById("lygis").textContent = lygis;
        document.getElementById("rangas").textContent = rangas;
        document.getElementById("xp-uzpildymas").style.width = progresas + "%";
        document.getElementById("xp-progresas").setAttribute("aria-valuenow", Math.round(progresas));

        if (lygis === 4) {
            document.getElementById("progreso-tekstas").textContent = "Maksimalus lygis · 100 %";
        } else {
            document.getElementById("progreso-tekstas").textContent =
                "Iki kito lygio: " + (kitasLygis - bendrasXP) + " XP · " + Math.round(progresas) + " %";
        }

        document.getElementById("visi-igudziai").textContent = igudziai.length;
        document.getElementById("atlikti-igudziai").textContent = atlikta;
        document.getElementById("atlikta-procentais").textContent =
            Math.round(atlikta / igudziai.length * 100) + "%";

        atnaujintiAvatara(lygis);
        atnaujintiPasiekimus(atlikta, lygis);
    }

    // 3. Personažo versija pagal esamą lygį.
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

    // 4. Papildoma užduotis: išsaugomos tik demonstracinės būsenos.
    function issaugotiDuomenis() {
        if (!demoRezimas) {
            return;
        }
        let issaugotosBusenos = [];
        for (let i = 0; i < igudziai.length; i++) {
            issaugotosBusenos[i] = igudziai[i].busena;
        }
        try {
            localStorage.setItem(saugyklosRaktas, JSON.stringify(issaugotosBusenos));
        } catch (klaida) {
            console.warn("Naršyklės saugykla nepasiekiama.");
        }
    }

    // 5. Atkūrimas perkrovus puslapį.
    function uzkrautiDuomenis() {
        try {
            let duomenys = localStorage.getItem(saugyklosRaktas);
            if (duomenys === null) {
                return;
            }
            let issaugotosBusenos = JSON.parse(duomenys);
            // Netinkami ar pasenę duomenys nekeičiami į kompetencijų masyvą.
            if (!Array.isArray(issaugotosBusenos) || issaugotosBusenos.length !== igudziai.length) {
                return;
            }
            for (let i = 0; i < issaugotosBusenos.length; i++) {
                if (!busenos.includes(issaugotosBusenos[i])) {
                    return;
                }
            }
            for (let i = 0; i < igudziai.length; i++) {
                igudziai[i].busena = issaugotosBusenos[i];
            }
            demoRezimas = true;
        } catch (klaida) {
            console.warn("Nepavyko atkurti demonstracijos duomenų.");
        }
    }

    // 6. Peržiūros ir demonstracinio režimo tekstai.
    function atnaujintiRezima() {
        if (demoRezimas) {
            demoMygtukas.textContent = "Baigti demonstraciją";
            document.getElementById("modulio-rezimas").textContent =
                "Demonstracija · pakeitimai tik jūsų naršyklėje";
        } else {
            demoMygtukas.textContent = "Išbandyti modulį";
            document.getElementById("modulio-rezimas").textContent = "Kompetencijų peržiūra";
        }
        demoMygtukas.setAttribute("aria-pressed", String(demoRezimas));
    }

    // 7. Baigus demonstraciją, atkuriamos viešos pradinės būsenos.
    function keistiRezima() {
        demoRezimas = !demoRezimas;
        if (demoRezimas) {
            issaugotiDuomenis();
        } else {
            for (let i = 0; i < igudziai.length; i++) {
                igudziai[i].busena = pradinesBusenos[i];
            }
            try {
                localStorage.removeItem(saugyklosRaktas);
            } catch (klaida) {
                console.warn("Nepavyko išvalyti naršyklės saugyklos.");
            }
        }
        atnaujintiRezima();
        rodytiIgudzius();
        atnaujintiProgresa();
    }

    // 8. Papildoma užduotis: pasiekimų sąlygos.
    function atnaujintiPasiekimus(atlikta, lygis) {
        nustatytiPasiekima("atradejas", atlikta >= 1);
        nustatytiPasiekima("meistras", atlikta >= 4);
        nustatytiPasiekima("ekspertas", lygis === 4);
    }

    // 9. Pasiekimai gali būti ir atrakinami, ir vėl užrakinami.
    function nustatytiPasiekima(id, salyga) {
        let pasiekimas = document.getElementById(id);
        let busena = pasiekimas.querySelector(".pasiekimo-busena");
        if (salyga) {
            pasiekimas.classList.add("atrakinta");
            busena.textContent = "Atrakinta";
        } else {
            pasiekimas.classList.remove("atrakinta");
            busena.textContent = "Neatrakinta";
        }
    }

    // Pradinis paleidimas (funkcijos yra tame pačiame, o ne viena kitoje bloke).
    demoMygtukas.addEventListener("click", keistiRezima);
    uzkrautiDuomenis();
    atnaujintiRezima();
    rodytiIgudzius();
    atnaujintiProgresa();
}
