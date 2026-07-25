import React, { useEffect, useState, useRef } from 'react';
import { Complaint } from '../types';
import { X, Download, Printer, Shield, CheckCircle2, QrCode } from 'lucide-react';
import QRCode from 'qrcode';
import { jsPDF } from 'jspdf';

interface ReceiptPDFModalProps {
  complaint: Complaint;
  onClose: () => void;
}

export const ReceiptPDFModal: React.FC<ReceiptPDFModalProps> = ({
  complaint,
  onClose,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const printRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Generate QR Code data URL containing official receipt verification link
    const qrText = `https://prajamitra.gov.in/verify?id=${complaint.id}&date=${complaint.createdAt}`;
    QRCode.toDataURL(qrText, { width: 160, margin: 1 }, (err, url) => {
      if (!err && url) {
        setQrDataUrl(url);
      }
    });
  }, [complaint]);

  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Header Band
    doc.setFillColor(0, 86, 179); // #0056B3
    doc.rect(0, 0, 210, 30, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('PrajaMitra - Official Grievance Receipt', 15, 18);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Government of Andhra Pradesh / India - Public Redressal System', 15, 25);

    // Complaint ID Card
    doc.setFillColor(245, 247, 250);
    doc.rect(15, 38, 180, 25, 'F');
    doc.setDrawColor(200, 200, 200);
    doc.rect(15, 38, 180, 25, 'S');

    doc.setTextColor(10, 37, 64);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Complaint ID: ${complaint.id}`, 20, 50);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Status: ${complaint.status}`, 20, 57);
    doc.text(`Priority: ${complaint.priority}`, 110, 57);

    // Details Table
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    let y = 72;

    const addRow = (label: string, value: string) => {
      doc.setFont('helvetica', 'bold');
      doc.text(label, 15, y);
      doc.setFont('helvetica', 'normal');
      doc.text(value.slice(0, 70), 60, y);
      y += 8;
    };

    addRow('Citizen Name:', complaint.citizenName || 'Anonymous');
    addRow('Phone Number:', complaint.phone || 'Hidden');
    addRow('Sector / Category:', complaint.category);
    addRow('Department:', complaint.department);
    addRow('Issue Location:', complaint.issueLocation);
    addRow('Registration Date:', new Date(complaint.createdAt).toLocaleString());

    y += 5;
    doc.setDrawColor(220, 220, 220);
    doc.line(15, y, 195, y);
    y += 10;

    doc.setFont('helvetica', 'bold');
    doc.text('Complaint Title:', 15, y);
    doc.setFont('helvetica', 'normal');
    doc.text(complaint.title, 15, y + 6);
    y += 16;

    doc.setFont('helvetica', 'bold');
    doc.text('Description:', 15, y);
    doc.setFont('helvetica', 'normal');
    const splitDesc = doc.splitTextToSize(complaint.description, 180);
    doc.text(splitDesc, 15, y + 6);
    y += splitDesc.length * 6 + 10;

    // QR Code
    if (qrDataUrl) {
      doc.addImage(qrDataUrl, 'PNG', 15, y, 35, 35);
      doc.setFontSize(8);
      doc.text('Scan QR Code to Verify Receipt', 15, y + 38);
    }

    // Official Seal
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Digital Government Stamp', 120, y + 10);
    doc.setFont('helvetica', 'normal');
    doc.text('PrajaMitra Redressal Cell', 120, y + 16);
    doc.text('Authorized Copy - Valid without Physical Signature', 120, y + 22);

    doc.save(`PrajaMitra_Receipt_${complaint.id}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-xl w-full border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden relative">
        {/* Modal Top Bar */}
        <div className="p-4 bg-[#0056B3] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-300" />
            <span className="font-extrabold text-sm">Official Complaint Receipt Preview</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Receipt Canvas */}
        <div ref={printRef} className="p-6 space-y-6 text-xs text-slate-800 dark:text-slate-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-4">
            <div>
              <p className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">
                Government of Andhra Pradesh / India
              </p>
              <h2 className="text-xl font-black text-[#0A2540] dark:text-white">
                PrajaMitra Grievance Receipt
              </h2>
            </div>

            {qrDataUrl && (
              <img src={qrDataUrl} alt="QR Code" className="w-16 h-16 rounded-lg border border-slate-300" />
            )}
          </div>

          {/* Receipt Info Grid */}
          <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-200 dark:border-slate-600 grid grid-cols-2 gap-3 font-medium">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Complaint ID</span>
              <span className="text-base font-extrabold text-[#0056B3] dark:text-blue-400">{complaint.id}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Registration Date</span>
              <span className="font-bold">{new Date(complaint.createdAt).toLocaleDateString()}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Category & Sector</span>
              <span className="font-bold">{complaint.category}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Department</span>
              <span className="font-bold">{complaint.department}</span>
            </div>
          </div>

          {/* Issue Summary */}
          <div className="space-y-1">
            <p className="font-extrabold text-slate-900 dark:text-white">{complaint.title}</p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-700/30 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
              {complaint.description}
            </p>
          </div>

          <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 font-bold text-[11px] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#28A745]" />
            <span>Official digital record logged in PrajaMitra Central Repository.</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            Close
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-6 py-2.5 bg-[#0056B3] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
};
