import { Router } from "express";
import ServiceManager from "../managers/ServiceManager.js";

const router = Router();

router.get("/", async  (req, res) => {
    try {
        let services = await ServiceManager.getServices();
    
        const { category, available } = req.query;
    
        if(category){
            services = services.filter(service => service.category === category);
        }
    
        if (available !== undefined) {
            services = services.filter(
              service => service.available === (available === "true")
            );
          }
    
        res.status(200).json(services);
    } catch (error) {
        return res.status(500).json({ error: "Error al obtener los servicios" });
    }
    
});

router.get("/:sid", async (req, res) => {
    try {
        const { sid } = req.params;

        const service = await ServiceManager.getServiceById(sid);

    if(!service){
        return res.status(404).json({ error: "Servicio no encontrado" });
        }

        res.status(200).json(service);
    } catch (error) {
        return res.status(500).json({ error: "Error al obtener el servicio" });
    }
    
});

router.post("/", async (req, res) => {
    try {
    const { name, description, duration, price, category, available } = req.body;

    if (
      !name ||
      !description ||
      !duration ||
      price === undefined ||
      price === null ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      !category ||
      available === undefined
    ) {
      return res.status(400).json({ error: "Datos incompletos" });
    }

    const newService = await ServiceManager.addService({ name, description, duration, price, category, available });

        res.status(201).json(newService);
    } catch (error) {
        return res.status(500).json({ error: "Error al crear el servicio" });
    }
    
});

router.put("/:sid", async (req, res) => {
    try {
    const { sid } = req.params;
    const updatedService = await ServiceManager.updateService(sid, req.body);

    if(!updatedService){
        return res.status(404).json({ error: `No se encontró el servicio con el id ${sid}` });
    }

    res.status(200).json(updatedService);
    } catch (error) {
        return res.status(500).json({ error: "Error al actualizar el servicio" });
    }
});

router.delete("/:sid", async (req, res) => {
    try {   
    const { sid } = req.params;    
    const deletedService = await ServiceManager.deleteService(sid);

    if(!deletedService){
        return res.status(404).json({ error: `No se encontró el servicio con el id ${sid}` });
    }

    res.status(200).json(deletedService);
    } catch (error) {
        return res.status(500).json({ error: "Error al eliminar el servicio" });
    }
});

export default router;