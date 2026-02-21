import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    ParseUUIDPipe,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import {
    CreateProjectDto,
    UpdateProjectDto,
    CreatePageDto,
    UpdatePageDto,
} from './dto/project.dto';

@Controller('projects')
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }

    // ── Project CRUD ──────────────────────────────────────

    @Post()
    create(@Body() dto: CreateProjectDto) {
        return this.projectsService.createProject(dto);
    }

    @Get()
    findAll() {
        return this.projectsService.findAllProjects();
    }

    @Get(':id')
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.projectsService.findProjectById(id);
    }

    @Put(':id')
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dto: UpdateProjectDto,
    ) {
        return this.projectsService.updateProject(id, dto);
    }

    @Delete(':id')
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.projectsService.deleteProject(id);
    }

    // ── Page CRUD (nested under project) ──────────────────

    @Post(':projectId/pages')
    createPage(
        @Param('projectId', ParseUUIDPipe) projectId: string,
        @Body() dto: CreatePageDto,
    ) {
        return this.projectsService.createPage(projectId, dto);
    }

    @Get(':projectId/pages')
    findPages(@Param('projectId', ParseUUIDPipe) projectId: string) {
        return this.projectsService.findPagesByProject(projectId);
    }

    @Get(':projectId/pages/:pageId')
    findPage(@Param('pageId', ParseUUIDPipe) pageId: string) {
        return this.projectsService.findPageById(pageId);
    }

    @Put(':projectId/pages/:pageId')
    updatePage(
        @Param('pageId', ParseUUIDPipe) pageId: string,
        @Body() dto: UpdatePageDto,
    ) {
        return this.projectsService.updatePage(pageId, dto);
    }

    @Delete(':projectId/pages/:pageId')
    deletePage(@Param('pageId', ParseUUIDPipe) pageId: string) {
        return this.projectsService.deletePage(pageId);
    }
}
