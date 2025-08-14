const express = require('express')
const morgan = require('morgan')
const dotenv = require('dotenv')
const cors = require('cors')
const mySqlPool = require('./config/db')

//configure dotenv
dotenv.config()

//rest object
const app = express()

//cors
app.use(cors());

//middleware
app.use(express.json())
app.use(morgan('dev'))

//routes
app.use('/api/v1/student', require('./routes/studentsRoutes'))

app.get('/test', (req, res) => {
    res.status(200).send('<h1>Welcome to my Node.js MySQL App</h1>')
})

//port
const PORT = process.env.PORT || 8080

//conditionally listen
mySqlPool.query('SELECT 1').then(() => {
    //MySql
    console.log('MySQL DB Connected')
    //listen
    app.listen(PORT, () => {
        console.log(`Server Running on port ${process.env.PORT}.`)
    })
}).catch((error)=>{
    console.log(error)
})

