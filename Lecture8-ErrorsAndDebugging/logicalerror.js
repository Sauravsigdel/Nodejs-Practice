const LogicalError = () => {
  console.log("This is a logical error example.");

  let a = 5;
  if ((a = 10)) {
    console.log("Number is ten." + a);
  } else console.log("Number is not ten.");
};

module.exports = LogicalError;
