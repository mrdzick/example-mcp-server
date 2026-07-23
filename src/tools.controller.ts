import { Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import { AppService } from './app.service';

@Injectable()
export class ToolsController {
  constructor(private readonly appService: AppService) {}

  @Tool({
    name: 'check-service-by-name',
    description:
      'Check the health status of a specific service by its exact name.',
    parameters: z.object({
      serviceName: z
        .string()
        .describe(
          'The exact name of the service to check, e.g. "Sodagr Backend"',
        ),
    }),
  })
  checkServiceByName({ serviceName }: { serviceName: string }) {
    const result = this.appService.checkServiceByName(serviceName);
    return {
      content: [{ type: 'text' as const, text: JSON.stringify(result) }],
    };
  }

  @Tool({
    name: 'get-all-services',
    description:
      'Retrieve the full list of all services along with their health statuses.',
    parameters: z.object({}),
  })
  getAllServices() {
    const result = this.appService.getAllServices();
    return {
      content: [{ type: 'text' as const, text: JSON.stringify(result) }],
    };
  }
}
