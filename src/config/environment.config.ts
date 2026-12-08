import dotenv from "dotenv";
dotenv.config();

export class EnvironmentConfig {
    public static getValue(name: string, defaultValue: string = ""): string {
        const value = process.env[name];
        if (value === undefined || value.trim() === "") {
            return defaultValue;
        }
        return value;
    }

    public static getNumber(name: string, defaultValue: number): number {
        const value = process.env[name];
        if (value === undefined || value.trim() === "") {
            return defaultValue;
        }
        const numberValue = Number(value);
        if (Number.isNaN(numberValue)) {
            throw new Error("Environment variable " + name + " must be a number.");
        }
        return numberValue;
    }
}