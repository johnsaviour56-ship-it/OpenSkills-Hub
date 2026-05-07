"use client";

import { jsPDF } from "jspdf";

type Props = {
  learnerName: string;
  courseName: string;
  completionDate: string;
};

export default function CertificateGenerator({
  learnerName,
  courseName,
  completionDate,
}: Props) {
  function generatePDF() {
    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

    // Background
    doc.setFillColor(248, 250, 252);
    doc.rect(0, 0, 297, 210, "F");

    // Border
    doc.setDrawColor(59, 130, 246);
    doc.setLineWidth(2);
    doc.rect(10, 10, 277, 190);

    // Title
    doc.setFontSize(32);
    doc.setTextColor(17, 24, 39);
    doc.text("Certificate of Completion", 148.5, 55, { align: "center" });

    // Subtitle
    doc.setFontSize(14);
    doc.setTextColor(107, 114, 128);
    doc.text("This is to certify that", 148.5, 80, { align: "center" });

    // Learner name
    doc.setFontSize(26);
    doc.setTextColor(37, 99, 235);
    doc.text(learnerName, 148.5, 100, { align: "center" });

    // Course info
    doc.setFontSize(14);
    doc.setTextColor(107, 114, 128);
    doc.text("has successfully completed", 148.5, 118, { align: "center" });

    doc.setFontSize(20);
    doc.setTextColor(17, 24, 39);
    doc.text(courseName, 148.5, 135, { align: "center" });

    // Date
    doc.setFontSize(12);
    doc.setTextColor(107, 114, 128);
    doc.text(`Completion Date: ${completionDate}`, 148.5, 158, { align: "center" });

    // Footer
    doc.setFontSize(10);
    doc.text("OpenSkills Hub — Open-source Skills Training Platform", 148.5, 185, { align: "center" });

    doc.save(`certificate-${learnerName.replace(/\s+/g, "-").toLowerCase()}.pdf`);
  }

  return (
    <button
      onClick={generatePDF}
      className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      Download Certificate (PDF)
    </button>
  );
}
