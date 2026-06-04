

<<<<<<< HEAD
// const Emergency = require("../models/emergencyRequest");

// const createEmergency = async (req,res)=>{

// try{

// console.log("BODY:",req.body);

=======
// // module.exports = { submitContact };
// const Emergency =
// require("../models/EmergencyRequest");

// const createEmergency =
// async(req,res)=>{

// try{

>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d
// const emergency =
// await Emergency.create({

// patientName:
// req.body.patientName,

// bloodGroup:
// req.body.bloodGroup,

<<<<<<< HEAD
// units:
// req.body.units,

// hospital:
// req.body.hospital,

// city:
// req.body.city,

// contactName:
// req.body.contactName,

// contactPhone:
// req.body.contactPhone,

// message:
// req.body.message,
=======
// hospital:
// req.body.hospital,

// mobile:
// req.body.mobile,

// location:
// req.body.location,
>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d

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

<<<<<<< HEAD
const Emergency = require("../models/emergencyRequest");

const createEmergency = async (req, res) => {
  try {

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const emergency = await Emergency.create({

      patientName: req.body.patientName,

      bloodGroup: req.body.bloodGroup,

      units: req.body.units,

      hospital: req.body.hospital,

      city: req.body.city,

      contactName: req.body.contactName,

      contactPhone: req.body.contactPhone,

      message: req.body.message,

      // Uploaded Hospital Receipt Image
      hospitalReceipt: req.file
        ? req.file.filename
        : null,

      status: "pending"

    });

    res.status(201).json({
      success: true,
      message: "Emergency request submitted",
      emergency
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  createEmergency
=======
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
>>>>>>> 1d7040edaff92f3464be0a72efd63d19117cb77d
};