const btn = document.getElementById("btn");

btn.addEventListener("click", async () => {

    const text = document.getElementById("input").value;
    //fem una peticio http al servidor {Express}
    //fetch() envia una request al backend
    const res = await fetch("/convert", {
        //Tipus de Peticio
        //Post = enviem dades al servidor
        method: "POST",
        //Capcaleres HTTP
        //Indiquem que estem enviant dades en format JSON
        headers: {
            "Content-Type": "application/json"
        },
        //Cos de la peticio (las dades que enviem)
        //Convertim l objecte Js a text JSON
        body: JSON.stringify({ data: text })
    });

    //El servidor respons amb JSON
    //Convertim la resposta a objecte JavaScript
    const json = await res.json();

    //Mostrem el resultat a la textarea de sortida
    document.getElementById("output").value = json.result;
})

const btnXMLtoJson = document.getElementById("btnXMLtoJson");
btnXMLtoJson.addEventListener("click", async () => {
    const text = document.getElementById("input").value;
    const res = await fetch("/convertXMLtoJson", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("output").value = json.result;
})

const btnJsonToXML = document.getElementById("btnJsonToXML");
btnJsonToXML.addEventListener("click", async () => {
    const text = document.getElementById("input").value;
    const res = await fetch("/convertJsonToXml", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ data: text })
    });

    const json = await res.json();
    document.getElementById("output").value = json.result;
})