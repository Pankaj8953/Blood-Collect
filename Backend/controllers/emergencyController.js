

// const Emergency = require("../models/emergencyRequest");

// const createEmergency = async (req,res)=>{

// try{

// console.log("BODY:",req.body);

// const emergency =
// await Emergency.create({

// patientName:
// req.body.patientName,

// bloodGroup:
// req.body.bloodGroup,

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
};