import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private readonly services: {
    name: string;
    status: 'healthy' | 'unhealthy';
  }[] = [
    {
      name: 'Sodagr Backend',
      status: 'healthy',
    },
    {
      name: 'Sodagr Frontend',
      status: 'healthy',
    },
    {
      name: 'Food Expedition Service',
      status: 'unhealthy',
    },
  ];

  checkServiceByName(serviceName: string) {
    const service = this.services.find((s) => s.name === serviceName);

    if (!service) {
      return { error: `Service "${serviceName}" not found` };
    }

    return service;
  }

  getAllServices() {
    return this.services;
  }
}
