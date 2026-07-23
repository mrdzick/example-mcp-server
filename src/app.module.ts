import { Module } from '@nestjs/common';
import { McpModule, McpTransportType } from '@rekog/mcp-nest';
import { ToolsController } from './tools.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'service-health-mcp',
      version: '1.0.0',
      description: 'MCP server for checking service health statuses',
      transport: McpTransportType.STREAMABLE_HTTP,
    }),
  ],
  providers: [ToolsController, AppService],
})
export class AppModule {}
