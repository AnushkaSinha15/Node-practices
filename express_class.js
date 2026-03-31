const express= require("express");

const user=[{
    name:"Anushka",
    kidney:[{
        healthy:true
    },{
    healthy:false

}],

}]



const app=express();
app.use(express.json());
app.get("/",function(req,res){
const userkidney=user[0].kidney;
const no_of_kidney=userkidney.length;
let noOfHealthy=0;
for (let i = 0; i < no_of_kidney; i++) {
    if(userkidney[i].healthy===true){
        noOfHealthy=noOfHealthy+1;
    }
    
}
const noOfUnhealthy=no_of_kidney-noOfHealthy;
res.json({
    noOfUnhealthy,
    noOfHealthy,
    no_of_kidney,
})

})

app.post("/",function(req,res){
    const ishealthy=req.body.ishealthy;//
    user[0].kidney.push({
        healthy: ishealthy
    })
    res.json({
 message:"Kidney added"
})
    
    
})

app.put("/" ,function(req,res){
    for (let i = 0; i < user[0].kidney.length; i++) {
        if(!user[0].kidney[i].healthy){
            user[0].kidney[i].healthy=true;
        }
        
    }
    res.json({
    message:"All kidneys are now healthy"
})
})

// removing all the unhealhty kidneys
app.delete("/", function(req, res) {
    if(isThereAtleastOneUnhealthyKidney()) {
        const newKidneys = [];
        for (let i = 0; i<users[0].kidneys.length; i++) {
            if (users[0].kidneys[i].healthy) {
                newKidneys.push({
                    healthy: true
                })
            }
        }
        users[0].kidneys = newKidneys;
        res.json({msg: "done"})   
    } else {
        res.status(411).json({
            msg: "You have no bad kidneys"
        });
    }
})

function isThereAtleastOneUnhealthyKidney() {
    let atleastOneUnhealthyKidney = false;
    for (let i = 0; i<users[0].kidneys.length; i++) {
        if (!users[0].kidneys[i].healthy) {
            atleastOneUnhealthyKidney = true;
        }
    }
    return atleastOneUnhealthyKidney
}


app.listen(3000);