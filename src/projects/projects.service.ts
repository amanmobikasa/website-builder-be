import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { Page } from './entities/page.entity';
import {
    CreateProjectDto,
    UpdateProjectDto,
    CreatePageDto,
    UpdatePageDto,
} from './dto/project.dto';

@Injectable()
export class ProjectsService {
    constructor(
        @InjectRepository(Project)
        private readonly projectRepo: Repository<Project>,
        @InjectRepository(Page)
        private readonly pageRepo: Repository<Page>,
    ) { }

    // ── Projects ──────────────────────────────────────────

    async createProject(dto: CreateProjectDto): Promise<Project> {
        const project = this.projectRepo.create(dto);
        return this.projectRepo.save(project);
    }

    async findAllProjects(): Promise<Project[]> {
        return this.projectRepo.find({ relations: ['pages'] });
    }

    async findProjectById(id: string): Promise<Project> {
        const project = await this.projectRepo.findOne({
            where: { id },
            relations: ['pages'],
        });
        if (!project) {
            throw new NotFoundException(`Project ${id} not found`);
        }
        return project;
    }

    async updateProject(id: string, dto: UpdateProjectDto): Promise<Project> {
        const project = await this.findProjectById(id);
        Object.assign(project, dto);
        return this.projectRepo.save(project);
    }

    async deleteProject(id: string): Promise<void> {
        const project = await this.findProjectById(id);
        await this.projectRepo.remove(project);
    }

    // ── Pages ─────────────────────────────────────────────

    async createPage(projectId: string, dto: CreatePageDto): Promise<Page> {
        await this.findProjectById(projectId); // ensures project exists
        const page = this.pageRepo.create({ ...dto, projectId });
        return this.pageRepo.save(page);
    }

    async findPageById(pageId: string): Promise<Page> {
        const page = await this.pageRepo.findOne({ where: { id: pageId } });
        if (!page) {
            throw new NotFoundException(`Page ${pageId} not found`);
        }
        return page;
    }

    async updatePage(pageId: string, dto: UpdatePageDto): Promise<Page> {
        const page = await this.findPageById(pageId);
        Object.assign(page, dto);
        return this.pageRepo.save(page);
    }

    async deletePage(pageId: string): Promise<void> {
        const page = await this.findPageById(pageId);
        await this.pageRepo.remove(page);
    }

    async findPagesByProject(projectId: string): Promise<Page[]> {
        return this.pageRepo.find({ where: { projectId } });
    }
}
