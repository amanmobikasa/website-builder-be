import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Project } from './project.entity';

@Entity('pages')
export class Page {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ default: '/' })
    route: string;

    @Column({ type: 'jsonb', default: {} })
    puckData: Record<string, unknown>;

    @ManyToOne(() => Project, (project) => project.pages, {
        onDelete: 'CASCADE',
    })
    project: Project;

    @Column()
    projectId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
