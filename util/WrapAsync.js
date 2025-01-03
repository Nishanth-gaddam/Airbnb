// module.exports=(fn)=>{
//    return (err,req,res,next)=>{
//      fn(err,req,res,next).catch(next)
//    }
// }

module.exports = (fn) => {
    // console.log("hi iam wrapasync")
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
