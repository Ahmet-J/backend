import express = require('express');
import userRouter from './routes/userroute'
import officerRouter  from './routes/officerroute';
import caseRouter from './routes/caseroute';
import departmentroute from './routes/departmentroute';
import crimeroute from './routes/crimeroute'
import detentionroute from './routes/detentionroute'
import reportingroute from './routes/reportroute'

const app = express();
app.use(express.urlencoded({ extended: true }));

const PORT = 3000;

app.use(express.json());
app.use("/api/user", userRouter);
app.use("/api/officer", officerRouter);
app.use('/api/case', caseRouter);
app.use("/api/department", departmentroute)
app.use("/api/crime", crimeroute)
app.use('/api/detention', detentionroute)
app.use('api/report', reportingroute)




const server = app.listen(PORT, ()=> {
    console.log(`server is running on port ${PORT}`);
    
})