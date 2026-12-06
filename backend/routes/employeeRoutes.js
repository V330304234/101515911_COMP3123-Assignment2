import express from 'express';
import Employee from '../models/Employee.js';
import auth from '../middleware/auth.js';
import mongoose from 'mongoose';
import upload from '../middleware/upload.js';

const router = express.Router();


router.get('/employees', auth, async (req, res) => {
    try {
        const { search } = req.query;

        const query = {
            user: req.userId
        };

        if (search) {
            query.$or = [
                { first_name: { $regex: search, $options: 'i' } },
                { last_name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { department: { $regex: search, $options: 'i' } },
                { position: { $regex: search, $options: 'i' } },
            ];
        }

        const employees = await Employee.find(query);

        return res.status(200).json(employees);
    } catch (error) {
        console.error('Get employees error:', error.message);
        return res.status(500).json({
            message: 'Server error while getting employees'
        });
    }
});


router.get('/employees/:eid', auth, async (req, res) => {
    try {
        const { eid } = req.params;

        if (!mongoose.isValidObjectId(eid)) {
            return res.status(400).json({
                message: 'Invalid employee ID'
            });
        }

        const employee = await Employee.findOne({
            _id: eid,
            user: req.userId
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        return res.status(200).json(employee);
    } catch (error) {
        console.error('Get employee error:', error.message);
        return res.status(500).json({
            message: 'Server error while getting employee'
        });
    }
});



router.put('/employees/:eid', auth, async (req, res) => {
    try {
        const { eid } = req.params;

        if (!mongoose.isValidObjectId(eid)) {
            return res.status(400).json({
                message: 'Invalid employee ID'
            });
        }

        const allowedFields = [
            'first_name',
            'last_name',
            'email',
            'position',
            'salary',
            'date_of_joining',
            'department'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Provide at least one valid field to update'
            });
        }

        const employee = await Employee.findOneAndUpdate(
            { _id: eid, user: req.userId },
            updates,
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        return res.status(200).json(employee);
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid employee information'
            });
        }

        console.error('Update employee error:', error.message);
        return res.status(500).json({
            message: 'Server error while updating employee'
        });
    }
});


router.delete('/employees', auth, async (req, res) => {
    try {
        const { eid } = req.query;

        if (!eid) {
            return res.status(400).json({
                message: 'Employee ID (eid) is required'
            });
        }

        if (!mongoose.isValidObjectId(eid)) {
            return res.status(400).json({
                message: 'Invalid employee ID'
            });
        }

        const employee = await Employee.findOneAndDelete({
            _id: eid,
            user: req.userId
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        return res.status(204).send();
    } catch (error) {
        console.error('Delete employee error:', error.message);
        return res.status(500).json({
            message: 'Server error while deleting employee'
        });
    }
});




router.post('/employees', auth, async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            email,
            position,
            salary,
            date_of_joining,
            department
        } = req.body;

        if ( !first_name || !last_name || !email || !position || salary === undefined || !date_of_joining || !department) 
            {
            return res.status(400).json({
                message: 'All employee fields are required'
            });
        }

        const employee = new Employee({
            first_name,
            last_name,
            email,
            position,
            salary,
            date_of_joining,
            department,
            user: req.userId
        });

        await employee.save();

        return res.status(201).json(employee);
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid employee information'
            });
        }

        console.error('Create employee error:', error.message);
        return res.status(500).json({
            message: 'Server error while creating employee'
        });
    }
});

router.post('/employees/:eid/photo', auth, async (req, res, next) => {
    try {
        const { eid } = req.params;

        if (!mongoose.isValidObjectId(eid)) {
            return res.status(400).json({
                message: 'Invalid employee ID'
            });
        }

        const employee = await Employee.findOne({
            _id: eid,
            user: req.userId
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        req.employee = employee;
        next();
    } catch (error) {
        console.error('Check employee ownership error:', error.message);
        return res.status(500).json({
            message: 'Server error while checking employee'
        });
    }
}, (req, res, next) => {
    upload.single('photo')(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                message: error.message
            });
        }
        next();
    });
}, async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: 'Please upload an image'
            });
        }

        req.employee.profile_picture = `/uploads/${req.file.filename}`;

        await req.employee.save();

        return res.status(200).json({
            message: 'Profile picture uploaded successfully',
            profile_picture: req.employee.profile_picture
        });
    } catch (error) {
        console.error('Upload photo error:', error.message);
        return res.status(500).json({
            message: 'Server error while uploading profile picture'
        });
    }
});




export default router;
