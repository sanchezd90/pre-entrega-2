class ServiceManager {
    constructor() {
        this.services = [
            {
              "id": 1,
              "name": "Diseño de jardines",
              "description": "Proyecto de diseño paisajístico a medida con selección de plantas, senderos y zonas de descanso.",
              "duration": "2 semanas",
              "price": 800,
              "category": "Paisajismo",
              "available": true
            },
            {
              "id": 2,
              "name": "Mantenimiento de jardín",
              "description": "Corte de césped, poda de arbustos, desmalezado y limpieza general del jardín.",
              "duration": "1 día",
              "price": 120,
              "category": "Mantenimiento",
              "available": true
            },
            {
              "id": 3,
              "name": "Instalación de sistema de riego",
              "description": "Instalación de riego automático por aspersión o goteo con programador y sensores de lluvia.",
              "duration": "3 días",
              "price": 450,
              "category": "Riego",
              "available": false
            }
          ];
    }

    getServices(){
        return this.services;
    }
    getServiceById(id){        
        return this.services.find(service => service.id === Number(id));                
    }
    addService(serviceData){                
        const newId = Date.now();
        const newService = {
            id: newId,
            ...serviceData
        }
        this.services.push(newService);
        return newService;
    }
    updateService(id, updatedData){        
        const index = this.services.findIndex(service => service.id === Number(id));
        if(index === -1){
            return null;
        }
        this.services[index] = {...this.services[index], ...updatedData};            
        return this.services[index];
    }
    deleteService(id){         
        const index = this.services.findIndex(service => service.id === Number(id));
        if(index === -1){
            return false;
        }     
        this.services.splice(index, 1);
        return true;
    }
}

const serviceManager = new ServiceManager();

export default serviceManager;