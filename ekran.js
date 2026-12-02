export function kartEkle(liste, metin) {
    const li = document.createElement("li");
    li.textContent = metin;
    liste.appendChild(li);
}
export function temizle(liste) {
    liste.innerHTML = "";
}