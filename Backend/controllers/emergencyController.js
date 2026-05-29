

// // module.exports = { submitContact };
// const Emergency =
// require("../models/EmergencyRequest");

// const createEmergency =
// async(req,res)=>{

// try{

// const emergency =
// await Emergency.create({

// patientName:
// req.body.patientName,

// bloodGroup:
// req.body.bloodGroup,

// hospital:
// req.body.hospital,

// mobile:
// req.body.mobile,

// location:
// req.body.location,

// status:"pending"

// });

// res.status(201).json({

// success:true,

// message:
// "Emergency request submitted",

// emergency

// });

// }catch(error){

// console.log(error);

// res.status(500).json({

// success:false,

// message:error.message

// });

// }

// };

// module.exports={
// createEmergency
// };

const Emergency =
require("../models/emergencyRequest");

const createEmergency = async (req,res)=>{

try{

console.log("BODY:",req.body);

const emergency =
await Emergency.create({

patientName:
req.body.patientName,

bloodGroup:
req.body.bloodGroup,

units:
req.body.units,

hospital:
req.body.hospital,

city:
req.body.city,

contactName:
req.body.contactName,

contactPhone:
req.body.contactPhone,

message:
req.body.message,

status:"pending"

});

res.status(201).json({

success:true,

message:
"Emergency request submitted",

emergency

});

}catch(error){

console.log(error);

res.status(500).json({

success:false,

message:error.message

});

}

};

module.exports={
createEmergency
};