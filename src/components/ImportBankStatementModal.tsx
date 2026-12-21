import React, { useState } from 'react';
import { Transaction, UnitType } from '../types';
import { UNITS_DATA } from '../data/seedData';
import { Upload, FileSpreadsheet, Download, Check, X, AlertCircle } from 'lucide-react';
import * as XLSX from 'xlsx';

interface ImportBankStatementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportTransactions: (newTransactions: Transaction[]) => void;
}

interface ParsedStatementRow {
  date: string;
  description: string;
  amount: number;
  sender: string;
  unit: UnitType;
  category: string;
}

export const ImportBankStatementModal: React.FC<ImportBankStatementModalProps> = ({
  isOpen,
  onClose,
  onImportTransactions
}) => {
  const [targetUnitFilter, setTargetUnitFilter] = useState<UnitType | 'auto'>('auto');
  const [parsedRows, setParsedRows] = useState<ParsedStatementRow[]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const downloadTemplate = () => {
    const templateData = [
      ['Tanggal (YYYY-MM-DD)', 'Uraian / Keterangan Mutasi', 'Nominal (Rp)', 'Pengirim / Sumber', 'Kategori Pemasukan'],
      ['2026-12-20', 'TRANSFER DARI H. ABDULLAH', '2500000', 'H. Abdullah', 'Infaq Shadaqah Harian'],
      ['2026-12-20', 'TRSF PENGIRIM: WALI MURID TK', '1500000', 'Wali Murid TK', 'SPP Bulanan Siswa TK'],
      ['2026-12-21', 'M-BANKING SETORAN SYAHRIYAH', '3500000', 'Wali Santri', 'SPP / Syahriyah Santri Mukim']
    ];
    const ws = XLSX.utils.aoa_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template Rekening Koran');
    XLSX.writeFile(wb, 'Template_Import_Rekening_Koran_AlBilad.xlsx');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setErrorMsg('');

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json<any>(ws, { header: 1 });

        const rows: ParsedStatementRow[] = [];
        for (let i = 1; i < data.length; i++) {
          const row = data[i];
          if (!row || row.length < 3) continue;
          const date = String(row[0] || new Date().toISOString().split('T')[0]).trim();
          const description = String(row[1] || 'Mutasi Rekening Koran').trim();
          const amount = Number(row[2]) || 0;
          const sender = String(row[3] || 'Bank / Mutasi').trim();
          
          const unit: UnitType = targetUnitFilter === 'auto' ? 'masjid' : targetUnitFilter;
          const category = String(row[4] || 'Infaq Shadaqah Harian').trim();

          if (amount > 0) {
            rows.push({ date, description, amount, sender, unit, category });
          }
        }

        if (rows.length === 0) {
          setErrorMsg('Tidak ditemukan data transaksi pemasukan yang valid dalam file Excel tersebut.');
        } else {
          setParsedRows(rows);
        }
      } catch (err) {
        console.error(err);
        setErrorMsg('Gagal membaca file Excel. Pastikan format sesuai template.');
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleConfirmImport = () => {
    if (parsedRows.length === 0) return;

    const finalRows = targetUnitFilter === 'auto' ? parsedRows : parsedRows.map(r => ({ ...r, unit: targetUnitFilter as UnitType }));

    const newTransactions: Transaction[] = finalRows.map((r, idx) => ({
      id: `TRX-RK-${Date.now()}-${idx}`,
      unit: r.unit,
      type: 'in',
      date: r.date.length === 10 ? r.date : new Date().toISOString().split('T')[0],
      amount: r.amount,
      category: r.category,
      description: r.description,
      donorOrRecipient: r.sender,
      paymentMethod: 'Transfer Bank',
      receiptNumber: `REC-RK-${Math.floor(1000 + Math.random() * 9000)}`
    }));

    onImportTransactions(newTransactions);
    setParsedRows([]);
    setFileName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
        <div className="bg-emerald-900 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-emerald-950 flex items-center justify-center font-bold">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold font-serif text-lg">Import Rekening Koran (Mutasi Kas Masuk)</h3>
              <p className="text-xs text-emerald-200">Unggah file Excel mutasi rekening bank dengan pilihan lembaga tujuan</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1 rounded-lg hover:bg-emerald-800 transition cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Unit Selector Option */}
          <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
              Pilihan Lembaga / Unit Tujuan Impor (Wajib Dipilih)
            </label>
            <select
              value={targetUnitFilter}
              onChange={(e) => setTargetUnitFilter(e.target.value as any)}
              className="w-full bg-white dark:bg-slate-800 border border-emerald-300 dark:border-emerald-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="auto">-- Pilih Lembaga Tujuan --</option>
              <option value="masjid">🕌 Masjid Al Bilad</option>
              <option value="tk">🎨 TK Islam Al Bilad</option>
              <option value="pesantren">📖 Pesantren Islam Al Bilad</option>
              <option value="yayasan">🏛️ Yayasan Pusat Al Bilad</option>
            </select>
          </div>

          {/* Template Download & Upload Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm">1. Unduh Template Excel</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Gunakan format template resmi agar data mutasi terbaca dengan akurat oleh sistem.</p>
              </div>
              <button
                onClick={downloadTemplate}
                className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded-xl text-xs shadow transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Template (.xlsx)</span>
              </button>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm">2. Unggah Berkas Rekening Koran</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Pilih file Excel (.xlsx / .xls) yang sudah diisi data mutasi.</p>
              </div>
              <label className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-4 py-2.5 rounded-xl text-xs shadow transition flex items-center justify-center space-x-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>{fileName ? fileName : 'Pilih File Excel...'}</span>
                <input type="file" accept=".xlsx, .xls, .csv" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>

          {targetUnitFilter === 'auto' && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 text-amber-800 dark:text-amber-300 text-xs">
              ⚠️ Mohon pilih Lembaga / Unit Tujuan terlebih dahulu sebelum mengunggah file.
            </div>
          )}

          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Preview Table */}
          {parsedRows.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-800 dark:text-white text-sm">Pratinjau Data Masuk ({parsedRows.length} Transaksi)</h4>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">Siap Diimpor</span>
              </div>
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-semibold">
                      <th className="py-3 px-3">Tanggal</th>
                      <th className="py-3 px-3">Unit / Lembaga</th>
                      <th className="py-3 px-3">Uraian Mutasi</th>
                      <th className="py-3 px-3">Sumber / Pengirim</th>
                      <th className="py-3 px-3 text-right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {parsedRows.map((r, idx) => {
                      const effectiveUnit = targetUnitFilter === 'auto' ? r.unit : targetUnitFilter;
                      const unitInfo = UNITS_DATA.find(u => u.id === effectiveUnit);
                      return (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-300">{r.date}</td>
                          <td className="py-2.5 px-3">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${unitInfo?.badgeColor}`}>
                              {unitInfo?.shortName}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{r.description}</td>
                          <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{r.sender}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(r.amount)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            Batal
          </button>
          <button
            onClick={handleConfirmImport}
            disabled={parsedRows.length === 0 || targetUnitFilter === 'auto'}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm shadow flex items-center space-x-2 transition ${
              parsedRows.length > 0 && targetUnitFilter !== 'auto'
                ? 'bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>Konfirmasi & Simpan {parsedRows.length} Transaksi</span>
          </button>
        </div>
      </div>
    </div>
  );
};
