fetch('data/noticias.json')
    .then(res => res.json())
    .then(data => {
        const cont = document.getElementById('noticias-container');
        data.forEach(n => {
            const art = document.createElement('article');
            art.innerHTML = `<h4>${n.titulo}</h4><p>${n.resumen}</p><small>${n.fecha}</small>`;
            cont.appendChild(art);
        });
    });