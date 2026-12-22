// Usually we take the auth token, then we add the JWT in the params and than we allow access to resources.
const authorize = (req,res,next)=>{
    const {user} = req.query;
    if(user==='john'){
        req.user = {name:'john', id:3}
        next();
    }else{
        res.status(404).send('Unauthorized')
    }
    // console.log('authorize');
    // next();
}

export default authorize;