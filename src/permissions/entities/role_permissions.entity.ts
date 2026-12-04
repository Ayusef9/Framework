import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:'user_role'})
export class UserRole{
    @PrimaryGeneratedColumn('uuid')
        id: string;
    @Column({ name: 'role_id', type: 'uuid' })
        roleId: string
    @Column({ name: 'permission_id', type: 'uuid' })
        permissionId: string;
}