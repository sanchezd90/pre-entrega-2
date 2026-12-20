import fs from 'node:fs/promises';
import path from 'node:path';

class ServiceManager {  
    
    constructor(filePath) {
        this.filePath = path.resolve(import.meta.dirname, filePath);
    }

    async readServicesFile() {
        try{
            const services = await fs.readFile(this.filePath, 'utf-8');
            return JSON.parse(services);
        }catch(error){
            if(error.code === 'ENOENT'){
                await this.writeServicesFile([]);
                return [];
            }
            throw error;
        }
      }
      
    async writeServicesFile(services) {
        await fs.writeFile(this.filePath, JSON.stringify(services, null, 2), 'utf-8');
    }
      

    async getServices(){
        return await this.readServicesFile();
    }

    async getServiceById(id){      
        const services = await this.readServicesFile();
        return services.find(service => service.id === Number(id) || null);                
    }
    
    async addService(serviceData){         
        const services = await this.readServicesFile();       
        const newService = {
            id: Date.now(),
            ...serviceData
        }
        services.push(newService);
        await this.writeServicesFile(services);
        return newService;
    }

    async updateService(id, updatedData){        
        const services = await this.readServicesFile();  
        const index = services.findIndex(service => service.id === Number(id));
        if(index === -1){
            return null;
        }
        services[index] = {...services[index], ...updatedData}; 
        await this.writeServicesFile(services);           
        return services[index];
    }

    async deleteService(id){      
        const services = await this.readServicesFile();    
        const index = services.findIndex(service => service.id === Number(id));
        if(index === -1){
            return false;
        }     
        services.splice(index, 1);
        await this.writeServicesFile(services);
        return true;
    }
}

const serviceManager = new ServiceManager("../data/services.json");

export default serviceManager;