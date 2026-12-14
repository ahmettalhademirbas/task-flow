const fs=require("fs");
const path=require("path");

const logFile=path.join(__dirname,"../../logs/request.log");

fs.mkdirSync(path.dirname(logFile),{recursive:true})

const logger=(req,res,next)=>{
    const line=`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`

    console.log(line);
    fs.appendFile(logFile,line+'\n',(err)=>{
        if(err) console.error("Log dosyasına yazılamadı:", err.message);
    });
    next();
};

module.exports=logger;
