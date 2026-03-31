function checkAdmin() {
    let pass = prompt("Enter Admin Password:");
    if(pass === "1234") {
        return true;
    } else {
        alert("Wrong password");
        return false;
    }
}

/* EDUCATION SAVE */
function saveEducation() {
    let text = document.getElementById("eduInput").value;
    localStorage.setItem("education", text);
    alert("Saved!");
}

/* LOAD EDUCATION */
function loadEducation() {
    let text = localStorage.getItem("education");
    if(text) document.getElementById("eduText").innerText = text;
}

/* UPLOAD PROJECT */
function uploadProject(type) {
    let file = document.getElementById("file").files[0];
    let title = document.getElementById("title").value;

    let data = {
        url: URL.createObjectURL(file),
        title: title,
        type: file.type
    };

    let list = JSON.parse(localStorage.getItem(type)) || [];
    list.push(data);
    localStorage.setItem(type, JSON.stringify(list));

    alert("Uploaded!");
}

/* LOAD PROJECTS */
function loadProjects() {
    let videos = JSON.parse(localStorage.getItem("videos")) || [];
    let images = JSON.parse(localStorage.getItem("images")) || [];

    let vBox = document.getElementById("videoProjects");
    let iBox = document.getElementById("imageProjects");

    videos.forEach(v => {
        let card = document.createElement("div");
        card.className = "card";

        let vid = document.createElement("video");
        vid.src = v.url;
        vid.controls = true;

        let t = document.createElement("p");
        t.innerText = v.title;

        card.appendChild(vid);
        card.appendChild(t);
        vBox.appendChild(card);
    });

    images.forEach(i => {
        let card = document.createElement("div");
        card.className = "card";

        let img = document.createElement("img");
        img.src = i.url;

        let t = document.createElement("p");
        t.innerText = i.title;

        card.appendChild(img);
        card.appendChild(t);
        iBox.appendChild(card);
    });
}