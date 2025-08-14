const db = require("../config/db")

//GET ALL STUDENTS LIST
const getStudents = async(req, res)=>{
    try {
        const data = await db.query(' SELECT * FROM students')
        if (!data) {
            return res.status(404).send({
                success:false,
                message:'No records found'
            })
        }
        res.status(200).send({
            success:true,
            message:'All students record',
            totalStudents: data[0].length,
            data:data[0],
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in getall student api',
            error
        })
    }
}

//GET SSTUDENT BY ID
const getStudentById = async(req, res) =>{
    try {
        const studentId = req.params.id
        if(!studentId){
            return res.status(404).send({
                success:false,
                message:'Invalid or Provide Student Id'
            })
        }
        // const data = await db.query(`SELECT * FROM students WHERE id = `+studentId)
        const data = await db.query(`SELECT * FROM students WHERE id=?`,[studentId])
        if (!data) {
            return res.status(404).send({
                success:false,
                message:'no records found'
            })
        }
        res.status(200).send({
            success:true,
            studentDetails:data[0]
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message: 'Error in Get student by id api',
            error
        })
    }
}

//CREATE STUDENT
const createStudent = async (req, res)=>{
    try {
        const {name, roll_no, fees, standard, medium} = req.body
        if (!name || !roll_no || !fees || !standard || !medium) {
            return res.status(500).send({
                success:false,
                message:'Please Provide all fields'
            })
        }
        const data = await db.query(`INSERT INTO students (name, roll_no, fees, standard, medium) VALUES (? , ? , ? , ? , ?)`,[name, roll_no, fees, standard, medium])
        if (!data) {
            return res.status(404).send({
                success:false,
                message:'Error in inserting query'
            })
        }
        res.status(201).send({
            success:true,
            message:'New student record created'
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in create student api',
            error
        })
    }
}

//UPDATE STUDENT
const updateStudent = async(req, res)=>{
    try {
        const studentId = req.params.id
        if (!studentId) {
            return res.status(404).send({
                success:false,
                message:'Invalid ID or provide id'
            })
        }
        const {name, roll_no, fees, standard, medium} = req.body
        const data = await db.query(`UPDATE students SET name = ?, roll_no = ?, fees = ?, standard = ?, medium = ? WHERE id = ?`,[name, roll_no, fees, standard, medium, studentId])
        if (!data) {
            return res.status(500).send({
                success:false,
                message:'Error in update Data'
            })
        }
        res.status(200).send({
            success:true,
            message:'Student Details Updated'
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in update student api',
            error
        })
    }
}

const deleteStudents = async (req, res) =>{
    try {
        const studentId = req.params.id
        if (!studentId) {
            return res.status(404).send({
                success:false,
                message:'Please provide student id or valid student id'
            })
        }
        await db.query(`DELETE FROM students WHERE id = ?`, [studentId])
        res.status(200).send({
            success:true,
            message:'Student deleted successfully'
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in deleteing student API',
            error
        })
    }
}

module.exports = {getStudents, getStudentById, createStudent,updateStudent, deleteStudents}