export async function becerileriGetir() {
    const cevap = await fetch("beceriler.json");
    return await cevap.json();
}

export function iyiBecerileriSec(veri, enAzSeviye) {
    return veri.filter((b) => b.seviye >= enAzSeviye);
}