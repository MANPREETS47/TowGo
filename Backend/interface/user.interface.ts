import {Document, Types} from "mongoose";

export interface SavedAddress{
    label: string;
    address: string;
    latitude: number;
    longitude: number;
}

export interface User extends Document{
    _id: Types.ObjectId;
    email?: string;
    name?: string;
    phonenumber: string;
    createdAt: Date;
    updatedAt: Date;
    savedAddresses: SavedAddress[];
    isProfileCompleted: boolean;
    isBlocked: boolean;
    lastLogin?: Date;
};

