import { Router } from "express"; // Importa o módulo Router do express
import type { Request, Response } from "express"; // Importa os módulos de requisição e resposta
import CarroController from "./controller/CarroController.js"

const router = Router(); // cria uma instância de Router

router.get("/api", (req: Request, res: Response) => {
    res.status(200).json({ mensagem: "Olá, seja bem-vindo!" });
});

/**
 * Endpoints (rotas) para Carros 
 */
// Retorna a lista com todos os clientes
router.get("/api/carro", CarroController.listarCarro);

export { router }; // Exporta o roteador