import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-e11a6ef7/health", (c) => {
  return c.json({ status: "ok" });
});

// Save all data
app.post("/make-server-e11a6ef7/save-data", async (c) => {
  try {
    const body = await c.req.json();
    const { clients, products, transactions, projects } = body;

    // Save each dataset to KV store
    await kv.set("clients", clients);
    await kv.set("products", products);
    await kv.set("transactions", transactions);
    await kv.set("projects", projects);

    console.log("Data saved successfully:", { 
      clients: clients?.length, 
      products: products?.length, 
      transactions: transactions?.length,
      projects: projects?.length 
    });

    return c.json({ 
      success: true, 
      message: "Dados salvos com sucesso!",
      timestamp: new Date().toISOString() 
    });
  } catch (error) {
    console.error("Error saving data:", error);
    return c.json({ 
      success: false, 
      message: "Erro ao salvar dados: " + error.message 
    }, 500);
  }
});

// Load all data
app.get("/make-server-e11a6ef7/load-data", async (c) => {
  try {
    const clients = await kv.get("clients");
    const products = await kv.get("products");
    const transactions = await kv.get("transactions");
    const projects = await kv.get("projects");

    console.log("Data loaded successfully:", { 
      clients: clients?.length, 
      products: products?.length, 
      transactions: transactions?.length,
      projects: projects?.length 
    });

    return c.json({ 
      success: true,
      data: {
        clients: clients || [],
        products: products || [],
        transactions: transactions || [],
        projects: projects || []
      }
    });
  } catch (error) {
    console.error("Error loading data:", error);
    return c.json({ 
      success: false, 
      message: "Erro ao carregar dados: " + error.message 
    }, 500);
  }
});

Deno.serve(app.fetch);