import { BaseEntity } from "./BaseEntity.js";

export class Note extends BaseEntity{
    public title!: string;
    public content!: string;  
}