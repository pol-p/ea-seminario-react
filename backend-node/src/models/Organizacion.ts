import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IOrganizacion {
    name: string;
    address?: string;
    description?: string;
}

export interface IOrganizacionModel extends IOrganizacion, Document { }

const OrganizacionSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        address: { type: String },
        description: { type: String }
    },
    {
        versionKey: false
    }
);

export default mongoose.model<IOrganizacionModel>('Organizacion', OrganizacionSchema);
