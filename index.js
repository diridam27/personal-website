const corpus = document.getElementById('corpus');         //divul principal în care se află conținutul unei postări
const langButton = document.getElementById('langButton'); //butonul de schibmat limba
const stil = document.getElementById('stil');

const delay = ms => new Promise(res => setTimeout(res, ms));
const sidechicks = document.getElementById('side'); //sidebad
let postName = "404"; //în cazul în care nu se primește, din ceva motiv, numele postării, dă fallback la 404

const romans = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]; //cifrele romane în ordine
const checkromans = ["VIII", "VII", "VI", "IV", "XII", "IX", "XI", "III", "II", "I", "V", "X"]; //cifrele romane în ordinea în care ar trebui verificate pentru a nu înlocui, de exemplu, VII cu 5II

const locumtenens = {
    "&&list":"{}[]()*<>#\\",
    "{":"oa",
    "}":"ca",
    "[":"od",
    "]":"cd",
    "(":"op",
    ")":"cp",
    "*":"as",
    "<":"lt",
    ">":"gt",
    "#":"dz",
    "\\":"bs"
}

let elatie = {
    "duminică": {
        "simbol":"☉",
        "culoare":"#7d7d7d"
    },
    "luni": {
        "simbol":"☾",
        "culoare":"#ffcf00"
    },
    "marți": {
        "simbol":"♂",
        "culoare":"#3040dd"
    },
    "miercuri": {
        "simbol":"☿",
        "culoare":"#80ddff"
    },
    "joi": {
        "simbol":"♃",
        "culoare":"#7010ff"
    },
    "vineri": {
        "simbol":"♀",
        "culoare":"#50cc50"
    },
    "sâmbătă": {
        "simbol": "♄",
        "culoare":"#7d7d7d"
    },
}

let hatnote = {
    "tags":[],
    "date":"",
    "chapeau":""
}

//Transformă data din format 31XII26 în 31-12-2026
function getDate(datein)
{
    for(let i = 0; i <= 12; i++)
    {
        datein = datein.replace(checkromans[i], `-${romans.indexOf(checkromans[i])}-`)
    }
    return `${datein.slice(0, datein.length - 2)}20${datein.slice(datein.length - 2)}`
}

function cuprins()
{
}

async function discord()
{
    navigator.clipboard.writeText('diridam27');
    document.getElementById('imaginediscord').src = "ass/copied.png";
    document.getElementById('butondiscord').innerHTML = "copiat!";
    await delay(500);
    document.getElementById('imaginediscord').src = "ass/discordicon.png";
    document.getElementById('butondiscord').innerHTML = "discord";
}

//nu mai am idee de unde am copiat cacatul ăsta, dar ceva trebuie să facă
function getParameterByName(name, url) {
      if (!url) url = window.location.href;
      name = name.replace(/[\[\]]/g, '\\$&');
      var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
          results = regex.exec(url);
      if (!results) return null;
      if (!results[2]) return '';
      return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

//          **    *     ~~    `
let open = [true, true, true, true]
let randuri = ["gol"] // array-ul în care conținutul dintr-o postare va fi despărțită în rânduri
let ul = false; //buffer folosit pentru a face liste neordonate (bulleturi)

let romanian = [];    //randuri, dar doar româna
let english = [];     //randuri, dar doar engleza
let switched = true; //booleană în care verificăm dacă am trecut deja la cealaltă limbă. După parse, o refolosim ca să schimbăm între limbi din buton.

let ziuadeazi;   //data de azi în format Date()
let ziulica;     //data postării în format Date()
let papiotaData; //data scrisă în format 31XII09
let culori;      //culori luate din culori.json

// ia toate tagurile definite într-un fișier json. Avem "en", "ro" și "color"
window.onload = function() {
    fetch("./tags.json")
    .then(r=>r.text())
    .then(tagsText => {
        tags = JSON.parse(tagsText);
        console.log(tags);
    })
    fetch("./culori.json")
    .then(r=>r.text())
    .then(tagsText => {
        culori = JSON.parse(tagsText);
        console.log(tags);
    })
    postName = getParameterByName('p', window.location.href);
    fetch(`https://raw.githubusercontent.com/diridam27/postari/refs/heads/main/${postName}.txt`)
    //fetch("test.txt")
    .then(r=>r.text())
    .then(text => {
        randuri = text.split("\n");
        papiotaData = randuri[0].split(" ")[0]
        parse();
    })
};

//luăm cuprinsul dintr-un fișier care se generează automat când postez (stdout-ul unui „ls”)
fetch(`https://raw.githubusercontent.com/diridam27/postari/refs/heads/main/cuprins`)
.then(r=>r.text())
.then(text => {
    cuprins = text.replaceAll(".txt", "").split("\n");
    cuprinde();
})

// tagurile existente
let tag = ["sds","yt","test","tumblr","reddit","discord","pm","favs"]

//afișează cuprinsul în sidebar
function cuprinde()
{
    for(let i = 0; i <= cuprins.length - 1; i++)
    {
        sidechicks.innerHTML = sidechicks.innerHTML + `<a href="/?p=${cuprins[i]}">${cuprins[i]}</a><hr>`;
    }
}
//transformă data data din fișier în element html cu timestamp relativ și absolut
function getTimestamp(ataData)
{
    if(Math.floor(Math.round((ziulica - ziuadeazi) / (1000 * 60 * 60 * 24)) * -1 / 30)/12 >= 1)
    {
        hatnote.date = `<b><span style="color:${elatie[ziulica.toLocaleDateString("ro-RO", { weekday: "long" })].culoare}"> <span style="font-size: 4vh">${elatie[ziulica.toLocaleDateString("ro-RO", { weekday: "long" })].simbol}</span>${ataData}</span> - ${switched ? `${Math.floor(Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1 / 30)/12)} ${Math.floor(Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1 / 30)/12) > 1? "years ago" : "year ago"}` : `Acum ${Math.floor(Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1 / 30)/12)} ${Math.floor(Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1 / 30)/12) > 1? "ani" : "an"}`}</b>`
    } else if(Math.floor(Math.round((ziulica - ziuadeazi) / (1000 * 60 * 60 * 24)) * -1 / 30) >= 1) {
        hatnote.date = `<b><span style="color:${elatie[ziulica.toLocaleDateString("ro-RO", { weekday: "long" })].culoare}"> <span style="font-size: 4vh">${elatie[ziulica.toLocaleDateString("ro-RO", { weekday: "long" })].simbol}</span>${ataData}</span> - Acum ${Math.floor(Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1 / 30))} ${Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1 / 30) > 1? "luni" : "lună"}</b>`
    } else {
        hatnote.date = `<b><span style="color:${elatie[ziulica.toLocaleDateString("ro-RO", { weekday: "long" })].culoare}"> <span style="font-size: 4vh">${elatie[ziulica.toLocaleDateString("ro-RO", { weekday: "long" })].simbol}</span>${ataData}</span> - ${switched ? "" : "Acum"} ${Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1)} ${switched ? (Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1)   > 1 ?"days ago" : "day ago") : (Math.floor(Math.round((ziulica - new Date()) / (1000 * 60 * 60 * 24)) * -1) ? "zile" : "zi")}</b>`
    }
}

// parser de markdown
async function parse()
{
    hatnote.chapeau = randuri[0].includes(" chap ") ? randuri[0].split(" chap ")[1] : " ";
    ziuadeazi = new Date();
    ziulica = new Date(
        getDate(randuri[0].split(" ")[0]).split("-")[2],
        getDate(randuri[0].split(" ")[0]).split("-")[1],
        getDate(randuri[0].split(" ")[0]).split("-")[0]
    )
    
    hatnote.tags = randuri[0].split(" ")[1].split("}}{{")
    for(let i = 0; i < hatnote.tags.length; i++)
    {
        hatnote.tags[i] = hatnote.tags[i].replace("{{", "");
        hatnote.tags[i] = hatnote.tags[i].replace("}}", "");
    }
    
    randuri = randuri.slice(1);
    for(let i = 0; i < locumtenens["&&list"].length; i++)
    {
        console.log("PULAMARE")
        for(let j = 0; j < randuri.length; j++)
        {
            randuri[j] = randuri[j].replaceAll(`&${locumtenens["&&list"][i]}`, `&&${locumtenens[locumtenens["&&list"][i]]}`);
        }
    }
    corpus.innerHTML = "Se procesează textul";
    for(let i = 0; i < randuri.length; i++)
    {
        //asks de tumblr
        randuri[i] = randuri[i].replace("<anon>", "<div style=\"background-color:#333; border-left: 5px solid white; border-radius:10wh\"><b style=\"font-family:serif\">Un utilizator anonim a întrebat:</b>");
        randuri[i] = randuri[i].replace("</anon>", "</div>")
        //bullet-uri
        if(randuri[i].startsWith("* "))
        {
            randuri[i] = "<li>" + randuri[i].slice(2) + "</li>";
            if(ul)
            {
                randuri.splice(i - 1, 0, "<ul>")
            }
        }
        if(!randuri[i].startsWith("* ") && ul)
        {
            ul = false;
            randuri.splice(i + 1, 0, "</ul>")
        }
        //bold
        while(randuri[i].includes("**"))
        {
            randuri[i] = randuri[i].replace(
                "**", 
                open[0] ? "<b>" : "</b>"
            );
            open[0] = !open[0];
        }
        //italic
        while(randuri[i].includes("*"))
        {
            randuri[i] = randuri[i].replace(
                "*", 
                open[1] ? "<i>" : "</i>"
            );
            open[1] = !open[1];
        }
        //strike
        while(randuri[i].includes("~~"))
        {
            randuri[i] = randuri[i].replace(
                "~~",
                open[2] ? "<s>" : "</s>"
            );
            open[2] = !open[2];
        }
        //monospace
        console.log("backtick");
        while(randuri[i].includes("`"))
        {
            randuri[i] = randuri[i].replace(
                "`", 
                open[3] ? "<span style=\"font-family:monospace;background-color:#444;border-radius:2px;border: 2px solid #444\">" : "</span>"
            );
            open[3] = !open[3];
        }
        //header
        if(randuri[i].startsWith("# "))
        {
            randuri[i] = "<h1>" + randuri[i].slice(2) + "</h1>";
        }
        if(randuri[i].startsWith("> "))
        {
            randuri[i] = '<span style="color:#aaff10">>' + randuri[i].slice(2) + "</span>";
        }
        //tags
        /*for(let j = 0; j < tag.length; j++)
        {
            randuri[i] = randuri[i].replace(`${tag[j]}`, `<p style="font-size:1vh; padding: 1vh; width:max-content; background-color:${tags[tag[j]].color}; border: 1px solid white">${tags[tag[j]].en}</p>`);
        }*/ 
        //Wikipedia
        await wikipedia(i);
        //hyperlink
        if(randuri[i].startsWith("![") && randuri[i].includes("](") && randuri[i][randuri[i].length - 1] == ")")
        {
            randuri[i] = "<a href=\"" + randuri[i].split("](")[1].split("]")[0].split(")")[0] + "\"><img class=\"embedimage\" src=\"" + randuri[i].split("](")[1].split("]")[0].split(")")[0] + "\" alt=\"" + randuri[i].split("](")[0].split("![")[1] + "\"></a>";
        }
        while
        (
                                                                               // unu [doi](trei) patru
               randuri[i].split("[").length > 1                                // unu, doi](trei) patru (2 > 1)
            && randuri[i].split("[")[1].split(")").length > 1                  // doi](trei, patru (2 > 1)
            && randuri[i].split("[")[1].split(")")[0].split("](").length > 1   // doi, trei (2 > 1)
            && randuri[i].split("[")[1].split(")")[0].includes("](")           // doi](trei (are "](")
        )
        {
            console.log("hyperlink")
            randuri[i] = `${randuri[i].split("[")[0]} <a href=${randuri[i].split("[")[1].split(")")[0].split("](")[1]}>${randuri[i].split("[")[1].split(")")[0].split("](")[0]}</a> ${randuri[i].split("[")[1].split(")")[1]}`;
        }
    }
    for(let i = 0; i < locumtenens["&&list"].length; i++)
    {
        for(let j = 0; j < randuri.length; j++)
        {
            randuri[j] = randuri[j].replaceAll(`&&${locumtenens[locumtenens["&&list"][i]]}`, locumtenens["&&list"][i]);
        }
    }
    //ro/en
    if(randuri.join("").replace("<ro>", "").includes("</ro><en>"))
    {
        for(let i = 0; i <= randuri.length; i++)
        {
            if(randuri[i] == "<ro>" || randuri[i] == "<en>")
            {
                switched = !switched;
            }
            switched ? romanian.push(randuri[i]) : english.push(randuri[i]);
        }
        
        corpus.innerHTML = romanian.join("<br>");
    }
    else
    {
        langButton.innerHTML = "";
        corpus.innerHTML = randuri.join("<br>");
    }

    langg();
}
//schimb limba afișată în corpus
function langg()
{
    switched = !switched;
    getTimestamp(papiotaData);
    if(randuri.join("").replace("<ro>", "").includes("</ro><en>"))
    {
        console.log(`<div id="chapeau">${hatnote.chapeau}</div><br>${hatnote.date}<br>${romanian.join("<br>")}`)
        corpus.innerHTML = switched ?
         `<div id="chapeau">${hatnote.chapeau}</div><br>${hatnote.date}<br><button onclick="langg()" id="langButton">[EN]</button> <a href="https://raw.githubusercontent.com/diridam27/postari/refs/heads/main/${postName}.txt">[vezi sursă]</a><br>${romanian.join("<br>")}` :
         `<div id="chapeau">${hatnote.chapeau}</div><br>${hatnote.date}<br><button onclick="langg()" id="langButton">[EN]</button> <a href="https://raw.githubusercontent.com/diridam27/postari/refs/heads/main/${postName}.txt">[vezi sursă]</a><br>${english.join("<br>")}`;
    }
    else
    {
        corpus.innerHTML = `<div id="chapeau">${hatnote.chapeau}</div><br>${hatnote.date}<br><button onclick="langg()" id="langButton">[EN]</button> <a href="https://raw.githubusercontent.com/diridam27/postari/refs/heads/main/${postName}.txt">[vezi sursă]</a><br>${randuri.join("<br>")}`;
    }
}

async function wikipedia(index)
{
    for (const match of randuri[index].matchAll(/&rowp\[([^\]]*)\]\(([^)]*)\)/g)) {
                await fetch(`https://ro.wikipedia.org/api/rest_v1/page/summary/${match[2]}`)
                .then(r=>r.text())
                .then(text => {
                    raspuns = JSON.parse(text);console.log(raspuns);
                    randuri[index] = randuri[index].replace(/&rowp\[([^\]]*)\]\(([^)]*)\)/, `<span><img src="wikicon.png" alt=""></span><a id="${match[2]}-link" href="https://ro.wikipedia.org/wiki/${match[2]}")">${match[1]}</a><div style="display:none; padding:13px; position:absolute; background-color:black; border: 2px solid white" id="${match[2]}-tooltip"><h1>${raspuns.title}</h1><p>${raspuns.extract}</p></div>`);
                    stil.innerHTML = stil.innerHTML + `#${match[2]}-link:hover + #${match[2]}-tooltip, #${match[2]}-tooltip:hover {display:block !important}`
                    console.log(match[2])
                })
            }
}