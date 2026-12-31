// Ponte mínima: nenhum acesso a Node, arquivo ou rede é exposto à página.
import { contextBridge } from "electron";
contextBridge.exposeInMainWorld("quarentena", { plataforma: process.platform });
