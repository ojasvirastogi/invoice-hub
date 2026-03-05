
import mongoose from 'mongoose';
import Invoice from './src/models/invoice.model.js';
import dotenv from 'dotenv';
dotenv.config();

console.log('Starting script...');
console.log('MONGO_URI:', process.env.MONGO_URI);

try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/invoice');
    console.log('Connected to MongoDB');
    
    const allInvoices = await Invoice.find({});
    console.log('Total Invoices Found:', allInvoices.length);
    
    const counts = await Invoice.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 }, totalAmount: { $sum: "$total" } } }
    ]);
    
    console.log('Invoice Status Counts:');
    console.log(JSON.stringify(counts, null, 2));
    
} catch (error) {
    console.error('ERROR in script:', error);
} finally {
    await mongoose.connection.close();
    console.log('Connection closed');
}
process.exit(0);
