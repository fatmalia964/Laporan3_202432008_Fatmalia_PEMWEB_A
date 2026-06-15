/* Fatmalia - 202432008 */

window.onload = function() {
    alert("Selamat datang di halaman Kalkulator Nilai Akhir Semester!");
};

function hitungNilaiAkhir(tugas, uts, uas) {
    return (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);
}

function tentukanGrade(nilai) {
    if (nilai >= 80) return 'A';
    if (nilai >= 70) return 'B';
    if (nilai >= 60) return 'C';
    if (nilai >= 50) return 'D';
    return 'E';
}

function validasiInput(nilai, nama) {
    if (nilai === "" || isNaN(nilai)) {
        return `Nilai ${nama} tidak boleh kosong!`;
    }
    const angka = parseFloat(nilai);
    if (angka < 0 || angka > 100) {
        return `Nilai ${nama} harus berada di dalam rentang rentang 0 - 100!`;
    }
    return null;
}

document.getElementById('btn-hitung').addEventListener('click', function() {
    const rawTugas = document.getElementById('input-tugas').value;
    const rawUts = document.getElementById('input-uts').value;
    const rawUas = document.getElementById('input-uas').value;

    console.log("=== Log Mentah Input ===");
    console.log("Tugas:", rawTugas, "| UTS:", rawUts, "| UAS:", rawUas);

    const errorEl = document.getElementById('error-message');
    const resultEl = document.getElementById('result-container');

    errorEl.classList.add('hidden');
    resultEl.classList.add('hidden');

    let errorPesan = validasiInput(rawTugas, "Tugas") || 
                     validasiInput(rawUts, "UTS") || 
                     validasiInput(rawUas, "UAS");

    if (errorPesan) {
        errorEl.textContent = errorPesan;
        errorEl.classList.remove('hidden');
        return; 
    }

    const nTugas = parseFloat(rawTugas);
    const nUts = parseFloat(rawUts);
    const nUas = parseFloat(rawUas);

    const nilaiAkhir = hitungNilaiAkhir(nTugas, nUts, nUas);
    const grade = tentukanGrade(nilaiAkhir);

    console.log("=== Log Hasil Akhir ===");
    console.log("Nilai Akhir:", nilaiAkhir.toFixed(2), "| Grade:", grade);

    document.getElementById('output-nilai').textContent = `Nilai Akhir Anda: ${nilaiAkhir.toFixed(2)}`;
    document.getElementById('output-grade').textContent = `Grade: ${grade}`;

    resultEl.className = "result-box"; 
    resultEl.classList.add(`grade-${grade}`);
    resultEl.classList.remove('hidden');
});