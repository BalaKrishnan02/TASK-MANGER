const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Task = require('./models/Task');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Task.deleteMany();
        await User.deleteMany();

        // Create Users
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const createdUsers = await User.create([
            {
                name: 'Test User',
                email: 'test@example.com',
                password: hashedPassword // Manually hashing since insertMany/create array might skip pre-save hooks depending on implementation, but using create with array usually triggers hooks? Actually create([]) triggers save() for each document, so hooks run. But being safe.
                // Wait, User.create with array DOES trigger hooks. I'll pass plain password if hooks work. 
                // Let's rely on the pre-save hook in User model. 
            },
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: hashedPassword
            }
        ]);


        // Actually, the previous create with array + pre-save hook might be tricky if I pass hashed password.
        // My User model hashes ONLY if isModified('password'). 
        // If I pass already hashed, it will double hash if I'm not careful, or if I pass plain, it hashes.
        // Let's use single create calls in a loop to be safe or just one user for now.
        // Or simpler:

        await User.deleteMany();
        await Task.deleteMany();

        const user1 = new User({
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123'
        });
        await user1.save(); // Triggers hash hook

        const user2 = new User({
            name: 'Demo User',
            email: 'demo@example.com',
            password: 'password123'
        });
        await user2.save();

        const tasks = [
            {
                user: user1._id,
                title: 'Complete Project Presentation',
                description: 'Prepare slides and demo for the task manager application.',
                status: 'In Progress',
                priority: 'High',
                dueDate: new Date(new Date().getTime() + 24 * 60 * 60 * 1000)
            },
            {
                user: user1._id,
                title: 'Review MongoDB Schema',
                description: 'Ensure all fields are correctly indexed and required.',
                status: 'Completed',
                priority: 'Medium',
                dueDate: new Date()
            },
            {
                user: user1._id,
                title: 'Update Documentation',
                description: 'Add API endpoint details to README.',
                status: 'Pending',
                priority: 'Low'
            },
            {
                user: user2._id,
                title: 'Buy Groceries',
                description: 'Milk, Eggs, Bread',
                status: 'Pending',
                priority: 'Low',
                dueDate: new Date(new Date().getTime() + 48 * 60 * 60 * 1000)
            }
        ];

        await Task.insertMany(tasks);

        console.log('Data Imported!'.green.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Task.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!'.red.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
