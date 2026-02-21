import { Module } from '@nestjs/common';
import { ExportService } from './export.service';
import { ExportController } from './export.controller';
import { CodegenModule } from '../codegen/codegen.module';
import { ProjectsModule } from '../projects/projects.module';

@Module({
    imports: [CodegenModule, ProjectsModule],
    controllers: [ExportController],
    providers: [ExportService],
})
export class ExportModule { }
