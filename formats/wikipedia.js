const rowpregex = /&rowp\[([^\]]*)\]\(([^)]*)\)/g;
const enwpregex = /&enwp\[([^\]]*)\]\(([^)]*)\)/g;



for (const match of str.matchAll(rowpregex)) {
    fetch(`https://ro.wikipedia.org/api/rest_v1/page/summary/${match[2]}`)
    .then(r=>r.text())
    .then(text => {
        raspuns = JSON.parse(text);console.log(raspuns);
    })
}

for (const match of str.matchAll(enwpregex)) {
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${}`)
    .then(r=>r.text())
    .then(text => {
        raspuns = JSON.parse(text);console.log(raspuns);
    })
}

