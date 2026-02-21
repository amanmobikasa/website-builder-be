import { Controller, Get, Param, ParseUUIDPipe, Res, StreamableFile, Header } from '@nestjs/common';
import { ExportService } from './export.service';

@Controller('export')
export class ExportController {
    constructor(private readonly exportService: ExportService) { }

    @Get(':projectId')
    @Header('Content-Type', 'application/zip')
    async exportProject(
        @Param('projectId', ParseUUIDPipe) projectId: string,
        @Res({ passthrough: true }) res: { set: (headers: Record<string, string | number>) => void },
    ) {
        const zipBuffer = await this.exportService.generateProjectZip(projectId);

        res.set({
            'Content-Disposition': `attachment; filename="project-${projectId}.zip"`,
            'Content-Length': zipBuffer.length,
        });

        return new StreamableFile(zipBuffer);
    }
}
