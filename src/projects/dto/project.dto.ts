import { IsString, IsOptional } from 'class-validator';

export class CreateProjectDto {
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    themeCSS?: string;
}

export class UpdateProjectDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    themeCSS?: string;
}

export class CreatePageDto {
    @IsString()
    title: string;

    @IsString()
    route: string;

    @IsOptional()
    puckData?: Record<string, unknown>;
}

export class UpdatePageDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    route?: string;

    @IsOptional()
    puckData?: Record<string, unknown>;
}
