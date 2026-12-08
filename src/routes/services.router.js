import { Router } from "express";
import ServiceManager from "../managers/ServiceManager.js";

const router = Router();

router.get("/", (req, res) => {
    let services = ServiceManager.getServices();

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
    
});

router.get("/:sid", (req, res) => {
    const { sid } = req.params;

    const service = ServiceManager.getServiceById(sid);

    if(!service){
        return res.status(404).json({ error: "Servicio no encontrado" });
    }

    res.status(200).json(service);
    
});

router.post("/", (req, res) => {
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

    const newService = ServiceManager.addService({ name, description, duration, price, category, available });

    res.status(201).json(newService);
    
});

router.put("/:sid", (req, res) => {
    const { sid } = req.params;
    const updatedService = ServiceManager.updateService(sid, req.body);

    if(!updatedService){
        return res.status(404).json({ error: `No se encontró el servicio con el id ${sid}` });
    }

    res.status(200).json(updatedService);
    
});

router.delete("/:sid", (req, res) => {
    const { sid } = req.params;    
    const deletedService = ServiceManager.deleteService(sid);

    if(!deletedService){
        return res.status(404).json({ error: `No se encontró el servicio con el id ${sid}` });
    }

    res.status(200).json(deletedService);
});

export default router;