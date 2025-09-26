const cds = require("@sap/cds");
module.exports = cds.service.impl(function () {
  const { Students } = this.entities;

  this.on('READ', Students, async (req) => {
    let aFilter = req.query.SELECT.where;
    let result;
    if (typeof aFilter === "undefined") {
      result = await SELECT.from(Students)
    } else {
      result = await SELECT.from(Students).where(aFilter);
    }
    console.log(result);
    return result;
  });

  // After Select the data
  this.after('READ', Students, async (data) => {
    return data.map(d => {
      d.first_name = d.first_name + " " + d.last_name;
      return d;
    });
  });
  
}); 
