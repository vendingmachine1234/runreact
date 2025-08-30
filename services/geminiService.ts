// Make TypeScript aware of the global tmImage object from the script tag in index.html
declare const tmImage: any;

import { AbacaResult } from '../types';

const modelURL = "https://teachablemachine.withgoogle.com/models/4QpZJrIp_/model.json";
const metadataURL = "https://teachablemachine.withgoogle.com/models/4QpZJrIp_/metadata.json";

let model: any = null;

// Static data for each grade, since the TM model only provides grade and confidence.
const gradeData: { [key: string]: Omit<AbacaResult, 'grade' | 'confidence'> } = {
    "S2": {
        description: "A superior grade of abaca fiber, characterized by its fine texture, excellent luster, and very light cream color. It has high tensile strength.",
        price: "$3.50 - $4.00 USD",
        uses: ["High-quality pulp and paper", "Textiles", "Cordage", "Specialty crafts"],
    },
    "G": {
        description: "A good grade of abaca fiber, with a slightly coarser texture than S2. It has good strength and a light ivory to cream color.",
        price: "$2.80 - $3.20 USD",
        uses: ["Pulp for specialty papers", "Cordage and ropes", "Handicrafts", "Automotive components"],
    },
    "JK": {
        description: "A fair grade of fiber, often with some discoloration and a coarser texture. It has moderate strength.",
        price: "$2.20 - $2.60 USD",
        uses: ["General purpose ropes", "Twines", "Geotextiles", "Low-grade paper pulp"],
    },
    "M1": {
        description: "A lower grade of abaca fiber, typically darker in color and much coarser. It may contain more impurities.",
        price: "$1.80 - $2.10 USD",
        uses: ["Low-grade cordage", "Filling material", "Biodegradable plastics", "Composites"],
    },
    "Unknown": {
        description: "The grade could not be determined from the image. The fiber may be of a non-standard type or the image quality is insufficient for analysis.",
        price: "N/A",
        uses: ["Further inspection required"],
    }
};

export async function loadModel() {
    if (model) return; // Model already loaded
    try {
        model = await tmImage.load(modelURL, metadataURL);
        console.log("Teachable Machine model loaded.");
    } catch (error) {
        console.error("Error loading Teachable Machine model:", error);
        throw new Error("Could not load the analysis model.");
    }
}

export async function analyzeAbacaImage(imageElement: HTMLImageElement): Promise<AbacaResult> {
    if (!model) {
        throw new Error("Analysis model is not loaded yet.");
    }
    try {
        const prediction = await model.predict(imageElement);

        if (!prediction || prediction.length === 0) {
            throw new Error("No prediction could be made from the image.");
        }

        const topPrediction = prediction.reduce((prev: any, current: any) => (prev.probability > current.probability) ? prev : current);
        
        const grade = topPrediction.className;
        const confidence = `${(topPrediction.probability * 100).toFixed(1)}%`;

        const staticData = gradeData[grade] || gradeData["Unknown"];

        return {
            grade,
            confidence,
            ...staticData,
        };
    } catch (error) {
        console.error("Error during Teachable Machine prediction:", error);
        if (error instanceof Error) {
            throw new Error(`Prediction failed: ${error.message}`);
        }
        throw new Error("An unknown error occurred during prediction.");
    }
}
