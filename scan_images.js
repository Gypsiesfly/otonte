const fs = require('fs');
const path = require('path');

// Natural sort function to sort images numerically
function naturalSort(a, b) {
    const regex = /(\d+)|(\D+)/g;
    const aParts = a.match(regex);
    const bParts = b.match(regex);
    
    for (let i = 0; i < Math.min(aParts.length, bParts.length); i++) {
        const aPart = aParts[i];
        const bPart = bParts[i];
        
        if (!isNaN(aPart) && !isNaN(bPart)) {
            const diff = parseInt(aPart) - parseInt(bPart);
            if (diff !== 0) return diff;
        } else if (aPart !== bPart) {
            return aPart.localeCompare(bPart);
        }
    }
    return aParts.length - bParts.length;
}

const designsDir = path.join(process.cwd(), 'public', 'Designs');

// Define the order of projects as specified by the user
const projectOrder = [
    "Black co-ops",
    "SA4Interiors",
    "LegalX",
    "Eschol Housing",
    "Safecash",
    "Bee task manager",
    "V-ECALL",
    "Sosociety Branding",
    "Serendpt AI branding",
    "Futurades",
    "Choremaster",
    "Ecolionhousing UK"
];

const projects = projectOrder.map((folder, index) => {
    const folderPath = path.join(designsDir, folder);
    
    // Check if folder exists
    if (!fs.existsSync(folderPath)) {
        console.warn(`Warning: Folder "${folder}" not found, skipping...`);
        return null;
    }
    
    const files = fs.readdirSync(folderPath)
        .filter(file => /\.(png|jpg|jpeg|webp|svg)$/i.test(file))
        .sort(naturalSort); // Sort images naturally (1, 2, 3... instead of 1, 10, 2...)
    
    // Determine category
    let category = "Website";
    if (folder.toLowerCase().includes("branding")) {
        category = "Branding";
    } else if (["LegalX", "Eschol Housing", "Safecash", "V-ECALL"].includes(folder)) {
        category = "Mobile App";
    }
    
    // Use "Futura" as display name for "Futurades"
    const displayName = folder === "Futurades" ? "Futura" : folder;
    
    const slug = folder.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // Use 1.png or 1.webp as cover image, or fall back to first file
    let coverImage = files.find(f => f === '1.png') || 
                     files.find(f => f === '1.webp') ||
                     files.find(f => f === '1.jpg') ||
                     files[0];

    return {
        id: index + 1,
        name: displayName,
        slug: slug,
        category: category,
        coverImage: `/Designs/${folder}/${coverImage}`,
        description: `This project took a lot of research and creative knowledge to be able to do, i designed the logo and chose colors because it felt right. "Black & yellow" has us`,
        images: files.map(f => `/Designs/${folder}/${f}`)
    };
}).filter(p => p !== null); // Remove any null entries from missing folders

const tsContent = `export type Project = {
  id: number;
  name: string;
  slug: string;
  category: string;
  coverImage: string;
  description: string;
  images: string[];
};

export const projects: Project[] = ${JSON.stringify(projects, null, 2)};
`;

fs.writeFileSync(path.join(process.cwd(), 'lib', 'projects.ts'), tsContent);
console.log('lib/projects.ts generated successfully');
