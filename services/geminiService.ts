
export const generateImageFromPrompt = async (prompt: string): Promise<string> => {
  try {
    const encodedPrompt = encodeURIComponent(prompt);
    
    // Call our local Vite development server proxy endpoint
    const response = await fetch(`/api/generate-image?prompt=${encodedPrompt}`);

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `Proxy server returned status ${response.status}`);
    }

    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Error generating image:", error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate image: ${error.message}`);
    }
    throw new Error("An unexpected error occurred during image generation.");
  }
};
