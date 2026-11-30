const multer=require('multer')

const storageForDisk=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+file.originalname)
    }
})

const storageForRAM=multer.memoryStorage();

const upload=multer({storage:storageForRAM})

module.exports=upload