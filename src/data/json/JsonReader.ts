import fs from "fs";
import path from "path";

export class JsonReader {
    static readFile(fileName: string): any {
        const filePath = path.resolve(process.cwd(), fileName);
        if (!fs.existsSync(filePath)) {
            throw new Error("JSON file not found: " + filePath);
        }
        const content = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(content);
    }

    static getValue(data: any, propertyPath: string): any {
        const parts = propertyPath.replace(/\[(\d+)\]/g, ".$1").split(".");
        let currentValue = data;

        for (let index = 0; index < parts.length; index++) {
            const propertyName = parts[index];

            if (currentValue === undefined || currentValue === null) {
                throw new Error("Cannot find JSON path: " + propertyPath);
            }
            if (!(propertyName in Object(currentValue))) {
                throw new Error("JSON property not found: " + propertyName);
            }
            currentValue = currentValue[propertyName];
        }
        return currentValue;
    }
}