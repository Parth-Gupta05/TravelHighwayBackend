import mongoose from "mongoose";

export const databaseConnect = async () => {
    try {
        const uri = process.env.MONGODB_CONNECTION_STRING;
        if (!uri) {
            console.error('MONGODB_CONNECTION_STRING is not set in environment');
            return;
        }

        // Allow overriding DB name via env or default to 'travel'
        const dbName = process.env.MONGODB_DBNAME || 'travel';

        await mongoose.connect(uri, { dbName, family: 4 });

        mongoose.connection.on('connected', () => {
            console.log(`Mongoose connected to ${mongoose.connection.name} at ${mongoose.connection.host}`);
        });

        mongoose.connection.on('error', (err) => {
            console.error('Mongoose connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.warn('Mongoose disconnected');
        });

        console.log('MongoDB connection initiated');
    } catch (error) {
        console.error('MongoDB connection failed:', error);
    }
};

