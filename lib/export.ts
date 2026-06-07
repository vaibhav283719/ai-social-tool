import Papa from "papaparse";
import * as XLSX from "xlsx";

export function convertRecordsToCsv(records: Record<string, unknown>[]): string {
  return Papa.unparse(records);
}

export function convertRecordsToExcelBase64(records: Record<string, unknown>[]): string {
  const ws = XLSX.utils.json_to_sheet(records);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Export");
  const buffer = XLSX.write(wb, { bookType: "xlsx", type: "buffer" });
  return Buffer.from(buffer).toString("base64");
}
