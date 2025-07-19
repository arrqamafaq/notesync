import { BaseEntity } from "./BaseEntity.js";

export class User extends BaseEntity {
    public name!: string;
    public email!: string;
    public password!: string;
    public isActive: boolean = true;
}