
import { GoogleGenAI, Type } from "@google/genai";
import { SEOAnalysisResult } from "../types";

export const performSEOAnalysis = async (userTitle: string, userDescription: string): Promise<SEOAnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Anda adalah "Shopee SEO Dominator", ahli algoritma pencarian dan konversi Shopee Indonesia.
    
    TUGAS UTAMA:
    Cari produk terlaris di shopee.co.id yang paling relevan dengan produk user.
    
    DATA USER:
    Judul: "${userTitle}"
    Deskripsi: "${userDescription || 'Tidak ada deskripsi disediakan'}"

    BERDASARKAN DATA TOP SELLER:
    1. "Gap Analysis": Temukan kata kunci bernilai tinggi (high intent) yang dipakai oleh produk-produk terlaris tapi TIDAK ada di data user.
    2. Cari "Blue Ocean Keywords": Sinonim lokal atau kata kunci spesifik yang relevan tapi masih jarang dipakai namun punya pencarian tinggi.
    3. ANALISIS & OPTIMASI DESKRIPSI: 
       - Analisis apakah deskripsi user saat ini sudah SEO-friendly dan informatif.
       - Berikan rekomendasi poin-poin perbaikan (struktur, penggunaan kata kunci, dan copywriting).
       - Buat Draf Deskripsi Baru yang mengintegrasikan "Winning Keywords" dan "Blue Ocean Keywords" secara natural untuk meningkatkan ranking dan konversi (pembelian).
    4. REKONSTRUKSI JUDUL:
       - 1 Judul Utama: Maks 100 karakter, kata kunci terkuat di 30 karakter pertama.
    
    Penting: Gunakan alat Google Search untuk melihat tren terbaru di Shopee Indonesia. Output harus dalam JSON sesuai schema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          shortcomings: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Kekurangan judul & deskripsi user dibanding top seller."
          },
          missedKeywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Winning keywords yang terlewat."
          },
          blueOceanKeywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Kata kunci unik dengan kompetisi rendah."
          },
          optimizedTitle: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              score: { type: Type.NUMBER },
              explanation: { type: Type.STRING }
            },
            required: ["text", "score", "explanation"]
          },
          descriptionOptimization: {
            type: Type.OBJECT,
            properties: {
              analysis: { type: Type.STRING, description: "Analisis singkat deskripsi lama." },
              recommendations: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Poin-poin langkah optimasi deskripsi."
              },
              optimizedDraft: { type: Type.STRING, description: "Draf deskripsi baru yang siap pakai." }
            },
            required: ["analysis", "recommendations", "optimizedDraft"]
          },
          spamKeywordsTitle: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING }
            },
            required: ["text"]
          }
        },
        required: ["shortcomings", "missedKeywords", "blueOceanKeywords", "optimizedTitle", "descriptionOptimization", "spamKeywordsTitle"]
      }
    }
  });

  try {
    const result = JSON.parse(response.text);
    
    const sources: { uri: string; title: string }[] = [];
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web && chunk.web.uri) {
          sources.push({
            uri: chunk.web.uri,
            title: chunk.web.title || chunk.web.uri
          });
        }
      });
    }

    return {
      ...result,
      sources: sources.filter((v, i, a) => a.findIndex(t => t.uri === v.uri) === i)
    };
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Gagal menganalisis data Shopee. Silakan coba lagi.");
  }
};
