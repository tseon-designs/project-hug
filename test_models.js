const API_KEY = "AIzaSyCgwZeQAkplGXv7Vhycyrh9LyYpNr-yEYU"; 

async function listModels() {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
    const data = await response.json();
    const models = data.models
      .filter(m => m.supportedGenerationMethods.includes('generateContent'))
      .map(m => m.name);
    console.log("SUPPORTED MODELS:", models);
  } catch (error) {
    console.error("Error fetching models:", error);
  }
}

listModels();
