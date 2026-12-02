import { becerileriGetir, iyiBecerileriSec } from "./veri.js";
import { kartEkle, temizle } from "./ekran.js";
const buton = document.querySelector("#ekle-btn");
const liste = document.querySelector(".beceriler");
const input = document.querySelector("#beceri-input");

buton.addEventListener("click", function () {
    const metin = input.value.trim();

    if (metin === "") {
        return;
    }

    kartEkle(liste, metin);
    input.value = "";
});
const temizleButon = document.querySelector("#temizle-btn");

temizleButon.addEventListener("click", function () {
    temizle(liste);
});

async function baslat() {
    try {
        const veri = await becerileriGetir();
        const iyiler = iyiBecerileriSec(veri, 3);

        iyiler.forEach((b) => kartEkle(liste, `${b.ad} (seviye ${b.seviye})`));
    } catch (hata) {
        console.log("Veri yüklenemedi:", hata);
    }
}

baslat();