const t = require(String.raw`/root/ai-office-demo-printing/.office/doc-tools`), path = require('path'), fs = require('fs');
const out = path.join(__dirname, 'quotation-50-tshirt-cotton.pdf');
const html = `<html><head><style>
@page { size: A4; margin: 18mm }
body { font-family: Arial, sans-serif; font-size: 12px; color: #222 }
h1 { color: #7C3AED; margin: 0 0 4px 0 }
.demo { color: #999; font-size: 10px }
table { width: 100%; border-collapse: collapse; margin-top: 16px }
th { background: #7C3AED; color: #fff; text-align: left; padding: 8px }
td { border-bottom: 1px solid #ddd; padding: 8px }
.r { text-align: right }
</style></head><body>
<h1>Kedai Cetak Contoh</h1><div class="demo">DEMO sahaja: syarikat rekaan, bukan harga sebenar</div>
<h2>QUOTATION</h2>
<p>Kepada: <b>Pelanggan</b><br>Tarikh: 29 November 2026</p>
<table>
<tr><th>Perkara</th><th class="r">Kuantiti</th><th class="r">Harga seunit (RM)</th><th class="r">Jumlah (RM)</th></tr>
<tr><td>T-shirt cotton, termasuk cetakan satu warna di bahagian depan sahaja</td><td class="r">50</td><td class="r">25.00</td><td class="r">1,250.00</td></tr>
<tr><td colspan="3" class="r">Jumlah kecil</td><td class="r">1,250.00</td></tr>
<tr><td colspan="3" class="r">Tolak: diskaun pukal 10%</td><td class="r">-125.00</td></tr>
<tr><td colspan="3" class="r"><b>Jumlah rasmi</b></td><td class="r"><b>1,125.00</b></td></tr>
<tr><td colspan="3" class="r">Penghantaran</td><td class="r">belum ditentukan</td></tr>
</table>
</body></html>`;
(async () => {
  await t.htmlToPdf(html, out);
  console.log('size', fs.statSync(out).size);
})();
