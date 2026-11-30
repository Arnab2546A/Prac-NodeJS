const getFile=(req,res)=>{

    const body=req.body
    const file=req.file
    console.log(body)
    console.log(file)
    res.send('sending response')
}

module.exports=getFile