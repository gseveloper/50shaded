/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google Gen AI client with 'aistudio-build' user agent for telemetry tracking
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// 1. WOOCOMMERCE DIRECT SYNCHRONIZATION API ENDPOINT
app.post('/api/woocommerce/sync', async (req, res) => {
  const { config, products } = req.body;

  if (!config?.apiUrl || !config?.consumerKey || !config?.consumerSecret) {
    return res.status(400).json({ error: "Missing required WooCommerce URL or REST credentials." });
  }

  const logs: string[] = [];
  const addLog = (msg: string) => {
    console.log(`[WC Sync Log]: ${msg}`);
    logs.push(msg);
  };

  try {
    addLog(`Contacting API endpoints at: ${config.apiUrl}`);
    
    // Create base authorization headers for WooCommerce Basic Auth
    const authString = Buffer.from(`${config.consumerKey}:${config.consumerSecret}`).toString('base64');
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Basic ${authString}`
    };

    // Step 1: Create Categories in WooCommerce
    const categoriesToCreate = [
      { name: "Custom Wigs" },
      { name: "Bundles" },
      { name: "Bundle Deals" },
      { name: "Frontals" },
      { name: "Closures" },
      { name: "Combo Deals" },
      { name: "In Stock" },
      { name: "Hair Accessories" }
    ];

    addLog("Creating product categories in WooCommerce...");
    const categoryMap: Record<string, number> = {};

    for (const cat of categoriesToCreate) {
      try {
        const catRes = await fetch(`${config.apiUrl}/wp-json/wc/v3/products/categories`, {
          method: 'POST',
          headers,
          body: JSON.stringify(cat)
        });

        const catData = await catRes.json();
        if (catRes.ok && catData.id) {
          categoryMap[cat.name] = catData.id;
          addLog(`✓ Category '${cat.name}' verified (ID: ${catData.id})`);
        } else if (catData.code === 'term_exists') {
          // Fallback if Category already exists, fetch it to get ID
          const existingRes = await fetch(`${config.apiUrl}/wp-json/wc/v3/products/categories?search=${encodeURIComponent(cat.name)}`, {
            headers
          });
          const existingData = await existingRes.json();
          if (Array.isArray(existingData) && existingData.length > 0) {
            categoryMap[cat.name] = existingData[0].id;
            addLog(`✓ Category '${cat.name}' exists (ID: ${categoryMap[cat.name]})`);
          }
        }
      } catch (err: any) {
        addLog(`! Warning: Category creation warning for '${cat.name}': ${err.message}`);
      }
    }

    // Step 2: Push products in incremental batches
    addLog(`Preparing to sync ${products.length} product units...`);

    for (const prod of products) {
      const parentName = prod.name;
      const catId = categoryMap[prod.category] || null;

      // Construct WC Variable Product Payload
      const wcPayload: any = {
        name: parentName,
        type: prod.isVariable ? "variable" : "simple",
        description: prod.description,
        short_description: `Premium selected 50ShadesOfBundles ${prod.name}`,
        categories: catId ? [{ id: catId }] : [],
        images: prod.image ? [{ src: prod.image }] : []
      };

      if (!prod.isVariable) {
        // Simple product
        wcPayload.regular_price = String(prod.basePrice);
        wcPayload.manage_stock = true;
        wcPayload.stock_quantity = 50;
      } else {
        // Variable product attributes mapping
        wcPayload.attributes = [];
        if (prod.lengths) {
          wcPayload.attributes.push({
            name: "Length",
            position: 0,
            visible: true,
            variation: true,
            options: prod.lengths
          });
        }
        if (prod.qualities) {
          wcPayload.attributes.push({
            name: "Hair Quality",
            position: 1,
            visible: true,
            variation: true,
            options: prod.qualities
          });
        }
        if (prod.textures) {
          wcPayload.attributes.push({
            name: "Texture",
            position: 2,
            visible: true,
            variation: true,
            options: prod.textures
          });
        }
      }

      addLog(`Creating custom product: '${parentName}'...`);
      const prodRes = await fetch(`${config.apiUrl}/wp-json/wc/v3/products`, {
        method: 'POST',
        headers,
        body: JSON.stringify(wcPayload)
      });
      const prodData = await prodRes.json();

      if (!prodRes.ok) {
        addLog(`✕ Failed to create '${parentName}': ${prodData.message || 'REST error'}`);
        continue;
      }

      const parentId = prodData.id;
      addLog(`✓ '${parentName}' created/synchronized (ID: ${parentId})`);

      // Fill mock variations to make the product shoppable immediately
      if (prod.isVariable && parentId) {
        addLog(`Creating structural variations for '${parentName}'...`);
        const defaultLength = prod.lengths?.[0] || '14"';
        const defaultQuality = prod.qualities?.[0] || 'Virgin Premium';
        const defaultTexture = prod.textures?.[0] || 'Straight';

        // Add 3 variations representing standard pricing steps to show how they fit the PDF rules perfectly
        const samples = [
          { len: defaultLength, qual: defaultQuality, price: prod.basePrice },
          { len: prod.lengths?.[1] || '16"', qual: defaultQuality, price: prod.basePrice + 15 },
          { len: prod.lengths?.[2] || '18"', qual: prod.qualities?.[1] || defaultQuality, price: prod.basePrice + 50 }
        ];

        for (const sample of samples) {
          const varPayload = {
            regular_price: String(sample.price),
            attributes: [
              { name: "Length", option: sample.len },
              { name: "Hair Quality", option: sample.qual },
              { name: "Texture", option: defaultTexture }
            ]
          };

          const varRes = await fetch(`${config.apiUrl}/wp-json/wc/v3/products/${parentId}/variations`, {
            method: 'POST',
            headers,
            body: JSON.stringify(varPayload)
          });
          
          if (varRes.ok) {
            addLog(`  + Variation added: ${sample.len} / ${sample.qual} valued at $${sample.price}`);
          }
        }
      }
    }

    addLog("WooCommerce API Sync loop execution complete!");
    res.json({ success: true, logs });

  } catch (err: any) {
    console.error("WooCommerce Sync API failure:", err);
    res.status(500).json({ error: err.message, logs });
  }
});

// 2. GEMINI LUXURY CONTENT CO-AUTHOR DESIGN PIECE
app.post('/api/gemini/generate-blog', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "No prompt specified." });
  }

  try {
    const aiResponse = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `You are an elite, professional visual copywriter for "50ShadesOfBundles", a high-end, premium feminine human hair brand. Write a gorgeous, highly engaging educational hair care or shopping buying guide blog post content on the following topic or prompt: "${prompt}".
      
      Respond STRICTLY as an object formatted in JSON.
      The output must follow this JSON schema matching our BlogPost typescript contract:
      {
        "title": "A highly premium engaging display title",
        "category": "Pick one of: Wig Education, Bundle Education, Hair Care + Maintenance, Luxury Hair Buying Tips",
        "publishDate": "2026-06-04",
        "excerpt": "A short, highly scannable introductory paragraph to capture visitors' attention",
        "content": "Rich markdown formatted content with multiple sections, header subtitles, bullet points, and expert stylist tips. Never leave templates or blank details.",
        "image": "https://images.unsplash.com/photo-1595959183075-c1d0a5113cc3?auto=format&fit=crop&q=80&w=800"
      }
      
      Ensure your output is valid, parsable, clean JSON. No markdown brackets wrapper like \`\`\`json.`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const bodyText = aiResponse.text?.trim() || '';
    const parsedBlog = JSON.parse(bodyText);

    // Give a random unique identifier
    parsedBlog.id = `blog-ai-${Math.random().toString(36).substring(2, 9)}`;
    // Assign a beautiful realistic hair photo
    parsedBlog.image = "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800";

    res.json({ success: true, blog: parsedBlog });

  } catch (err: any) {
    console.error("Gemini Content Generation fail:", err);
    res.status(500).json({ error: err.message });
  }
});


// 3. FULL-STACK VITE MIDDLEWARE SETUP
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[50ShadesOfBundles Fullstack Server] booted and running transparently on http://localhost:${PORT}`);
  });
}

startServer();
