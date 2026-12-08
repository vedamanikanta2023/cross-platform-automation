import fs from "fs";
import path from "path";
import * as XLSX from "xlsx";

export class ExcelReader {
    static getValueByHeader(fileName: string, sheetName: string, headerName: string, excelRowNumber: number): any {
        const filePath = path.resolve(process.cwd(), fileName);
        if (!fs.existsSync(filePath)) {
            throw new Error("Excel file not found: " + filePath);
        }

        const workbook = XLSX.readFile(filePath);
        const worksheet = workbook.Sheets[sheetName];
        if (worksheet === undefined) {
            throw new Error("Worksheet not found: " + sheetName);
        }

        const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: "" }) as any[][];
        const headerRow = rows[0];
        if (headerRow === undefined) {
            throw new Error("Excel worksheet is empty.");
        }

        let columnIndex = -1;
        for (let index = 0; index < headerRow.length; index++) {
            if (String(headerRow[index]).trim() === headerName) {
                columnIndex = index;
                break;
            }
        }

        if (columnIndex === -1) {
            throw new Error("Column header not found: " + headerName);
        }
        if (excelRowNumber < 2) {
            throw new Error("Excel data row number must be 2 or greater; row 1 contains headers.");
        }

        const selectedRow = rows[excelRowNumber - 1];
        if (selectedRow === undefined) {
            throw new Error("Excel row not found: " + excelRowNumber);
        }
        return selectedRow[columnIndex];
    }
}