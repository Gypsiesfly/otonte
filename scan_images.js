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

// Function to generate contextual descriptions for each project
function getProjectDescription(projectName, category) {
    const descriptions = {
        "Black co-ops": "This project took a lot of research and creative knowledge to be able to do, I designed the logo and chose colors because it felt right. 'Black & yellow' has us thinking of bees, community, and collective power - perfect for a cooperative platform.",
        "SA4Interiors": "A sophisticated interior design showcase that required careful attention to visual hierarchy and elegant presentation. The clean aesthetic reflects the premium quality of the interior design work.",
        "LegalX": "A comprehensive legal tech mobile application designed to make legal services more accessible. The interface balances professionalism with user-friendliness, making complex legal processes simple.",
        "Eschol Housing": "Modern housing platform app that connects people with their dream homes. The design emphasizes clarity and trust, essential elements in the real estate industry.",
        "Safecash": "A crypto mining mobile application that makes cryptocurrency mining accessible to everyone. The design focuses on simplifying complex mining processes while maintaining security and transparency in every transaction.",
        "Bee task manager": "Task management app with a playful bee theme that makes productivity feel less like work. The green and yellow color scheme creates an energetic, natural atmosphere that keeps users motivated and focused.",
        "V-ECALL": "A comprehensive car control and tracking mobile application that puts vehicle management at your fingertips. The interface provides real-time monitoring, remote control features, and seamless connectivity with your vehicle.",
        "Sosociety Branding": "Complete brand identity system that captures the essence of community and social connection. Every element was crafted to communicate inclusivity and modern social values.",
        "Serendpt AI branding": "Cutting-edge AI brand identity that balances innovation with approachability. The design language speaks to both tech-savvy users and those new to AI technology.",
        "Futurades": "Forward-thinking platform design that embraces modern web aesthetics. The futuristic approach creates an engaging digital experience for users.",
        "Choremaster": "A family chore management app that transforms household tasks into rewarding experiences. The gamified system motivates family members with rewards for successfully completing their chores, making household management fun and engaging.",
        "Ecolionhousing UK": "UK-based sustainable housing platform where I experimented with unconventional navigation design. Instead of the traditional top menu bar, the navigation is reimagined to create a unique browsing experience that challenges standard web conventions."
    };
    
    return descriptions[projectName] || `A ${category.toLowerCase()} project showcasing creative design and thoughtful user experience. Every detail was carefully crafted to deliver an exceptional digital experience.`;
}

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
        description: getProjectDescription(folder, category),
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
