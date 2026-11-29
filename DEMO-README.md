# DEMO — Kedai Cetak Contoh (syarikat rekaan)

Semua fail dalam folder ini ialah DEMO untuk ujian AI Office. Tiada pelanggan sebenar, tiada harga sebenar.
Tiada apa-apa dihantar kepada pelanggan. Integrasi Invois Online dilangkau.

- `price-list.md` — senarai harga demo
- `staff/iman/quotation-50-tshirt-cotton.pdf` — quotation terkini (versi diluluskan, RM1,125)
- `demo-evidence/` — salinan setiap peringkat: draf asal RM1,250, selepas ditolak RM1,250, diluluskan RM1,125, dan tangkapan dashboard
- `approvals/` — permintaan kelulusan diskaun (satu ditolak, satu diluluskan)
- `tasks/` — tugasan yang Sara serahkan kepada Iman

## Jalankan di komputer anda

Fail tetapan yang bergantung pada komputer tidak disimpan dalam repo ini: `office.json` (dengan kunci office), `.claude/settings.json`, `staff/iman/.claude/settings.json` dan launcher. Pemasang AI Office menjananya semula tanpa mengubah fail demo.

Perlu: Node.js 18+ dan Claude Code (sudah log masuk).

1. Clone repo ini, contohnya ke `~/ai-office-demo-printing`.
2. Buat fail `answers.json` (tukar `folder` kepada laluan penuh clone anda):

   ```json
   {
     "company": "Kedai Cetak Contoh (DEMO)",
     "folder": "/Users/nama/ai-office-demo-printing",
     "pa": "Sara",
     "staff": [
       { "name": "Iman", "role": "Sales", "job": "Prepare quotations from price-list.md, follow up leads, take orders. Never send anything to customers without owner approval." }
     ],
     "invois": false
   }
   ```

3. Jalankan `npx --yes github:epool86/ai-office --answers answers.json`
4. Buka dashboard: `./start-office.sh` (Linux), `Start AI Office.command` (Mac) atau `Start AI Office.cmd` (Windows). Ia buka http://localhost:4747.

Sejarah chat dari ujian asal tidak disertakan. Keputusannya ada dalam `tasks/`, `approvals/` dan `demo-evidence/`.
